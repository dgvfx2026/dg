const $=s=>document.querySelector(s)
const all=s=>Array.from(document.querySelectorAll(s))
const header=$('header'),menu=$('.menu')
function toggleMenu(open){
 header.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',String(open))
 menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')
}
menu.onclick=()=>toggleMenu(!header.classList.contains('open'))
all('header a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)))
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&header.classList.contains('open')){toggleMenu(false);menu.focus()}
})
document.addEventListener('focusin',e=>{if(!header.contains(e.target))toggleMenu(false)})
matchMedia('(max-width:850px)').onchange=()=>toggleMenu(false)
function contrast(){header.classList.toggle('dark',scrollY>40)}
contrast()
addEventListener('scroll',contrast,{passive:true})

const motion=matchMedia('(prefers-reduced-motion: reduce)')
const share=$('.share')
if(share)share.onclick=async()=>{
 try{
  if(navigator.share)await navigator.share({title:document.title,url:location.href})
  else{await navigator.clipboard.writeText(location.href);share.textContent='Link copiado'}
 }catch(e){if(e.name!=='AbortError')share.textContent=location.href}
}
if($('.hero'))showcase()
function showcase(){
 const dialog=$('dialog'),video=$('dialog video'),scene=$('.scene'),bg=$('.scene video')
 const credits=all('.credits a'),pause=$('.pause'),films=all('.film')
 let index=0,visible=false,stopped=motion.matches||navigator.connection?.saveData,ready=false
 function displayPause(){
  pause.classList.toggle('off',!!stopped)
  pause.setAttribute('aria-label',stopped?'Reproduzir vídeo de fundo':'Pausar vídeo de fundo')
 }
 function sync(){
  displayPause()
  if(stopped||!visible||document.hidden||dialog.open||!ready){bg.pause();return}
  if(!bg.hasAttribute('src')){
   const mobile=index===0&&matchMedia('(max-width:700px) and (orientation:portrait)').matches
   bg.src='/media/'+credits[index].dataset.film+'-loop'+(mobile?'-phone':'')+'.mp4'
  }
  bg.muted=true
  bg.play().catch(e=>{if(e.name!=='AbortError'){stopped=true;displayPause()}})
 }
 bg.onplaying=()=>bg.classList.add('playing')
 pause.onclick=()=>{stopped=!stopped;ready=true;sync()}
 motion.onchange=()=>{stopped=motion.matches;sync()}
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(scene)
 document.addEventListener('visibilitychange',sync)
 function loadMotion(){ready=true;sync()}
 if(document.readyState==='complete')loadMotion()
 else window.addEventListener('load',loadMotion,{once:true})
 function advance(step){
  index=(index+step+credits.length)%credits.length
  const id=credits[index].dataset.film
  credits.forEach((a,i)=>a.hidden=i!==index)
  $('.count strong').textContent='0'+(index+1)
  $('.count i').style.setProperty('--offset',100*index+'%')
  bg.pause();bg.removeAttribute('src');bg.load();bg.classList.remove('playing')
  $('.scene source').srcset='/media/'+id+(index?'':'-phone')+'.webp'
  $('.scene img').src='/media/'+id+'.webp'
  $('.scene img').alt=$('.film a[data-film="'+id+'"] img').alt
  if(!motion.matches)scene.animate([{opacity:.3},{opacity:1}],{duration:650,easing:'ease-out'})
  sync()
 }
 $('.prev').onclick=()=>advance(-1)
 $('.next').onclick=()=>advance(1)
 matchMedia('(max-width:700px) and (orientation:portrait)').onchange=()=>{
  if(!index&&bg.hasAttribute('src'))advance(0)
 }
 const filters=all('.filters button')
 filters.forEach((b,i)=>b.onclick=()=>{
  filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
  $('.grid').classList.toggle('filtered',i!==0)
  films.forEach(card=>{card.hidden=i!==0&&!card.dataset.tags.split(' ').includes(String(i))})
 })
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return
  observer.unobserve(entry.target)
  if(!motion.matches)entry.target.animate([{opacity:.25,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:680,easing:'cubic-bezier(.19,1,.22,1)'})
 }),{rootMargin:'0px 0px 2% 0px'})
 all('.reveal').forEach(el=>observer.observe(el))
 all('a[data-film]').forEach(a=>a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!dialog.showModal)return
  e.preventDefault()
  const id=a.dataset.film,card=$('.film a[data-film="'+id+'"]')?.parentElement
  const title=card?.querySelector('h3').textContent||'Showreel · DG Ferreira'
  $('#film-title').textContent=title
  $('.info p').textContent=card?.querySelector('template').content.textContent||'Dez filmes em 29 segundos. Publicidade com IA, FOOH e cinematics.'
  $('.info .citation')?.remove()
  const award=card?.querySelector('.citation')
  if(award)$('.info p').after(award.cloneNode(true))
  $('.more').href=card?a.href:'#projetos'
  $('.more').firstChild.textContent=card?'Ver projeto ':'Explorar filmes '
  $('.budget').href=$('.talk').href.split('?')[0]+'?text='+encodeURIComponent('Olá, Douglas! Vi '+(card?'o filme '+title:'seu showreel')+' e quero pedir um orçamento.')
  const track=document.createElement('track')
  Object.assign(track,{kind:'captions',label:'Português',srclang:'pt-BR',src:'/media/'+id+'.vtt'})
  video.replaceChildren(track)
  video.setAttribute('aria-label',title)
  video.poster='/media/'+(card?id:'natura-ekos')+'.webp'
  video.src='/media/'+id+'.mp4'
  dialog.classList.toggle('tall',card?.querySelector('img').getAttribute('width')==='640')
  dialog.showModal()
  sync()
  video.play().catch(()=>{})
 }))
 $('.more').onclick=()=>dialog.close()
 $('.close').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 dialog.onclose=()=>{
  video.pause();video.removeAttribute('src');video.replaceChildren();video.load()
  sync()
 }
}
