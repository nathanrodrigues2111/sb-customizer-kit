import{y}from"./toast-rtx1d4dz.js";import{a,l}from"./toast-ecr1d0bv.js";var f=a(l(),1);function nt(e={}){let{isReadOnly:d}=e,[t,c]=y(e.isSelected,e.defaultSelected||!1,e.onChange),[o]=f.useState(t);function i(s){if(!d)c(s)}function S(){if(!d)c(!t)}return{isSelected:t,defaultSelected:e.defaultSelected??o,setSelected:i,toggle:S}}
export{nt};
