import {readFileSync,writeFileSync,mkdirSync,cpSync} from 'node:fs'
import {contact, festival, categories, films, services, brands} from './content.mjs'

const origin=new URL(process.env.SITE_URL || 'https://douglas-ferreira.vercel.app').origin
const publicSite=origin.startsWith('https://') && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV==='production')
mkdirSync('dist/projetos',{recursive:true})
cpSync('public','dist',{recursive:true})
const write=(path,html)=>writeFileSync('dist/'+path,html)
write('style.css',['style','mobile'].map(n=>readFileSync('public/'+n+'.css','utf8')).join('\n'))
const route=f=>'/projetos/'+f.id
const wa=msg=>'https://wa.me/'+contact.whatsapp+'?text='+encodeURIComponent('Olá, Douglas! '+msg)
const quote=wa('Quero conversar sobre um projeto audiovisual.')
const arrow=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>`
const down=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M4 13l8 8 8-8"/></svg>`
const play=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3q0-2 2-1l15 9q1.5 1 0 2L7 22q-2 1-2-1Z" fill="currentColor" stroke="none"/></svg>`
const symbol=`<path fill-rule="evenodd" d="M8 3h25C49 3 54 11 51 24S39 43 26 43H0l5-26h12l-3 15h14c6 0 10-3 11-9s-1-9-7-9H6zM94 16H80c-1-3-4-4-8-4-7 0-12 5-13 12-1 6 1 10 9 10 4 0 8-2 10-5H66l2-9h26l-5 23H79v-4c-4 4-9 5-15 5-15 0-21-8-18-22C49 9 59 2 74 2c13 0 20 5 20 14Z"/>`
const mark=`<a class="mark" href="/#inicio" aria-label="DG Ferreira, início"><svg viewBox="0 0 100 46" fill="currentColor" stroke="none" aria-hidden="true">${symbol}</svg></a>`
write('favicon.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -30 106 106"><rect x="-6" y="-30" width="106" height="106" rx="20" fill="#0b0d09"/><g fill="#cdff46">${symbol}</g></svg>`)
const star=`<svg class="star" aria-hidden="true" viewBox="0 0 32 32">${[0,45,90,135].map(r=>`<path d="M16 0v32" transform="rotate(${r} 16 16)" stroke-width="5"/>`).join('')}</svg>`
const leaf=`<g id="leaf"><path d="M22 40Q-1 28 11 8" fill="none" stroke-width="1.1"/>${Array.from({length:7},(_,i)=>`<g transform="rotate(${i*14-44} 27 22)"><path d="M6 23q-6-4-5-10 5 3 5 10M6 24q0-7 5-10 0 6-5 10Z" stroke="none" fill="currentColor"/></g>`).join('')}</g>`
const award=`<svg class="laurel" viewBox="0 0 54 46" aria-hidden="true">${leaf}<use href="#leaf" transform="translate(54) scale(-1 1)"/><path stroke="none" fill="currentColor" d="m27 12 2.6 6 6.4.5-5 4.3 1.5 6.2-5.5-3.4-5.5 3.4 1.5-6.2-5-4.3 6.4-.5Z"/></svg>`
const citation=`<a class="citation" href="${festival}" target="_blank" rel="noopener">Finalista do AI Creative Festival 2026<br>Human Academy · Categoria Spec Ad ${arrow}</a>`
const header=`<a class="skip" href="#conteudo">Ir para o conteúdo</a>
<header><div class="wrap nav">${mark}
<nav id="links" aria-label="Principal">${['Projetos','Marcas','Serviços','Sobre'].map((s,i)=>`<a href="/#${['projetos','marcas','servicos','sobre'][i]}">${s}</a>`).join('')}</nav>
<a class="talk pill" href="${quote}" target="_blank" rel="noopener">Vamos conversar ${arrow}</a>
<button class="menu" aria-controls="links" aria-expanded="false" aria-label="Abrir menu"><i></i><i></i></button></div></header>`
const footer=`<footer id="contato"><div class="wrap"><div class="label">${star} Contato</div><h2>Vamos falar do<br>seu projeto<span>?</span></h2>
<p>Me conte o que você quer divulgar, onde o filme vai rodar e qual é o prazo. Com isso, já consigo pensar no formato e preparar um orçamento.</p>
<div class="actions"><a class="pill solid" href="${quote}" target="_blank" rel="noopener">Chamar no WhatsApp ${arrow}</a><a class="under" href="${contact.instagram}" target="_blank" rel="noopener">Instagram ${arrow}</a>${contact.email?`<a href="mailto:${contact.email}">E-mail ${arrow}</a>`:''}</div>
<div class="base">${mark}<small>© 2026 Douglas Ferreira</small><a href="#inicio">Voltar ao topo <span>${down}</span></a></div></div></footer>`
const person={'@type':'Person','@id':origin+'/#douglas',name:'Douglas Ferreira',alternateName:'DG Ferreira',url:origin+'/',image:origin+'/media/douglas-ferreira.webp',sameAs:[contact.instagram],knowsAbout:['Publicidade com IA','3D','VFX','FOOH','Produção audiovisual']}
function page(body,f){
 const path=f?route(f):'/'
 const url=origin+path
 const title=f?`${f.name} — ${f.title} | DG Ferreira`:'DG Ferreira | Vídeos publicitários com IA, 3D e VFX'
 const desc=f?f.text:'Douglas Ferreira cria vídeos publicitários com inteligência artificial, filmes de produto, FOOH 3D e cinematics para marcas e agências. Veja os filmes e peça um orçamento.'
 const og=origin+'/media/'+(f?.id||'dg-ferreira')+'.jpg'
 const graph=[person, f?{
  '@type':'VideoObject',name:f.name+' — '+f.title,description:f.text,creator:{'@id':person['@id']},
  url,contentUrl:origin+'/media/'+f.id+'.mp4',thumbnailUrl:og,duration:'PT'+f.duration+'S',
  ...(f===films[0]?{award:'Finalista · AI Creative Festival 2026 · Human Academy · Spec Ad',subjectOf:festival}:{}),
  uploadDate:process.env.VIDEO_UPLOAD_DATE||'2026-12-13'
 }:{'@type':'WebSite',name:'DG Ferreira',url,inLanguage:'pt-BR',author:{'@id':person['@id']}},
 ...(f?[]:[{'@type':'ItemList',itemListElement:films.map((film,i)=>({'@type':'ListItem',position:i+1,url:origin+route(film),name:film.name}))}])]
 return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}"><meta name="theme-color" content="#0b0c09">
<link rel="canonical" href="${url}">${publicSite?'':'<meta name="robots" content="noindex">'}
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple.png">
<link rel="preload" href="/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css"><script src="/app.js" defer></script>
<meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="DG Ferreira"><meta property="og:type" content="${f?'video.other':'website'}">
<meta property="og:url" content="${url}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${og}"><meta property="og:image:alt" content="${f?.alt||'DG Ferreira — IA, publicidade e criação'}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${og}">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>
</head><body id="inicio" class="${f?'detail':'home'}">${header}<main id="conteudo">${body}</main>${footer}</body></html>`
}
const cards=films.map((f,i)=>`<article class="film f${i} reveal" data-tags="${f.tags.join(' ')}">
<a href="${route(f)}" data-film="${f.id}">
<div class="still"><img loading="lazy" decoding="async" width="${f.wide?960:640}" height="${f.wide?540:1138}" src="/media/${f.id}-sm.webp" ${f.wide?'':`srcset="/media/${f.id}-xs.webp 360w, /media/${f.id}-sm.webp 640w" sizes="(max-width:700px) 44vw, 32vw"`} style="object-position:50% ${f.pos||50}%" alt="${f.alt}">
<span class="watch">${play}</span><time datetime="PT${f.duration}S">00:${f.duration}</time></div>
<div class="caption"><h3>${f.name}</h3><span>${f.type}</span></div></a>
${i===0?citation:''}<template><p>${f.text}</p></template></article>`).join('')
const featured=[films[0],films[6],films[5]]
const home=`<section class="hero" aria-label="Filmes em destaque">
<div class="scene"><picture><source media="(max-width:700px) and (orientation:portrait)" srcset="/media/natura-ekos-phone.webp"><img src="/media/natura-ekos.webp" alt="${films[0].alt}" fetchpriority="high"></picture><video muted playsinline loop preload="none" aria-hidden="true"></video></div>
<div class="wrap heroInner"><div class="intro"><div class="label">${star} IA + Publicidade + Criação</div>
<h1><span>DG</span> <span>Ferreira</span></h1>
<p>Crio filmes publicitários com IA, 3D e VFX<br class="desktop"> para marcas e agências.</p>
<div class="actions"><a class="solid pill" data-film="showreel" href="/media/showreel.mp4">${play} Assistir showreel</a><a class="under" href="#projetos">Ver projetos ${down}</a></div></div>
<div class="heroFoot">
<div class="credits" aria-live="polite">${featured.map((f,i)=>`<a href="${route(f)}" data-film="${f.id}" ${i?'hidden':''}>${i?`<span class="circle">${play}</span>`:award}<span><b>${f.name}</b><small>${i?f.title+' · '+f.type:'Finalista · AI Creative Festival 2026 · Spec Ad'}</small></span>${arrow}</a>`).join('')}</div>
<div class="controls"><button class="pause" aria-label="Pausar vídeo de fundo"><i></i></button>
<div class="count"><strong>01</strong><i></i>03</div>
<button class="circle prev" aria-label="Destaque anterior">${down}</button><button class="circle next" aria-label="Próximo destaque">${down}</button></div>
</div></div></section>
<section class="brands wrap" id="marcas"><h2>Marcas com as quais já trabalhei</h2><div>${brands.map((b,i)=>`<img src="/media/marca-${i}.webp" alt="${b}" loading="lazy">`).join('')}</div></section>
<section class="wrap block" id="projetos"><div class="label">${star} Portfólio</div><h2>Projetos selecionados</h2>
<div class="filters" role="group" aria-label="Filtrar projetos">${categories.map((c,i)=>`<button aria-pressed="${!i}">${c}</button>`).join('')}</div>
<div class="grid">${cards}</div>
<p class="note">Seleção de trabalhos profissionais e estudos autorais. A presença de um produto em cena não implica contratação pela marca.</p></section>
<section class="wrap block split" id="servicos"><div><div class="label">${star} Serviços</div><h2>O que faço</h2></div>
<div>${services.map(([name,desc,index],i)=>`<details ${i?'':'open'}><summary><span>0${i+1}</span><h3>${name}</h3></summary><p>${desc}</p><a class="under" href="${route(films[index])}">Ver ${films[index].name} ${arrow}</a></details>`).join('')}</div></section>
<section class="wrap block split" id="sobre"><img class="portrait reveal" src="/media/douglas-ferreira.webp" width="1024" height="1024" loading="lazy" alt="Retrato de Douglas Ferreira">
<div><div class="label">${star} Sobre mim</div><h2>Douglas Ferreira</h2>
<p>Sou o DG. Trabalho com marcas, agências e produtoras na criação de filmes publicitários e cenas com efeitos visuais.</p>
<p>Antes de abrir qualquer ferramenta, procuro a imagem que conta a ideia. Para Natura Ekos, foi uma gota de água. A partir dela, construí o percurso pela floresta até o frasco, do conceito à finalização.</p>${citation}</div></section>
<dialog aria-labelledby="film-title"><div class="player"><button class="circle close" aria-label="Fechar player" autofocus>×</button>
<video playsinline controls preload="none"></video>
<div class="info"><h2 id="film-title"></h2><p></p><div><a class="under more" href="#projetos">Ver projeto ${arrow}</a><a class="under budget" href="${quote}" target="_blank" rel="noopener">Pedir orçamento ${arrow}</a></div></div></div></dialog>`
write('index.html',page(home))
const stamp=s=>'00:00:'+String(s).padStart(2,'0')+'.000'
function captions(id,cues,duration){
 write('media/'+id+'.vtt','WEBVTT\n\n'+cues.map(([t,text],i)=>`${stamp(t)} --> ${stamp(Math.min(t+5,cues[i+1]?.[0]||duration))}\n[${text}]\n`).join('\n'))
}
captions('showreel',[[0,'Pássaros e cordas.'],[4,'Gota de água e borbulhas.'],[9,'A orquestra acelera.'],[14,'Cordas e sons de água.'],[19,'O ritmo desacelera.'],[24,'Pássaros, cordas e gotas de água.']],29)
for(const [i,f] of films.entries()){
 captions(f.id,f.cues,f.duration)
 const next=films[(i+1)%films.length]
 const body=`<section class="wrap project"><a href="/#projetos" class="back">${down} Todos os projetos</a><div>
 <video class="${f.wide?'landscape':'vertical'}" controls playsinline preload="none" poster="/media/${f.id}.webp" src="/media/${f.id}.mp4" aria-label="${f.name}"><track kind="captions" label="Português" srclang="pt-BR" src="/media/${f.id}.vtt"></video>
 <div><div class="label">${star}${f.type} · ${f.duration}s</div><h1>${f.name}</h1><h2>${f.title}</h2>
 <p>${f.text}</p>${i===0?citation:''}
 <a class="pill solid" href="${wa('Vi o filme '+f.name+' no portfólio e gostaria de pedir um orçamento.')}" target="_blank" rel="noopener">Pedir orçamento ${arrow}</a>
 <button class="share">Compartilhar filme ${arrow}</button></div></div>
 <a class="nextFilm" href="${route(next)}">Próximo filme <b>${next.name} ${arrow}</b></a></section>`
 write(route(f).slice(1)+'.html',page(body,f))
}
write('robots.txt',publicSite?`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`:'User-agent: *\nDisallow: /\n')
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/',...films.map(route)].map(p=>`\n<url><loc>${origin}${p}</loc></url>`).join('')}\n</urlset>`)
console.log('DG Ferreira · 11 páginas · '+ origin)
