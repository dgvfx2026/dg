import {createServer} from 'node:http'
import {statSync,createReadStream} from 'node:fs'
import {resolve,extname,sep} from 'node:path'
const base=resolve('dist')
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.mp4':'video/mp4','.vtt':'text/vtt','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.xml':'application/xml','.txt':'text/plain'}
createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 const file=resolve(base,'.'+(path==='/'?'/index.html':extname(path)?path:path+'.html'))
 const info=file.startsWith(base+sep)&&statSync(file,{throwIfNoEntry:false})
 if(!info?.isFile())return res.writeHead(404).end()
 const size=info.size
 const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
 const start=range?+range[1]:0,end=Math.min(+range?.[2]||size-1,size-1)
 if(start>end)return res.writeHead(416).end()
 if(range)res.setHeader('Content-Range',`bytes ${start}-${end}/${size}`)
 res.writeHead(range?206:200,{'Content-Type':types[extname(file)],'Content-Length':end-start+1,'Accept-Ranges':'bytes'})
 if(req.method==='HEAD')return res.end()
 const stream=createReadStream(file,{start,end})
 res.on('close',()=>stream.destroy())
 stream.pipe(res)
}).listen(4174,'127.0.0.1',()=>console.log('http://127.0.0.1:4174'))
