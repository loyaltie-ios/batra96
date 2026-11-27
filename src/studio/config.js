import {fillDefaults,normalizeFill} from './fills.js';
import {shaderPresets} from './shaderPresets.js';
export const options=[['none','Без паттерна'],['waves','Pattern Waves'],['dither','Dither · Waves'],['dots','Dot Grid · Calm'],['markers','Shape Grid · Markers'],['horizon','Shape Grid · Horizon'],['ascii','Gradient ASCII'],['shapes','Shape Waves'],['pixels','Pixel Blast'],['animated','Animated Grid'],['gradient','Градиенты'],['glass','Glass · Стекло'],['studioDither','Dither · Градиенты']];
export const defaults={...fillDefaults,foreground:'auto',effect:'waves',color:'#3e7eff',color2:'#8bb8ff',color3:'#eff9ff',opacity:.65,speed:.9,scale:.55,spacing:24,side:'right',interactive:true,mobile:true,offsetX:0,offsetY:0,zoom:1,edgeLeft:0,edgeRight:0,edgeTop:0,edgeBottom:0,textFade:100,fadeX:0,fadeY:50,fadeWidth:70,fadeHeight:120,softness:70,fillEnabled:false,fillColor:'#ffffff',preset:'ice',angle:155,warp:.6,contrast:1.1,detail:3,grain:.1,refraction:1};
export const targets=[
 ['hero','.hero-wrap','Первый экран · текущая версия'],
 ['idea-board','#idea .idea-board','Серая · Идея в вашем ЖК'],
 ['research-project','#research .two>.white:first-child','Разберёмся в проекте'],['research-structure','#research .two>.white:nth-child(2)','Соберём основу сайта'],['research-blue','#research .blue','Синяя · Прототип с текстами'],['render-intro','.render-intro','Обработаем через ИИ'],
 ...['Знакомство и материалы','Прототип и тексты','Визуальное направление','Дизайн сайта','Сборка и подключения','Проверка и публикация'].map((label,i)=>['process-'+i,`.process>.white:nth-child(${i+1})`,label]),
 ['support','.process-support','Обводка · Поддержка после запуска'],['process-blue','#process>.blue','Синяя · Готовый сайт за 25 дней'],['screencast','.screencast-info','Работу показываем скринкастом'],
 ['price-design','.prices>.price:first-child','Тариф · Дизайн и сборка'],['price-full','.prices>.price:nth-child(2)','Тариф · Сайт с нуля'],['price-design-head','.prices>.price:first-child>header','Обводка · Шапка тарифа «Дизайн»'],['price-full-head','.prices>.price:nth-child(2)>header','Обводка · Шапка тарифа «С нуля»'],['terms','#pricing .terms','Серая · Условия работы'],['room-shell','#rooms>.panel','Серая · Выбор комнаты'],['map-info','.map-info','Серая · Время в пути'],['contact','#contact','Давайте знакомиться'],
 ...[0,1].flatMap(n=>[0,1,2,3].map(i=>[`case-${n}-${i}`,`#work .case:nth-of-type(${n+1}) .rail>article:nth-child(${i+1})`,`Серая · Кейс ${n+1}, карточка ${i+1}`]))
];
export const bounds={opacity:[0,1],speed:[0,2],scale:[.2,3],spacing:[8,64],offsetX:[-100,100],offsetY:[-100,100],zoom:[1,3],edgeLeft:[0,50],edgeRight:[0,50],edgeTop:[0,50],edgeBottom:[0,50],textFade:[0,100],fadeX:[-30,130],fadeY:[-30,130],fadeWidth:[5,200],fadeHeight:[5,200],softness:[1,100],angle:[0,360],warp:[0,2],contrast:[.2,2],detail:[1,16],grain:[0,1],refraction:[0,2]};
export function normalize(c={}){
 const next={...defaults,...normalizeFill(c),effect:c.effect||'none'};
 next.textBlocks={};
 if(c.textBlocks&&typeof c.textBlocks==='object'&&!Array.isArray(c.textBlocks))for(const [id,entry] of Object.entries(c.textBlocks).slice(0,200)){
  if(!/^\d{1,3}$/.test(id)||!entry||typeof entry!=='object')continue;
  next.textBlocks[id]={x:Number.isFinite(entry.x)?Math.max(-2000,Math.min(2000,entry.x)):0,y:Number.isFinite(entry.y)?Math.max(-2000,Math.min(2000,entry.y)):0};
 }
 for(const side of ['Top','Right','Bottom','Left'])next['padding'+side]=Number.isFinite(c['padding'+side])?Math.max(-1,Math.min(600,c['padding'+side])):-1;
 for(const k of ['color','color2','color3','fillColor'])if(/^#[0-9a-f]{6}$/i.test(c[k]))next[k]=c[k];
 for(const [k,[min,max]] of Object.entries(bounds))if(Number.isFinite(c[k]))next[k]=Math.max(min,Math.min(max,c[k]));
 for(const k of ['interactive','mobile','fillEnabled','asciiOverlay','ditherPalette'])if(typeof c[k]==='boolean')next[k]=c[k];
 if(['right','left','top','bottom','all','edges','custom'].includes(c.side))next.side=c.side;
 if(['auto','light','dark'].includes(c.foreground))next.foreground=c.foreground;
 // Preserve legacy exported drafts while moving to explicit masks.
 if(c.textFade===undefined){if(c.side==='all'){next.textFade=0;}else if(c.side==='edges'){next.textFade=0;next.edgeLeft=next.edgeRight=next.edgeTop=next.edgeBottom=15;}else if(c.side==='left')next.fadeX=100;
  if(Number.isFinite(c.fade))next.fadeWidth=Math.max(5,c.fade*1.25);}
 const presets=shaderPresets[next.effect];if(presets)next.preset=presets.some(p=>p[0]===c.preset)?c.preset:presets[0][0];
 return next;
}
export function validate(value){
 if(!['batra-patterns-v1','batra-patterns-v2','batra-patterns-v3'].includes(value?.format)||!value.cards||typeof value.cards!=='object'||Array.isArray(value.cards))throw Error('Это не файл настроек Batra');
 const cards={};for(const [id,c] of Object.entries(value.cards)){
  if(!targets.some(t=>t[0]===id)||!c||!options.some(o=>o[0]===c.effect))throw Error('В файле неизвестная плашка или паттерн');
  cards[id]=normalize(c);
 }return cards;
}
export function maskFor(c){
 const masks=[];for(const [key,direction] of [['edgeLeft','to right'],['edgeRight','to left'],['edgeTop','to bottom'],['edgeBottom','to top']])if(c[key]>0)masks.push(`linear-gradient(${direction},transparent,#000 ${c[key]}%)`);
 if(c.textFade>0)masks.push(`radial-gradient(ellipse ${c.fadeWidth}% ${c.fadeHeight}% at ${c.fadeX}% ${c.fadeY}%,rgba(0,0,0,${1-c.textFade/100}) ${100-c.softness}%,#000 100%)`);
 return masks.length?masks.join(','):'none';
}
export function placement(side){
 const base={side,offsetX:0,offsetY:0,edgeLeft:0,edgeRight:0,edgeTop:0,edgeBottom:0,textFade:100,fadeWidth:70,fadeHeight:120,fadeX:0,fadeY:50};
 if(side==='left')base.fadeX=100;
 if(side==='top'||side==='bottom')Object.assign(base,{fadeX:50,fadeY:side==='top'?100:0,fadeWidth:120,fadeHeight:70});
 if(side==='all')base.textFade=0;
 if(side==='edges')Object.assign(base,{textFade:0,edgeLeft:15,edgeRight:15,edgeTop:15,edgeBottom:15});
 return base;
}

