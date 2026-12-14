// Create a lookup table while rejecting duplicate IDs.
// Bound sample data before looping. This is a learning demo, not a general schema validator.
function checkBounds(value,depth=0){
 if(depth>12)throw new Error('Use at most 12 nesting levels');
 if(typeof value==='number'&&(!Number.isFinite(value)||Math.abs(value)>1000000))throw new Error('Use finite numbers within ±1,000,000');
 if(typeof value==='string'&&value.length>20000)throw new Error('Text is too long');
 if(value&&typeof value==='object'){if(Object.keys(value).length>2000)throw new Error('Use at most 2,000 entries');Object.values(value).forEach(item=>checkBounds(item,depth+1));}
}

function processInput(input){
  checkBounds(input);
  const entries=new Map();
  for(const row of input){if(entries.has(row.id))throw new Error("Duplicate ID: "+row.id);entries.set(row.id,row);}
  return Object.fromEntries(entries);
}

// Keep pure computation separate from the DOM controller.
function renderResult(){
  const output=document.querySelector("#output");
  try {
    const input=JSON.parse(document.querySelector("#input").value);
    output.textContent=JSON.stringify(processInput(input),null,2);
  } catch(error){ output.textContent="Check your input: "+error.message; }
}
document.querySelector("#project-form").addEventListener("submit",event=>{event.preventDefault();renderResult();});
renderResult();
