// Track an expense list and calculate a remaining demo budget.
// Validate values in JavaScript even when HTML constraints exist.
let remaining=100;
document.querySelector('#form').onsubmit=event=>{event.preventDefault();const value=Number(document.querySelector('#amount').value);if(!Number.isFinite(value)||value<=0||value>remaining)return;remaining-=value;document.querySelector('#balance').textContent=remaining;const li=document.createElement('li');li.textContent=value+' credits';document.querySelector('#expenses').append(li);};
