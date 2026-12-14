// Visualize a single-browser poll and disclose its local scope.
// A browser-only poll is not a secure or shared voting system.
const votes={canvas:0,dom:0};
function render(){document.querySelector('#results').textContent='Canvas '+votes.canvas+' / DOM '+votes.dom;}
for(const button of document.querySelectorAll('[data-vote]'))button.onclick=()=>{votes[button.dataset.vote]++;render();};
document.querySelector('#reset').onclick=()=>{votes.canvas=0;votes.dom=0;render();};render();
