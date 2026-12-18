import{a,r,p,b}from"./toast-pt36837f.js";var e=a(r(),1);function l(s=!0){let[u,t]=e.useState(s),f=e.useRef(!1),o=e.useCallback((c)=>{f.current=!0,t(!!c)},[]);return p(()=>{if(!f.current)t(!1)},[]),[o,u]}function oa(s=!0){let u=b(),[t,f]=l(s);return{id:f?u:void 0,ref:t}}
export{oa};
