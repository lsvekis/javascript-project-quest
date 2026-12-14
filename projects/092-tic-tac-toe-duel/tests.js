(async()=>{const q=selector=>document.querySelector(selector),qa=selector=>[...document.querySelectorAll(selector)];
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const results=[];const assert=(condition,message)=>{results.push({passed:!!condition,message});};
const click=selector=>q(selector).click();
const fill=(selector,value)=>{q(selector).value=value;q(selector).dispatchEvent(new Event('input',{bubbles:true}));};

try{for(const index of [0,3,1,4,2])qa('#board button')[index].click(); assert(q('#status').textContent==='X wins','Row win detected'); assert(qa('#board button').every(b=>b.disabled),'Board locked after win'); click('#reset'); assert(qa('#board button').every(b=>!b.disabled),'New game resets cells');}catch(error){assert(false,error.message);}
const report=document.createElement("pre");report.textContent=results.map(r=>(r.passed?"PASS ":"FAIL ")+r.message).join("\n");document.body.append(report);})();