// Track two revealed cards and keep matched pairs visible.
// Do not allow a third card to join an unresolved pair.
const deck=['JS','DOM','JS','DOM'],matched=new Set();let revealed=[];
function render(){document.querySelector('#cards').replaceChildren(...deck.map((value,i)=>{const button=document.createElement('button');button.textContent=matched.has(i)||revealed.includes(i)?value:'Card '+(i+1);button.disabled=matched.has(i)||revealed.includes(i)||revealed.length===2;button.onclick=()=>{revealed.push(i);if(revealed.length===2&&deck[revealed[0]]===deck[revealed[1]]){revealed.forEach(index=>matched.add(index));revealed=[];}document.querySelector('#status').textContent=matched.size===deck.length?'All pairs found':matched.size/2+' pairs found';render();};return button;}));}
document.querySelector('#hide').onclick=()=>{revealed=[];render();};render();
