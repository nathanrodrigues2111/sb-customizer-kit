import{a,r,c,b}from"./toast-1t2gc87q.js";var e=a(r(),1);function d(s=!0){let[u,t]=e.useState(s),f=e.useRef(!1),o=e.useCallback((l)=>{f.current=!0,t(!!l)},[]);return c(()=>{if(!f.current)t(!1)},[]),[o,u]}function ia(s=!0){let u=b(),[t,f]=d(s);return{id:f?u:void 0,ref:t}}
export{ia};
