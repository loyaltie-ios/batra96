export const fillDefaults={fillType:'solid',fillAngle:108,fillX:50,fillY:50,fillLength:100,fillWidth:90,fillHeight:110,fillOpacity:1,fillRepeat:false,fillStops:[{color:'#fcfdff',opacity:1,position:0},{color:'#b9d1ff',opacity:1,position:100}]};
const clamp=(v,min,max,fallback)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):fallback;
export function normalizeFill(c){
 const out={...fillDefaults};
 if(['solid','linear','radial'].includes(c.fillType))out.fillType=c.fillType;
 for(const [key,min,max]of [['fillAngle',0,360],['fillX',-50,150],['fillY',-50,150],['fillLength',5,300],['fillWidth',5,250],['fillHeight',5,250],['fillOpacity',0,1]])out[key]=clamp(c[key],min,max,fillDefaults[key]);
 if(typeof c.fillRepeat==='boolean')out.fillRepeat=c.fillRepeat;
 if(Array.isArray(c.fillStops)&&c.fillStops.length>=2&&c.fillStops.length<=8)out.fillStops=c.fillStops.map((s,i)=>({color:/^#[0-9a-f]{6}$/i.test(s?.color)?s.color:fillDefaults.fillStops[i%2].color,opacity:clamp(s?.opacity,0,1,1),position:clamp(s?.position,0,100,i/(c.fillStops.length-1)*100)}));
 return out;
}
export const alphaColor=(hex,alpha=1)=>`rgba(${[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)).join(',')},${alpha})`;
export function gradientStops(c){return [...c.fillStops].sort((a,b)=>a.position-b.position).map(s=>`${alphaColor(s.color,s.opacity*c.fillOpacity)} ${s.position}%`).join(',');}
export function backgroundFor(config){
 const c={...config,...normalizeFill(config)};if(!c.fillEnabled)return null;
 if(c.fillType==='solid')return alphaColor(c.fillColor||'#ffffff',c.fillOpacity);
 const theta=c.fillAngle*Math.PI/180,shift=(c.fillX-50)*Math.sin(theta)-(c.fillY-50)*Math.cos(theta);
 const positioned=c.fillType==='linear'?{...c,fillStops:c.fillStops.map(s=>({...s,position:50+(s.position-50)*c.fillLength/100+shift}))}:c;
 const type=(c.fillRepeat?'repeating-':'')+c.fillType+'-gradient',stops=gradientStops(positioned);
 return c.fillType==='linear'?`${type}(${c.fillAngle}deg,${stops})`:`${type}(ellipse ${c.fillWidth}% ${c.fillHeight}% at ${c.fillX}% ${c.fillY}%,${stops})`;
}
