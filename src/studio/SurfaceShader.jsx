import {useEffect,useRef} from 'react';
import {Renderer,Triangle,Program,Mesh} from 'ogl';
import {presetFor} from './shaderPresets.js';
const vertex=`attribute vec2 position;attribute vec2 uv;varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position,0.,1.);}`;
const fragment=`precision highp float;
varying vec2 vUv;uniform float time,scale,angle,warp,contrast,detail,grain,refraction,mode,variant;uniform vec2 resolution,cursor;uniform vec3 c1,c2,c3;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
mat2 rot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
void main(){
 vec2 uv=vUv,p=rot(angle)*(uv-.5)*scale;p.x*=resolution.x/max(resolution.y,1.);
 p+=(cursor-.5)*.12;
 float glint=0.;
 if(mode==1.){
  float k=detail*3.;
  if(variant<.5){float stripe=fract(p.x*k);p.x+=sin(stripe*6.283)*refraction*.12;glint=pow(max(0.,cos(stripe*6.283)),14.)*.3*refraction;}
  else if(variant<1.5){vec2 cell=floor(p*k);p+=vec2(hash(cell),hash(cell+2.))*.2*refraction;glint=pow(max(0.,sin(fract(p.x*k)*3.1415)*sin(fract(p.y*k)*3.1415)),12.)*.3;}
  else if(variant<2.5){float r=length(p);p+=normalize(p+vec2(.001))*sin(r*k-time*.5)*.05*refraction;glint=pow(max(0.,cos(r*k-time*.5)),12.)*.2;}
  else {p+=vec2(hash(floor(uv*resolution/2.)),hash(floor(uv*resolution/2.)+4.))*.06*refraction;}
 }
 float frequency=mode==0.?max(1.,detail):3.;
 vec2 w=p+warp*.25*vec2(sin(p.y*frequency+time*.35)+cos(p.x*2.-time*.22),cos(p.x*2.5+time*.28));
 float f=.5+.5*sin(w.x*1.8+w.y*1.2+time*.15),g=.5+.5*cos(w.y*2.-w.x+time*.2);
 if(mode==0.){
  if(variant<.5) f=clamp(w.x*.5+.5,0.,1.);
  else if(variant<1.5) f=.5+.5*sin(w.x*3.+w.y+sin(w.y*3.+time*.2));
  else if(variant<2.5){f=.5+.5*sin(w.x*2.+time*.2)*cos(w.y*2.-time*.15);g=.5+.5*cos(w.x+w.y*2.);}
  else if(variant<3.5) f=clamp(length(w)*.75,0.,1.);
  else f=fract(atan(w.y,w.x)/6.283+.5+time*.025);
 }
 vec3 col=mix(mix(c1,c2,smoothstep(0.,.62,f)),c3,smoothstep(.45,1.,f)*(.65+.35*g));
 col=(col-.5)*contrast+.5+glint;
 float n=hash(floor(uv*resolution)+floor(time*8.));
 if(mode==2.){
  vec2 px=floor(uv*resolution/max(1.,detail));
  float threshold=variant<.5?fract(px.x*.5+px.y*.75):hash(px);
  float value=dot(col,vec3(.299,.587,.114));
  if(variant>1.5)value=.5+.4*sin((length(p)-.55)*9.+time*.5);
  float steps=max(2.,7.-refraction*2.);float q=floor(clamp(value,0.,1.)*steps+threshold)/steps;
  col=q<.5?mix(c1,c2,q*2.):mix(c2,c3,(q-.5)*2.);
 }
 col+=(n-.5)*grain*.18;
 gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`;
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
export default function SurfaceShader({config,onError}){
 const mount=useRef(null),settings=useRef(config);settings.current=config;
 useEffect(()=>{
  const el=mount.current;let renderer;
  try{renderer=new Renderer({dpr:Math.min(devicePixelRatio,1.5),alpha:false,antialias:false});}catch{onError?.('Браузер не смог включить шейдер. Выберите другой эффект.');return;}
  const gl=renderer.gl;el.appendChild(gl.canvas);let frame=0,clock=0,last=0,disposed=false;const point=[.5,.5];
  const uniforms={time:{value:0},resolution:{value:[1,1]},cursor:{value:point},c1:{value:[0,0,0]},c2:{value:[0,0,0]},c3:{value:[1,1,1]}};
  for(const k of ['scale','angle','warp','contrast','detail','grain','refraction','mode','variant'])uniforms[k]={value:1};
  const geometry=new Triangle(gl),program=new Program(gl,{vertex,fragment,uniforms}),mesh=new Mesh(gl,{geometry,program});
  const resize=()=>{renderer.setSize(Math.max(1,el.clientWidth),Math.max(1,el.clientHeight));uniforms.resolution.value=[gl.canvas.width,gl.canvas.height];};
  const observer=new ResizeObserver(resize);observer.observe(el);resize();
  const move=e=>{if(!settings.current.interactive)return;const r=el.getBoundingClientRect();point[0]=(e.clientX-r.left)/r.width;point[1]=1-(e.clientY-r.top)/r.height;};window.addEventListener('pointermove',move,{passive:true});
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const draw=t=>{if(disposed)return;const c=settings.current,p=presetFor(c);clock+=Math.min((t-last)/1000,.05)*(reduced.matches?0:c.speed);last=t;if(!c.interactive||reduced.matches){point[0]=point[1]=.5;}
   uniforms.time.value=clock;uniforms.mode.value=c.effect==='glass'?1:c.effect==='studioDither'?2:0;uniforms.variant.value=p?.[2]||0;
   for(const k of ['scale','warp','contrast','detail','grain','refraction'])uniforms[k].value=c[k];uniforms.angle.value=c.angle*Math.PI/180;
   [c.color,c.color2,c.color3].forEach((h,i)=>{uniforms['c'+(i+1)].value=rgb(h);});
   renderer.render({scene:mesh});frame=requestAnimationFrame(draw);
  };frame=requestAnimationFrame(draw);
  return ()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('pointermove',move);geometry.remove();program.remove();gl.getExtension('WEBGL_lose_context')?.loseContext();gl.canvas.remove();};
 },[onError]);
 return <div ref={mount} className="studio-surface-shader"/>;
}
