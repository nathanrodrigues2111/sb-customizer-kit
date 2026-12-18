import{a,l,p,h}from"./toast-zmkbcwf7.js";var e=a(l(),1);function c(f=!0){let[s,t]=e.useState(f),r=e.useRef(!1),u=e.useCallback((o)=>{r.current=!0,t(!!o)},[]);return p(()=>{if(!r.current)t(!1)},[]),[u,s]}function wa(f=!0){let s=h(),[t,r]=c(f);return{id:r?s:void 0,ref:t}}
export{wa};
