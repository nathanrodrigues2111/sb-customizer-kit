import{a,o,p,b}from"./toast-5hbgkpcm.js";var e=a(o(),1);function l(f=!0){let[s,t]=e.useState(f),r=e.useRef(!1),u=e.useCallback((c)=>{r.current=!0,t(!!c)},[]);return p(()=>{if(!r.current)t(!1)},[]),[u,s]}function na(f=!0){let s=b(),[t,r]=l(f);return{id:r?s:void 0,ref:t}}
export{na};
