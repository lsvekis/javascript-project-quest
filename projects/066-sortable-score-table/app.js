// Sort rows numerically and expose the active sort direction.
// Sorting score strings as text produces the wrong order for 100 and 95.
const rows=[{name:'Ada',score:82},{name:'Sam',score:95},{name:'Lee',score:70}];
let ascending=true;
function render(){document.querySelector('#rows').replaceChildren(...rows.map(item=>{const row=document.createElement('tr');for(const value of [item.name,item.score]){const cell=document.createElement('td');cell.textContent=value;row.append(cell);}return row;}));}
document.querySelector('#sort').addEventListener('click',()=>{rows.sort((a,b)=>ascending?a.score-b.score:b.score-a.score);document.querySelector('#heading').setAttribute('aria-sort',ascending?'ascending':'descending');ascending=!ascending;render();});
render();
