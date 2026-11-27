import {useEffect,useRef,useState} from 'react';

// RGB and its original alpha mask travel in one ordinary H.264 frame. This
// preserves transparency in Safari too, without keying out real black pixels.
export default function AlphaVideo({name,label,poster,className=''}){
 const canvasRef=useRef(null),videoRef=useRef(null),[ready,setReady]=useState(false);
 useEffect(()=>{
  const canvas=canvasRef.current,video=videoRef.current;
  const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});
  if(!gl)return;
  const shaders=[];let program,texture,buffer,frame,visible=false,disposed=false;
  const compile=(type,source)=>{const shader=gl.createShader(type);shaders.push(shader);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error('Video shader');return shader;};
  try{
   program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,'attribute vec2 position;varying vec2 uv;void main(){uv=vec2((position.x+1.0)*0.5,(1.0-position.y)*0.5);gl_Position=vec4(position,0.0,1.0);}'));
   gl.attachShader(program,compile(gl.FRAGMENT_SHADER,'precision mediump float;uniform sampler2D image;varying vec2 uv;void main(){vec3 rgb=texture2D(image,vec2(uv.x*0.5,uv.y)).rgb;float a=texture2D(image,vec2(0.5+uv.x*0.5,uv.y)).r;gl_FragColor=vec4(rgb*a,a);}'));
   gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Video program');gl.useProgram(program);
   buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
   const position=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
   texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(gl.getUniformLocation(program,'image'),0);
  }catch{shaders.forEach(s=>gl.deleteShader(s));if(program)gl.deleteProgram(program);return;}
  const cancel=()=>{if(frame!==undefined){if(video.cancelVideoFrameCallback)video.cancelVideoFrameCallback(frame);else cancelAnimationFrame(frame);frame=undefined;}};
  const render=()=>{
   frame=undefined;if(disposed||!visible||document.hidden)return;
   if(video.readyState>=2){
    try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,video);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);setReady(true);}catch{setReady(false);return;}
   }
   frame=video.requestVideoFrameCallback?video.requestVideoFrameCallback(render):requestAnimationFrame(render);
  };
  const resume=()=>{cancel();if(visible&&!document.hidden){video.play().catch(()=>{});render();}else video.pause();};
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume();},{rootMargin:'150px'});observer.observe(canvas);
  document.addEventListener('visibilitychange',resume);
  const lost=e=>{e.preventDefault();cancel();video.pause();setReady(false);};canvas.addEventListener('webglcontextlost',lost);
  return ()=>{disposed=true;cancel();observer.disconnect();document.removeEventListener('visibilitychange',resume);canvas.removeEventListener('webglcontextlost',lost);video.pause();gl.deleteTexture(texture);gl.deleteBuffer(buffer);gl.deleteProgram(program);shaders.forEach(s=>gl.deleteShader(s));};
 },[]);
 return <div className={`case-image alpha-video ${className}`} role="img" aria-label={label}>
  <img className="alpha-poster" src={poster} alt="" style={{visibility:ready?'hidden':'visible'}}/>
  <canvas ref={canvasRef} width="960" height="720" style={{visibility:ready?'visible':'hidden'}} aria-hidden="true"/>
  <video ref={videoRef} className="alpha-source" src={`/assets/${name}-packed.mp4`} muted loop playsInline preload="metadata" disablePictureInPicture disableRemotePlayback aria-hidden="true" tabIndex={-1}/>
 </div>;
}
