 
let mx = 50
let my = 50
let rafId = null
let lx = Math.round(window.innerWidth / 2)
let ly = Math.round(window.innerHeight / 2)
function applyCursor() {
  document.documentElement.style.setProperty('--mx', mx + '%')
  document.documentElement.style.setProperty('--my', my + '%')
  document.documentElement.style.setProperty('--lx', lx + 'px')
  document.documentElement.style.setProperty('--ly', ly + 'px')
  rafId = null
}
window.addEventListener('pointermove', (e) => {
  mx = Math.round((e.clientX / window.innerWidth) * 100)
  my = Math.round((e.clientY / window.innerHeight) * 100)
  lx = e.clientX
  ly = e.clientY
  if (!rafId) rafId = requestAnimationFrame(applyCursor)
})

 

const form = document.querySelector('.contact-form')
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const data = new FormData(form)
    const name = data.get('name')
    const email = data.get('email')
    const message = data.get('message')
    const payload = { name, email, message }
    console.log(payload)
    form.reset()
    const btn = form.querySelector('button[type="submit"]')
    if (btn) {
      const original = btn.textContent
      btn.textContent = 'Sent'
      btn.disabled = true
      setTimeout(() => {
        btn.textContent = original
        btn.disabled = false
      }, 1200)
    }
  })
}
