// Use a controlled delay and a monotonic response measurement.
// This is a playful local measurement, not a medical or scientific reaction assessment.
let readyAt=null,timer;
document.querySelector('#start').onclick=()=>{clearTimeout(timer);readyAt=null;document.querySelector('#hit').disabled=true;document.querySelector('#hit').textContent='Wait for GO';document.querySelector('#result').textContent='Waiting…';timer=setTimeout(()=>{readyAt=performance.now();document.querySelector('#hit').disabled=false;document.querySelector('#hit').textContent='GO';},500);};
document.querySelector('#hit').onclick=()=>{if(readyAt===null)return;document.querySelector('#result').textContent=Math.round(performance.now()-readyAt)+' ms';document.querySelector('#hit').disabled=true;readyAt=null;};
