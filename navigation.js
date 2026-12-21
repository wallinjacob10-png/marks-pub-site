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
 let links, title
 const large=viewer.querySelector('#large')
 let current=0, start=null
 function displayPhoto(i){
  current=(i+links.length)%links.length
  large.src=links[current].href
  large.alt=links[current].querySelector('img').alt
  viewer.querySelector('#position').textContent=title+' • '+(current+1)+' / '+links.length
  viewer.querySelector('#description').textContent=large.alt
 }
 for(const gallery of document.querySelectorAll(".lane-shots, .showcase")){
 const group=[...gallery.querySelectorAll("a")]
 group.forEach((link,i)=>link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  event.preventDefault()
  links=group
  title=gallery.matches(".showcase")?"Mark’s Pub":"Bowling"
  displayPhoto(i)
  viewer.showModal()
 }))
 }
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
