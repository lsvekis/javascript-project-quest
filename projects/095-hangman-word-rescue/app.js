// Track unique guesses and reveal matching letters.
// Repeated guesses should not consume another attempt.
const secret='ARRAY',guesses=new Set();
function render(){const visible=[...secret].map(letter=>guesses.has(letter)?letter:'_').join(' '),misses=[...guesses].filter(letter=>!secret.includes(letter)).length;document.querySelector('#word').textContent=visible;document.querySelector('#status').textContent=!visible.includes('_')?'Word rescued':misses>=6?'Out of guesses':misses+' misses';}
document.querySelector('#form').onsubmit=event=>{event.preventDefault();if(['Word rescued','Out of guesses'].includes(document.querySelector('#status').textContent))return;const field=document.querySelector('#letter'),letter=field.value.toUpperCase();if(/^[A-Z]$/.test(letter))guesses.add(letter);field.value='';render();};render();
