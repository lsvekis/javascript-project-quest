// Explore how control points bend a cubic Bezier curve.
// Control points influence the curve but are not generally on it.
const canvas=document.querySelector('#canvas');
const ctx=canvas.getContext('2d');
function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle='#f1f8f4';ctx.fillRect(0,0,480,300);
 const bend=Number(document.querySelector('#bend').value);
 ctx.strokeStyle='#b45d31';ctx.beginPath();ctx.moveTo(30,240);ctx.lineTo(150,bend);ctx.moveTo(450,60);ctx.lineTo(330,300-bend);ctx.stroke();
 ctx.strokeStyle='#145b49';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(30,240);ctx.bezierCurveTo(150,bend,330,300-bend,450,60);ctx.stroke();
 document.querySelector('#description').textContent='First control point: 150, '+bend;
}
document.querySelector('#draw').onclick=draw;
draw();
