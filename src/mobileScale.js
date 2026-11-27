// Keep the 320px Figma composition proportional on every phone width.
export function updateMobileScale(){
 const scale=matchMedia('(max-width:640px)').matches?window.innerWidth/320:1;
 document.documentElement.style.setProperty('--mobile-scale',String(scale));
}
updateMobileScale();
window.addEventListener('resize',updateMobileScale,{passive:true});
window.addEventListener('pageshow',updateMobileScale);
