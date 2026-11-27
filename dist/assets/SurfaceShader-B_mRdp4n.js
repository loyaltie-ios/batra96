import{a as e,i as t,n}from"./realty-C8tpS4nb.js";import{i as r,n as i,r as a,t as o}from"./Triangle-qFQnJErr.js";import{l as s}from"./PatternLayer-BxpuzZph.js";var c=e(t(),1),l=n(),u=`attribute vec2 position;attribute vec2 uv;varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position,0.,1.);}`,d=`precision highp float;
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
}`,f=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255);function p({config:e,onError:t}){let n=(0,c.useRef)(null),p=(0,c.useRef)(e);return p.current=e,(0,c.useEffect)(()=>{let e=n.current,c;try{c=new a({dpr:Math.min(devicePixelRatio,1.5),alpha:!1,antialias:!1})}catch{t?.(`Браузер не смог включить шейдер. Выберите другой эффект.`);return}let l=c.gl;e.appendChild(l.canvas);let m=0,h=0,g=0,_=!1,v=[.5,.5],y={time:{value:0},resolution:{value:[1,1]},cursor:{value:v},c1:{value:[0,0,0]},c2:{value:[0,0,0]},c3:{value:[1,1,1]}};for(let e of[`scale`,`angle`,`warp`,`contrast`,`detail`,`grain`,`refraction`,`mode`,`variant`])y[e]={value:1};let b=new o(l),x=new r(l,{vertex:u,fragment:d,uniforms:y}),S=new i(l,{geometry:b,program:x}),C=()=>{c.setSize(Math.max(1,e.clientWidth),Math.max(1,e.clientHeight)),y.resolution.value=[l.canvas.width,l.canvas.height]},w=new ResizeObserver(C);w.observe(e),C();let T=t=>{if(!p.current.interactive)return;let n=e.getBoundingClientRect();v[0]=(t.clientX-n.left)/n.width,v[1]=1-(t.clientY-n.top)/n.height};window.addEventListener(`pointermove`,T,{passive:!0});let E=matchMedia(`(prefers-reduced-motion:reduce)`),D=e=>{if(_)return;let t=p.current,n=s(t);h+=Math.min((e-g)/1e3,.05)*(E.matches?0:t.speed),g=e,(!t.interactive||E.matches)&&(v[0]=v[1]=.5),y.time.value=h,y.mode.value=t.effect===`glass`?1:t.effect===`studioDither`?2:0,y.variant.value=n?.[2]||0;for(let e of[`scale`,`warp`,`contrast`,`detail`,`grain`,`refraction`])y[e].value=t[e];y.angle.value=t.angle*Math.PI/180,[t.color,t.color2,t.color3].forEach((e,t)=>{y[`c`+(t+1)].value=f(e)}),c.render({scene:S}),m=requestAnimationFrame(D)};return m=requestAnimationFrame(D),()=>{_=!0,cancelAnimationFrame(m),w.disconnect(),window.removeEventListener(`pointermove`,T),b.remove(),x.remove(),l.getExtension(`WEBGL_lose_context`)?.loseContext(),l.canvas.remove()}},[t]),(0,l.jsx)(`div`,{ref:n,className:`studio-surface-shader`})}export{p as default};