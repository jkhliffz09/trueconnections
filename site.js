
const toggle=document.querySelector('button'),nav=document.querySelector('nav');
function menu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open)}
toggle.onclick=()=>menu(!nav.classList.contains('open'));
document.onclick=e=>{if(!toggle.contains(e.target))menu(false)};
document.onkeydown=e=>{if(e.key==='Escape') menu(false)};
document.querySelectorAll('#stories button').forEach(b=>b.onclick=()=>document.querySelectorAll('figure').forEach(f=>f.hidden=!f.hidden))
const reveal=()=>{const el=document.getElementById(location.hash.slice(1));if(el?.tagName==='DETAILS'){el.open=true; el.scrollIntoView()}}
window.addEventListener('hashchange',reveal);reveal()
if(location.protocol==='file:')document.querySelectorAll('a[href$="/"]').forEach(a=>{
 if(a.protocol==='file:')a.href+='index.html'
})
document.querySelectorAll('nav a').forEach(a=>{
 if(a.pathname===location.pathname)a.setAttribute('aria-current','page')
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
