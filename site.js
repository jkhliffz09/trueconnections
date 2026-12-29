const nav = document.querySelector('#menu')
const toggle = document.querySelector('[aria-controls="menu"]')
const compact = matchMedia('(max-width: 1100px)')

// Keep the static About link available when scripting is off.
const overview = nav.querySelector('a[href$="about/"]')
const about = document.createElement('div')
about.className = 'about-nav'
about.innerHTML = `
  <button type="button" aria-expanded="false" aria-controls="about-links">
    About us <svg aria-hidden="true" viewBox="0 0 16 16"><path d="m3 6 5 5 5-5"/></svg>
  </button>
  <div id="about-links" hidden></div>`
overview.replaceWith(about)
const disclosure = about.querySelector('button')
const links = about.querySelector('#about-links')
overview.textContent = 'About True Connections'
links.append(overview)
for (const [label, path] of [['Meet the Founder', 'founder/'], ['Meet the Team', 'meet-the-team/']]) {
  const link = document.createElement('a')
  link.href = new URL('../' + path, overview.href)
  link.textContent = label
  links.append(link)
}

let openedByHover = false
function setAbout(open, hover = false) {
  openedByHover = open && hover
  links.hidden = !open
  disclosure.setAttribute('aria-expanded', String(open))
}
function menu(open) {
  nav.classList.toggle('open', open)
  toggle.setAttribute('aria-expanded', String(open))
  if (!open) setAbout(false)
}
toggle.addEventListener('click', () => {
  const open = !nav.classList.contains('open')
  menu(open)
  if (open) nav.querySelector('a').focus({preventScroll:true})
})
compact.addEventListener('change', () => menu(false))
about.addEventListener('pointerenter', event => {
  if (!compact.matches && event.pointerType === 'mouse' && links.hidden) setAbout(true, true)
})
about.addEventListener('pointerleave', () => {
  if (!compact.matches && !about.contains(document.activeElement)) setAbout(false)
})
disclosure.addEventListener('click', () => {
  // A click following mouse entry should keep the newly revealed links open.
  setAbout(links.hidden || openedByHover)
})
about.addEventListener('keydown', event => {
  const items = [...links.children]
  const index = items.indexOf(event.target)
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    setAbout(true)
    const next = event.key === 'ArrowDown' ? index + 1 : index <= 0 ? items.length - 1 : index - 1
    items[next % items.length].focus()
  }
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  if (!links.hidden) {
    setAbout(false)
    disclosure.focus()
  } else if (nav.classList.contains('open')) {
    menu(false)
    toggle.focus()
  }
})
document.addEventListener('focusin', event => {
  if (!about.contains(event.target)) setAbout(false)
  if (!nav.contains(event.target) && !toggle.contains(event.target)) menu(false)
})
document.addEventListener('click', event => {
  if (toggle.contains(event.target) || disclosure.contains(event.target)) return
  if (!nav.contains(event.target) || event.target.closest('a')) menu(false)
  else if (!about.contains(event.target)) setAbout(false)
})

const quotes = document.querySelector('#quotes')
if (quotes) {
  const slides = [...quotes.querySelectorAll('figure')]
  const control = document.querySelector('#rotation')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let index = 0
  let playing = !reduced.matches
  let timer

  function move(step) {
    slides[index].hidden = true
    index = (index + step + slides.length) % slides.length
    slides[index].hidden = false
  }
  function schedule() {
    clearInterval(timer)
    if (playing && !document.hidden) timer = setInterval(() => move(1), 8500)
    const action = playing ? 'Pause' : 'Play'
    control.textContent = action
    control.setAttribute('aria-label', action + ' testimonials')
    quotes.setAttribute('aria-live', playing ? 'off' : 'polite')
  }
  function manual(step) {
    move(step)
    schedule()
  }
  control.previousElementSibling.onclick = () => manual(-1)
  control.nextElementSibling.onclick = () => manual(1)
  control.onclick = () => {
    playing = !playing
    schedule()
  }
  reduced.addEventListener('change', () => {
    if (reduced.matches) playing = false
    schedule()
  })
  document.addEventListener('visibilitychange', schedule)
  schedule()
}

// Keep existing direct links to individual programs working.
function revealProgram() {
  const program = document.getElementById(location.hash.slice(1))
  if (program?.matches('#programs details')) {
    program.open = true
    program.scrollIntoView({block: 'center'})
  }
}
window.addEventListener('hashchange', revealProgram)
revealProgram()
if(location.protocol==='file:')document.querySelectorAll('a[href$="/"]').forEach(a=>{
 if(a.protocol==='file:')a.href+='index.html'
})
// Match both GitHub Pages directory URLs and local index.html previews.
const pagePath = path => path.replace(/index\.html$/, '').replace(/\/$/, '')
const currentPath = pagePath(location.pathname)
const sectionParents = {
  'support-coordination': 'our-services',
  'behaviour-support-consultant': 'our-services',
  contact: 'contact-us'
}
const section = sectionParents[currentPath.split('/').pop()]
const navLinks = [...nav.querySelectorAll('a:not(.btn)')]
const currentPage = navLinks.find(link => pagePath(link.pathname) === currentPath)
if (currentPage) {
  currentPage.setAttribute('aria-current', 'page')
} else if (section) {
  const parent = navLinks.find(link => pagePath(link.pathname).endsWith('/' + section))
  parent?.setAttribute('aria-current', 'location')
}
const email=document.querySelector('#email')
if(email){
 // The target already exists. Refocus it even on repeat visits to the same hash.
 function focusEnquiry() {
   // Native hash navigation may have already moved focus into a field.
   if (email.contains(document.activeElement) && email !== document.activeElement) return
   const header = document.querySelector('header')
   const fixed = ['sticky', 'fixed'].includes(getComputedStyle(header).position)
   email.style.scrollMarginTop = (fixed ? header.offsetHeight + 20 : 20) + 'px'
   if (!email.contains(document.activeElement)) email.focus({preventScroll: true})
   email.scrollIntoView({block: 'start'})
 }
 document.querySelectorAll('a[href="#email"]').forEach(link => {
   link.addEventListener('click', event => {
     if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
     if (location.hash === '#email') {
       event.preventDefault()
       focusEnquiry()
     }
   })
 })
 window.addEventListener('hashchange', () => {
   if (location.hash === '#email') focusEnquiry()
 })
 if (location.hash === '#email') focusEnquiry()
 email.onsubmit=e=>{
  e.preventDefault()
  const body=Array.from(new FormData(email),([name,value])=>name+': '+value).join('\n')
  location.href='mailto:support@trueconnections.com.au?subject=Website%20enquiry&body='+encodeURIComponent(body)
 }
 email.querySelector('button').disabled=false
}
const sheet=document.querySelector('#worksheet')
if(sheet){
 sheet.onreset=e=>{if(!confirm('Clear all entries in this worksheet?'))e.preventDefault()}
 sheet.onsubmit=e=>{
  e.preventDefault()
  window.print()
 }
 sheet.querySelector('.btn').disabled=false
 window.addEventListener('beforeprint',()=>{
  sheet.querySelectorAll('input:not([type=radio],[type=checkbox]),textarea,select').forEach(field=>{
   const output=document.createElement('span')
   output.className='printValue'
   output.textContent=field.value||'—'
   field.after(output)
  })
 })
 window.addEventListener('afterprint',()=>sheet.querySelectorAll('.printValue').forEach(n=>n.remove()))
}
