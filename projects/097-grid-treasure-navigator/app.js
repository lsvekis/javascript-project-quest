// Move through bounded coordinates with keyboard controls and visible buttons.
// Clamp both axes before rendering state.
let x=0,y=0;
function move(dx,dy){x=Math.max(0,Math.min(2,x+dx));y=Math.max(0,Math.min(2,y+dy));document.querySelector('#position').textContent=x===2&&y===2?'Treasure found':x+', '+y;}
for(const button of document.querySelectorAll('[data-dx]'))button.onclick=()=>move(Number(button.dataset.dx),Number(button.dataset.dy));
document.addEventListener('keydown',event=>{const directions={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};if(directions[event.key]){event.preventDefault();move(...directions[event.key]);}});move(0,0);
