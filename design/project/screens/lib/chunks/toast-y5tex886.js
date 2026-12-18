import{y}from"./toast-v16ry25e.js";import{a,l}from"./toast-k9wggd7s.js";var f=a(l(),1);function st(e={}){let{isReadOnly:d}=e,[t,c]=y(e.isSelected,e.defaultSelected||!1,e.onChange),[o]=f.useState(t);function i(s){if(!d)c(s)}function S(){if(!d)c(!t)}return{isSelected:t,defaultSelected:e.defaultSelected??o,setSelected:i,toggle:S}}
export{st};
