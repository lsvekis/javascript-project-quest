// Bound sample data before looping. This is a learning demo, not a general schema validator.
function checkBounds(value,depth=0){
 if(depth>12)throw new Error('Use at most 12 nesting levels');
 if(typeof value==='number'&&(!Number.isFinite(value)||Math.abs(value)>1000000))throw new Error('Use finite numbers within ±1,000,000');
 if(typeof value==='string'&&value.length>20000)throw new Error('Text is too long');
 if(value&&typeof value==='object'){if(Object.keys(value).length>2000)throw new Error('Use at most 2,000 entries');Object.values(value).forEach(item=>checkBounds(item,depth+1));}
}
export function project001(input){checkBounds(input);
if(input.people<=0) throw new Error("People must be positive");
const total = input.bill * (1 + input.tip / 100);
return { total: Number(total.toFixed(2)), each: Number((total / input.people).toFixed(2)) };
}
export function project002(input){checkBounds(input);

const saved = input.price * input.percent / 100;
return { saved: Number(saved.toFixed(2)), payable: Number((input.price-saved).toFixed(2)) };
}
export function project003(input){checkBounds(input);

return { fahrenheit: Number((input*9/5+32).toFixed(2)), kelvin: Number((input+273.15).toFixed(2)) };
}
export function project004(input){checkBounds(input);
if(input.some(x=>x.units<=0))throw new Error("Package units must be positive");
return input.map(item => ({name:item.name, perUnit:Number((item.price/item.units).toFixed(3))})).sort((a,b)=>a.perUnit-b.perUnit);
}
export function project005(input){checkBounds(input);
if(input.monthly<=0) throw new Error("Monthly amount must be positive");
return Math.max(0, Math.ceil((input.goal-input.saved)/input.monthly));
}
export function project006(input){checkBounds(input);
if(input.servings<=0) throw new Error("Servings must be positive");
const factor = input.target/input.servings;
return input.ingredients.map(item=>({...item,quantity:item.quantity*factor}));
}
export function project007(input){checkBounds(input);
if(input.km<=0)throw new Error("Distance must be positive");
const pace=input.minutes/input.km;
return {minutes:Math.floor(pace),seconds:Math.round((pace%1)*60)};
}
export function project008(input){checkBounds(input);
if(Object.values(input).some(x=>x<=0))throw new Error("Dimensions must be positive");
const scale=Math.min(input.maxWidth/input.width,input.maxHeight/input.height);
return {width:Math.round(input.width*scale),height:Math.round(input.height*scale)};
}
export function project009(input){checkBounds(input);

const weight=input.reduce((sum,item)=>sum+item.weight,0);
if(!weight) throw new Error("Total weight must be positive");
return Number((input.reduce((sum,item)=>sum+item.score*item.weight,0)/weight).toFixed(2));
}
export function project010(input){checkBounds(input);

let remaining=input.cents;
return [25,10,5,1].map(coin=>{const count=Math.floor(remaining/coin);remaining%=coin;return {coin,count};});
}
export function project011(input){checkBounds(input);
if(input.wordsPerMinute<=0)throw new Error("Reading speed must be positive");
const words=input.text.trim().split(/\s+/).filter(Boolean).length;
return {words,minutes:Math.ceil(words/input.wordsPerMinute)};
}
export function project012(input){checkBounds(input);

return input.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
}
export function project013(input){checkBounds(input);

const words=input.toLowerCase().match(/[a-z]+/g)||[];
const counts={};
for(const word of words) counts[word]=(counts[word]||0)+1;
return Object.entries(counts).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
}
export function project014(input){checkBounds(input);

const clean=input.toLowerCase().replace(/[^a-z0-9]/g,"");
return clean === [...clean].reverse().join("");
}
export function project015(input){checkBounds(input);

return input.trim().split(/\s+/).filter(Boolean).slice(0,2).map(word=>[...word][0].toUpperCase()).join("");
}
export function project016(input){checkBounds(input);

if(input.text.length<=input.limit) return input.text;
const part=input.text.slice(0,input.limit);
const boundary=part.lastIndexOf(" ");
return (boundary>0?part.slice(0,boundary):part).trimEnd()+"…";
}
export function project017(input){checkBounds(input);

return [...new Set(input.split(/\r?\n/).map(line=>line.trim()).filter(Boolean))].join("\n");
}
export function project018(input){checkBounds(input);

if(!input.find) throw new Error("Search text cannot be empty");
return input.text.split(input.find).join(input.replace);
}
export function project019(input){checkBounds(input);

const groups=new Map();
for(const word of input){const key=[...word.toLowerCase()].sort().join("");if(!groups.has(key)) groups.set(key,[]);groups.get(key).push(word);}
return [...groups.values()];
}
export function project020(input){checkBounds(input);

const entities={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;", "\'":"&#39;"};
return input.replace(/[&<>"']/g,char=>entities[char]);
}
export function project021(input){checkBounds(input);

return [...new Set(input)];
}
export function project022(input){checkBounds(input);

if(!Number.isInteger(input.size)||input.size<1) throw new Error("Size must be a positive integer");
const chunks=[];
for(let i=0;i<input.items.length;i+=input.size) chunks.push(input.items.slice(i,i+input.size));
return chunks;
}
export function project023(input){checkBounds(input);
if(!Number.isInteger(input.window)||input.window<1||input.window>2000)throw new Error("Use window size 1–2000");
const out=[];
for(let i=input.window-1;i<input.values.length;i++){const part=input.values.slice(i-input.window+1,i+1);out.push(part.reduce((a,b)=>a+b,0)/input.window);}
return out;
}
export function project024(input){checkBounds(input);

return [...input].sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name)).map((item,i)=>({...item,rank:i+1}));
}
export function project025(input){checkBounds(input);

const a=new Set(input.a),b=new Set(input.b);
return {shared:[...a].filter(x=>b.has(x)),onlyA:[...a].filter(x=>!b.has(x)),onlyB:[...b].filter(x=>!a.has(x))};
}
export function project026(input){checkBounds(input);

if(!input.length) return null;
const sorted=[...input].sort((a,b)=>a-b),middle=Math.floor(sorted.length/2);
return {count:sorted.length,min:sorted[0],max:sorted.at(-1),mean:input.reduce((a,b)=>a+b,0)/input.length,median:sorted.length%2?sorted[middle]:(sorted[middle-1]+sorted[middle])/2};
}
export function project027(input){checkBounds(input);

const runs=[];
for(const char of input){const last=runs.at(-1);if(last&&last[0]===char)last[1]++;else runs.push([char,1]);}
return runs;
}
export function project028(input){checkBounds(input);

let low=0,high=input.items.length-1;
while(low<=high){const mid=Math.floor((low+high)/2);if(input.items[mid]===input.target)return mid;if(input.items[mid]<input.target)low=mid+1;else high=mid-1;}
return -1;
}
export function project029(input){checkBounds(input);

const sorted=input.map(pair=>[...pair]).sort((a,b)=>a[0]-b[0]),out=[];
for(const range of sorted){const last=out.at(-1);if(last&&range[0]<=last[1])last[1]=Math.max(last[1],range[1]);else out.push(range);}
return out;
}
export function project030(input){checkBounds(input);

const out=[];
function visit(value){if(Array.isArray(value))value.forEach(visit);else out.push(value);}
visit(input);
return out;
}
export function project031(input){checkBounds(input);

const totals=new Map();
for(const item of input)totals.set(item.category,(totals.get(item.category)||0)+item.amount);
return Object.fromEntries(totals);
}
export function project032(input){checkBounds(input);

return input.filter(item=>item.stock<=item.minimum).map(item=>({name:item.name,order:Math.max(0,item.target-item.stock)}));
}
export function project033(input){checkBounds(input);

const entries=new Map();
for(const row of input){if(entries.has(row.id))throw new Error("Duplicate ID: "+row.id);entries.set(row.id,row);}
return Object.fromEntries(entries);
}
export function project034(input){checkBounds(input);

return input.rows.map(row=>Object.fromEntries(input.fields.filter(key=>Object.hasOwn(row,key)).map(key=>[key,row[key]])));
}
export function project035(input){checkBounds(input);

const keys=[...new Set([...Object.keys(input.before),...Object.keys(input.after)])];
return keys.filter(key=>JSON.stringify(input.before[key])!==JSON.stringify(input.after[key])).map(key=>({key,before:Object.hasOwn(input.before,key)?input.before[key]:null,after:Object.hasOwn(input.after,key)?input.after[key]:null}));
}
export function project036(input){checkBounds(input);

const params=new URLSearchParams(input),result={};
for(const key of new Set(params.keys()))Object.defineProperty(result,key,{value:params.getAll(key),enumerable:true});
return result;
}
export function project037(input){checkBounds(input);

let value=input.data;
for(const key of input.path){if(value===null||typeof value!=="object"||!Object.hasOwn(value,key))return input.fallback;value=value[key];}
return value;
}
export function project038(input){checkBounds(input);

const quote=value=>'"'+String(value??"").replaceAll('"','""')+'"';
return [input.fields,...input.rows.map(row=>input.fields.map(key=>row[key]))].map(row=>row.map(quote).join(",")).join("\r\n");
}
export function project039(input){checkBounds(input);
if(input.width<=0)throw new Error("Bin width must be positive");
const bins=new Map();
for(const value of input.values){const start=Math.floor(value/input.width)*input.width;bins.set(start,(bins.get(start)||0)+1);}
return [...bins].sort((a,b)=>a[0]-b[0]).map(([start,count])=>({start,end:start+input.width,count}));
}
export function project040(input){checkBounds(input);

const done=new Set(),active=new Set(),out=[];
function visit(id){if(active.has(id))throw new Error("Dependency cycle");if(done.has(id))return;if(!Object.hasOwn(input,id))throw new Error("Unknown dependency: "+id);active.add(id);input[id].forEach(visit);active.delete(id);done.add(id);out.push(id);}
Object.keys(input).forEach(visit);
return out;
}
export function project041(input){checkBounds(input);
for(const value of [input.start,input.end]){if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<"1900-01-01"||value>"2100-12-31"||new Date(value+"T00:00:00Z").toISOString().slice(0,10)!==value)throw new Error("Use a valid date from 1900–2100");}
const start=Date.parse(input.start+"T00:00:00Z"),end=Date.parse(input.end+"T00:00:00Z");
return (end-start)/86400000;
}
export function project042(input){checkBounds(input);
for(const value of [input.start,input.end]){if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<"1900-01-01"||value>"2100-12-31"||new Date(value+"T00:00:00Z").toISOString().slice(0,10)!==value)throw new Error("Use a valid date from 1900–2100");}
let count=0;
for(let date=new Date(input.start+"T00:00:00Z");date<new Date(input.end+"T00:00:00Z");date.setUTCDate(date.getUTCDate()+1)){if(date.getUTCDay()!==0&&date.getUTCDay()!==6)count++;}
return count;
}
export function project043(input){checkBounds(input);
if(!Number.isInteger(input.year)||input.year<1900||input.year>2100||!Number.isInteger(input.month)||input.month<1||input.month>12)throw new Error("Use year 1900–2100 and month 1–12");
const first=new Date(Date.UTC(input.year,input.month-1,1));
const offset=(first.getUTCDay()+6)%7,days=new Date(Date.UTC(input.year,input.month,0)).getUTCDate();
return [...Array(offset).fill(null),...Array.from({length:days},(_,i)=>i+1)];
}
export function project044(input){checkBounds(input);
if(!Number.isInteger(input)||input<0)throw new Error("Use a nonnegative integer");
return [Math.floor(input/3600),Math.floor(input%3600/60),input%60].map(value=>String(value).padStart(2,"0")).join(":");
}
export function project045(input){checkBounds(input);
for(const value of [input]){if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<"1900-01-01"||value>"2100-12-31"||new Date(value+"T00:00:00Z").toISOString().slice(0,10)!==value)throw new Error("Use a valid date from 1900–2100");}
const date=new Date(input+"T00:00:00Z");
date.setUTCDate(date.getUTCDate()-(date.getUTCDay()+6)%7);
return date.toISOString().slice(0,10);
}
export function project046(input){checkBounds(input);

const start=Math.max(input.a[0],input.b[0]),end=Math.min(input.a[1],input.b[1]);
return start<end?{start,end}:null;
}
export function project047(input){checkBounds(input);

const minutes=Math.max(0,Math.floor((Date.parse(input.target)-Date.parse(input.now))/60000));
return {days:Math.floor(minutes/1440),hours:Math.floor(minutes%1440/60),minutes:minutes%60};
}
export function project048(input){checkBounds(input);

return input.zones.map(zone=>({zone,hour:new Intl.DateTimeFormat("en-GB",{timeZone:zone,hour:"2-digit",hourCycle:"h23"}).format(new Date(input.instant))}));
}
export function project049(input){checkBounds(input);
for(const value of input){if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<"1900-01-01"||value>"2100-12-31"||new Date(value+"T00:00:00Z").toISOString().slice(0,10)!==value)throw new Error("Use a valid date from 1900–2100");}
const days=[...new Set(input.map(value=>Date.parse(value+"T00:00:00Z")/86400000))].sort((a,b)=>a-b);
let best=0,run=0,previous;
for(const day of days){run=day===previous+1?run+1:1;best=Math.max(best,run);previous=day;}
return best;
}
export function project050(input){checkBounds(input);

return [...input].sort((a,b)=>Date.parse(a.at)-Date.parse(b.at));
}
export function project051(input){checkBounds(input);

const url=new URL(input);
return {protocol:url.protocol,host:url.host,path:url.pathname,query:url.search,fragment:url.hash};
}
export function project052(input){checkBounds(input);

const url=new URL(input.url);
for(const [key,value] of Object.entries(input.campaign))if(value)url.searchParams.set("utm_"+key,value);
return url.href;
}
export function project053(input){checkBounds(input);

const hex=input.replace(/^#/,"");
if(!/^[0-9a-f]{6}$/i.test(hex))throw new Error("Use six hexadecimal digits");
return {r:parseInt(hex.slice(0,2),16),g:parseInt(hex.slice(2,4),16),b:parseInt(hex.slice(4,6),16)};
}
export function project054(input){checkBounds(input);
if(![input.a,input.b].every(x=>/^#[0-9a-f]{6}$/i.test(x)))throw new Error("Use two six-digit hex colors");
function luminance(hex){const channels=hex.replace("#","").match(/../g).map(value=>parseInt(value,16)/255).map(value=>value<=0.04045?value/12.92:((value+0.055)/1.055)**2.4);return channels[0]*0.2126+channels[1]*0.7152+channels[2]*0.0722;}
const a=luminance(input.a),b=luminance(input.b);
return Number(((Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)).toFixed(2));
}
export function project055(input){checkBounds(input);
if(input.to<=input.from||input.max<input.min)throw new Error("Upper bounds must exceed lower bounds");
const progress=(input.viewport-input.from)/(input.to-input.from);
return Number(Math.min(input.max,Math.max(input.min,input.min+(input.max-input.min)*progress)).toFixed(2));
}
export function project056(input){checkBounds(input);
if(!Number.isInteger(input)||input<0)throw new Error("Use a nonnegative integer");
if(input===0)return "0 B";
const index=Math.min(4,Math.floor(Math.log(input)/Math.log(1024)));
return Number((input/1024**index).toFixed(2))+" "+["B","KiB","MiB","GiB","TiB"][index];
}
export function project057(input){checkBounds(input);
if(!Number.isInteger(input.size)||input.size<1)throw new Error("Page size must be a positive integer");
const pages=Math.max(1,Math.ceil(input.items.length/input.size));
const page=Math.min(pages,Math.max(1,input.page));
return {page,pages,items:input.items.slice((page-1)*input.size,page*input.size)};
}
export function project058(input){checkBounds(input);

const terms=[...new Set(input.query.toLowerCase().split(/\s+/).filter(Boolean))];
return input.documents.map(doc=>({...doc,score:terms.filter(term=>doc.text.toLowerCase().includes(term)).length})).filter(doc=>doc.score>0).sort((a,b)=>b.score-a.score);
}
export function project059(input){checkBounds(input);
if(!Number.isInteger(input.attempts)||input.attempts<0||input.attempts>1000)throw new Error("Use 0–1000 attempts");
return Array.from({length:input.attempts},(_,index)=>Math.min(input.cap,input.base*2**index));
}
export function project060(input){checkBounds(input);

const errors={};
if(!input.name.trim())errors.name="Enter your name";
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email))errors.email="Enter a plausible email";
if(!input.agree)errors.agree="Consent is required for this demo";
return {valid:Object.keys(errors).length===0,errors};
}
