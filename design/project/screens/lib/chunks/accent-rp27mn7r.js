import{y}from"./accent-sc1m40nr.js";import{a,l}from"./accent-rzrf1shk.js";var f=a(l(),1);function Ze(e={}){let{isReadOnly:d}=e,[t,c]=y(e.isSelected,e.defaultSelected||!1,e.onChange),[o]=f.useState(t);function i(s){if(!d)c(s)}function S(){if(!d)c(!t)}return{isSelected:t,defaultSelected:e.defaultSelected??o,setSelected:i,toggle:S}}
export{Ze};
