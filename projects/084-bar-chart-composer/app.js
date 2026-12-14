// Map values to bar heights with a zero-baseline scale.
// A chart without a text alternative hides its information from some learners.
const canvas=document.querySelector('#canvas');
const ctx=canvas.getContext('2d');
function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle='#f1f8f4';ctx.fillRect(0,0,480,300);
 const values=document.querySelector('#values').value.split(',').map(Number);
 if(!values.length||values.length>12||values.some(v=>!Number.isFinite(v)||v<0)){document.querySelector('#description').textContent='Use 1–12 nonnegative numbers';return;}
 const max=Math.max(1,...values),width=440/values.length;
 values.forEach((v,i)=>{const h=v/max*220;ctx.fillStyle='#145b49';ctx.fillRect(20+i*width,260-h,width-8,h);ctx.fillStyle='#173b32';ctx.fillText(String(v),20+i*width,280);});
 document.querySelector('#description').textContent='Values: '+values.join(', ');
}
document.querySelector('#draw').onclick=draw;
draw();
