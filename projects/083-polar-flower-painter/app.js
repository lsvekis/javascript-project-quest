// Convert polar coordinates into a closed petal curve.
// The visible petal count differs between odd and even factors.
const canvas=document.querySelector('#canvas');
const ctx=canvas.getContext('2d');
function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle='#f1f8f4';ctx.fillRect(0,0,480,300);
 const petals=Number(document.querySelector('#petals').value);
 ctx.strokeStyle='#145b49';ctx.lineWidth=2;ctx.beginPath();
 for(let i=0;i<=720;i++){const angle=i/720*Math.PI*2,r=110*Math.cos(petals*angle),x=240+r*Math.cos(angle),y=150+r*Math.sin(angle);if(!i)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();
 document.querySelector('#description').textContent='Rose factor '+petals;
}
document.querySelector('#draw').onclick=draw;
draw();
