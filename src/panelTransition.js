export function createPanelTransition(reduced=false){
 const snapshots=new Map(),animations=new Set();
 const remove=host=>{const entry=snapshots.get(host);if(entry){entry.animation?.cancel();entry.node.remove();snapshots.delete(host);}};
 return {
  capture(host){if(!host||reduced)return null;remove(host);const node=host.cloneNode(true);node.removeAttribute('id');node.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));node.querySelectorAll('input,button,a').forEach(e=>e.tabIndex=-1);node.querySelectorAll('.tab-content-snapshot').forEach(e=>e.remove());node.classList.add('tab-content-snapshot');node.setAttribute('aria-hidden','true');node.inert=true;Object.assign(node.style,{position:'absolute',inset:'0',width:'100%',height:'100%',margin:'0',zIndex:'10',pointerEvents:'none'});host.appendChild(node);const entry={node};snapshots.set(host,entry);return {host,entry};},
  reveal(snapshot){if(!snapshot)return;const {host,entry}=snapshot;if(snapshots.get(host)!==entry)return;const animation=entry.node.animate([{opacity:1},{opacity:0}],{duration:550,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});entry.animation=animation;animations.add(animation);animation.finished.catch(()=>{}).finally(()=>{animations.delete(animation);if(snapshots.get(host)===entry)remove(host);});},
  dispose(){animations.forEach(a=>a.cancel());for(const host of snapshots.keys())remove(host);}
 };
}
