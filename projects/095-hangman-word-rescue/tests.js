(async()=>{const q=selector=>document.querySelector(selector),qa=selector=>[...document.querySelectorAll(selector)];
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const results=[];const assert=(condition,message)=>{results.push({passed:!!condition,message});};
const click=selector=>q(selector).click();
const fill=(selector,value)=>{q(selector).value=value;q(selector).dispatchEvent(new Event('input',{bubbles:true}));};

try{for(const letter of ['A','R','Y']){fill('#letter',letter);q('#form').requestSubmit();} assert(q('#status').textContent==='Word rescued','All distinct word letters complete the game');}catch(error){assert(false,error.message);}
const report=document.createElement("pre");report.textContent=results.map(r=>(r.passed?"PASS ":"FAIL ")+r.message).join("\n");document.body.append(report);})();