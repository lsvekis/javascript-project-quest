// Model undo and redo as a history with a movable cursor.
// A new edit after undo must discard the abandoned redo branch.
let history=[0],cursor=0;
function render(){document.querySelector('#value').textContent=history[cursor];document.querySelector('#undo').disabled=cursor===0;document.querySelector('#redo').disabled=cursor===history.length-1;}
document.querySelector('#add').onclick=()=>{history=history.slice(0,cursor+1);history.push(history[cursor]+1);cursor++;render();};
document.querySelector('#undo').onclick=()=>{if(cursor>0)cursor--;render();};
document.querySelector('#redo').onclick=()=>{if(cursor<history.length-1)cursor++;render();};render();
