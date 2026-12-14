// Create and dismiss status messages without stealing focus.
// A disappearing notice must not strand keyboard focus.
let count=0;
document.querySelector('#notify').onclick=()=>{
 const notice=document.createElement('p'),close=document.createElement('button');
 notice.append(document.createTextNode('Experiment saved '+(++count)+' '));close.textContent='Dismiss notice '+count;
 close.onclick=()=>{notice.remove();document.querySelector('#notify').focus();};notice.append(close);document.querySelector('#notices').append(notice);
 document.querySelector('#status').textContent='Experiment saved '+count;
};
