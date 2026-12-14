// Build a Monday-first grid containing day numbers and leading empty cells.
// Bound sample data before looping. This is a learning demo, not a general schema validator.
function checkBounds(value,depth=0){
 if(depth>12)throw new Error('Use at most 12 nesting levels');
 if(typeof value==='number'&&(!Number.isFinite(value)||Math.abs(value)>1000000))throw new Error('Use finite numbers within ±1,000,000');
 if(typeof value==='string'&&value.length>20000)throw new Error('Text is too long');
 if(value&&typeof value==='object'){if(Object.keys(value).length>2000)throw new Error('Use at most 2,000 entries');Object.values(value).forEach(item=>checkBounds(item,depth+1));}
}

function processInput(input){
  checkBounds(input);
  if(!Number.isInteger(input.year)||input.year<1900||input.year>2100||!Number.isInteger(input.month)||input.month<1||input.month>12)throw new Error("Use year 1900–2100 and month 1–12");
  const first=new Date(Date.UTC(input.year,input.month-1,1));
  const offset=(first.getUTCDay()+6)%7,days=new Date(Date.UTC(input.year,input.month,0)).getUTCDate();
  return [...Array(offset).fill(null),...Array.from({length:days},(_,i)=>i+1)];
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
