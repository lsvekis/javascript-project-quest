// Create a canvas gradient from explicit color stops.
// Canvas drawing instructions do not become DOM nodes.
const canvas=document.querySelector('#canvas');
const ctx=canvas.getContext('2d');
function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle='#f1f8f4';ctx.fillRect(0,0,480,300);
 const color=document.querySelector('#color').value;
 const gradient=ctx.createLinearGradient(20,20,460,280);gradient.addColorStop(0,'#145b49');gradient.addColorStop(1,color);ctx.fillStyle=gradient;ctx.fillRect(20,20,440,260);
 document.querySelector('#description').textContent='Gradient from #145b49 to '+color;
}
document.querySelector('#draw').onclick=draw;
draw();
