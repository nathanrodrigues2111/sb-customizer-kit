import{b}from"./toast-w04stds2.js";function xe(r,a){let{id:i,"aria-label":l,"aria-labelledby":e}=r;if(i=b(i),e&&l)e=[...new Set([i,...e.trim().split(/\s+/)])].join(" ");else if(e)e=e.trim().split(/\s+/).join(" ");if(!l&&!e&&a)l=a;return{id:i,"aria-label":l,"aria-labelledby":e}}
export{xe};
