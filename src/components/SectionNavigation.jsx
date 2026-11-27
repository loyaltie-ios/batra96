import {useEffect,useRef,useState} from 'react';
import './section-navigation.css';
const sections=[['work','Кейсы'],['research','Подход'],['renders','Визуал'],['process','Как работаем'],['screencasts','Скринкаст'],['pricing','Стоимость'],['contact','Контакты']];
export default function SectionNavigation(){
 const ref=useRef(null),[open,setOpen]=useState(false);
 useEffect(()=>{
  const nav=ref.current,links=[...nav.querySelectorAll('.section-navigation-link')];let frame=0,points=[],active=-1;
  const measure=()=>{active=-1;points=links.map(link=>{const el=document.getElementById(link.hash.slice(1));link.hidden=!(el&&el.getClientRects().length);return !link.hidden?{link,top:el.getBoundingClientRect().top+scrollY}:null;}).filter(Boolean);update();};
  const update=()=>{frame=0;if(!points.length)return;const position=scrollY+innerHeight*.28;let current=0;for(let i=0;i<points.length;i++)if(points[i].top<=position)current=i;
   const next=points[current+1],fraction=next?Math.min(1,Math.max(0,(position-points[current].top)/(next.top-points[current].top))):0,progress=current+fraction;
   for(let i=0;i<points.length;i++){const {link}=points[i],strength=Math.exp(-Math.pow(i-progress,2)/1.4);link.style.setProperty('--section-strength',strength.toFixed(3));for(let j=0;j<3;j++)link.children[0].children[j].style.setProperty('--tick-strength',Math.exp(-Math.pow(i+(j-1)/3-progress,2)/.8).toFixed(3));if(active!==current){if(i===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}}
   active=current;
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
  const resize=new ResizeObserver(measure);resize.observe(document.querySelector('main'));measure();
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',measure);addEventListener('pageshow',measure);
  return ()=>{cancelAnimationFrame(frame);resize.disconnect();removeEventListener('scroll',schedule);removeEventListener('resize',measure);removeEventListener('pageshow',measure);};
 },[]);
 return <><a href="#" className="section-navigation-brand" aria-label="В начало страницы"><img src="/assets/280-8454-imgBatra.svg" alt="Batra"/></a><aside ref={ref} className={'section-navigation '+(open?'is-open':'')} aria-label="Навигация по странице" onKeyDown={e=>{if(e.key==='Escape')setOpen(false);}}>
  <button className="section-navigation-toggle" aria-expanded={open} aria-controls="section-navigation-menu" onClick={()=>setOpen(!open)}><span aria-hidden="true">☰</span> Разделы</button>
  <div id="section-navigation-menu" className="section-navigation-menu">
   <nav className="section-navigation-links" aria-label="Разделы сайта">{sections.map(([id,label])=><a className="section-navigation-link" key={id} href={'#'+id} onClick={()=>setOpen(false)}><span className="section-navigation-ticks" aria-hidden="true"><i/><i/><i/></span><span>{label}</span></a>)}</nav>
  </div>
 </aside></>;
}
