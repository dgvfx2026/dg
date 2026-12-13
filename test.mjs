import {readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {films} from './content.mjs'
const get=p=>readFileSync('dist/'+p,'utf8')
const home=get('index.html'),map=get('sitemap.xml'),titles=new Set(),descs=new Set()
for(const file of ['index',...films.map(f=>'projetos/'+f.id)]){
 const html=get(file+'.html')
 assert.equal(html.match(/<h1>/g)?.length,1)
 const url=html.match(/rel="canonical" href="([^"]+)"/)[1]
 assert.ok(map.includes('<loc>'+url+'</loc>'))
 const graph=JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
 assert.ok(graph.some(t=>t['@type']===(file==='index'?'WebSite':'VideoObject')))
 titles.add(html.match(/<title>(.+?)<\/title>/)[1])
 descs.add(html.match(/meta name="description" content="([^"]+)"/)[1])
 for(const m of html.matchAll(/(?:href|srcset|src|poster)="(\/[^"]*)"/g)){
  for(const candidate of m[1].split(',')){
   const [path,hash]=candidate.trim().split(/\s/)[0].split('#')
   if(hash)assert.ok(home.includes('id="'+hash+'"'),hash)
   assert.ok(existsSync('dist'+path)||existsSync('dist'+path+'.html'),path)
  }
 }
 assert.ok(!html.includes('H:\\')&&!html.includes('undefined'))
 for(const [tag] of html.matchAll(/<a\s[^>]*>/g))assert.match(tag,/ href="[^"]+"/)
}
assert.equal(titles.size,films.length+1)
assert.equal(descs.size,titles.size)
console.log('OK · '+titles.size+' rotas, links internos, arquivos, metadados, schema e sitemap')
