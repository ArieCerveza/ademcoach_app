var e=new URL(`poppins-latin-500-normal-CuJcEvRp.woff2`,import.meta.url).href;const t={beats:[0,1],first:0,bpm:60,confidence:0,source:`manual`};function n(e){return e?.grid&&e.grid.beats.length>=2?e.grid:t}function r(e,t){let n=Math.min(8,e.length-1),r=e.length-1;return t?(e[r]-e[r-n])/n:(e[n]-e[0])/n}function i(e,t){let{beats:n}=e,i=n.length-1;if(t<=n[0])return(t-n[0])/r(n,!1)-e.first;if(t>=n[i])return i+(t-n[i])/r(n,!0)-e.first;let a=0,o=i;for(;o-a>1;){let e=a+o>>1;n[e]<=t?a=e:o=e}return a+(t-n[a])/(n[o]-n[a])-e.first}function a(e){return Math.max(.5,e.in+e.holdIn+e.out+e.holdOut)}const o=1e-6;function s(e,t){let r=i(n(e.assets[t.assetId]),t.from);return r<=o?0:Math.ceil(r/4-o)*4}function c(e,t,i){let a=t.block,o=function(e,t){let{beats:n}=e,i=t+e.first,a=n.length-1;if(i<=0)return n[0]+i*r(n,!1);if(i>=a)return n[a]+(i-a)*r(n,!0);let o=Math.floor(i);return n[o]+(i-o)*(n[o+1]-n[o])}(n(e.assets[a.assetId]),i+s(e,a));return t.start+(o-a.from)/a.speed}function l(e,t,r){let a=t.block;return i(n(e.assets[a.assetId]),a.from+(r-t.start)*a.speed)-s(e,a)}function u(e,t,n){if(e.length<2)return e;let r=e.length-1,i=e[r]-e[r-1];if(t-e[r]>Math.max(12,2*i))return e;let a=Math.max(0,r-4),o=t-e[a],s=Math.max(1,Math.round(o/((i+n)/2))),c=Array.from({length:s},(e,t)=>i+(n-i)*(t+.5)/s),l=o/c.reduce((e,t)=>e+t,0),u=e.slice(0,a+1);for(let e of c)u.push(u[u.length-1]+e*l);return u[u.length-1]=t,u}function d(e,t,r){if(r.longHold<=0||typeof r.recoveryHold!=`number`)return{in:0,hold:0,out:0};let i=60/n(e.assets[t.assetId]).bpm/t.speed,a=(e,t,n)=>Math.min(n,Math.max(t,e));return{in:a(r.in*i,2.5,5),hold:r.recoveryHold,out:a(r.out*i,3.5,7)}}function f(e,t){let n=[],r=[],i=e.blocks,s=e=>e.type===`song`?Math.max(.1,(e.to-e.from)/e.speed):Math.max(1,e.seconds),g=t,_=-1/0,v=0;i.forEach((t,l)=>{let u=s(t),f=i[l+1],p=t.transition.kind===`cut`?0:t.transition.seconds;p=Math.max(0,Math.min(p,u*.45,f?s(f)*.45:1/0));let m=0;if(t.type===`pause`){let t=_-g+p+function(e,t){if(t?.type!==`song`||!t.breaths.length)return 0;let n={block:t,start:0,end:0,fadeIn:0,fadeOut:0,kind:`cut`,extended:0};return Math.max(0,-Math.min(...t.breaths.map(t=>c(e,n,t.start))))}(e,f);t>u&&(m=t-u,u=t)}let h={block:t,start:g,end:g+u,fadeIn:v,fadeOut:p,kind:t.transition.kind,extended:m};if(n.push(h),g=h.end-(f?p:0),v=p,t.type===`song`){let n=f?.type===`pause`?h.end-p:h.end,i=[...t.breaths].sort((e,t)=>e.start-t.start);i.forEach((s,l)=>{let u=i[l+1],f=s.end===null?n:1/0;if(u&&(f=Math.min(f,c(e,h,u.start))),c(e,h,s.start)>=h.end-o)return;let p=function(e,t,n,r,i){let s=a(n),l=n=>c(e,t,n),u=n.start;for(;l(u)<r-o;)u+=s;let d=[l(u)];for(;d.length<2e4;){let e=u+s;if(n.end!==null&&e>n.end+.25||l(e-.25)>i)break;u=e,d.push(l(u))}return d}(e,h,s,_,f);if(!(p.length<2)&&(r.push({part:s,placed:h,edges:p}),s.longHold>0)){let n=d(e,t,s);_=p[p.length-1]+s.longHold+n.in+n.hold+n.out}})}});let y=Math.min(0,...r.map(e=>e.edges[0]));if(y<-1e-6&&t===0)return f(e,-y);for(let e=0;e+1<r.length;e++){let t=r[e],i=r[e+1];if(t.placed===i.placed||i.edges.length<2)continue;let a=i.edges[0];for(;t.edges.length>1&&t.edges[t.edges.length-1]>a+o;){let e=t.edges[t.edges.length-1]-t.edges[t.edges.length-2];if(t.edges[t.edges.length-1]-a<e/2&&t.part.longHold===0)break;t.edges.pop()}for(n.indexOf(i.placed)-n.indexOf(t.placed)===1&&t.part.end===null&&t.part.longHold===0&&(t.edges=u(t.edges,a,i.edges[1]-a));t.edges.length>1&&t.edges[t.edges.length-1]>a+.001;)t.edges.pop()}let b=[],x=r.filter(e=>e.edges.length>1).map(({part:t,placed:n,edges:r})=>{let i=n.block.id,o=function(e){let t=a(e),n=e.in+e.holdIn+e.out+e.holdOut||t;return[[`in`,e.in/n],[`holdIn`,e.holdIn/n],[`out`,e.out/n],[`holdOut`,e.holdOut/n]].filter(([,e])=>e>0)}(t),s=a(t);for(let a=0;a+1<r.length;a++){let u=l(e,n,r[a]),d=c(e,n,u),f=c(e,n,u+s),p=(r[a+1]-r[a])/(f-d),m=0;for(let[l,f]of o){let o=r[a]+(c(e,n,u+m*s)-d)*p;m+=f;let h=r[a]+(c(e,n,u+m*s)-d)*p;b.push({phase:l,start:o,end:h,blockId:i,partId:t.id,index:a})}}let u=r[r.length-1],f=t.longHold,p=r.length-1,m=u+f;f>0&&b.push({phase:`long`,start:u,end:m,blockId:i,partId:t.id,index:p});let h=d(e,n.block,t),g=m+h.in+h.hold;if(h.in>0){let e={blockId:i,partId:t.id,index:p};b.push({...e,phase:`in`,start:m,end:m+h.in,accent:!0}),h.hold>0&&b.push({...e,phase:`longIn`,start:m+h.in,end:g}),b.push({...e,phase:`out`,start:g,end:g+h.out,accent:!0})}return{part:t,blockId:i,start:r[0],end:u,holdEnd:m,release:g,restEnd:g+h.out,breaths:p}});b.sort((e,t)=>e.start-t.start);let{on:S}=e.settings.lastBreath;for(let e of x)if(!(e.part.longHold<=0&&x.some(t=>t!==e&&Math.abs(t.start-e.end)<.5)))for(let t of b)t.partId===e.part.id&&t.index===e.breaths-1&&(t.phase===S||S===`both`&&(t.phase===`in`||t.phase===`out`))&&(t.accent=!0,t.inMusic=t.phase===`out`&&e.part.longHold>0);let C=[];for(let t of e.clips){let r=h(e,n,x,t),i=e.assets[t.assetId];if(r===null||!i)continue;let a=(i.seconds-t.trimStart-t.trimEnd)/p(e,t);a>0&&C.push({clip:t,start:r,end:r+a})}C.sort((e,t)=>e.start-t.start);let{lastBreath:w}=e.settings,T=w.amount>0?w.seconds:m(e,`breath`),E=Math.max(0,...n.map(e=>e.end),...C.map(e=>e.end),...x.map(e=>e.restEnd),...C.map(t=>t.end+m(e,t.clip.track)),...x.map(t=>t.end+m(e,`breath`)),...b.filter(e=>e.accent).map(e=>e.end+T));return{project:e,blocks:n,parts:x,breaths:b,clips:C,speech:function(e,t){let n=[];for(let{clip:r,start:i,end:a}of t){if(r.track!==`voice`)continue;let t=e.assets[r.assetId];for(let[e,o]of t.speech??[[0,t.seconds]]){let t=Math.max(i,i+e-r.trimStart),s=Math.min(a,i+o-r.trimStart);s>t&&n.push([t,s])}}n.sort((e,t)=>e[0]-t[0]);let r=[];for(let[e,t]of n){let n=r[r.length-1];n&&e<=n[1]+.8?n[1]=Math.max(n[1],t):r.push([e,t])}return r}(e,C),duration:E}}function p(e,t){return t.track===`signal`?2**(e.settings.signal.pitch/12):1}function m(e,t){let{amount:n,seconds:r}=e.settings.reverb[t];return n>0?r:0}function h(e,t,n,r){let i=r.auto;if(i){let o=n.find(e=>e.part.id===i.partId);if(!o)return null;if(i.edge===`hold`)return o.part.longHold>0?Math.max(0,o.holdEnd+(i.seconds??0)):null;if(i.edge===`release`){if(o.part.longHold<=0)return null;if(o.release===o.holdEnd)return o.holdEnd+12;let t=e.assets[r.assetId],n=t?.speech?.[t.speech.length-1]?.[1]??t?.seconds??0;return Math.max(o.holdEnd,o.release-n+r.trimStart)}let s=t.find(e=>e.block.id===o.blockId),u=l(e,s,i.edge===`start`?o.start:o.end)-i.breaths*a(o.part);return Math.max(0,c(e,s,u))}let o=t.find(e=>e.block.id===r.blockId);if(!o)return null;let s=o.block.type===`song`?c(e,o,r.at):o.start+r.at;return Math.max(0,s)}function g(e,t){let n=-1,r=e.length;for(;r-n>1;){let i=n+r>>1;e[i].start<=t?n=i:r=i}return n}const _=e=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,e)));async function v(e){return(await navigator.storage.getDirectory()).getDirectoryHandle(e,{create:!0})}const y=e=>e.replace(/[^a-zA-Z0-9._-]/g,`_`);async function b(e,t){try{return await(await(await v(e)).getFileHandle(y(t))).getFile()}catch{return null}}async function x(e,t,n=!1){let r=await(await(await v(e)).getFileHandle(y(t),{create:!0})).createSyncAccessHandle();return n||r.truncate(0),r}const S=[{id:`contours`,name:`Golvende lijnen`},{id:`silk`,name:`Vloeiende zijde`},{id:`bloom`,name:`Ademende bloem`}],C=e=>[0,2,4].map(t=>parseInt(e.slice(t,t+2),16)/255),w=[{id:`lagoon`,name:`Lagune`,colors:[`3fe6b8`,`55b4d8`,`6e74f0`,`ffffff`]},{id:`dusk`,name:`Schemering`,colors:[`ffb199`,`c66bd6`,`3a2f9e`,`fff1e0`]},{id:`forest`,name:`Bos`,colors:[`d7f29b`,`3f9f7f`,`0e4a4f`,`f4ffe6`]},{id:`night`,name:`Nacht`,colors:[`5f7bff`,`26339c`,`0a0f3a`,`b7f7e4`]}].map(e=>({id:e.id,name:e.name,css:e.colors.map(e=>`#${e}`),colors:e.colors.map(C)})),T={contours:4,silk:3,bloom:2},E=`
precision highp float;
uniform vec2 size;
uniform float level, energy, calm, flow;
uniform int style;
uniform vec3 colors[4];
out vec4 result;

// Smooth noise with a period of 256.
float hash(vec2 p) {
  p = mod(p, 256.0);
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  return noise(p) * 0.55 + noise(p * 2.03 + 7.1) * 0.3 + noise(p * 4.1 + 3.7) * 0.15;
}
vec3 ramp(float x) {
  x = clamp(x, 0.0, 1.0);
  return x < 0.5 ? mix(colors[0], colors[1], smoothstep(0.0, 0.5, x)) : mix(colors[1], colors[2], smoothstep(0.5, 1.0, x));
}

// The shape of the wavy rings.
vec3 waves(vec2 p) {
  float r = length(p);
  vec2 d = r > 0.0 ? p / r : vec2(1, 0);
  float t = flow * 0.12;
  float wave = (noise(d * 1.1 + vec2(t, -t) + r * 0.5 + 20.0) - 0.5) * 0.5
             + (noise(d * 2.3 - vec2(t * 1.3, t) + r * 0.8 + 60.0) - 0.5) * (0.12 + 0.12 * energy);
  return vec3(wave * smoothstep(0.0, 0.7, r), 0.0, 0.0);
}

// Wavy rings that become larger with the breath. The lines need all pixels.
vec3 contours(vec2 p, float wave) {
  float x = (length(p) + wave) / (0.74 + 0.72 * level);
  vec3 color = ramp(x * 0.6);
  color += colors[3] * 0.18 * exp(-x * x * 9.0) * (0.4 + level);
  float rings = x * 20.0;
  float w = max(fwidth(rings), 0.0001);
  float edge = abs(fract(rings - 0.5) - 0.5);
  float line = 1.0 - smoothstep(0.055 * (1.0 + energy * 0.8), 0.055 * (1.0 + energy * 0.8) + w * 1.3, edge);
  float fade = smoothstep(1.25, 0.55, x) * smoothstep(0.02, 0.09, x);
  return mix(color, colors[3], line * fade * (0.45 + 0.4 * level));
}

// Folds of light that move like cloth.
vec3 silk(vec2 p) {
  float t = flow * 0.05;
  vec2 q = p * (0.62 - 0.14 * level);
  vec2 w = vec2(noise(q * 1.1 + vec2(t, 20.0 - t)), noise(q * 1.1 + vec2(40.0 - t, t * 0.7)));
  float f = noise(q * 0.9 + w * 1.7 + 80.0) * 0.8 + noise(q * 2.1 + w * 1.2 + 11.0) * 0.2;
  float fold = 0.5 + 0.5 * sin((f * 3.2 + w.x * 1.6 + dot(p, vec2(0.16, 0.34))) * 6.2832);
  float glow = level * exp(-dot(p, p) * 0.9);
  vec3 color = ramp(1.12 - 0.85 * f - 0.55 * glow - 0.16 * fold);
  float light = pow(fold, 3.0) * (0.12 + 0.2 * level + 0.12 * energy);
  color = mix(color, colors[3], light);
  return color * (0.86 + 0.22 * level);
}

// Soft leaves that open with the breath.
vec3 bloom(vec2 p) {
  p *= 0.68;
  float r = length(p), a = atan(p.y, p.x);
  float t = flow * 0.06;
  float soft = (noise(p * 1.2 + t + 30.0) - 0.5) * 0.3;
  vec3 color = ramp(0.62 + r * 0.35 + soft);
  for (int i = 5; i >= 0; i--) {
    float k = float(i);
    float turn = t * (0.7 + 0.12 * k) * (mod(k, 2.0) < 1.0 ? 1.0 : -1.0) + k * 0.41;
    float open = 0.16 + 0.115 * k * (0.35 + 0.75 * level) + 0.10 * level;
    float leaf = 0.5 + 0.5 * cos((a + turn) * 6.0);
    float edge = open * (0.68 + 0.42 * pow(leaf, 0.8) + 0.05 * energy);
    float w = 0.012 + 0.02 * k;
    float inside = smoothstep(edge + w, edge - w, r);
    float rim = exp(-pow((r - edge) / (0.012 + 0.004 * k), 2.0));
    color = mix(color, ramp(0.1 + 0.11 * k + r * 0.35), inside * 0.42);
    color += colors[3] * rim * (0.08 + 0.1 * level + 0.08 * energy);
  }
  return color + colors[3] * 0.24 * exp(-r * r * (26.0 - 14.0 * level));
}

vec3 field(vec2 p) {
  return style == 0 ? waves(p) : style == 1 ? silk(p) : bloom(p);
}
vec2 position() {
  return (gl_FragCoord.xy * 2.0 - size) / size.y;
}`,D=`#version 300 es
${E}
void main() {
  result = vec4(field(position()), 1.0);
}`;var O=class{canvas;gl;field;image;labelTexture;slowTexture;slowBuffer;slowSize=``;textCanvas=new OffscreenCanvas(2,2);text=null;textSize=0;constructor(e){this.canvas=e;let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,powerPreference:`high-performance`});if(!t)throw Error(`WebGL 2 is not available.`);this.gl=t;let n=t.getExtension(`EXT_color_buffer_float`)??t.getExtension(`EXT_color_buffer_half_float`);this.field=n?this.makePass(D):null,this.image=this.makePass((e=>`#version 300 es
${E}
uniform sampler2D label;
uniform sampler2D slow;
void main() {
  vec2 p = position();
  vec3 color = ${e?`texture(slow, gl_FragCoord.xy / size).rgb`:`field(p)`};
  if (style == 0) color = contours(p, color.r);
  color *= 1.0 - 0.14 * calm;
  vec4 text = texture(label, vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size);
  color = color * (1.0 - text.a) + text.rgb;
  // Noise of less than one step prevents bands in the gradients.
  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  result = vec4(color, 1.0);
}`)(n!==null)),t.bindVertexArray(t.createVertexArray()),this.slowTexture=this.makeTexture(1),this.labelTexture=this.makeTexture(0),this.slowBuffer=t.createFramebuffer(),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0)}makePass(e){let{gl:t}=this,n=t.createProgram();for(let[r,i]of[[t.VERTEX_SHADER,`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`],[t.FRAGMENT_SHADER,e]]){let e=t.createShader(r);if(t.shaderSource(e,i),t.compileShader(e),!t.getShaderParameter(e,t.COMPILE_STATUS)&&!t.isContextLost())throw Error(t.getShaderInfoLog(e)??`The shader has an error.`);t.attachShader(n,e)}return t.linkProgram(n),{program:n,at:Object.fromEntries([`size`,`level`,`energy`,`calm`,`flow`,`style`,`colors`,`label`,`slow`].map(e=>[e,t.getUniformLocation(n,e)]))}}makeTexture(e){let{gl:t}=this,n=t.createTexture();t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,n);for(let[e,n]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,e,n);return n}refreshText(){this.text=null}setText(e,t){let{width:n,height:r}=this.canvas,i=`${e}
${t}`;if(i===this.text&&n*1e4+r===this.textSize)return;this.text=i,this.textSize=n*1e4+r,this.textCanvas.width=n,this.textCanvas.height=r;let a=this.textCanvas.getContext(`2d`);a.clearRect(0,0,n,r),a.font=`500 ${Math.round(r*.052)}px Poppins, sans-serif`,a.fillStyle=`#ffffff`,a.shadowColor=`rgba(2, 30, 170, 0.45)`,a.shadowBlur=r*.02,a.fillText(e,r*.075,r*.925),a.font=`500 ${Math.round(r*.036)}px Poppins, sans-serif`,a.textAlign=`right`,a.fillText(function(e,t,n){let r=t;for(let i=t.length-1;i>8&&e.measureText(r).width>n;i--){let e=Math.min(12,i>>1);r=`${t.slice(0,i-e)}…${t.slice(-e)}`}return r}(a,t,n*.8),n-r*.055,r*.085);let o=this.gl;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,this.labelTexture),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,this.textCanvas)}draw(e,t,n){let{gl:r,canvas:i,field:a}=this;if(this.setText(e.text,e.caption),a){let o=T[t]??2,s=Math.ceil(i.width/o),c=Math.ceil(i.height/o);r.activeTexture(r.TEXTURE1),r.bindFramebuffer(r.FRAMEBUFFER,this.slowBuffer),this.slowSize!==`${s}x${c}`&&(this.slowSize=`${s}x${c}`,r.bindTexture(r.TEXTURE_2D,this.slowTexture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA16F,s,c,0,r.RGBA,r.HALF_FLOAT,null),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,this.slowTexture,0)),r.bindTexture(r.TEXTURE_2D,null),this.run(a,s,c,e,t,n),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindTexture(r.TEXTURE_2D,this.slowTexture)}this.run(this.image,i.width,i.height,e,t,n)}run({program:e,at:t},n,r,i,a,o){let{gl:s}=this;s.useProgram(e),s.viewport(0,0,n,r),s.uniform2f(t.size,n,r),s.uniform1f(t.level,i.level),s.uniform1f(t.energy,i.energy),s.uniform1f(t.calm,i.calm),s.uniform1f(t.flow,i.flow),s.uniform1i(t.style,Math.max(0,S.findIndex(e=>e.id===a))),s.uniform3fv(t.colors,(w.find(e=>e.id===o)??w[0]).colors.flat()),s.uniform1i(t.label,0),s.uniform1i(t.slow,1),s.drawArrays(s.TRIANGLES,0,3)}};async function k(e,t){let n=t.reduce((e,t)=>e+24+t.data.length,4),r=new Uint8Array(n),i=new DataView(r.buffer),a=0;for(let e of t)i.setUint32(a,e.data.length),i.setUint32(a+4,+!!e.key),i.setFloat64(a+8,e.timestamp),i.setFloat64(a+16,e.duration),r.set(e.data,a+24),a+=24+e.data.length;i.setUint32(a,0xffffffff);let o=await x(`render`,e);o.write(r),o.flush(),o.close()}var A=class{session;track;key;from;frames;onFrames;packets=[];failure=null;stored=null;image;canvas;encoder;constructor(e,t,n,r,i,a,o){this.session=e,this.track=t,this.key=r,this.from=i,this.frames=a,this.onFrames=o,this.canvas=new OffscreenCanvas(n.width,n.height),this.image=new O(this.canvas),this.encoder=new VideoEncoder({output:(e,t)=>{var n,r,i,a;let o=new Uint8Array(e.byteLength);e.copyTo(o),this.packets.push({data:o,key:e.type===`key`,timestamp:e.timestamp,duration:e.duration??1e6/30}),t?.decoderConfig&&(this.stored??=(n=t.decoderConfig,r=n.description,i=r&&(ArrayBuffer.isView(r)?new Uint8Array(r.buffer,r.byteOffset,r.byteLength):new Uint8Array(r)),a=n.colorSpace,{codec:n.codec,codedWidth:n.codedWidth,codedHeight:n.codedHeight,description:i&&[...i],colorSpace:a&&{primaries:a.primaries,transfer:a.transfer,matrix:a.matrix,fullRange:a.fullRange}}))},error:e=>this.failure=e}),this.encoder.configure(n)}async make(e){let{encoder:t,canvas:n,track:r}=this,{visual:i,palette:a}=this.session.project.settings,o=Math.min(this.frames,(e+1)*300),s=0;for(let c=e*300;c<o;c++){this.image.draw(r.at(this.from+c/30),i,a);let e=Math.round(c*1e6/30),o=new VideoFrame(n,{timestamp:e,duration:Math.round((c+1)*1e6/30)-e,alpha:`discard`});for(t.encode(o,{keyFrame:c%60==0}),o.close();t.encodeQueueSize>6&&!this.failure;)await new Promise(e=>{t.addEventListener(`dequeue`,e,{once:!0}),setTimeout(e,20)});if(this.failure)throw this.failure;++s%15==0&&this.onFrames(15)}if(await t.flush(),this.failure)throw this.failure;if(!this.stored)throw Error(`The video encoder gives no configuration.`);return await k(((e,t)=>`${e}-${t}.part`)(this.key,e),this.packets),this.packets=[],this.onFrames(s%15),this.stored}},j=class{session;energy;calm;flow;constructor(e,t){this.session=e;let n=Math.ceil(e.duration*20)+2,r=new Float32Array(n),i=new Float32Array(n).fill(1);for(let i of e.blocks){let{block:e,start:a,end:o,fadeIn:s,fadeOut:c}=i,l=e.type===`song`?e.assetId:e.source.kind===`asset`?e.source.assetId:null,u=l?t.get(l):void 0,d=e.type===`song`?e.speed:1,f=e.type===`song`?e.from:0;for(let t=Math.max(0,Math.ceil(a*20));t<Math.min(n,o*20);t++){let n=t/20,i=.25;if(u?.length){let e=Math.floor((f+(n-a)*d)*50)%u.length;i=Math.max(u[e]??0,u[e+1]??0)/255}let l=Math.min(1,s?(n-a)/s:1,c?(o-n)/c:1);r[t]+=i*Math.max(0,l)*Math.min(1,e.gain)}}for(let t of e.breaths)t.phase!==`long`&&t.phase!==`longIn`&&i.fill(0,Math.floor(t.start*20),Math.ceil(t.end*20));this.energy=M(r,.12),this.calm=M(i,2),this.flow=new Float64Array(n);for(let e=1;e<n;e++)this.flow[e]=this.flow[e-1]+(.35+.65*(1-this.calm[e]))/20}at(e){let t=Math.max(0,Math.min(this.flow.length-1.001,e*20)),n=Math.floor(t),r=e=>e[n]+(t-n)*(e[n+1]-e[n]),i=function(e,t){let{breaths:n}=e,r=g(n,t),i=n[r];if(i&&t<i.end){let e=(t-i.start)/(i.end-i.start),n=i.phase===`in`?_(e):i.phase===`out`?1-_(e):+(i.phase===`holdIn`||i.phase===`longIn`);return{phase:i.phase,level:n,remaining:i.end-t}}let a=i?t-i.end:t+10,o=n[r+1]?n[r+1].start-t:1e9;return{phase:`rest`,level:_(a/8)*_(o/8)*(.35+.15*Math.sin(2*Math.PI*t/19)),remaining:o}}(this.session,e);return{level:i.level,energy:Math.min(1,r(this.energy)),calm:r(this.calm),flow:r(this.flow),text:this.session.project.settings.showText?P(i):``,caption:N(this.session,e)}}};function M(e,t){let n=1-Math.exp(-1/(t*20)),r=e.slice();for(let e=1;e<r.length;e++)r[e]=r[e-1]+n*(r[e]-r[e-1]);for(let e=r.length-2;e>=0;e--)r[e]=r[e+1]+n*(r[e]-r[e+1]);return r}function N({blocks:e,project:t},r){let i=e[g(e,r)]?.block;if(i?.type!==`song`)return``;let{showTitle:a,showBpm:o}=t.settings,s=t.assets[i.assetId];return[a?s?.name:``,o&&s?.grid?`${Math.round(n(s).bpm*i.speed)} BPM`:``].filter(Boolean).join(`, `)}function P({phase:e,remaining:t}){if(e===`in`)return`Adem in`;if(e===`out`)return`Adem uit`;if(e===`holdIn`||e===`holdOut`)return`Vasthouden`;if(e===`long`||e===`longIn`){let e=Math.ceil(t);return`Vasthouden, nog ${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}return`Rust`}const F=e=>self.postMessage(e);let I=null;async function L(t){if(t.type===`part`){F({type:`part`,part:t.part,config:await I.make(t.part)});return}await new FontFace(`Poppins`,`url(${e})`,{weight:`500`}).load().then(e=>self.fonts.add(e)).catch(()=>void 0);let n=/* @__PURE__ */ new Map;for(let e of Object.keys(t.project.assets)){let t=await b(`envelope`,e);t&&n.set(e,new Uint8Array(await t.arrayBuffer()))}let r=function(e){return f(e,0)}(t.project);I=new A(r,new j(r,n),t.config,t.key,t.from,t.frames,e=>F({type:`frames`,count:e}))}let R=Promise.resolve();self.onmessage=({data:e})=>{R=R.then(()=>L(e)).catch(e=>F({type:`error`,name:e.name,message:e.message}))};