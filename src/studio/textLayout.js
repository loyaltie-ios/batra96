// Shared by the editor and published JSON settings. Keep the underlying text editable.
import {targets} from './config.js';
export function textNodes(element){
 const nested=[...element.querySelectorAll(targets.map(([,selector])=>selector).join(','))];
 return [...element.querySelectorAll('h1,h2,h3,h4,p,li')].filter(node=>
  !node.closest('.studio-pattern-mount,.published-pattern-mount,.tab-content-snapshot')&&
  !node.parentElement.closest('h1,h2,h3,h4,p,li')&&
  !nested.some(target=>target.contains(node)));
}
export function applyTextLayout(element,config={}){
 const restores=[];
 const set=(node,key,value)=>{const old=node.style.getPropertyValue(key),priority=node.style.getPropertyPriority(key);node.style.setProperty(key,value,'important');restores.push(()=>old?node.style.setProperty(key,old,priority):node.style.removeProperty(key));};
 for(const side of ['Top','Right','Bottom','Left'])if(config['padding'+side]>=0)set(element,'padding-'+side.toLowerCase(),config['padding'+side]+'px');
 textNodes(element).forEach((node,i)=>{const entry=config.textBlocks?.[i];if(entry&&(entry.x||entry.y))set(node,'translate',`${entry.x}px ${entry.y}px`);});
 return ()=>restores.reverse().forEach(restore=>restore());
}
