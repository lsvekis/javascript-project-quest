// Use nested loops and deterministic coordinates to draw a pattern.
// Avoid unbounded nested loops from unchecked user dimensions.
const canvas=document.querySelector('#canvas');
const ctx=canvas.getContext('2d');
function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle='#f1f8f4';ctx.fillRect(0,0,480,300);
 const size=Number(document.querySelector('#size').value);
 for(let y=0;y<300;y+=size)for(let x=0;x<480;x+=size){ctx.fillStyle=(x/size+y/size)%2?'#145b49':'#f4b544';ctx.fillRect(x+2,y+2,size-4,size-4);}
 document.querySelector('#description').textContent='Tiles: '+size+' pixels';
}
document.querySelector('#draw').onclick=draw;
draw();
