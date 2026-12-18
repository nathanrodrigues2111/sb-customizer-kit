import{t,a,f,b}from"./toast-w04stds2.js";var e=t(a(),1);function d(u=!0){let[o,r]=e.useState(u),s=e.useRef(!1),c=e.useCallback((l)=>{s.current=!0,r(!!l)},[]);return f(()=>{if(!s.current)r(!1)},[]),[c,o]}function aa(u=!0){let o=b(),[r,s]=d(u);return{id:s?o:void 0,ref:r}}
export{aa};
