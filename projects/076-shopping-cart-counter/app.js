// Derive a cart total from quantities instead of storing a second drifting total.
// Avoid independently incrementing quantity and total in different event handlers.
let quantity=0;
function render(){document.querySelector('#summary').textContent=quantity+' items / '+quantity*7+' credits';document.querySelector('#remove').disabled=quantity===0;}
document.querySelector('#add').onclick=()=>{quantity++;render();};
document.querySelector('#remove').onclick=()=>{quantity=Math.max(0,quantity-1);render();};render();
