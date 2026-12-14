// Use roving focus and arrow keys in a two-panel tab interface.
// All tabs should not remain in the ordinary Tab sequence.
const tabs=[...document.querySelectorAll('[role=tab]')];
function activate(index){
 tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;document.getElementById(tab.getAttribute('aria-controls')).hidden=i!==index;});
 tabs[index].focus();
}
tabs.forEach((tab,i)=>{
 tab.addEventListener('click',()=>activate(i));
 tab.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();activate(event.key==='Home'?0:event.key==='End'?tabs.length-1:(i+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length);}});
});
