(async()=>{const q=selector=>document.querySelector(selector),qa=selector=>[...document.querySelectorAll(selector)];
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const results=[];const assert=(condition,message)=>{results.push({passed:!!condition,message});};
const click=selector=>q(selector).click();
const fill=(selector,value)=>{q(selector).value=value;q(selector).dispatchEvent(new Event('input',{bubbles:true}));};

try{assert(equal(processInput({"cents": 41}),[{"coin": 25, "count": 1}, {"coin": 10, "count": 1}, {"coin": 5, "count": 1}, {"coin": 1, "count": 1}]),"Case 1: sample behavior");
assert(equal(processInput({"cents": 0}),[{"coin": 25, "count": 0}, {"coin": 10, "count": 0}, {"coin": 5, "count": 0}, {"coin": 1, "count": 0}]),"Case 2: independent boundary or alternate input");
assert(q("#output").textContent===JSON.stringify(processInput(JSON.parse(q("#input").value)),null,2),"Rendered output agrees with the actual computation");}catch(error){assert(false,error.message);}
const report=document.createElement("pre");report.textContent=results.map(r=>(r.passed?"PASS ":"FAIL ")+r.message).join("\n");document.body.append(report);})();