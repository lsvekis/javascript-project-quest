// Test axis-aligned rectangle intersection and visualize it.
// Strict comparisons treat touching edges as no intersection.
const canvas=document.querySelector('#canvas');
const ctx=canvas.getContext('2d');
function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle='#f1f8f4';ctx.fillRect(0,0,480,300);
 const a={x:100,y:100,w:140,h:100},b={x:Number(document.querySelector('#x').value),y:140,w:80,h:80};
 const hit=a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
 ctx.fillStyle='#145b49';ctx.fillRect(a.x,a.y,a.w,a.h);ctx.fillStyle=hit?'#bf4d44':'#edb545';ctx.fillRect(b.x,b.y,b.w,b.h);
 document.querySelector('#description').textContent=hit?'Overlap detected':'No overlap';
}
document.querySelector('#draw').onclick=draw;
draw();
