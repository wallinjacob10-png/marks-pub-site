const explore = document.querySelector('header details')
function closeExplore() {
  explore.open = false
}
document.addEventListener('click', event => {
  if (!event.target.closest('summary')) closeExplore()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && explore.open) {
    closeExplore()
    explore.querySelector('summary').focus()
  }
})
window.addEventListener('pageshow', closeExplore)
window.addEventListener('hashchange', closeExplore)

const viewer=document.querySelector('#viewer')
if(viewer?.showModal){
 const links=[...document.querySelectorAll('.lane-shots a')]
 const large=viewer.querySelector('#large')
 let current=0, start=null
 function displayPhoto(i){
  current=(i+links.length)%links.length
  large.src=links[current].href
  large.alt=links[current].querySelector('img').alt
  viewer.querySelector('#position').textContent='Bowling • '+(current+1)+' / '+links.length
  viewer.querySelector('#description').textContent=large.alt
 }
 links.forEach((link,i)=>link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  event.preventDefault()
  displayPhoto(i)
  viewer.showModal()
 }))
 viewer.querySelector('#dismiss').onclick=()=>viewer.close()
 viewer.querySelector('#prev').onclick=()=>displayPhoto(current-1)
 viewer.querySelector('#next').onclick=()=>displayPhoto(current+1)
 viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft')displayPhoto(current-1)
  if(e.key==='ArrowRight')displayPhoto(current+1)
 })
 large.ontouchstart=e=>{start=e.touches.length===1?e.touches[0].clientX:null}
 large.ontouchend=e=>{
  if(start===null)return
  const delta=e.changedTouches[0].clientX-start
  if(Math.abs(delta)>48)displayPhoto(current+(delta<0?1:-1))
  start=null
 }
}

const showcase=document.querySelector('.showcase')
if(showcase){
 const photo=showcase.querySelector('img')
 const controls=showcase.querySelector('.slide-controls')
 const slides=[{src:photo.src,alt:photo.alt},
   document.querySelector('.lane-shots img[src$="four-lanes.webp"]'),
   document.querySelector('#visit img')].filter(Boolean)
 let index=0
 function move(step){
   index=(index+step+slides.length)%slides.length
   photo.src=slides[index].src
   photo.alt=slides[index].alt
   const label=controls.querySelector('span')
   label.textContent=(index+1)+' / '+slides.length
   label.setAttribute('aria-label','Photo '+(index+1)+' of '+slides.length+'. '+photo.alt)
 }
 const [prevButton,nextButton]=controls.querySelectorAll('button')
 prevButton.onclick=()=>move(-1)
 nextButton.onclick=()=>move(1)
 controls.onkeydown=e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
     e.preventDefault()
     move(e.key==='ArrowLeft'?-1:1)
   }
 }
 move(0)
 controls.hidden=slides.length<2
}
