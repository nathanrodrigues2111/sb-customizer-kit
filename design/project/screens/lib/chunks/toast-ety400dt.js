import{t,o,f,b}from"./toast-a9pwbjbf.js";var e=t(o(),1);function d(s=!0){let[u,a]=e.useState(s),r=e.useRef(!1),c=e.useCallback((l)=>{r.current=!0,a(!!l)},[]);return f(()=>{if(!r.current)a(!1)},[]),[c,u]}function ra(s=!0){let u=b(),[a,r]=d(s);return{id:r?u:void 0,ref:a}}
export{ra};
