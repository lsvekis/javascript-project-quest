// Filter a real rendered list as a learner types.
// Render user text with textContent instead of interpreting HTML.
const resources=['JavaScript arrays','CSS grid','JavaScript promises','HTML forms'];
function render(){const term=document.querySelector('#search').value.trim().toLowerCase();const matches=resources.filter(text=>text.toLowerCase().includes(term));document.querySelector('#list').replaceChildren(...matches.map(text=>{const item=document.createElement('li');item.textContent=text;return item;}));document.querySelector('#count').textContent=matches.length+' results';}
document.querySelector('#search').addEventListener('input',render);
render();
