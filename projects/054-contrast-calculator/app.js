// Calculate the WCAG relative-luminance contrast ratio for two sRGB colors.
// Bound sample data before looping. This is a learning demo, not a general schema validator.
function checkBounds(value,depth=0){
 if(depth>12)throw new Error('Use at most 12 nesting levels');
 if(typeof value==='number'&&(!Number.isFinite(value)||Math.abs(value)>1000000))throw new Error('Use finite numbers within ±1,000,000');
 if(typeof value==='string'&&value.length>20000)throw new Error('Text is too long');
 if(value&&typeof value==='object'){if(Object.keys(value).length>2000)throw new Error('Use at most 2,000 entries');Object.values(value).forEach(item=>checkBounds(item,depth+1));}
}

function processInput(input){
  checkBounds(input);
  if(![input.a,input.b].every(x=>/^#[0-9a-f]{6}$/i.test(x)))throw new Error("Use two six-digit hex colors");
  function luminance(hex){const channels=hex.replace("#","").match(/../g).map(value=>parseInt(value,16)/255).map(value=>value<=0.04045?value/12.92:((value+0.055)/1.055)**2.4);return channels[0]*0.2126+channels[1]*0.7152+channels[2]*0.0722;}
  const a=luminance(input.a),b=luminance(input.b);
  return Number(((Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)).toFixed(2));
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
