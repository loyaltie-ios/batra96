import {createPanelTransition} from './panelTransition.js';
import {createImageTransition} from './imageTransition.js';
import {roomMedia} from './roomMedia.js';
import {renderScenarios} from './renderMedia.js';
import {initializeScrollMotion} from './scrollMotion.js';
// Existing tested scrolling and media controllers, mounted by React.

export function initializeInteractions(){const disposers=[],frames=new Set(),timers=new Set();
const on=(target,event,callback,options)=>{target.addEventListener(event,callback,options);disposers.push(()=>target.removeEventListener(event,callback,options));};
const requestAnimationFrame=callback=>{let id=window.requestAnimationFrame(time=>{frames.delete(id);callback(time);});frames.add(id);return id;};
const cancelAnimationFrame=id=>{window.cancelAnimationFrame(id);frames.delete(id);};
const setTimeout=(callback,delay)=>{let id=window.setTimeout(()=>{timers.delete(id);callback();},delay);timers.add(id);return id;};
const clearTimeout=id=>{window.clearTimeout(id);timers.delete(id);};
const IntersectionObserver=class extends window.IntersectionObserver{constructor(...args){super(...args);disposers.push(()=>this.disconnect());}};
const ResizeObserver=class extends window.ResizeObserver{constructor(...args){super(...args);disposers.push(()=>this.disconnect());}};
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
disposers.push(initializeScrollMotion());
const panelTransition=createPanelTransition(reduced);disposers.push(()=>panelTransition.dispose());
const imageTransition=createImageTransition(reduced);disposers.push(()=>imageTransition.dispose());
roomMedia.forEach(m=>{imageTransition.preload(m.image).catch(()=>{});imageTransition.preload(m.plan).catch(()=>{});});
const comparison=document.querySelector('.comparison');
const range=comparison.querySelector('input');
let hintFrame=0,hintUsed=false,hintActive=false;
const setSplit=value=>{range.value=String(value);comparison.style.setProperty('--split',value+'%');range.setAttribute('aria-valuetext',Math.round(Number(value))+'% исходника');};
const cancelHint=()=>{hintUsed=true;hintActive=false;cancelAnimationFrame(hintFrame);comparison.dataset.hint='done';};
on(range,'input',()=>{cancelHint();setSplit(range.value);});
on(range,'pointerdown',cancelHint);on(range,'keydown',cancelHint);
if(!reduced){
 const hintObserver=new IntersectionObserver(entries=>{
  if(!entries.some(e=>e.isIntersecting)||hintUsed)return;
  hintObserver.disconnect();hintUsed=true;hintActive=true;
  const start=performance.now();comparison.dataset.hint='playing';
  const tick=now=>{const t=Math.min(1,(now-start)/1700);setSplit(50+12*Math.sin(t*Math.PI*2)*Math.sin(t*Math.PI));
   if(t<1)hintFrame=requestAnimationFrame(tick);else{setSplit(50);hintActive=false;comparison.dataset.hint='done';}
  };hintFrame=requestAnimationFrame(tick);
 },{threshold:.55});hintObserver.observe(comparison);
}
const before=comparison.querySelector('.before'),after=comparison.querySelector('.after');
const brief=comparison.querySelector('.source-brief');
renderScenarios.forEach(media=>[media.before,media.after].filter(Boolean).forEach(src=>{const img=new Image();img.src=src;}));
roomMedia.forEach(m=>{const img=new Image();img.src=m.image;});
// Both perimeter strokes share identical geometry, including at mobile sizes.
document.querySelectorAll('.thumb').forEach(thumb=>{
  const svg=thumb.querySelector('svg');
  const resize=()=>{
    const w=thumb.offsetWidth,h=thumb.offsetHeight,r=parseFloat(getComputedStyle(thumb).borderRadius);
    svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
    svg.querySelectorAll('rect').forEach(rect=>{
      Object.entries({x:.5,y:.5,width:w-1,height:h-1,rx:r-.5}).forEach(([k,v])=>rect.setAttribute(k,v));
    });
  };
  new ResizeObserver(resize).observe(thumb);resize();
});
document.querySelectorAll('[data-tabs]').forEach(group=>{
  const buttons=[...group.querySelectorAll('button')],kind=group.dataset.tabs;
  let active=0,elapsed=0,inView=false,last=performance.now(),paused=false,initialized=false,selection=0,disposed=false;const videoAnimations=new Set();disposers.push(()=>{disposed=true;selection++;videoAnimations.forEach(a=>a.cancel());});
  const select=async i=>{
    const animate=initialized&&active!==i&&!reduced,request=++selection;initialized=true;active=i;elapsed=0;
    buttons.forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1;b.style.setProperty('--progress','0');});
    if(kind==='maps'){
      const videos=[...document.querySelectorAll('.map-media video')],incoming=videos[i],outgoing=videos.find(v=>!v.hidden&&v!==incoming);
      videoAnimations.forEach(a=>a.cancel());videoAnimations.clear();
      incoming.hidden=false;incoming.muted=true;incoming.autoplay=true;incoming.style.zIndex='2';incoming.style.opacity=animate?'0':'';
      await incoming.play().catch(()=>{});if(disposed||request!==selection)return;
      videos.forEach(v=>{if(v!==incoming&&v!==outgoing){v.hidden=true;v.pause();}});if(outgoing)outgoing.style.zIndex='1';incoming.style.opacity='';
      const finish=()=>{if(disposed||request!==selection)return;videos.forEach(v=>{v.hidden=v!==incoming;v.style.zIndex='';v.style.opacity='';if(v!==incoming){v.pause();v.autoplay=false;}});};
      if(animate){const animation=incoming.animate([{opacity:0},{opacity:1}],{duration:550,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});videoAnimations.add(animation);animation.finished.catch(()=>{}).finally(()=>{videoAnimations.delete(animation);finish();animation.cancel();});}else finish();
    }else if(kind==='rooms'){
      const img=document.querySelector('.room-image>img');
      imageTransition.change(img,roomMedia[i].image,'Интерьер: '+roomMedia[i].label);
      imageTransition.change(document.querySelector('.plan-art img'),roomMedia[i].plan,'Планировка: '+roomMedia[i].label);
    }else{
      const media=renderScenarios[i];
      await Promise.all([media.before,media.after].filter(Boolean).map(src=>imageTransition.preload(src))).catch(()=>{});if(disposed||request!==selection)return;
      const snapshot=animate?panelTransition.capture(comparison):null;
      before.hidden=!media.before;brief.hidden=!!media.before;
      if(media.before)before.src=media.before;
      before.alt=media.beforeAlt;after.src=media.after;after.alt=media.alt;
      comparison.setAttribute('aria-label',media.label+': сравнение до и после');panelTransition.reveal(snapshot);
    }
  };
  buttons.forEach((button,i)=>{
    on(button,'click',()=>{if(kind==='scenarios')cancelHint();select(i);});
    on(button,'keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;select(next);buttons[next].focus();});
  });
  new IntersectionObserver(([e])=>{inView=e.isIntersecting;last=performance.now();},{threshold:.15}).observe(group);
  if(kind==='scenarios'){
    on(range,'pointerdown',()=>paused=true);
    on(window,'pointerup',()=>{if(paused){paused=false;elapsed=0;}});
    on(range,'keydown',()=>elapsed=0);
    on(range,'pointercancel',()=>{paused=false;elapsed=0;});
  }
  if(kind!=='maps'&&!reduced){
    const tick=now=>{if(inView&&!document.hidden&&!paused&&!(kind==='scenarios'&&hintActive)){elapsed+=Math.min(now-last,100);if(elapsed>=4000)select((active+1)%buttons.length);buttons[active].style.setProperty('--progress',String(elapsed/4000));}last=now;requestAnimationFrame(tick);};requestAnimationFrame(tick);
  }
  select(0);
});
// One shared card-scrolling controller for the case, courtyard and process rails.
document.querySelectorAll('.rail,.process').forEach(rail=>{
  let vertical=rail.classList.contains('process')&&!matchMedia('(max-width:640px)').matches;
  let prop=vertical?'scrollTop':'scrollLeft';
  let coordinate=vertical?'clientY':'clientX';
  const cards=[...rail.children];
  let frame=0,gestureTimer=0,lockedUntil=0,gestureLocked=false,drag=null,used=false,hintTimer=0;
  const position=()=>rail[prop];
  const scale=()=>rail.getBoundingClientRect().width/rail.offsetWidth||1;
  const stops=()=>[...new Set(cards.filter(c=>!vertical||!c.classList.contains('process-support')).map(card=>{
    const a=card.getBoundingClientRect(),b=cards[0].getBoundingClientRect();
    const max=vertical?rail.scrollHeight-rail.clientHeight:rail.scrollWidth-rail.clientWidth;
    return Math.min(max,(vertical?a.top-b.top:a.left-b.left)/scale());
  }))];
  const nearest=()=>{const p=position(),points=stops();return points.reduce((best,n,i)=>Math.abs(n-p)<Math.abs(points[best]-p)?i:best,0);};
  const cancel=()=>{cancelAnimationFrame(frame);clearTimeout(hintTimer);rail.classList.remove('is-animating');};
  const interact=()=>{used=true;cancel();};
  const animate=(target,duration=520)=>{
    cancel();const start=position(),time=performance.now();
    if(reduced){rail[prop]=target;return;}
    rail.classList.add('is-animating');
    const tick=now=>{const t=Math.min(1,(now-time)/duration);rail[prop]=start+(target-start)*(1-Math.pow(1-t,4));
      if(t<1)frame=requestAnimationFrame(tick);else rail.classList.remove('is-animating');};
    frame=requestAnimationFrame(tick);
  };
  const go=index=>{const points=stops();animate(points[Math.max(0,Math.min(points.length-1,index))]);};
  const size=()=>{
    vertical=rail.classList.contains('process')&&!matchMedia('(max-width:640px)').matches;prop=vertical?'scrollTop':'scrollLeft';coordinate=vertical?'clientY':'clientX';const last=cards.filter(c=>!c.classList.contains('process-support')).at(-1);
    if(vertical)rail.style.setProperty('--support-height',Math.max(220,rail.clientHeight-last.getBoundingClientRect().height-8)+'px');
  };
  new ResizeObserver(size).observe(rail);cards.forEach(c=>new ResizeObserver(size).observe(c));size();
  on(rail,'wheel',e=>{
    const delta=vertical?e.deltaY:Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.shiftKey?e.deltaY:0;
    if(Math.abs(delta)<1)return;
    const now=performance.now(),index=nearest(),direction=Math.sign(delta);
    const atEdge=(direction<0&&index===0&&position()<1)||(direction>0&&index===stops().length-1&&Math.abs(position()-stops().at(-1))<1);
    if(atEdge&&!gestureLocked&&now>=lockedUntil)return;
    e.preventDefault();used=true;clearTimeout(hintTimer);clearTimeout(gestureTimer);
    if(!gestureLocked&&now>=lockedUntil){go(index+direction);lockedUntil=now+560;}
    gestureLocked=true;gestureTimer=setTimeout(()=>gestureLocked=false,180);
  },{passive:false});
  on(rail,'keydown',e=>{
    const previous=vertical?['ArrowUp','PageUp']:['ArrowLeft'];
    const next=vertical?['ArrowDown','PageDown']:['ArrowRight'];
    if(![...previous,...next,'Home','End'].includes(e.key))return;
    e.preventDefault();interact();go(e.key==='Home'?0:e.key==='End'?stops().length-1:nearest()+(next.includes(e.key)?1:-1));
  });
  on(rail,'pointerdown',e=>{
    interact();if(e.pointerType!=='mouse'||e.button!==0)return;
    drag={id:e.pointerId,start:e[coordinate],scroll:position(),index:nearest(),distance:0};
    rail.setPointerCapture(e.pointerId);rail.classList.add('is-dragging');
  });
  on(rail,'pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    drag.distance=(e[coordinate]-drag.start)/scale();rail[prop]=drag.scroll-drag.distance;
  });
  const release=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const state=drag;drag=null;rail.classList.remove('is-dragging');
    if(rail.hasPointerCapture(e.pointerId))rail.releasePointerCapture(e.pointerId);
    const index=nearest(),direction=-Math.sign(state.distance);
    go(Math.abs(state.distance)>40&&index===state.index?state.index+direction:index);
  };
  on(rail,'pointerup',release);on(rail,'pointercancel',release);
  on(rail,'dragstart',e=>e.preventDefault());
  if(!vertical&&!reduced){
    const observer=new IntersectionObserver(entries=>{
      if(!entries.some(e=>e.isIntersecting))return;observer.disconnect();
      hintTimer=setTimeout(()=>{
        if(used||position()>1)return;
        const start=performance.now();rail.classList.add('is-animating');
        const hint=now=>{const t=Math.min(1,(now-start)/1100);rail[prop]=32*Math.pow(Math.sin(Math.PI*t),2);
          if(t<1)frame=requestAnimationFrame(hint);else {rail[prop]=0;rail.classList.remove('is-animating');}};
        frame=requestAnimationFrame(hint);
      },450);
    },{threshold:.35});observer.observe(rail);
  }
});
document.querySelectorAll('video:not(.alpha-source)').forEach(v=>{v.muted=true;v.loop=true;v.autoplay=!v.hidden;v.playsInline=true;v.controls=false;if(!v.hidden)v.play().catch(()=>{});});

return ()=>{disposers.forEach(dispose=>dispose());frames.forEach(window.cancelAnimationFrame);timers.forEach(window.clearTimeout);document.documentElement.classList.remove('js-motion');};
}
