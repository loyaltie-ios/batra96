export function initializeScrollMotion(){
 if(new URLSearchParams(location.search).has('studio'))return ()=>{};
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const selector='.section-head,.case-cover,.case>.rail,#research .two>.white,#research .blue,#idea .idea-tabs,#idea .idea-board,.render-intro,.scenario-card,.render-videos,#rooms>.panel,#yard>.panel,.map-tabs,.map-media,.map-info,#process>.panel,#process>.blue,.screencast,.screencast-info,.price,.terms,.contact-cta';
 const blocks=[...document.querySelectorAll(selector)],pending=new Set(),running=new Set();
 const show=el=>{pending.delete(el);el.classList.remove('scroll-enter-pending');observer.unobserve(el);};
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting,boundingClientRect:rect} of entries){
   if(!isIntersecting)continue;
   show(target);
   if(media.matches||rect.bottom<0)continue;
   const mobile=innerWidth<=640,distance=mobile?12:20;
   // One short compositor animation per block; never animate layout or blur.
   const animation=target.animate([{opacity:0,translate:`0 ${distance}px`},{opacity:1,translate:'0 0'}],{duration:mobile?650:800,easing:'cubic-bezier(.22,1,.36,1)'});
   running.add(animation);animation.finished.catch(()=>{}).finally(()=>{running.delete(animation);animation.cancel();});
  }
 },{rootMargin:'0px 0px -20px 0px',threshold:0});
 const finish=()=>{pending.forEach(show);running.forEach(a=>a.cancel());running.clear();};
 const preference=()=>{if(media.matches)finish();};
 const focus=e=>{for(const block of pending)if(block.contains(e.target))show(block);};
 const visibility=()=>{if(document.hidden){running.forEach(a=>a.cancel());running.clear();}};
 if(!media.matches)for(const block of blocks){const rect=block.getBoundingClientRect();if(!rect.height||rect.top<innerHeight)continue;pending.add(block);block.classList.add('scroll-enter-pending');observer.observe(block);}
 media.addEventListener('change',preference);document.addEventListener('focusin',focus);document.addEventListener('visibilitychange',visibility);
 return ()=>{finish();observer.disconnect();media.removeEventListener('change',preference);document.removeEventListener('focusin',focus);document.removeEventListener('visibilitychange',visibility);};
}

