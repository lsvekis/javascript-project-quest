// Update a theme through state and an accessible pressed button.
// A theme needs focus, disabled and error states as well as background colors.
let dark=false;const button=document.querySelector('#theme');
button.onclick=()=>{dark=!dark;button.setAttribute('aria-pressed',String(dark));button.textContent=dark?'Use light theme':'Use dark theme';document.body.style.background=dark?'#112d2a':'#f4faf7';document.body.style.color=dark?'#f5fffa':'#173b32';};
