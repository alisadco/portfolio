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
