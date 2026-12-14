// Count Monday-to-Friday dates in a half-open date range.
// Bound sample data before looping. This is a learning demo, not a general schema validator.
function checkBounds(value,depth=0){
 if(depth>12)throw new Error('Use at most 12 nesting levels');
 if(typeof value==='number'&&(!Number.isFinite(value)||Math.abs(value)>1000000))throw new Error('Use finite numbers within ±1,000,000');
 if(typeof value==='string'&&value.length>20000)throw new Error('Text is too long');
 if(value&&typeof value==='object'){if(Object.keys(value).length>2000)throw new Error('Use at most 2,000 entries');Object.values(value).forEach(item=>checkBounds(item,depth+1));}
}

function processInput(input){
  checkBounds(input);
  for(const value of [input.start,input.end]){if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<"1900-01-01"||value>"2100-12-31"||new Date(value+"T00:00:00Z").toISOString().slice(0,10)!==value)throw new Error("Use a valid date from 1900–2100");}
  let count=0;
  for(let date=new Date(input.start+"T00:00:00Z");date<new Date(input.end+"T00:00:00Z");date.setUTCDate(date.getUTCDate()+1)){if(date.getUTCDay()!==0&&date.getUTCDay()!==6)count++;}
  return count;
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
