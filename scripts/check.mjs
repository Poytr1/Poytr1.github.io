import {readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const pages = ['index.html','projects.html','research.html','about.html','articles.html','news.html'];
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

const pagesWithAliases = read('index.html') + read('articles.html');
for (const [,aliases,page] of pagesWithAliases.matchAll(/<div class="legacy">(.*?)<a href="(\w+\.html)#/g)) {
  for (const [,anchor] of aliases.matchAll(/id="([^"]+)"/g))
    assert(ids.get(page).has(anchor), 'Missing moved #' + anchor);
}
const runs = [...read('research.html').matchAll(/<tr data-n="(\d+)">/g)];
assert.equal(runs.length,8);
assert.equal(runs.reduce((sum,m)=>sum+Number(m[1])*2,0),264);
console.log('Passed moved anchors and study sample checks.');

const root = 'https://' + readFileSync('CNAME','utf8').trim() + '/';
const publicUrls = pages.filter(file => file !== 'news.html').map(file => {
  const url = root + (file === 'index.html' ? '' : file);
  const html = read(file);
  assert(html.includes('rel="canonical" href="' + url + '"'), file + ' canonical');
  assert(html.includes('property="og:url" content="' + url + '"'), file + ' og:url');
  return url;
});
assert(read('news.html').includes('rel="canonical" href="' + root + '"'));
assert(read('robots.txt').includes('Sitemap: ' + root + 'sitemap.xml'));
const locations = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert.deepEqual(locations.sort(), publicUrls.sort());
const guide = read('llms.txt');
for (const url of publicUrls) assert(guide.includes('](' + url + ')'), 'Missing guide link ' + url);

function schema(file) {
  const data = JSON.parse(read(file).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(data['@context'], 'https://schema.org');
  return data;
}
const home = schema('index.html');
const profile = schema('about.html');
assert.equal(home['@type'], 'WebSite');
assert.equal(profile['@type'], 'ProfilePage');
assert.deepEqual(home.author, profile.mainEntity);
assert.equal(home.author['@type'], 'Person');
assert.equal(home.author['@id'], root + '#person');
assert.equal(home.author.name, 'Pengcheng Xu');
console.log('Passed canonical URLs, discovery files and shared identity checks.');
