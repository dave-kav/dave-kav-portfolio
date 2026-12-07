#!/usr/bin/env node
/**
 * Fetches the Substack RSS feed at build time and writes a small, sanitized
 * JSON file to public/writing.json, which the Writing page loads from the same
 * origin. Post excerpts are reduced to plain text here, so no feed HTML ever
 * reaches the page.
 *
 * Tries Substack directly, then rss2json (Substack blocks CI runners).
 *
 * Never fails the build: if the feed can't be fetched, it writes an empty
 * list with `ok: false`, and the page shows its error state with a link to
 * Substack.
 *
 * Usage: node scripts/fetch-writing.mjs [--from-file feed.xml]
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const FEED_URL = 'https://davekav.substack.com/feed';
const OUT_FILE = resolve(dirname(fileURLToPath(import.meta.url)), '../public/writing.json');
const MAX_POSTS = 20;
const MAX_EXCERPT = 280;
const TIMEOUT_MS = 15000;

const NAMED_ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  hellip: '…', mdash: '—', ndash: '–', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”',
};

function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] === '#') {
      const n = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : '';
    }
    return NAMED_ENTITIES[code.toLowerCase()] ?? match;
  });
}

function unwrapCdata(text) {
  return text.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
}

/** Turn a feed field (possibly HTML) into a single line of plain text. */
export function toPlainText(raw) {
  const html = decodeEntities(unwrapCdata(raw ?? ''));
  const withoutBlocks = html.replace(/<(script|style|iframe|noscript)[\s\S]*?<\/\1\s*>/gi, ' ');
  const withoutTags = withoutBlocks.replace(/<[^>]*>/g, ' ');
  // Decode again: feeds often entity-encode HTML that itself contains entities.
  return decodeEntities(withoutTags).replace(/\s+/g, ' ').trim();
}

function truncate(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' ') > max * 0.6 ? cut.lastIndexOf(' ') : max).trimEnd()}…`;
}

/** Only allow http(s) links, so a feed can't inject javascript: URLs. */
export function safeUrl(raw) {
  try {
    const url = new URL(toPlainText(raw));
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

function field(itemXml, tag) {
  const match = itemXml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'i'));
  return match ? match[1] : '';
}

/** Normalise raw feed items (strings that may hold HTML) into safe posts. */
export function parseItems(items) {
  return items
    .map((item) => {
      const link = safeUrl(item.link);
      const title = toPlainText(item.title);
      const date = new Date(toPlainText(item.pubDate));
      if (!link || !title) return null;
      return {
        id: toPlainText(item.guid) || link,
        title,
        link,
        pubDate: Number.isNaN(date.getTime()) ? null : date.toISOString(),
        excerpt: truncate(toPlainText(item.description), MAX_EXCERPT),
      };
    })
    .filter(Boolean)
    .slice(0, MAX_POSTS);
}

export function parseFeed(xml) {
  const items = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? [];
  return parseItems(
    items.map((item) => ({
      guid: field(item, 'guid'),
      title: field(item, 'title'),
      link: field(item, 'link'),
      pubDate: field(item, 'pubDate'),
      description: field(item, 'description'),
    })),
  );
}

async function fetchDirect() {
  const res = await fetch(FEED_URL, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { 'User-Agent': 'dave-kav.com build', Accept: 'application/rss+xml, application/xml' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return parseFeed(await res.text());
}

/**
 * Substack refuses requests from CI runners (HTTP 403), so fall back to
 * rss2json. This runs at build time only, and its HTML goes through the same
 * plain-text sanitizing as the direct feed.
 */
async function fetchViaRss2json() {
  const url = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(FEED_URL)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (data.status !== 'ok' || !Array.isArray(data.items)) throw new Error('bad rss2json response');
  return parseItems(
    data.items.map((item) => ({
      guid: String(item.guid ?? ''),
      title: String(item.title ?? ''),
      link: String(item.link ?? ''),
      pubDate: String(item.pubDate ?? ''),
      description: String(item.description ?? ''),
    })),
  );
}

async function loadPosts() {
  const fromFile = process.argv.indexOf('--from-file');
  if (fromFile !== -1) return parseFeed(await readFile(process.argv[fromFile + 1], 'utf8'));

  const sources = [
    ['Substack', fetchDirect],
    ['rss2json', fetchViaRss2json],
  ];
  const errors = [];
  for (const [name, load] of sources) {
    try {
      const posts = await load();
      if (posts.length === 0) throw new Error('feed had no posts');
      console.log(`[fetch-writing] loaded posts from ${name}`);
      return posts;
    } catch (error) {
      errors.push(`${name}: ${error.message}`);
    }
  }
  throw new Error(errors.join('; '));
}

async function main() {
  let output;
  try {
    const posts = await loadPosts();
    if (posts.length === 0) throw new Error('feed had no posts');
    output = { ok: true, fetchedAt: new Date().toISOString(), posts };
    console.log(`[fetch-writing] wrote ${posts.length} posts`);
  } catch (error) {
    output = { ok: false, fetchedAt: new Date().toISOString(), posts: [] };
    console.warn(`[fetch-writing] could not load posts (${error.message}). Writing empty feed.`);
  }
  await mkdir(dirname(OUT_FILE), { recursive: true });
  await writeFile(OUT_FILE, `${JSON.stringify(output, null, 2)}\n`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
