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
