// Build a small navigation disclosure that closes on Escape.
// Ordinary site links usually need navigation semantics, not ARIA menu roles.
const button=document.querySelector('#menu'),links=document.querySelector('#links');
function setOpen(open){button.setAttribute('aria-expanded',String(open));links.hidden=!open;}
button.addEventListener('click',()=>setOpen(links.hidden));
document.addEventListener('keydown',event=>{if(event.key==='Escape'){setOpen(false);button.focus();}});
