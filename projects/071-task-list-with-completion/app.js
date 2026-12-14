// Add tasks, toggle completion and remove individual records.
// Use stable IDs rather than array positions when items can be removed.
let nextId=1;const tasks=[];
function render(){document.querySelector('#tasks').replaceChildren(...tasks.map(task=>{const li=document.createElement('li'),check=document.createElement('input'),label=document.createElement('label'),remove=document.createElement('button');check.type='checkbox';check.checked=task.done;check.onchange=()=>{task.done=check.checked;render();};label.append(check,document.createTextNode(task.text));remove.textContent='Remove '+task.text;remove.onclick=()=>{tasks.splice(tasks.findIndex(item=>item.id===task.id),1);render();};li.append(label,remove);return li;}));}
document.querySelector('#form').onsubmit=event=>{event.preventDefault();const field=document.querySelector('#task');if(!field.value.trim())return;tasks.push({id:nextId++,text:field.value.trim(),done:false});field.value='';render();};
