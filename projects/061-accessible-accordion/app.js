// Reveal a section with a real button and synchronized expanded state.
// Changing aria-expanded alone does not hide or reveal content.
const toggle=document.querySelector('#toggle');
const panel=document.querySelector('#panel');
toggle.addEventListener('click',()=>{
  const open=toggle.getAttribute('aria-expanded')==='true';
  toggle.setAttribute('aria-expanded',String(!open));
  panel.hidden=open;
});
