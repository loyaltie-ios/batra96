import {applyTextLayout} from './textLayout.js';
import {useEffect,useState} from 'react';
import {createPortal} from 'react-dom';
import Layer from './PatternLayer.jsx';
import {targets,normalize} from './config.js';
import {backgroundFor} from './fills.js';
import {publishedCards} from './publishedCards.js';
export default function PublishedPatterns(){
 const [slots,setSlots]=useState([]);
 useEffect(()=>{const list=targets.filter(([id])=>publishedCards[id]&&(publishedCards[id].effect!=='none'||publishedCards[id].fillEnabled||publishedCards[id].textBlocks||publishedCards[id].paddingTop!==undefined)).flatMap(([id,selector])=>{const element=document.querySelector(selector);if(!element)return [];const config=normalize(publishedCards[id]),background=element.style.getPropertyValue('background'),priority=element.style.getPropertyPriority('background'),mount=document.createElement('div');mount.className='published-pattern-mount';element.classList.add('published-pattern-target');element.classList.toggle('pattern-light-text',config.foreground==='light');element.classList.toggle('pattern-dark-text',config.foreground==='dark');element.appendChild(mount);if(config.fillEnabled)element.style.setProperty('background',backgroundFor(config),'important');const restoreText=applyTextLayout(element,config);return [{id,mount,element,config,background,priority,restoreText}];});setSlots(list);return()=>list.forEach(s=>{s.restoreText();s.mount.remove();s.element.classList.remove('published-pattern-target','pattern-light-text','pattern-dark-text');if(s.background)s.element.style.setProperty('background',s.background,s.priority);else s.element.style.removeProperty('background');});},[]);
 return slots.map(s=>createPortal(<Layer config={s.config}/>,s.mount,s.id));
}
