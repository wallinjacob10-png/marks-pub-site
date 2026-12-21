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
  large.alt=links[current].alt
  viewer.querySelector('#position').textContent=links.length===1 ? title : title+' • '+(current+1)+' / '+links.length
  viewer.querySelector('#description').textContent=large.alt
 }
 for(const gallery of document.querySelectorAll(".lane-shots, .showcase, .photos, #visit, #bar-photos")){
  const home=gallery.matches('.showcase')
  const slots=[...gallery.querySelectorAll('a[href^="photos/"]')]
  const photos=slots.map(a=>({href:a.href,alt:a.querySelector('img').alt}))
  const order=photos.slice()
  function render(i){
   const link=slots[i], img=link.querySelector('img'), photo=order[i]
   link.href=img.src=photo.href
   img.alt=photo.alt
   link.setAttribute('aria-label',(i?'Show as main photo: ':'Enlarge photo: ')+photo.alt)
  }
  slots.forEach((link,i)=>{
   if(home){
    render(i)
    link.setAttribute('role','button')
    link.addEventListener('keydown',event=>{
     if(event.key===' '){
      event.preventDefault()
      if(!event.repeat)link.click()
     }
    })
   }
   link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
    event.preventDefault()
    if(home && i){
     const previous=order[0]
     order[0]=order[i]
     order[i]=previous
     render(0)
     render(i)
     return
    }
    links=photos
    title=gallery.matches('.lane-shots')?'Bowling':gallery.matches('.photos')?'Food':gallery.id==='visit'?'Plan your visit':gallery.id==='bar-photos'?'At the bar':'Mark’s Pub'
    for(const button of viewer.querySelectorAll('#prev,#next'))button.hidden=links.length===1
    displayPhoto(photos.indexOf(order[i]))
    viewer.showModal()
   })
  })
 }
 viewer.addEventListener('click',event=>{
  if(event.target!==viewer)return
  const rect=viewer.getBoundingClientRect()
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)viewer.close()
 })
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
