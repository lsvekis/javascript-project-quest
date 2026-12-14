// Turn pointer positions into grid coordinates and paint cells.
// This starter is pointer-only; the challenge is to supply an equivalent keyboard workflow.
const canvas=document.querySelector('#canvas');
const ctx=canvas.getContext('2d');
function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle='#f1f8f4';ctx.fillRect(0,0,480,300);
 const cell=20;
 canvas.onclick=event=>{const rect=canvas.getBoundingClientRect(),x=Math.floor((event.clientX-rect.left)*canvas.width/rect.width/cell)*cell,y=Math.floor((event.clientY-rect.top)*canvas.height/rect.height/cell)*cell;ctx.fillStyle='#145b49';ctx.fillRect(x,y,cell,cell);document.querySelector('#description').textContent='Painted cell '+x+', '+y;};
 document.querySelector('#clear').onclick=draw;
 document.querySelector('#description').textContent='Click canvas cells to paint. Clear drawing resets the canvas.';
}
document.querySelector('#draw').onclick=draw;
draw();
