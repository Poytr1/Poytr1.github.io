import {readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const pages = ['index.html','projects.html','articles.html','news.html'];
const ids = new Map();
const read = path => readFileSync('dist/' + path, 'utf8');
for (const file of pages) {
  const html = read(file);
  const anchors = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  ids.set(file, new Set(anchors));
  assert.equal(ids.get(file).size, anchors.length, file + ' duplicate ID');
  if (file === 'news.html') continue;
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert.match(html,/rel="canonical" href="https:/);
  assert.match(html,/name="description"/);
}
for (const file of pages) {
  for (const [,url] of read(file).matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (/^(https:|mailto:)/.test(url)) continue;
    const [path, fragment] = url.split('#');
    assert(existsSync('dist/' + (path || file)), file + ' missing ' + url);
    if (fragment) assert(ids.get(path || file)?.has(fragment), file + ' missing ' + url);
  }
}
for (const anchor of 'top main name map map-note about finding questions work agentconnect agentjit changelogue systems eventstreams sentio nl-pipeline background speak elastic'.split(' ')) {
  assert(ids.get('index.html').has(anchor), 'Missing original #' + anchor);
}
assert.match(read('news.html'), /0; url=index.html/);
console.log('Passed metadata, local links, assets, original content anchors and redirect checks.');
