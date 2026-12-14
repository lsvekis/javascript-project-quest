// Give immediate feedback and prevent an answer from scoring twice.
// A score is less useful than specific feedback about the concept.
let answered=false;
for(const button of document.querySelectorAll('[data-answer]'))button.onclick=()=>{if(answered)return;answered=true;document.querySelector('#feedback').textContent=button.dataset.answer==='map'?'Correct: map returns a new array.':'Try reviewing map: push mutates the existing array.';};
document.querySelector('#reset').onclick=()=>{answered=false;document.querySelector('#feedback').textContent='Choose an answer.';};
