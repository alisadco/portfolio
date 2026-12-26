// the tire rolls as the page scrolls
const wheel = document.getElementById('wheel')
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  addEventListener('scroll', () => {
    if (scrollY < innerHeight * 1.5) wheel.setAttribute('transform', `rotate(${scrollY / 12})`)
  }, { passive: true })
}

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
