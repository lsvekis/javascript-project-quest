// Swap a neighboring tile with a blank and detect the solved arrangement.
// Randomly permuting tiles can create an unsolvable board.
const tiles=[1,2,3,4,5,6,7,0,8];
function render(){document.querySelector('#tiles').replaceChildren(...tiles.map((value,i)=>{const button=document.createElement('button');button.textContent=value||'Blank';button.disabled=!value;button.onclick=()=>{const blank=tiles.indexOf(0),distance=Math.abs(Math.floor(i/3)-Math.floor(blank/3))+Math.abs(i%3-blank%3);if(distance!==1)return;[tiles[i],tiles[blank]]=[tiles[blank],tiles[i]];document.querySelector('#status').textContent=tiles.join(',')==='1,2,3,4,5,6,7,8,0'?'Puzzle solved':'Keep sliding';render();};return button;}));}render();
