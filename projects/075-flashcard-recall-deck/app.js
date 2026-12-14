// Reveal an answer only after an attempt, then move through a deck.
// Passive flipping is weaker practice than predicting before revealing.
const cards=[['What is a closure?','A function with access to its lexical scope.'],['What does map return?','A new array of transformed values.']];let index=0;
function render(){document.querySelector('#question').textContent=cards[index][0];document.querySelector('#answer').textContent=cards[index][1];document.querySelector('#answer').hidden=true;}
document.querySelector('#reveal').onclick=()=>document.querySelector('#answer').hidden=false;
document.querySelector('#next').onclick=()=>{index=(index+1)%cards.length;render();};render();
