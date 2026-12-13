import {createPanelTransition} from '../panelTransition.js';
import {useEffect,useLayoutEffect,useRef,useState,useSyncExternalStore} from 'react';
import assets from '../stickerAssets.json';
import './idea.css';

const media=window.matchMedia('(max-width:640px)');
const subscribe=fn=>{media.addEventListener('change',fn);return ()=>media.removeEventListener('change',fn);};
const names={family:'Семья',cloud:'Оранжевый шейп',couple:'Пара',building:'Архитектура ЖК',flower:'Зелёный шейп',heart:'Сердце',embroidery:'Орнамент',palette:'Палитра',logo:'Логотип',spiral:'Спираль',branch:'Ветка',waves:'Волны',consultant:'Консультант',horse:'Конь',book:'Книга',buildings:'Архитектурные детали',duck:'Утка',stars:'Звёзды',keys:'Ключи',constellations:'Созвездия',tower:'Башня'};
const projects=[{id:'yurkino',label:'Юркино',mobile:'Юркино',icon:'280-9023-imgVector.svg'},{id:'bear',label:'Белый Медведь',mobile:'Белый Медведь',icon:'280-9023-imgBeliyMedvedGridLogoBalanced.svg'}];

function Sticker({item,layout,board,bringToFront}){
 const ref=useRef(null),position=useRef({x:item.x,y:item.y}),drag=useRef(null);
 const clamp=(x,y)=>({x:Math.max(0,Math.min(layout.width-item.width,x)),y:Math.max(0,Math.min(layout.height-item.height,y))});
 const place=next=>{position.current=next;ref.current.style.left=`${next.x/layout.width*100}%`;ref.current.style.top=`${next.y/layout.height*100}%`;};
 const finish=event=>{if(drag.current?.id!==event.pointerId)return;drag.current=null;ref.current.classList.remove('is-dragging');};
 return <button ref={ref} type="button" className="idea-sticker" aria-label={`${names[item.id]} — перетащить наклейку`} aria-describedby="idea-drag-help"
  style={{left:`${item.x/layout.width*100}%`,top:`${item.y/layout.height*100}%`,width:`${item.width/layout.width*100}%`,height:`${item.height/layout.height*100}%`,'--sticker-mask':`url("${item.src}")`,'--sticker-ratio':item.width/item.height}}
  onPointerDown={event=>{
   if(event.button!==0||drag.current)return;
   bringToFront(ref.current);ref.current.setPointerCapture(event.pointerId);ref.current.classList.add('is-dragging');
   drag.current={id:event.pointerId,x:event.clientX,y:event.clientY,start:{...position.current},rect:board.current.getBoundingClientRect()};
  }}
  onPointerMove={event=>{const d=drag.current;if(!d||d.id!==event.pointerId)return;place(clamp(d.start.x+(event.clientX-d.x)*layout.width/d.rect.width,d.start.y+(event.clientY-d.y)*layout.height/d.rect.height));}}
  onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={()=>{drag.current=null;ref.current?.classList.remove('is-dragging');}}
  onFocus={()=>bringToFront(ref.current)}
  onKeyDown={event=>{const steps={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};if(!steps[event.key]&&event.key!=='Home')return;event.preventDefault();bringToFront(ref.current);const step=event.shiftKey?12:4;place(event.key==='Home'?{x:item.x,y:item.y}:clamp(position.current.x+steps[event.key][0]*step,position.current.y+steps[event.key][1]*step));}}
  onDragStart={event=>event.preventDefault()}>
  <span className="idea-sticker-surface"><img src={item.src} alt="" loading="lazy" decoding="async" draggable="false"/></span>
  <span className="idea-sticker-hit" style={{clipPath:item.hitArea}} aria-hidden="true"/>
 </button>;
}

export default function IdeaSection({isKp=false}){
 const entity=isKp?'КП':'ЖК';
 const mobile=useSyncExternalStore(subscribe,()=>media.matches,()=>false);
 const [project,setProject]=useState(()=>media.matches?'bear':'yurkino');
 const board=useRef(null),stack=useRef(30),tabs=useRef([]),snapshot=useRef(null),transition=useRef(null);
 if(!transition.current)transition.current=createPanelTransition(matchMedia('(prefers-reduced-motion:reduce)').matches);
 const chooseProject=id=>{if(id===project)return;snapshot.current=transition.current.capture(board.current);setProject(id);};
 const variant=project+(mobile?'Mobile':'Desktop'),layout=assets[variant];
 useLayoutEffect(()=>{stack.current=30;transition.current.reveal(snapshot.current);snapshot.current=null;},[variant]);
 useEffect(()=>()=>transition.current.dispose(),[]);
 const ordered=mobile?[projects[1],projects[0]]:projects;
 const bringToFront=element=>{if(element)element.style.zIndex=String(++stack.current);};
 return <section id="idea" aria-labelledby="idea-title">
  <header className="section-head idea-heading"><h2 id="idea-title">{`Найдём идею в вашем ${entity}`}</h2><p><span className="ink">Предложим визуальную идею</span> и разработаем{mobile?<br/>:' логотип,'}{mobile?'логотип, цвета и графику для сайта':<><br/>цвета и графику для сайта</>}</p></header>
  <div className="idea-tabs" role="tablist" aria-label={isKp?"Идеи для коттеджных посёлков":"Идеи для жилых комплексов"} onKeyDown={event=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const index=event.key==='Home'?0:event.key==='End'?1:1-ordered.findIndex(p=>p.id===project);chooseProject(ordered[index].id);tabs.current[index]?.focus();
  }}>{ordered.map((p,index)=><button ref={el=>{tabs.current[index]=el;}} id={`idea-tab-${p.id}`} key={p.id} type="button" role="tab" aria-selected={project===p.id} aria-controls="idea-board" tabIndex={project===p.id?0:-1} className={project===p.id?'active':''} onClick={()=>chooseProject(p.id)}><span className="tab-icon" aria-hidden="true" style={{'--icon':`url('/assets/${p.icon}')`}}/>{mobile?p.mobile:p.label}</button>)}</div>
  <p id="idea-drag-help" className="idea-sr-only">Перетаскивайте стикеры пальцем, мышью или стрелками. Home возвращает стикер на место.</p>
  <div ref={board} id="idea-board" className="idea-board" role="tabpanel" aria-labelledby={`idea-tab-${project}`}>
   <div key={variant} className="idea-stickers">{layout.stickers.map(item=><Sticker key={item.id} item={item} layout={layout} board={board} bringToFront={bringToFront}/>)}</div>
  </div>
 </section>;
}
