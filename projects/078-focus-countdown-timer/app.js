// Use an absolute deadline so timer callbacks do not accumulate drift.
// Intervals are scheduling hints; elapsed time should come from a clock.
let timer,deadline;
function tick(){const remaining=Math.max(0,Math.ceil((deadline-performance.now())/1000));document.querySelector('#time').textContent=remaining+' seconds';if(!remaining)clearInterval(timer);}
document.querySelector('#start').onclick=()=>{const seconds=Number(document.querySelector('#seconds').value);if(seconds<1||seconds>3600)return;clearInterval(timer);deadline=performance.now()+seconds*1000;tick();timer=setInterval(tick,200);};
document.querySelector('#stop').onclick=()=>{clearInterval(timer);document.querySelector('#time').textContent='Stopped';};
