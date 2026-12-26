// the menu marks the section being read
const menu = new Map([...document.querySelectorAll('nav a')].map((link) => [link.hash.slice(1), link]))
const reading = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting) menu.get(target.id).setAttribute('aria-current', 'true')
    else menu.get(target.id).removeAttribute('aria-current')
  }
}, { rootMargin: '-15% 0px -85%' })
for (const id of menu.keys()) reading.observe(document.getElementById(id))

// screenshots open larger on the page; without this script they are plain links to the picture
const viewer = document.getElementById('viewer')
const picture = viewer.querySelector('img')
for (const link of document.querySelectorAll('.shot')) {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    picture.src = link.href
    picture.alt = link.querySelector('img').alt
    viewer.showModal()
  })
}
viewer.addEventListener('click', (event) => { if (event.target !== picture) viewer.close() })
