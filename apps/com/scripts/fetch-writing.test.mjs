import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseFeed, parseItems, toPlainText, safeUrl } from './fetch-writing.mjs';

const feed = `<?xml version="1.0"?><rss><channel><title>Feed</title>
<item>
  <title><![CDATA[Hello &amp; welcome]]></title>
  <link>https://davekav.substack.com/p/hello</link>
  <guid isPermaLink="false">abc-1</guid>
  <pubDate>Mon, 02 Dec 2024 10:00:00 GMT</pubDate>
  <description><![CDATA[<p>Intro <b>text</b><img src=x onerror="alert(1)"><script>alert(2)</script></p>]]></description>
</item>
<item>
  <title>Bad link</title>
  <link>javascript:alert(1)</link>
  <description>x</description>
</item>
<item>
  <title>Encoded HTML</title>
  <link>https://davekav.substack.com/p/encoded</link>
  <pubDate>not a date</pubDate>
  <description>&lt;iframe src="https://evil"&gt;&lt;/iframe&gt;Caf&amp;eacute; &amp;#8212; ok</description>
</item>
</channel></rss>`;

test('parses posts and strips all HTML from excerpts', () => {
  const posts = parseFeed(feed);
  assert.equal(posts.length, 2);
  assert.deepEqual(posts[0], {
    id: 'abc-1',
    title: 'Hello & welcome',
    link: 'https://davekav.substack.com/p/hello',
    pubDate: '2024-12-02T10:00:00.000Z',
    excerpt: 'Intro text',
  });
  for (const post of posts) {
    assert.doesNotMatch(post.excerpt, /[<>]/);
  }
});

test('drops posts with non-http links', () => {
  assert.ok(!parseFeed(feed).some((p) => p.title === 'Bad link'));
  assert.equal(safeUrl('javascript:alert(1)'), null);
  assert.equal(safeUrl('data:text/html,hi'), null);
});

test('handles entity-encoded HTML and bad dates', () => {
  const post = parseFeed(feed)[1];
  assert.equal(post.pubDate, null);
  // Unknown named entities are left as text; numeric ones are decoded.
  assert.equal(post.excerpt, 'Caf&eacute; — ok');
});

test('toPlainText collapses whitespace', () => {
  assert.equal(toPlainText('  a\n\n <br/> b  '), 'a b');
});

test('parseItems sanitizes rss2json items the same way', () => {
  const [post] = parseItems([
    { guid: 'g', title: '<b>T</b>', link: 'https://x.test/p', pubDate: '2024-12-02 10:00:00', description: '<img src=x onerror=alert(1)>Hi' },
  ]);
  assert.equal(post.title, 'T');
  assert.equal(post.excerpt, 'Hi');
  assert.equal(parseItems([{ title: 'Bad', link: 'javascript:alert(1)' }]).length, 0);
});
