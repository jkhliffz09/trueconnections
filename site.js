
const toggle=document.querySelector('button'),nav=document.querySelector('nav');
function menu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open)}
toggle.onclick=()=>menu(!nav.classList.contains('open'));
document.onclick=e=>{if(!toggle.contains(e.target))menu(false)};
document.onkeydown=e=>{if(e.key==='Escape') menu(false)};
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
  'meet-the-team': 'about',
  founder: 'about',
  contact: 'contact-us'
}
const section = sectionParents[currentPath.split('/').pop()]
nav.querySelectorAll('a:not(.btn)').forEach(link => {
  const path = pagePath(link.pathname)
  if (path === currentPath) link.setAttribute('aria-current', 'page')
  else if (section && path.endsWith('/' + section)) link.setAttribute('aria-current', 'location')
})
const email=document.querySelector('#email')
if(email){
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
