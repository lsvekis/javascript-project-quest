// Apply turn state, line detection and a locked end state.
// Stop accepting moves after a win, even if empty cells remain.
let cells=Array(9).fill(''),turn='X',finished=false;
const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function render(){document.querySelector('#board').replaceChildren(...cells.map((value,i)=>{const button=document.createElement('button');button.textContent=value||'·';button.setAttribute('aria-label','Cell '+(i+1)+': '+(value||'empty'));button.disabled=finished||!!value;button.onclick=()=>{cells[i]=turn;const win=lines.some(line=>line.every(index=>cells[index]===turn));finished=win||cells.every(Boolean);document.querySelector('#status').textContent=win?turn+' wins':finished?'Draw':(turn=turn==='X'?'O':'X')+' to play';render();};return button;}));}
document.querySelector('#reset').onclick=()=>{cells=Array(9).fill('');turn='X';finished=false;document.querySelector('#status').textContent='X to play';render();};document.querySelector('#reset').click();
