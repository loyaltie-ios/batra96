export function createImageTransition(reduced){
 const requests=new Map(),animations=new Set(),overlays=new Set(),cache=new Map();let disposed=false;
 const preload=src=>{if(!cache.has(src)){const image=new Image();image.src=src;cache.set(src,image.decode().catch(()=>{if(!image.complete||!image.naturalWidth)throw Error('Image unavailable');}));}return cache.get(src);};
 const change=async(image,src,alt)=>{
  if(!image)return;const request=Symbol();requests.set(image,request);
  if(image.getAttribute('src')===src){image.alt=alt;return;}
  try{await preload(src);}catch{return;}
  if(disposed||requests.get(image)!==request)return;
  for(const overlay of [...overlays])if(overlay.parentElement===image.parentElement){overlay.remove();overlays.delete(overlay);}
  const old=image.cloneNode();old.removeAttribute('id');old.alt='';old.setAttribute('aria-hidden','true');old.classList.add('room-image-transition');old.loading='eager';
  if(!reduced){image.parentElement.appendChild(old);overlays.add(old);}
  image.src=src;image.alt=alt;
  if(!reduced){const animation=old.animate([{opacity:1},{opacity:0}],{duration:550,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});animations.add(animation);animation.finished.catch(()=>{}).finally(()=>{old.remove();overlays.delete(old);animation.cancel();animations.delete(animation);});}
 };
 return {change,preload,dispose(){disposed=true;requests.clear();animations.forEach(a=>a.cancel());overlays.forEach(e=>e.remove());}};
}
