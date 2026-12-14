// Guide a learner with high/low feedback and a win state.
// A fixed seed makes teaching tests repeatable; it is disclosed to the player.
const secret=13;let won=false;
document.querySelector('#form').onsubmit=event=>{event.preventDefault();if(won)return;const guess=Number(document.querySelector('#guess').value);if(!Number.isInteger(guess)||guess<1||guess>20)return;won=guess===secret;document.querySelector('#feedback').textContent=won?'Found it!':guess<secret?'Try higher':'Try lower';};
