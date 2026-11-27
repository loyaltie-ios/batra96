import{a as e,i as t,n}from"./realty-C8tpS4nb.js";import{i as r,n as i,r as a,t as o}from"./Triangle-qFQnJErr.js";var s=new Uint8Array(4);function c(e){return!(e&e-1)}var l=1,u=class{constructor(e,{image:t,target:n=e.TEXTURE_2D,type:r=e.UNSIGNED_BYTE,format:i=e.RGBA,internalFormat:a=i,wrapS:o=e.CLAMP_TO_EDGE,wrapT:s=e.CLAMP_TO_EDGE,wrapR:c=e.CLAMP_TO_EDGE,generateMipmaps:u=n===(e.TEXTURE_2D||e.TEXTURE_CUBE_MAP),minFilter:d=u?e.NEAREST_MIPMAP_LINEAR:e.LINEAR,magFilter:f=e.LINEAR,premultiplyAlpha:p=!1,unpackAlignment:m=4,flipY:h=n==(e.TEXTURE_2D||e.TEXTURE_3D),anisotropy:g=0,level:_=0,width:v,height:y=v,length:b=1}={}){this.gl=e,this.id=l++,this.image=t,this.target=n,this.type=r,this.format=i,this.internalFormat=a,this.minFilter=d,this.magFilter=f,this.wrapS=o,this.wrapT=s,this.wrapR=c,this.generateMipmaps=u,this.premultiplyAlpha=p,this.unpackAlignment=m,this.flipY=h,this.anisotropy=Math.min(g,this.gl.renderer.parameters.maxAnisotropy),this.level=_,this.width=v,this.height=y,this.length=b,this.texture=this.gl.createTexture(),this.store={image:null},this.glState=this.gl.renderer.state,this.state={},this.state.minFilter=this.gl.NEAREST_MIPMAP_LINEAR,this.state.magFilter=this.gl.LINEAR,this.state.wrapS=this.gl.REPEAT,this.state.wrapT=this.gl.REPEAT,this.state.anisotropy=0}bind(){this.glState.textureUnits[this.glState.activeTextureUnit]!==this.id&&(this.gl.bindTexture(this.target,this.texture),this.glState.textureUnits[this.glState.activeTextureUnit]=this.id)}update(e=0){let t=!(this.image===this.store.image&&!this.needsUpdate);if((t||this.glState.textureUnits[e]!==this.id)&&(this.gl.renderer.activeTexture(e),this.bind()),t){if(this.needsUpdate=!1,this.flipY!==this.glState.flipY&&(this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL,this.flipY),this.glState.flipY=this.flipY),this.premultiplyAlpha!==this.glState.premultiplyAlpha&&(this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,this.premultiplyAlpha),this.glState.premultiplyAlpha=this.premultiplyAlpha),this.unpackAlignment!==this.glState.unpackAlignment&&(this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,this.unpackAlignment),this.glState.unpackAlignment=this.unpackAlignment),this.minFilter!==this.state.minFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MIN_FILTER,this.minFilter),this.state.minFilter=this.minFilter),this.magFilter!==this.state.magFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MAG_FILTER,this.magFilter),this.state.magFilter=this.magFilter),this.wrapS!==this.state.wrapS&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_S,this.wrapS),this.state.wrapS=this.wrapS),this.wrapT!==this.state.wrapT&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_T,this.wrapT),this.state.wrapT=this.wrapT),this.wrapR!==this.state.wrapR&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_R,this.wrapR),this.state.wrapR=this.wrapR),this.anisotropy&&this.anisotropy!==this.state.anisotropy&&(this.gl.texParameterf(this.target,this.gl.renderer.getExtension(`EXT_texture_filter_anisotropic`).TEXTURE_MAX_ANISOTROPY_EXT,this.anisotropy),this.state.anisotropy=this.anisotropy),this.image){if(this.image.width&&(this.width=this.image.width,this.height=this.image.height),this.target===this.gl.TEXTURE_CUBE_MAP)for(let e=0;e<6;e++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+e,this.level,this.internalFormat,this.format,this.type,this.image[e]);else if(ArrayBuffer.isView(this.image))this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,this.image):(this.target===this.gl.TEXTURE_2D_ARRAY||this.target===this.gl.TEXTURE_3D)&&this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,this.image);else if(this.image.isCompressedTexture)for(let e=0;e<this.image.length;e++)this.gl.compressedTexImage2D(this.target,e,this.internalFormat,this.image[e].width,this.image[e].height,0,this.image[e].data);else this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.format,this.type,this.image):this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,this.image);this.generateMipmaps&&(!this.gl.renderer.isWebgl2&&(!c(this.image.width)||!c(this.image.height))?(this.generateMipmaps=!1,this.wrapS=this.wrapT=this.gl.CLAMP_TO_EDGE,this.minFilter=this.gl.LINEAR):this.gl.generateMipmap(this.target)),this.onUpdate&&this.onUpdate()}else if(this.target===this.gl.TEXTURE_CUBE_MAP)for(let e=0;e<6;e++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,s);else this.width?this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,null):this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,null):this.gl.texImage2D(this.target,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,s);this.store.image=this.image}}},d=class{constructor(e,{width:t=e.canvas.width,height:n=e.canvas.height,target:r=e.FRAMEBUFFER,color:i=1,depth:a=!0,stencil:o=!1,depthTexture:s=!1,wrapS:c=e.CLAMP_TO_EDGE,wrapT:l=e.CLAMP_TO_EDGE,wrapR:d=e.CLAMP_TO_EDGE,minFilter:f=e.LINEAR,magFilter:p=f,type:m=e.UNSIGNED_BYTE,format:h=e.RGBA,internalFormat:g=h,unpackAlignment:_,premultiplyAlpha:v}={}){this.gl=e,this.width=t,this.height=n,this.depth=a,this.stencil=o,this.buffer=this.gl.createFramebuffer(),this.target=r,this.gl.renderer.bindFramebuffer(this),this.textures=[];let y=[];for(let r=0;r<i;r++)this.textures.push(new u(e,{width:t,height:n,wrapS:c,wrapT:l,wrapR:d,minFilter:f,magFilter:p,type:m,format:h,internalFormat:g,unpackAlignment:_,premultiplyAlpha:v,flipY:!1,generateMipmaps:!1})),this.textures[r].update(),this.gl.framebufferTexture2D(this.target,this.gl.COLOR_ATTACHMENT0+r,this.gl.TEXTURE_2D,this.textures[r].texture,0),y.push(this.gl.COLOR_ATTACHMENT0+r);y.length>1&&this.gl.renderer.drawBuffers(y),this.texture=this.textures[0],s&&(this.gl.renderer.isWebgl2||this.gl.renderer.getExtension(`WEBGL_depth_texture`))?(this.depthTexture=new u(e,{width:t,height:n,minFilter:this.gl.NEAREST,magFilter:this.gl.NEAREST,format:this.stencil?this.gl.DEPTH_STENCIL:this.gl.DEPTH_COMPONENT,internalFormat:e.renderer.isWebgl2?this.stencil?this.gl.DEPTH24_STENCIL8:this.gl.DEPTH_COMPONENT16:this.gl.DEPTH_COMPONENT,type:this.stencil?this.gl.UNSIGNED_INT_24_8:this.gl.UNSIGNED_INT}),this.depthTexture.update(),this.gl.framebufferTexture2D(this.target,this.stencil?this.gl.DEPTH_STENCIL_ATTACHMENT:this.gl.DEPTH_ATTACHMENT,this.gl.TEXTURE_2D,this.depthTexture.texture,0)):(a&&!o&&(this.depthBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_COMPONENT16,t,n),this.gl.framebufferRenderbuffer(this.target,this.gl.DEPTH_ATTACHMENT,this.gl.RENDERBUFFER,this.depthBuffer)),o&&!a&&(this.stencilBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.stencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.STENCIL_INDEX8,t,n),this.gl.framebufferRenderbuffer(this.target,this.gl.STENCIL_ATTACHMENT,this.gl.RENDERBUFFER,this.stencilBuffer)),a&&o&&(this.depthStencilBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthStencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_STENCIL,t,n),this.gl.framebufferRenderbuffer(this.target,this.gl.DEPTH_STENCIL_ATTACHMENT,this.gl.RENDERBUFFER,this.depthStencilBuffer))),this.gl.renderer.bindFramebuffer({target:this.target})}setSize(e,t){if(this.width!==e||this.height!==t){this.width=e,this.height=t,this.gl.renderer.bindFramebuffer(this);for(let n=0;n<this.textures.length;n++)this.textures[n].width=e,this.textures[n].height=t,this.textures[n].needsUpdate=!0,this.textures[n].update(),this.gl.framebufferTexture2D(this.target,this.gl.COLOR_ATTACHMENT0+n,this.gl.TEXTURE_2D,this.textures[n].texture,0);this.depthTexture?(this.depthTexture.width=e,this.depthTexture.height=t,this.depthTexture.needsUpdate=!0,this.depthTexture.update(),this.gl.framebufferTexture2D(this.target,this.gl.DEPTH_ATTACHMENT,this.gl.TEXTURE_2D,this.depthTexture.texture,0)):(this.depthBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_COMPONENT16,e,t)),this.stencilBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.stencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.STENCIL_INDEX8,e,t)),this.depthStencilBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthStencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_STENCIL,e,t))),this.gl.renderer.bindFramebuffer({target:this.target})}}},f=e(t(),1),p=n(),m={silk:{pattern:`dot`,wave:`silk`,spacing:9,markSize:.95,depth:.95,light:0,shine:.8,contrast:1.2,speed:.35,scale:1,direction:20},ocean:{pattern:`dot`,wave:`swell`,spacing:10,markSize:.9,depth:.42,light:0,shine:1,contrast:1.2,speed:.5,scale:1,direction:100},pond:{pattern:`dot`,wave:`ripple`,spacing:10,markSize:.9,depth:.55,light:0,shine:1.2,contrast:1.2,speed:.5,scale:1,direction:35},lines:{pattern:`line`,wave:`silk`,spacing:12,markSize:.42,depth:.9,light:0,shine:.6,contrast:1.2,speed:.3,scale:1,direction:20},terminal:{pattern:`glyph`,wave:`ripple`,spacing:13,markSize:.95,depth:.75,light:0,shine:.9,contrast:1.4,speed:.3,scale:1.1,direction:200},mesh:{pattern:`plus`,wave:`silk`,spacing:14,markSize:.8,depth:.95,light:0,shine:1,contrast:1.45,speed:.4,scale:1.1,direction:325}},h={dot:0,square:1,plus:2,line:3,glyph:4},g={silk:0,swell:1,ripple:2},_={none:0,edges:1,center:2,bottom:3,top:4},v=`.:-=+*#%@`,y=`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,b=128,ee=520,x=8,S=60,C=45e5,te=2,w=(e,t,n)=>Math.min(Math.max(e,t),n),ne=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],T=(e,t)=>{try{let n=document.createElement(`canvas`).getContext(`2d`);if(!n)return t;n.fillStyle=`#000000`,n.fillStyle=e;let r=n.fillStyle;if(r.startsWith(`#`)){let e=parseInt(r.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255,1]}let i=r.match(/[\d.]+/g);return!i||i.length<3?t:[Number(i[0])/255,Number(i[1])/255,Number(i[2])/255,i[3]?Number(i[3]):1]}catch{return t}},E=e=>{let t=Array.from(e&&e.length?e:v),n=Math.ceil(Math.sqrt(t.length)),r=Math.ceil(t.length/n),i=document.createElement(`canvas`);i.width=n*b,i.height=r*b;let a=i.getContext(`2d`);return a?(a.fillStyle=`#ffffff`,a.textAlign=`center`,a.textBaseline=`middle`,a.font=`500 ${Math.round(b*.86)}px ${y}`,t.forEach((e,t)=>{let r=t%n*b+b/2,i=Math.floor(t/n)*b+b/2;a.fillText(e,r,i)}),{canvas:i,columns:n,lines:r,count:t.length}):null},D=`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,O=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 uSize;
uniform float uDpr;
uniform vec2 uOrigin;
uniform vec2 uPitch;
uniform int uWave;
uniform float uTime;
uniform float uUnit;
uniform vec2 uHeading;
uniform float uAmp;
uniform float uDepth;
uniform vec3 uLight;
uniform float uShine;
uniform float uContrast;
uniform float uInk;
uniform float uOpacity;
uniform int uFade;
uniform float uFadeSize;
uniform float uAppear;
uniform sampler2D tRipple;
uniform float uRipple;
out vec4 fragColor;

const float FOLDS = 5.5;

uvec3 scramble(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  return v;
}

vec3 lattice(vec3 corner) {
  uvec3 h = scramble(uvec3(ivec3(corner) + 4096));
  return vec3(h & 65535u) / 32767.5 - 1.0;
}

float gradientNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = p - i;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n000 = dot(lattice(i), f);
  float n100 = dot(lattice(i + vec3(1.0, 0.0, 0.0)), f - vec3(1.0, 0.0, 0.0));
  float n010 = dot(lattice(i + vec3(0.0, 1.0, 0.0)), f - vec3(0.0, 1.0, 0.0));
  float n110 = dot(lattice(i + vec3(1.0, 1.0, 0.0)), f - vec3(1.0, 1.0, 0.0));
  float n001 = dot(lattice(i + vec3(0.0, 0.0, 1.0)), f - vec3(0.0, 0.0, 1.0));
  float n101 = dot(lattice(i + vec3(1.0, 0.0, 1.0)), f - vec3(1.0, 0.0, 1.0));
  float n011 = dot(lattice(i + vec3(0.0, 1.0, 1.0)), f - vec3(0.0, 1.0, 1.0));
  float n111 = dot(lattice(i + vec3(1.0, 1.0, 1.0)), f - vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
    mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y),
    u.z
  );
}

vec2 turn(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}

float surface(vec2 p, float t) {
  if (uWave == 0) {
    vec2 side = vec2(-uHeading.y, uHeading.x);
    float u = dot(p, uHeading);
    float v = dot(p, side);
    float bend = gradientNoise(vec3(v * 0.85, u * 0.3, t * 0.05)) * 1.7 + 0.4 * sin(v * 1.6 + t * 0.2);
    float phase = u * FOLDS + bend - t * 0.45;
    float swell = 0.6 + 0.4 * gradientNoise(vec3(u * 0.55 + 3.0, v * 0.45, t * 0.04));
    float fold = sin(phase) + 0.32 * sin(2.0 * phase + 1.3);
    float ripple = 0.16 * sin(u * FOLDS * 2.5 + bend * 1.9 - t * 0.9 + 2.1);
    return (fold + ripple) * swell;
  }
  if (uWave == 1) {
    float bend = gradientNoise(vec3(p * 0.6, t * 0.05)) * 0.6;
    float phase = dot(p, uHeading) * 15.0 + bend * 2.2 - t * 1.4;
    float swell = sin(phase) + 0.3 * sin(2.0 * phase - 0.8);
    float roll = 0.75 + 0.25 * gradientNoise(vec3(p * 0.9 + 11.0, t * 0.05));
    return 0.8 * swell * roll;
  }
  float r = length(p + uHeading * 1.2);
  float bend = gradientNoise(vec3(p * 1.2, t * 0.05)) * 0.1;
  return sin((r + bend) * 9.0 - t * 1.8) * (0.45 + 0.55 * exp(-(r - 0.6) * 0.8));
}

float heightAt(vec2 css) {
  float h = surface((css - 0.5 * uSize) / uUnit, uTime) * uAmp;
  if (uRipple > 0.0) h += texture(tRipple, css / uSize).r * uRipple;
  return h;
}

void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec2 center = uOrigin + (cell + 0.5) * uPitch;
  vec2 css = center / uDpr;
  vec2 uv = css / uSize;
  float e = max(uPitch.y / uDpr, 4.0);
  float h = heightAt(css);
  float hx = (heightAt(css + vec2(e, 0.0)) - heightAt(css - vec2(e, 0.0))) / (2.0 * e);
  float hy = (heightAt(css + vec2(0.0, e)) - heightAt(css - vec2(0.0, e))) / (2.0 * e);
  vec2 grad = vec2(hx, hy) * uUnit * uDepth * 0.4;
  vec3 n = normalize(vec3(-grad, 1.0));

  float diffuse = clamp(dot(n, uLight), 0.0, 1.0);
  vec3 halfway = normalize(uLight + vec3(0.0, 0.0, 1.0));
  float spec = pow(clamp(dot(n, halfway), 0.0, 1.0), 160.0) * uShine * 1.15;
  float hollow = 0.7 + 0.3 * clamp(h * 0.5 + 0.5, 0.0, 1.0);
  float tone = clamp(diffuse * hollow * 0.78 + spec, 0.0, 1.0);
  tone = clamp((tone - 0.42) * uContrast + 0.42, 0.0, 1.0);

  float level = uInk > 0.5 ? pow(clamp(1.0 - tone / 0.46, 0.0, 1.0), 2.4) * 0.72 : pow(tone, 2.2);
  float emphasis = uInk > 0.5 ? smoothstep(0.55, 0.95, level) : clamp(spec * 1.6, 0.0, 1.0);

  float fade = 1.0;
  vec2 c = uv * 2.0 - 1.0;
  if (uFade == 1) {
    fade = 1.0 - smoothstep(1.0 - uFadeSize, 1.18, length(c));
  } else if (uFade == 2) {
    fade = mix(0.05, 1.0, smoothstep(0.08, 0.08 + uFadeSize, length(c * vec2(1.0, 1.35))));
  } else if (uFade == 3) {
    fade = smoothstep(0.0, uFadeSize, uv.y);
  } else if (uFade == 4) {
    fade = smoothstep(0.0, uFadeSize, 1.0 - uv.y);
  }

  float reach = length(css - 0.5 * uSize) / max(0.5 * length(uSize), 1.0);
  float appear = smoothstep(reach - 0.05, reach + 0.3, uAppear * 1.35);

  float alpha = uOpacity * fade * appear * (0.22 + 0.78 * level);
  float lift = clamp(h * uDepth * 0.42, -0.48, 0.48);
  fragColor = vec4(level, alpha, emphasis, lift + 0.5);
}
`,k=`#version 300 es
precision highp float;
uniform sampler2D tState;
uniform vec2 uTexel;
uniform vec2 uSize;
uniform vec2 uFrom;
uniform vec2 uTo;
uniform float uRadius;
uniform float uImpulse;
uniform float uDamping;
out vec4 fragColor;

void main() {
  vec2 uv = gl_FragCoord.xy * uTexel;
  vec2 state = texture(tState, uv).rg;
  float left = texture(tState, uv - vec2(uTexel.x, 0.0)).r;
  float right = texture(tState, uv + vec2(uTexel.x, 0.0)).r;
  float below = texture(tState, uv - vec2(0.0, uTexel.y)).r;
  float above = texture(tState, uv + vec2(0.0, uTexel.y)).r;
  float next = ((left + right + below + above) * 0.5 - state.g) * uDamping;
  vec2 p = uv * uSize;
  vec2 segment = uTo - uFrom;
  float along = clamp(dot(p - uFrom, segment) / max(dot(segment, segment), 1e-4), 0.0, 1.0);
  float d = length(p - uFrom - segment * along) / uRadius;
  next -= uImpulse * exp(-d * d * 2.0);
  fragColor = vec4(next, state.r, 0.0, 1.0);
}
`,A=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D tField;
uniform sampler2D tAtlas;
uniform vec2 uOrigin;
uniform vec2 uPitch;
uniform vec2 uGrid;
uniform int uPattern;
uniform float uMarkSize;
uniform float uStroke;
uniform vec3 uColor;
uniform vec3 uAccent;
uniform vec4 uBackground;
uniform vec3 uAtlas;
out vec4 fragColor;

float box(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float coverage(vec2 local, float level) {
  float span = uPitch.y * uMarkSize;
  float area = max(sqrt(level), 0.14);
  if (uPattern == 0) {
    return clamp(0.5 - (length(local) - 0.5 * span * area), 0.0, 1.0);
  }
  if (uPattern == 1) {
    float extent = 0.5 * span * area;
    return clamp(0.5 - box(local, vec2(extent), extent * 0.3), 0.0, 1.0);
  }
  if (uPattern == 2) {
    float arm = 0.5 * span * mix(0.3, 1.0, level);
    float width = 0.5 * uStroke;
    return clamp(0.5 - min(box(local, vec2(arm, width), width), box(local, vec2(width, arm), width)), 0.0, 1.0);
  }
  if (uAtlas.z < 1.0) return 0.0;
  vec2 g = local / span + 0.5;
  if (g.x < 0.0 || g.y < 0.0 || g.x > 1.0 || g.y > 1.0) return 0.0;
  float index = min(floor(level * uAtlas.z), uAtlas.z - 1.0);
  vec2 tile = vec2(mod(index, uAtlas.x), floor(index / uAtlas.x));
  vec2 atlasUv = (tile + vec2(g.x, 1.0 - g.y)) / uAtlas.xy;
  vec2 texel = 1.0 / (span * uAtlas.xy);
  return textureGrad(tAtlas, atlasUv, vec2(texel.x, 0.0), vec2(0.0, texel.y)).a;
}

vec4 lineInk(vec2 rel) {
  float fx = rel.x / uPitch.x - 0.5;
  float c0 = clamp(floor(fx), 0.0, uGrid.x - 1.0);
  float c1 = min(c0 + 1.0, uGrid.x - 1.0);
  float t = clamp(fx - c0, 0.0, 1.0);
  float row = floor(rel.y / uPitch.y);
  vec4 ink = vec4(0.0);
  for (int k = -1; k <= 1; k++) {
    float cy = row + float(k);
    if (cy < 0.0 || cy >= uGrid.y) continue;
    vec4 a = texelFetch(tField, ivec2(int(c0), int(cy)), 0);
    vec4 b = texelFetch(tField, ivec2(int(c1), int(cy)), 0);
    vec4 f = mix(a, b, t);
    if (f.g < 0.002) continue;
    float y = (cy + 0.5 + f.a - 0.5) * uPitch.y;
    float slope = (b.a - a.a) * uPitch.y / uPitch.x;
    float thickness = max(uStroke, uPitch.y * uMarkSize * f.r);
    float d = abs(rel.y - y) / sqrt(1.0 + slope * slope) - 0.5 * thickness;
    float alpha = clamp(0.5 - d, 0.0, 1.0) * f.g;
    if (alpha > ink.a) ink = vec4(mix(uColor, uAccent, f.b) * alpha, alpha);
  }
  return ink;
}

void main() {
  vec2 rel = gl_FragCoord.xy - uOrigin;
  vec4 background = vec4(uBackground.rgb * uBackground.a, uBackground.a);
  vec4 ink = vec4(0.0);
  if (uPattern == 3) {
    ink = lineInk(rel);
  } else {
    float cx = floor(rel.x / uPitch.x);
    float row = floor(rel.y / uPitch.y);
    if (cx >= 0.0 && cx < uGrid.x) {
      for (int k = -1; k <= 1; k++) {
        float cy = row + float(k);
        if (cy < 0.0 || cy >= uGrid.y) continue;
        vec4 f = texelFetch(tField, ivec2(int(cx), int(cy)), 0);
        if (f.g < 0.002) continue;
        vec2 center = (vec2(cx, cy) + 0.5) * uPitch + vec2(0.0, (f.a - 0.5) * uPitch.y);
        float alpha = coverage(rel - center, f.r) * f.g;
        if (alpha > ink.a) ink = vec4(mix(uColor, uAccent, f.b) * alpha, alpha);
      }
    }
  }
  fragColor = ink + background * (1.0 - ink.a);
}
`,j=({preset:e=`silk`,pattern:t,wave:n,spacing:s,markSize:c,depth:l,light:y,shine:b,contrast:j,speed:re,scale:M,direction:N,color:P=`#ffffff`,backgroundColor:F=`#000000`,opacity:I=1,fade:L=`edges`,fadeSize:R=.5,characters:z=v,interactive:B=!0,cursorSize:V=50,cursorStrength:H=.6,intro:U=!0,paused:W=!1,className:G=``,style:K})=>{let q=(0,f.useRef)(null),ie=(0,f.useRef)(null),J=(0,f.useRef)(null),Y=m[e]||m.silk,X=(e,t)=>e??Y[t],ae=(0,f.useMemo)(()=>({color:T(P,[1,1,1,1]),background:T(F,[0,0,0,1])}),[P,F]);return(0,f.useEffect)(()=>{ie.current={...ae,pattern:X(t,`pattern`),wave:X(n,`wave`),spacing:X(s,`spacing`),markSize:X(c,`markSize`),depth:X(l,`depth`),light:X(y,`light`),shine:X(b,`shine`),contrast:X(j,`contrast`),speed:X(re,`speed`),scale:X(M,`scale`),direction:X(N,`direction`),opacity:I,fade:L,fadeSize:R,characters:z,interactive:B,cursorSize:V,cursorStrength:H,intro:U,paused:W},J.current?.()}),(0,f.useEffect)(()=>{let e=q.current;if(!e)return;let t;try{t=new a({alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1})}catch{return}let n=t.gl;if(!t.isWebgl2){n.getExtension(`WEBGL_lose_context`)?.loseContext();return}n.clearColor(0,0,0,0);let s=n.canvas;s.style.display=`block`,s.style.width=`100%`,s.style.height=`100%`,s.setAttribute(`aria-hidden`,`true`),e.appendChild(s);let c=new o(n),l=new u(n),f=!!n.getExtension(`EXT_color_buffer_float`),p=e=>{n.deleteFramebuffer(e.buffer),n.deleteTexture(e.texture.texture)},m=(e,t)=>new d(n,{width:e,height:t,depth:!1,minFilter:n.NEAREST,magFilter:n.NEAREST}),v=(e,t)=>new d(n,{width:e,height:t,depth:!1,type:n.HALF_FLOAT,format:n.RGBA,internalFormat:n.RGBA16F,minFilter:n.LINEAR,magFilter:n.LINEAR}),y=m(1,1),b=null,T=new u(n,{generateMipmaps:!0,minFilter:n.LINEAR_MIPMAP_LINEAR,magFilter:n.LINEAR,flipY:!1}),j={uSize:{value:[1,1]},uDpr:{value:1},uOrigin:{value:[0,0]},uPitch:{value:[1,1]},uWave:{value:0},uTime:{value:0},uUnit:{value:ee},uHeading:{value:[1,0]},uAmp:{value:0},uDepth:{value:.5},uLight:{value:[0,0,1]},uShine:{value:.8},uContrast:{value:1},uInk:{value:0},uOpacity:{value:1},uFade:{value:0},uFadeSize:{value:.5},uAppear:{value:0},tRipple:{value:l},uRipple:{value:0}},re=new i(n,{geometry:c,program:new r(n,{vertex:D,fragment:O,uniforms:j,depthTest:!1,depthWrite:!1})}),M={tState:{value:l},uTexel:{value:[1,1]},uSize:{value:[1,1]},uFrom:{value:[0,0]},uTo:{value:[0,0]},uRadius:{value:40},uImpulse:{value:0},uDamping:{value:.975}},N=new i(n,{geometry:c,program:new r(n,{vertex:D,fragment:k,uniforms:M,depthTest:!1,depthWrite:!1})}),P={tField:{value:y.texture},tAtlas:{value:T},uOrigin:{value:[0,0]},uPitch:{value:[1,1]},uGrid:{value:[1,1]},uPattern:{value:0},uMarkSize:{value:.9},uStroke:{value:2},uColor:{value:[1,1,1]},uAccent:{value:[1,1,1]},uBackground:{value:[0,0,0,1]},uAtlas:{value:[1,1,0]}},F=new i(n,{geometry:c,program:new r(n,{vertex:D,fragment:A,uniforms:P,depthTest:!1,depthWrite:!1})}),I=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1,L=1,R=1,z=0,B=performance.now(),V=0,H=0,U=!0,W=!0,G=!0,K=0,Y=!1,X=0,ae=``,Z={x:0,y:0,inside:!1,placed:!1,lastX:0,lastY:0,burst:0},oe=()=>{if(!f)return;let e=w(Math.ceil(L/x),4,512),t=w(Math.ceil(R/x),4,512);b&&b.width===e&&b.height===t||(b&&(p(b.read),p(b.write)),b={width:e,height:t,read:v(e,t),write:v(e,t)},Y=!1)},se=()=>{b&&([b.read,b.write].forEach(e=>{t.bindFramebuffer(e),n.viewport(0,0,e.width,e.height),n.clear(n.COLOR_BUFFER_BIT)}),t.bindFramebuffer())},ce=e=>{if(e.characters===ae)return;ae=e.characters;let t=E(e.characters);t&&(T.image=t.canvas,P.uAtlas.value=[t.columns,t.lines,t.count])},le=!1,ue=()=>{L=Math.max(1,e.clientWidth),R=Math.max(1,e.clientHeight),t.dpr=Math.min(window.devicePixelRatio||1,2,Math.sqrt(C/(L*R))),t.setSize(L,R),oe(),G=!0},de=()=>{le=!0,Q()},fe=(e,n,r)=>{X=Math.min(X+r*S,4);let i=w(n.cursorStrength,0,1),a=Math.hypot(Z.x-Z.lastX,Z.y-Z.lastY),o=(Z.inside?Math.min(a/14,1)*.35*i:0)+Z.burst*i;for(Z.burst=0,M.uTexel.value=[1/e.width,1/e.height],M.uSize.value=[L,R],M.uFrom.value=[Z.lastX,R-Z.lastY],M.uTo.value=[Z.x,R-Z.y],M.uRadius.value=w(n.cursorSize,8,400);X>=1;){--X,M.tState.value=e.read.texture,M.uImpulse.value=o,t.render({scene:N,target:e.write,clear:!1});let n=e.read;e.read=e.write,e.write=n,o=0}Z.lastX=Z.x,Z.lastY=Z.y},pe=e=>{if(z=0,le&&(le=!1,ue()),!W)return;let r=ie.current,i=Math.min(.05,Math.max(1/240,(e-B)/1e3));if(B=e,!r)return;let a=!r.paused&&!I&&r.speed!==0;a&&(V+=i*r.speed),H=r.intro&&!I?Math.min(1,H+i/te):1;let o=1-(1-w(H/.75,0,1))**3,s=w((H-.1)/.9,0,1),c=s*s*(3-2*s),u=r.interactive&&!I&&!!b&&r.cursorStrength>0;u&&Z.inside&&!Z.placed&&(Z.lastX=Z.x,Z.lastY=Z.y,Z.placed=!0),u&&(Z.inside||Z.burst>0)&&(K=e+5e3);let d=u&&e<K;d&&b?(fe(b,r,i),Y=!0):Y&&=(se(),!1);let f=h[r.pattern]??0;f===4&&ce(r);let v=n.canvas.width,x=n.canvas.height,S=v/L,C=Math.max(4,Math.round(w(r.spacing,4,120)*S)),T=f===3?Math.max(2,Math.round(C/4)):C,E=Math.min(4096,Math.ceil(v/T)+1),D=Math.min(4096,Math.ceil(x/C)+2),O=[Math.floor((v-E*T)/2),Math.floor((x-D*C)/2)];(y.width!==E||y.height!==D)&&(p(y),y=m(E,D),P.tField.value=y.texture);let k=r.direction*Math.PI/180,A=(r.direction+180+w(r.light,-90,90))*Math.PI/180,M=r.background,N=M[3]>.02?ne(r.color)<ne(M):ne(r.color)<.5;j.uSize.value=[L,R],j.uDpr.value=S,j.uOrigin.value=O,j.uPitch.value=[T,C],j.uWave.value=g[r.wave]??0,j.uTime.value=V,j.uUnit.value=ee*w(r.scale,.2,5),j.uHeading.value=[Math.cos(k),Math.sin(k)],j.uAmp.value=c,j.uDepth.value=w(r.depth,0,1.5),j.uLight.value=[Math.cos(A)*.78,Math.sin(A)*.78,.62],j.uShine.value=w(r.shine,0,2),j.uContrast.value=w(r.contrast,.3,3),j.uInk.value=+!!N,j.uOpacity.value=w(r.opacity,0,1),j.uFade.value=_[r.fade]??0,j.uFadeSize.value=w(r.fadeSize,.05,1),j.uAppear.value=o,j.tRipple.value=b&&Y?b.read.texture:l,j.uRipple.value=Y?.32:0,t.render({scene:re,target:y}),P.uOrigin.value=O,P.uPitch.value=[T,C],P.uGrid.value=[E,D],P.uPattern.value=f,P.uMarkSize.value=w(r.markSize,.05,1),P.uStroke.value=f===3?.9*S:Math.max(1.1*S,C*.08);let q=+!N,J=N?.35:.55;P.uColor.value=r.color.slice(0,3),P.uAccent.value=r.color.slice(0,3).map(e=>e+(q-e)*J),P.uBackground.value=M,t.render({scene:F}),G=!1,U&&!document.hidden&&(a||H<1||d||G)&&(z=requestAnimationFrame(pe))},Q=()=>{!z&&U&&W&&!document.hidden&&(B=performance.now(),z=requestAnimationFrame(pe))},me=t=>{let n=e.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;return{x:r,y:i,inside:r>=0&&i>=0&&r<=n.width&&i<=n.height}},he=e=>{let t=me(e);Z.x=t.x,Z.y=t.y,t.inside!==Z.inside&&(Z.placed=!1),Z.inside=t.inside,t.inside&&Q()},ge=e=>{let t=me(e);t.inside&&(Z.x=t.x,Z.y=t.y,Z.inside||(Z.lastX=t.x,Z.lastY=t.y),Z.burst=1.2,Q())},$=()=>{Z.inside=!1,Z.placed=!1,Q()},_e=e=>{e.relatedTarget||$()},ve=e=>{e.pointerType===`touch`&&$()},ye=()=>{document.hidden?(cancelAnimationFrame(z),z=0):Q()};window.addEventListener(`pointermove`,he,{passive:!0}),window.addEventListener(`pointerdown`,ge,{passive:!0}),window.addEventListener(`pointerout`,_e,{passive:!0}),window.addEventListener(`pointerup`,ve,{passive:!0}),window.addEventListener(`blur`,$),document.addEventListener(`visibilitychange`,ye);let be=new ResizeObserver(de);be.observe(e);let xe=new IntersectionObserver(([e])=>{U=e.isIntersecting,Q()});return xe.observe(e),J.current=()=>{G=!0,Q()},de(),()=>{W=!1,U=!1,cancelAnimationFrame(z),be.disconnect(),xe.disconnect(),window.removeEventListener(`pointermove`,he),window.removeEventListener(`pointerdown`,ge),window.removeEventListener(`pointerout`,_e),window.removeEventListener(`pointerup`,ve),window.removeEventListener(`blur`,$),document.removeEventListener(`visibilitychange`,ye),J.current=null,b&&(p(b.read),p(b.write)),p(y),n.deleteTexture(T.texture),n.getExtension(`WEBGL_lose_context`)?.loseContext(),s.parentNode&&s.parentNode.removeChild(s)}},[]),(0,p.jsx)(`div`,{ref:q,className:`pattern-waves ${G}`.trim(),style:K})};export{j as default};