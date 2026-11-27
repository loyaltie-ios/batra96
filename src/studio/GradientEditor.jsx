import {useRef,useState} from 'react';
import {backgroundFor,gradientStops} from './fills.js';
const presets=[['Светлый',[['#fcfdff',1,0],['#b9d1ff',1,100]]],['Синий',[['#a9d6ff',1,0],['#2c6bed',1,55],['#123682',1,100]]],['Мягкое свечение',[['#82afff',.75,0],['#c7dcff',.4,45],['#fcfdff',0,100]]]];
export default function GradientEditor({config:c,update,range,color,dragMode,setDragMode}){
 const [selected,setSelected]=useState(0);const bar=useRef(null),moving=useRef(null),index=Math.min(selected,c.fillStops.length-1),stop=c.fillStops[index];
 const patchStop=(i,patch)=>update({fillEnabled:true,fillStops:c.fillStops.map((s,n)=>n===i?{...s,...patch}:s)});
 return <details open className="studio-fill-editor"><summary>Заливка и градиент</summary>
  <label className="studio-check"><input type="checkbox" checked={c.fillEnabled} onChange={e=>update({fillEnabled:e.target.checked})}/>Своя заливка</label>
  <label>Тип заливки<select value={c.fillType} onChange={e=>update({fillType:e.target.value,fillEnabled:true})}><option value="solid">Сплошной цвет</option><option value="linear">Линейный градиент</option><option value="radial">Радиальный градиент</option></select></label>
  {c.fillType==='solid'?color('fillColor','Цвет заливки'):<>
   <div className="studio-gradient-preview checkerboard" style={{backgroundImage:backgroundFor({...c,fillEnabled:true})}} aria-hidden="true"/>
   <div className="studio-gradient-presets" role="group" aria-label="Палитры градиента">{presets.map(([label,stops])=><button key={label} onClick={()=>{update({fillEnabled:true,fillStops:stops.map(([color,opacity,position])=>({color,opacity,position}))});setSelected(0);}}>{label}</button>)}</div>
   <h3>Цветовые точки</h3>
   <div ref={bar} className="studio-gradient-stops" style={{backgroundImage:`linear-gradient(90deg,${gradientStops(c)})`}}>
    {c.fillStops.map((s,i)=><button key={i} className={i===index?'selected':''} aria-label={`Цветовая точка ${i+1}`} aria-pressed={i===index} style={{left:`${s.position}%`,background:s.color}} onClick={()=>setSelected(i)}
     onPointerDown={e=>{e.preventDefault();e.stopPropagation();setSelected(i);moving.current={i,rect:bar.current.getBoundingClientRect()};e.currentTarget.setPointerCapture(e.pointerId);}}
     onPointerMove={e=>{if(!moving.current)return;const {i,rect}=moving.current;patchStop(i,{position:Math.round(Math.max(0,Math.min(100,(e.clientX-rect.x)/rect.width*100)))});}}
     onPointerUp={()=>{moving.current=null;}} onPointerCancel={()=>{moving.current=null;}} onLostPointerCapture={()=>{moving.current=null;}}
     onKeyDown={e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();patchStop(i,{position:e.key==='Home'?0:e.key==='End'?100:s.position+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?10:1)});}}/>)}</div>
   <div className="studio-stop-fields"><label>Цвет точки<input type="color" value={stop.color} onChange={e=>patchStop(index,{color:e.target.value})}/></label><label>Позиция, %<input type="number" min="0" max="100" step="1" value={stop.position} onChange={e=>patchStop(index,{position:Number(e.target.value)})}/></label><label>Непрозрачность, %<input type="number" min="0" max="100" value={Math.round(stop.opacity*100)} onChange={e=>patchStop(index,{opacity:Number(e.target.value)/100})}/></label></div>
   <div className="studio-move-modes"><button disabled={c.fillStops.length>=8} onClick={()=>{setSelected(c.fillStops.length);update({fillEnabled:true,fillStops:[...c.fillStops,{color:stop.color,opacity:stop.opacity,position:50}]});}}>Добавить точку</button><button disabled={c.fillStops.length<=2} onClick={()=>{update({fillStops:c.fillStops.filter((_,i)=>i!==index)});setSelected(Math.max(0,index-1));}}>Удалить точку</button></div>
   {c.fillType==='linear'&&<>{range('fillAngle','Угол градиента',0,360)}{range('fillLength','Длина перехода',5,300)}</>}
    <button className="studio-reset" aria-pressed={dragMode==='gradient'} onClick={()=>setDragMode(dragMode==='gradient'?'off':'gradient')}>⊕ Двигать центр на плашке</button>
    <div className="studio-gradient-center" role="group" aria-label="Центр градиента" onPointerDown={e=>{if(e.button!==0)return;e.currentTarget.setPointerCapture(e.pointerId);const r=e.currentTarget.getBoundingClientRect();update({fillEnabled:true,fillX:Math.round((e.clientX-r.x)/r.width*100),fillY:Math.round((e.clientY-r.y)/r.height*100)});}} onPointerMove={e=>{if(!e.currentTarget.hasPointerCapture(e.pointerId))return;const r=e.currentTarget.getBoundingClientRect();update({fillEnabled:true,fillX:Math.round((e.clientX-r.x)/r.width*100),fillY:Math.round((e.clientY-r.y)/r.height*100)});}}><span style={{left:`${c.fillX}%`,top:`${c.fillY}%`}}/></div>
    {range('fillX','Центр градиента по X',-50,150)}{range('fillY','Центр градиента по Y',-50,150)}{c.fillType==='radial'&&<>{range('fillWidth','Ширина градиента',5,250)}{range('fillHeight','Высота градиента',5,250)}</>}
   <label className="studio-check"><input type="checkbox" checked={c.fillRepeat} onChange={e=>update({fillRepeat:e.target.checked})}/>Повторять градиент</label>
  </>}
  {range('fillOpacity','Непрозрачность заливки',0,1,.01)}
  <label>Цвет текста<select value={c.foreground} onChange={e=>update({foreground:e.target.value})}><option value="auto">Как в макете</option><option value="light">Белый</option><option value="dark">Тёмный</option></select></label>
  <p className="studio-hint">Заливка находится под паттерном и текстом. Цветовые точки можно двигать по шкале.</p>
 </details>;
}
