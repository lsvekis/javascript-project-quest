// Compare input against a fixed teaching sequence and report the first error.
// Do not rely on color or sound as the only signal.
const sequence=['mint','gold','mint'];let index=0,failed=false;
for(const button of document.querySelectorAll('[data-color]'))button.onclick=()=>{if(failed||index===sequence.length)return;if(button.dataset.color!==sequence[index]){failed=true;document.querySelector('#status').textContent='Mismatch: restart and try again';return;}index++;document.querySelector('#status').textContent=index===sequence.length?'Sequence complete':index+' / '+sequence.length;};
document.querySelector('#reset').onclick=()=>{index=0;failed=false;document.querySelector('#status').textContent='0 / 3';};
