import {useEffect,useRef,useState} from 'react';
import './device-preview.css';

export default function DevicePreview(){
 const [device,setDevice]=useState(()=>new URLSearchParams(location.search).get('device')||(innerWidth<=640?'mobile':'desktop'));
 const [phoneWidth,setPhoneWidth]=useState(393),[size,setSize]=useState({width:innerWidth,height:innerHeight-64});
 const area=useRef(null),width=device==='mobile'?phoneWidth:1440;
 const scale=Math.min(1,Math.max(1,size.width-24)/width),height=Math.max(320,(size.height-24)/scale);
 useEffect(()=>{const observer=new ResizeObserver(([entry])=>setSize({width:entry.contentRect.width,height:entry.contentRect.height}));observer.observe(area.current);return()=>observer.disconnect();},[]);
 const choose=next=>{setDevice(next);const url=new URL(location.href);url.searchParams.set('device',next);history.replaceState(null,'',url);};
 return <div className="device-preview-shell">
  <header className="device-preview-toolbar"><strong>Конструктор паттернов</strong><div role="group" aria-label="Версия сайта"><button aria-pressed={device==='desktop'} onClick={()=>choose('desktop')}>Десктоп</button><button aria-pressed={device==='mobile'} onClick={()=>choose('mobile')}>Мобильная</button></div>
   {device==='mobile'&&<label>Ширина <select aria-label="Ширина мобильного экрана" value={phoneWidth} onChange={e=>setPhoneWidth(Number(e.target.value))}>{[320,375,393,430].map(w=><option key={w} value={w}>{w} px</option>)}</select></label>}
   <a href={'?studio=patterns&embedded=1'+(new URLSearchParams(location.search).get('card')==='hero'?'&card=hero':'')}>Во весь экран ↗</a>
  </header>
  <div className="device-preview-area" ref={area}><div style={{width:width*scale,height:height*scale}} className="device-preview-frame"><iframe key={device+'-'+width} title={device==='mobile'?'Мобильная версия с конструктором паттернов':'Десктопная версия с конструктором паттернов'} src={'?studio=patterns&embedded=1'+(new URLSearchParams(location.search).get('card')==='hero'?'&card=hero':'')} style={{width,height,transform:`scale(${scale})`}}/></div></div>
 </div>;
}
