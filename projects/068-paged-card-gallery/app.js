// Keep pagination state inside valid boundaries.
// Disable boundary controls instead of allowing an empty extra page.
const items=['Canvas','DOM','Fetch','Events','State'];let page=0;const size=2;
function render(){const pages=Math.ceil(items.length/size);document.querySelector('#list').replaceChildren(...items.slice(page*size,page*size+size).map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));document.querySelector('#page').textContent=(page+1)+' / '+pages;document.querySelector('#previous').disabled=page===0;document.querySelector('#next').disabled=page===pages-1;}
document.querySelector('#next').onclick=()=>{page++;render();};
document.querySelector('#previous').onclick=()=>{page--;render();};render();
