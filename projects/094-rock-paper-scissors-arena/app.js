// Encode a cyclic win relation against a disclosed deterministic opponent sequence.
// Explicit relationships are easier to audit than deeply nested conditionals.
const moves=['rock','paper','scissors'],beats={rock:'scissors',paper:'rock',scissors:'paper'};let round=0;
for(const button of document.querySelectorAll('[data-move]'))button.onclick=()=>{const player=button.dataset.move,opponent=moves[round++%moves.length];const result=player===opponent?'Draw':beats[player]===opponent?'You win':'Opponent wins';document.querySelector('#result').textContent=result+' / opponent: '+opponent;};
