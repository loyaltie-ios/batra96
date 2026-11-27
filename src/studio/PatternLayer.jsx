import {useEffect,useRef,useState} from 'react';
import {Pattern} from './patterns.jsx';
import {maskFor} from './config.js';
import './pattern-layer.css';
export default function PatternLayer({config:c,onError}){
 const ref=useRef(null),[visible,setVisible]=useState(false),[mobile,setMobile]=useState(innerWidth<=640);
 useEffect(()=>{const observer=new IntersectionObserver(([e])=>setVisible(e.isIntersecting),{rootMargin:'60px'});observer.observe(ref.current);const media=matchMedia('(max-width:640px)'),change=()=>setMobile(media.matches);media.addEventListener('change',change);return()=>{observer.disconnect();media.removeEventListener('change',change);};},[]);
 const mask=maskFor(c);
 return <div className="studio-pattern-layer" ref={ref} style={{opacity:c.opacity,maskImage:mask,WebkitMaskImage:mask,maskComposite:'intersect',WebkitMaskComposite:'source-in'}}><div className="studio-pattern-plane" style={{left:`${-50+c.offsetX*.5}%`,top:`${-50+c.offsetY*.5}%`,transform:`scale(${c.zoom})`}}>{visible&&(!mobile||c.mobile)&&c.effect!=='none'&&<Pattern config={c} onError={onError}/>}</div></div>;
}
