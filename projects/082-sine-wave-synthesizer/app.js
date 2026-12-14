// Sample a mathematical function into a canvas polyline.
// Math.sin expects radians, not degrees.
const canvas=document.querySelector('#canvas');
const ctx=canvas.getContext('2d');
function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle='#f1f8f4';ctx.fillRect(0,0,480,300);
 const frequency=Number(document.querySelector('#frequency').value);
 ctx.strokeStyle='#145b49';ctx.lineWidth=3;ctx.beginPath();
 for(let x=0;x<480;x++){const y=150+90*Math.sin(x/480*Math.PI*2*frequency);if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();
 document.querySelector('#description').textContent=frequency+' cycles across the canvas';
}
document.querySelector('#draw').onclick=draw;
draw();
