// Position a ring of particles using angular spacing.
// A snapshot needs no animation loop; avoid scheduling work when nothing moves.
const canvas=document.querySelector('#canvas');
const ctx=canvas.getContext('2d');
function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle='#f1f8f4';ctx.fillRect(0,0,480,300);
 const count=Number(document.querySelector('#count').value);
 for(let i=0;i<count;i++){const angle=i/count*Math.PI*2;ctx.beginPath();ctx.arc(240+110*Math.cos(angle),150+110*Math.sin(angle),6,0,Math.PI*2);ctx.fillStyle='#145b49';ctx.fill();}
 document.querySelector('#description').textContent=count+' equally spaced particles';
}
document.querySelector('#draw').onclick=draw;
draw();
