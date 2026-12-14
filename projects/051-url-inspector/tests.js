(async()=>{const q=selector=>document.querySelector(selector),qa=selector=>[...document.querySelectorAll(selector)];
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const results=[];const assert=(condition,message)=>{results.push({passed:!!condition,message});};
const click=selector=>q(selector).click();
const fill=(selector,value)=>{q(selector).value=value;q(selector).dispatchEvent(new Event('input',{bubbles:true}));};

try{assert(equal(processInput("https://example.com/a?q=js#demo"),{"protocol": "https:", "host": "example.com", "path": "/a", "query": "?q=js", "fragment": "#demo"}),"Case 1: sample behavior");
assert(equal(processInput("https://example.com"),{"protocol": "https:", "host": "example.com", "path": "/", "query": "", "fragment": ""}),"Case 2: independent boundary or alternate input");
assert(q("#output").textContent===JSON.stringify(processInput(JSON.parse(q("#input").value)),null,2),"Rendered output agrees with the actual computation");}catch(error){assert(false,error.message);}
const report=document.createElement("pre");report.textContent=results.map(r=>(r.passed?"PASS ":"FAIL ")+r.message).join("\n");document.body.append(report);})();