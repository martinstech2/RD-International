import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { pages } from '../src/pages/index.js'
import { siteConfig } from '../src/config.js'
import { photos } from '../src/photos.js'

const get = file => readFileSync('dist/' + file, 'utf8')
const byPath = new Map(pages.map(page => [page.path,get(page.path === '/' ? 'index.html' : page.path.slice(1) + '.html')]))
const config = siteConfig()

test('every page has unique metadata, one main heading, and JSON-LD', () => {
  const titles = new Set(), descriptions = new Set()
  assert.equal(byPath.size, 11)
  for (const [path,html] of byPath) {
    assert.equal(html.match(/<h1\b/g)?.length,1,path)
    assert.equal(html.match(/<main\b/g)?.length,1,path)
    assert.ok(html.includes('rel="canonical" href="' + config.origin + path + '"'))
    assert.ok(html.includes('property="og:image"'))
    assert.ok(html.includes('property="og:title"'))
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
    assert.equal(schema['@graph'][0]['@type'],'Organization')
    if (['/asset-management','/freight-brokerage'].includes(path)) assert.equal(schema['@graph'][2]['@type'],'Service')
    const title = html.match(/<title>(.+?)<\/title>/)[1]
    const description = html.match(/<meta name="description" content="(.+?)">/)[1]
    assert.ok(!titles.has(title) && !descriptions.has(description),path)
    titles.add(title)
    descriptions.add(description)
    assert.ok(!/\bundefined\b|lorem ipsum|coming soon|\[placeholder\]/i.test(html))
    if (!config.indexable || path==='/404') assert.match(html,/noindex,nofollow/)
  }
})
test('all internal URLs, assets, labels and fragment destinations resolve',()=>{
  for (const [path,html] of byPath) {
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
    assert.equal(new Set(ids).size,ids.length,path)
    for (const [,key] of html.matchAll(/ (?:for|aria-controls|aria-describedby|aria-labelledby)="([^"]+)"/g)) {
      for (const id of key.split(' ')) assert.ok(ids.includes(id),path+' #'+id)
    }
    for (const [,ref] of html.matchAll(/ (?:href|src)="([^"]+)"/g)) {
      const url = new URL(ref,config.origin+path)
      assert.equal(url.origin,config.origin)
      const dest = byPath.get(url.pathname)
      if (!dest) assert.ok(existsSync('dist'+url.pathname),path+' -> '+ref)
      if (url.hash) assert.ok(dest?.includes('id="'+url.hash.slice(1)+'"'),path+' -> '+ref)
    }
  }
})
test('each photograph occurs in the content once, with dimensions, source and alt text',()=>{
  const content = [...byPath.values()].join('\n')
  for (const [name,[width,height,small,alt]] of Object.entries(photos)) {
    assert.ok(width && height && alt)
    assert.equal(content.split('src="/images/'+name+'.webp"').length-1,1,name)
    assert.ok(existsSync('dist/images/'+name+'.webp'))
    if (small) assert.ok(existsSync('dist/images/'+name+'-sm.webp'))
  }
})
test('sitemap lists only real pages and previews are excluded from indexing',()=>{
  const map=get('sitemap.xml')
  assert.equal(map.match(/<loc>/g)?.length,10)
  assert.ok(!map.includes('/404'))
  for(const path of byPath.keys()) if(path!=='/404') assert.ok(map.includes('<loc>'+config.origin+path+'</loc>'))
  assert.ok(get('robots.txt').includes(config.indexable?'Sitemap:':'Disallow: /'))
  assert.equal(siteConfig({VERCEL_ENV:'preview',VERCEL_URL:'example.com'}).indexable,false)
  assert.equal(siteConfig({VERCEL_ENV:'production',SITE_URL:'https://example.com'}).indexable,true)
  assert.throws(()=>siteConfig({SITE_URL:'http://insecure.example'}))
})
