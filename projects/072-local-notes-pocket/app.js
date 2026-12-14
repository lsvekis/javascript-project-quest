// Save and restore a note with guarded browser storage.
// The isolated academy preview blocks localStorage; standalone exports can use it. Handle denial instead of crashing.
const key='quest-notes-v1';let fallback='';
function storage(action,value){try{if(action==='save')localStorage.setItem(key,value);if(action==='load')return localStorage.getItem(key)||'';if(action==='erase')localStorage.removeItem(key);}catch{if(action==='save')fallback=value;if(action==='erase')fallback='';document.querySelector('#status').textContent='Storage unavailable in this sandbox; using session memory.';if(action==='load')return fallback;}}
document.querySelector('#save').onclick=()=>{storage('save',document.querySelector('#note').value);document.querySelector('#status').textContent+=' Saved in this environment.';};
document.querySelector('#load').onclick=()=>{document.querySelector('#note').value=storage('load');};
document.querySelector('#erase').onclick=()=>{storage('erase');document.querySelector('#note').value='';};
