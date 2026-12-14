// Open a modal with native keyboard focus containment and restore focus on close.
// Use showModal, not a CSS class that only makes a dialog look modal.
const dialog=document.querySelector('#dialog');
const opener=document.querySelector('#open');
opener.addEventListener('click',()=>dialog.showModal());
document.querySelector('#close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>opener.focus());
