import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const docsDir = path.resolve('docs');

test('index.html exists and contains required OG & RSS metadata', () => {
  const html = fs.readFileSync(path.join(docsDir, 'index.html'), 'utf8');
  assert.match(html, /<title>Daily Signal Digest/);
  assert.match(html, /application\/rss\+xml/);
  assert.match(html, /application\/feed\+json/);
  assert.match(html, /Tell HN: Everyone is building something/);
  assert.match(html, /Penn Essays v0\.6\.0/);
});

test('rss.xml is valid RSS 2.0 with at least one item', () => {
  const rss = fs.readFileSync(path.join(docsDir, 'rss.xml'), 'utf8');
  assert.match(rss, /<rss version="2\.0"/);
  assert.match(rss, /<channel>/);
  assert.match(rss, /<item>/);
  assert.match(rss, /<title>Issue #01:/);
});

test('feed.json is valid JSON Feed 1.1', () => {
  const feed = JSON.parse(fs.readFileSync(path.join(docsDir, 'feed.json'), 'utf8'));
  assert.equal(feed.version, 'https://jsonfeed.org/version/1.1');
  assert.ok(Array.isArray(feed.items) && feed.items.length >= 1);
  assert.equal(feed.items[0].id, 'issue-01');
});

test('llms.txt exists and lists RSS and JSON feeds', () => {
  const llms = fs.readFileSync(path.join(docsDir, 'llms.txt'), 'utf8');
  assert.match(llms, /rss\.xml/);
  assert.match(llms, /feed\.json/);
});
