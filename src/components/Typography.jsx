import {Fragment,useSyncExternalStore} from 'react';
import {textRuns} from './figmaTextRuns.js';
const media=window.matchMedia('(max-width:640px)');
const subscribe=callback=>{media.addEventListener('change',callback);return ()=>media.removeEventListener('change',callback);};
export function MobileCopy({lines,children}){
 const mobile=useSyncExternalStore(subscribe,()=>media.matches,()=>false);
 return mobile?<span className="mobile-type-lines">{lines.map((line,i)=><span className="mobile-type-line" key={i}>{line}</span>)}</span>:children;
}
const short=/^(?:в|во|к|ко|с|со|у|о|об|обо|от|до|по|на|за|из|без|для|при|про|под|над|перед|через|между|и|а|но|или)$/i;
export default function Typography({text,mobileLines}) {
 const mobile=useSyncExternalStore(subscribe,()=>media.matches,()=>false);
 const runs=textRuns(text,mobile);
 const paint=(start,end)=>{
  if(!runs)return text.slice(start,end);
  let offset=0;return runs.flatMap((run,i)=>{
   const a=Math.max(start,offset),b=Math.min(end,offset+run.text.length);offset+=run.text.length;if(a>=b)return [];
   return <span className="figma-text-run" key={i} style={{fontWeight:run.style.weight,color:run.style.gradient?"transparent":run.style.color||undefined,fontFamily:run.style.family,backgroundImage:run.style.gradient,backgroundClip:run.style.gradient?"text":undefined,WebkitBackgroundClip:run.style.gradient?"text":undefined}}>{text.slice(a,b)}</span>;
  });
 };
 if(!mobile)return <>{paint(0,text.length)}</>;
 if(mobileLines)return <span className="mobile-type-lines">{mobileLines.map((line,i)=><span className="mobile-type-line" key={i}><Typography text={line}/></span>)}</span>;
 const words=text.split(/(\s+)/),positions=[];let offset=0;for(const word of words){positions.push(offset);offset+=word.length;}
 const parts=[];
 for(let i=0;i<words.length;i++) {
  const start=positions[i];let word=words[i],grouped=false;
  if(short.test(word)&&i+2<words.length){while(short.test(words[i])&&i+2<words.length){word+=words[i+1]+words[i+2];i+=2;}grouped=true;}
  if(word==='3D-визуализации')grouped=true;
  const content=paint(start,start+word.length);
  parts.push(grouped?<span className="mobile-word-group" key={i}>{content}</span>:<Fragment key={i}>{content}</Fragment>);
 }
 return <span className="typography-text">{parts}</span>;
}
