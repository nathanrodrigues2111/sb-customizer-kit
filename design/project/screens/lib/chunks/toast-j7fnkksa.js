function Ee(e,o){if(!e)return!1;let l=window.getComputedStyle(e),r=document.scrollingElement||document.documentElement,t=/(auto|scroll)/.test(l.overflow+l.overflowX+l.overflowY);if(e===r&&l.overflow!=="hidden")t=!0;if(t&&o)t=e.scrollHeight!==e.clientHeight||e.scrollWidth!==e.clientWidth;return t}
export{Ee};
