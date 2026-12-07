#!/usr/bin/env node
// Pre-render an app's routes to static HTML after `vite build`.
//
// Usage (from an app directory): node ../../scripts/prerender.mjs / /blogs
//
// Expects:
//   build/index.html            client build (template, contains <!--app-html-->)
//   build-ssr/entry-server.js   server build exporting render(url): string
//
// Writes build/index.html for "/" and build/<route>.html for every other route,
// so Cloudflare Pages serves /blogs from blogs.html without a trailing-slash
// redirect. Unknown paths fall back to the root index.html (Pages SPA mode,
// which stays on because there is no top-level 404.html).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const outDir = path.join(root, 'build');
const ssrDir = path.join(root, 'build-ssr');
const routes = process.argv.slice(2);
if (routes.length === 0) routes.push('/');

const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
if (!template.includes('<!--app-html-->')) {
  throw new Error('build/index.html is missing the <!--app-html--> placeholder');
}

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

for (const route of routes) {
  const html = template.replace('<!--app-html-->', render(route));
  const file = route === '/' ? 'index.html' : `${route.replace(/^\/|\/$/g, '')}.html`;
  const dest = path.join(outDir, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  console.log(`prerendered ${route} -> build/${file} (${html.length} bytes)`);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
