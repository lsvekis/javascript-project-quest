(async()=>{const q=selector=>document.querySelector(selector),qa=selector=>[...document.querySelectorAll(selector)];
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const results=[];const assert=(condition,message)=>{results.push({passed:!!condition,message});};
const click=selector=>q(selector).click();
const fill=(selector,value)=>{q(selector).value=value;q(selector).dispatchEvent(new Event('input',{bubbles:true}));};

try{const canvas=q('#canvas'),rect=canvas.getBoundingClientRect();canvas.dispatchEvent(new MouseEvent('click',{clientX:rect.left+5,clientY:rect.top+5})); assert(q('#description').textContent.includes('Painted cell'),'Pointer mapped to a cell'); click('#clear'); assert(q('#description').textContent.startsWith('Click'),'Clear resets canvas');}catch(error){assert(false,error.message);}
const report=document.createElement("pre");report.textContent=results.map(r=>(r.passed?"PASS ":"FAIL ")+r.message).join("\n");document.body.append(report);})();