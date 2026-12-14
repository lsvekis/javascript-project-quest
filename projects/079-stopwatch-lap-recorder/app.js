// Measure elapsed time with a monotonic clock and record lap snapshots.
// Date.now can jump when the system clock changes; performance.now is monotonic.
let started=null,timer;
function elapsed(){return started===null?0:(performance.now()-started)/1000;}
document.querySelector('#start').onclick=()=>{if(started!==null)return;started=performance.now();timer=setInterval(()=>document.querySelector('#time').textContent=elapsed().toFixed(2),50);};
document.querySelector('#lap').onclick=()=>{if(started===null)return;const li=document.createElement('li');li.textContent=elapsed().toFixed(2)+' seconds';document.querySelector('#laps').append(li);};
document.querySelector('#reset').onclick=()=>{clearInterval(timer);started=null;document.querySelector('#laps').replaceChildren();document.querySelector('#time').textContent='0.00';};
