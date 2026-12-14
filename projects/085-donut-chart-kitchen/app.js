// Accumulate arc angles proportionally to data values.
// The sum of all arc angles must equal one full turn.
const canvas=document.querySelector('#canvas');
const ctx=canvas.getContext('2d');
function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle='#f1f8f4';ctx.fillRect(0,0,480,300);
 const values=document.querySelector('#values').value.split(',').map(Number),total=values.reduce((a,b)=>a+b,0);
 if(values.length>10||values.some(v=>!Number.isFinite(v)||v<=0)){document.querySelector('#description').textContent='Use 1–10 positive numbers';return;}
 let angle=-Math.PI/2;values.forEach((value,i)=>{const next=angle+value/total*Math.PI*2;ctx.beginPath();ctx.moveTo(240,150);ctx.arc(240,150,115,angle,next);ctx.closePath();ctx.fillStyle=['#145b49','#edb545','#568dd2','#b95d77'][i%4];ctx.fill();angle=next;});ctx.beginPath();ctx.arc(240,150,60,0,Math.PI*2);ctx.fillStyle='#f1f8f4';ctx.fill();
 document.querySelector('#description').textContent='Total '+total+' / '+values.length+' segments';
}
document.querySelector('#draw').onclick=draw;
draw();
