// Drop alternating tokens into columns and inspect winning lines.
// Find the lowest empty cell before accepting a drop.
const board=Array(9).fill('.'),lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];let turn='X',finished=false;
function render(){document.querySelector('#board').textContent=[0,3,6].map(i=>board.slice(i,i+3).join(' ')).join('\n');}
for(const button of document.querySelectorAll('[data-column]'))button.onclick=()=>{if(finished)return;const column=Number(button.dataset.column);let index=-1;for(let row=2;row>=0;row--)if(board[row*3+column]==='.') {index=row*3+column;break;}if(index<0)return;board[index]=turn;const win=lines.some(line=>line.every(i=>board[i]===turn));finished=win||board.every(x=>x!=='.');document.querySelector('#status').textContent=win?turn+' wins':finished?'Draw':(turn=turn==='X'?'O':'X')+' to play';render();};render();
