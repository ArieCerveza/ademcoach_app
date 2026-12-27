var ne=new URL(`poppins-latin-500-normal-CuJcEvRp.woff2`,import.meta.url).href;const re={beats:[0,1],first:0,bpm:60,confidence:0,source:`manual`};function P(e){return e?.grid&&e.grid.beats.length>=2?e.grid:re}function F(e,t){let n=Math.min(8,e.length-1),r=e.length-1;return t?(e[r]-e[r-n])/n:(e[n]-e[0])/n}function i(e,t){let{beats:n}=e,r=t+e.first,i=n.length-1;if(r<=0)return n[0]+r*F(n,!1);if(r>=i)return n[i]+(r-i)*F(n,!0);let a=Math.floor(r);return n[a]+(r-a)*(n[a+1]-n[a])}function a(e,t){let{beats:n}=e,r=n.length-1;if(t<=n[0])return(t-n[0])/F(n,!1)-e.first;if(t>=n[r])return r+(t-n[r])/F(n,!0)-e.first;let i=0,a=r;for(;a-i>1;){let e=i+a>>1;n[e]<=t?i=e:a=e}return i+(t-n[i])/(n[a]-n[i])-e.first}function o(e){let t=[],n=e.from,r=e.from;for(let i of e.jumps??[])t.push({from:n,to:i.out,at:r}),r+=i.out-n,n=i.into;return t.push({from:n,to:e.to,at:r}),t}function s(e){return o(e).reduce((e,t)=>e+t.to-t.from,0)}function c(e,t){let n=e.length-1;for(;n>0&&e[n].at>t;)n--;return e[n].from+t-e[n].at}const l=/* @__PURE__ */ new WeakMap;function u(e,t){let n=P(e.assets[t.assetId]),{from:r,to:s,jumps:c}=t;if(!c?.length)return{grid:n,to:s,segments:[{from:r,to:s,at:r}]};let u=l.get(t);if(u&&u.grid===n&&u.from===r&&u.to===s&&u.jumps===c)return u.result;let d=function(e,t){let n=[],r=Math.min(-e.first,Math.ceil(a(e,t[0].from)));t.forEach((o,s)=>{let c=s===t.length-1,l=s===0?r:Math.ceil(a(e,o.from-.06)),u=c?Math.max(e.beats.length-1-e.first,a(e,o.to)):1/0;for(;l<=u;l++){let t=i(e,l);if(!c&&t>=o.to-.06)break;n.push(o.at+t-o.from)}});let o=t[t.length-1];return{grid:{...e,beats:n,first:-r},to:o.at+o.to-o.from,segments:t}}(n,o(t));return l.set(t,{grid:n,from:r,to:s,jumps:c,result:d}),d}const d=/* @__PURE__ */ new WeakMap;function f(e){let{speed:t,tempo:n}=e,r=d.get(e);if(r&&r.speed===t&&r.tempo===n)return r.warp;let i=function(e,t){if(!t.length)return{toTime:t=>t/e,toMusic:t=>t*e,speedAt:()=>e};let n=t.map(t=>p(e*t.factor)),r=[{music:0,time:0,speed:n[0],slope:0}];t.forEach((e,i)=>{let a=r[r.length-1],o=t[i+1],s=o?(n[i+1]-n[i])/(o.at-e.at):0;r.push({music:e.at,time:m(a,e.at),speed:n[i],slope:s})});let i=(e,t)=>{let n=r.length-1;for(;n>0&&r[n][e]>t;)n--;return r[n]};return{toTime:e=>m(i(`music`,e),e),toMusic:e=>{let t=i(`time`,e),n=e-t.time;return t.music+(Math.abs(t.slope)<1e-9?n*t.speed:t.speed*Math.expm1(t.slope*n)/t.slope)},speedAt:e=>{let t=i(`music`,e);return t.speed+t.slope*(e-t.music)}}}(t,n??[]);return d.set(e,{speed:t,tempo:n,warp:i}),i}const p=e=>Math.min(1.6,Math.max(.5,e));function m(e,t){let n=t-e.music;return e.time+(Math.abs(e.slope)<1e-9?n/e.speed:Math.log1p(e.slope*n/e.speed)/e.slope)}function h(e){return Math.max(.5,e.in+e.holdIn+e.out+e.holdOut)}const g=1e-6;function _(e,t){let n=a(u(e,t).grid,t.from);return n<=g?0:Math.ceil(n/4-g)*4}function v(e,t,n){let r=t.block,a=i(u(e,r).grid,n+_(e,r));return t.start+f(r).toTime(a-r.from)}function y(e,t,n){let r=t.block;return a(u(e,r).grid,r.from+f(r).toMusic(n-t.start))-_(e,r)}function b(e,t,n){if(e.length<2)return e;let r=e.length-1,i=e[r]-e[r-1];if(t-e[r]>Math.max(12,2*i))return e;let a=Math.max(0,r-4),o=t-e[a],s=Math.max(1,Math.round(o/((i+n)/2))),c=Array.from({length:s},(e,t)=>i+(n-i)*(t+.5)/s),l=o/c.reduce((e,t)=>e+t,0),u=e.slice(0,a+1);for(let e of c)u.push(u[u.length-1]+e*l);return u[u.length-1]=t,u}function x(e,t){let{on:n}=e.settings.lastBreath;return(t===`in`||t===`out`)&&(n===t||n===`both`)}function S(e,{part:t,edges:n,endsIn:r}){if(n.length<2)return 0;let i=n[n.length-1]-n[n.length-2];return r?e.settings.lastBreath.on===`none`?0:i*(e.settings.lastBreath.stretch-1):i*w(t).reduce((t,[n,r])=>t+(x(e,n)?r:0),0)*(e.settings.lastBreath.stretch-1)}function C(e,t,n){if(n.longHold<=0||typeof n.recoveryHold!=`number`)return{in:0,hold:0,out:0};let r=60/P(e.assets[t.assetId]).bpm/f(t).speedAt(s(t)),i=(e,t,n)=>Math.min(n,Math.max(t,e));return n.endWith===`in`?{in:0,hold:0,out:i(n.out*r,3.5,7)}:{in:i(n.in*r,2.5,5),hold:n.recoveryHold,out:i(n.out*r,3.5,7)}}function w(e){let t=h(e),n=e.in+e.holdIn+e.out+e.holdOut||t;return[[`in`,e.in/n],[`holdIn`,e.holdIn/n],[`out`,e.out/n],[`holdOut`,e.holdOut/n]].filter(([,e])=>e>0)}function T(e,t){let n=[],r=[],i=e.blocks,a=e=>e.type===`song`?Math.max(.1,f(e).toTime(s(e))):Math.max(1,e.seconds),o=t,c=-1/0,l=0;i.forEach((t,s)=>{let u=a(t),d=i[s+1],f=t.transition.kind===`cut`?0:t.transition.seconds;f=Math.max(0,Math.min(f,u*.45,d?a(d)*.45:1/0));let p=0;if(t.type===`pause`){let t=c-o+f+function(e,t){if(t?.type!==`song`||!t.breaths.length)return 0;let n={block:t,start:0,end:0,fadeIn:0,fadeOut:0,kind:`cut`,extended:0};return Math.max(0,-Math.min(...t.breaths.map(t=>v(e,n,t.start))))}(e,d);t>u&&(p=t-u,u=t)}let m={block:t,start:o,end:o+u,fadeIn:l,fadeOut:f,kind:t.transition.kind,extended:p};if(n.push(m),o=m.end-(d?f:0),l=f,t.type===`song`){let n=d?.type===`pause`?m.end-f:m.end,i=[...t.breaths].sort((e,t)=>e.start-t.start);i.forEach((a,o)=>{let s=i[o+1],l=a.end===null?n:1/0;if(s&&(l=Math.min(l,v(e,m,s.start))),v(e,m,a.start)>=m.end-g)return;let u=function(e,t,n,r,i){let a=h(n),o=n=>v(e,t,n),s=n.start;for(;o(s)<r-g;)s+=a;let c=[o(s)];for(;c.length<2e4;){let e=s+a;if(n.end!==null&&e>n.end+.25||o(e-.25)>i)break;s=e,c.push(o(s))}return c}(e,m,a,c,l);if(u.length<2)return;let f=!s&&a.end===null&&a.longHold<=0&&d?.type===`song`&&d.breaths.length>0,p=a.endWith===`in`&&!f;if(p&&function(e,t,n,r,i){let a=r.length-1,o=n=>v(e,t,n),s=r=>o(y(e,t,r)+n.in),c=s(r[a]);c<=(n.end===null?i:Math.min(i,o(n.end)))+.1?r.push(c):a>0&&(r[a]=s(r[a-1]))}(e,m,a,u,l),r.push({part:a,placed:m,edges:u,endsIn:p}),a.longHold>0){let n=C(e,t,a);c=u[u.length-1]+S(e,{part:a,edges:u,endsIn:p})+a.longHold+n.in+n.hold+n.out}})}});let u=Math.min(0,...r.map(e=>e.edges[0]));if(u<-1e-6&&t===0)return T(e,-u);for(let e=0;e+1<r.length;e++){let t=r[e],i=r[e+1];if(t.placed===i.placed||i.edges.length<2)continue;let a=i.edges[0];for(;t.edges.length>1&&t.edges[t.edges.length-1]>a+g;){let e=t.edges[t.edges.length-1]-t.edges[t.edges.length-2];if(t.edges[t.edges.length-1]-a<e/2&&t.part.longHold===0)break;t.edges.pop()}for(n.indexOf(i.placed)-n.indexOf(t.placed)===1&&t.part.end===null&&t.part.longHold===0&&(t.edges=b(t.edges,a,i.edges[1]-a));t.edges.length>1&&t.edges[t.edges.length-1]>a+.001;)t.edges.pop()}let d=[],p=r.filter(e=>e.edges.length>1),m=p.map(({part:t,placed:n,edges:r,endsIn:i})=>{let a=r[r.length-1],o=Math.min(1/0,...p.filter(e=>e.edges[0]>=a-.5&&e.edges!==r).map(e=>e.edges[0])),s=t.longHold<=0&&o-a<.5,c=t.longHold>0?1/0:o-a,l=s?0:S(e,{part:t,edges:r,endsIn:i}),u=Math.min(l,c),f=n.block.id,m=w(t),g=h(t),_=r.length-(i?2:1);for(let a=0;a<_;a++){let o=y(e,n,r[a]),c=v(e,n,o),p=v(e,n,o+g),h=(r[a+1]-r[a])/(p-c),_=a===r.length-2&&!s&&!i,b=0,S=0;for(let[i,s]of m){let p=r[a]+(v(e,n,o+b*g)-c)*h+S;b+=s;let m=_&&x(e,i);m&&l>0&&(S+=s*(r[a+1]-r[a])*(e.settings.lastBreath.stretch-1)*(u/l));let y={phase:i,start:p,end:r[a]+(v(e,n,o+b*g)-c)*h+S,blockId:f,partId:t.id,index:a};m&&(y.accent=!0),d.push(y)}}let b=a+u;if(i){let n=e.settings.lastBreath.on!==`none`;d.push({phase:`in`,start:r[_],end:b,blockId:f,partId:t.id,index:_,...n?{accent:n}:{}})}let T=t.longHold,E=r.length-1,D=b+T;T>0&&d.push({phase:i?`longIn`:`long`,start:b,end:D,blockId:f,partId:t.id,index:E});let O=C(e,n.block,t),k=D+O.in+O.hold;if(O.out>0){let e={blockId:f,partId:t.id,index:E};O.in>0&&d.push({...e,phase:`in`,start:D,end:D+O.in,accent:!0}),O.hold>0&&d.push({...e,phase:`longIn`,start:D+O.in,end:k}),d.push({...e,phase:`out`,start:k,end:k+O.out,accent:!0})}return{part:t,blockId:f,start:r[0],end:b,beatEnd:a,holdEnd:D,release:k,restEnd:k+O.out,breaths:E}});d.sort((e,t)=>e.start-t.start);let _=[];for(let t of e.clips){let r=O(e,n,m,t),i=e.assets[t.assetId];if(r===null||!i)continue;let a=(i.seconds-t.trimStart-t.trimEnd)/E(e,t);a>0&&_.push({clip:t,start:r,end:r+a})}_.sort((e,t)=>e.start-t.start);let{lastBreath:k}=e.settings,A=k.amount>0?k.seconds:D(e,`breath`),j=Math.max(0,...n.map(e=>e.end),..._.map(e=>e.end),...m.map(e=>e.restEnd),..._.map(t=>t.end+D(e,t.clip.track)),...m.map(t=>t.end+D(e,`breath`)),...d.filter(e=>e.accent).map(e=>e.end+A));return{project:e,blocks:n,parts:m,breaths:d,clips:_,speech:function(e,t){let n=[];for(let{clip:r,start:i,end:a}of t){if(r.track!==`voice`)continue;let t=e.assets[r.assetId];for(let[e,o]of t.speech??[[0,t.seconds]]){let t=Math.max(i,i+e-r.trimStart),s=Math.min(a,i+o-r.trimStart);s>t&&n.push([t,s])}}n.sort((e,t)=>e[0]-t[0]);let r=[];for(let[e,t]of n){let n=r[r.length-1];n&&e<=n[1]+.8?n[1]=Math.max(n[1],t):r.push([e,t])}return r}(e,_),duration:j}}function E(e,t){return t.track===`signal`?2**(e.settings.signal.pitch/12):1}function D(e,t){let{amount:n,seconds:r}=e.settings.reverb[t];return n>0?r:0}function O(e,t,n,r){let i=r.auto;if(i){let a=n.find(e=>e.part.id===i.partId);if(!a)return null;let o=r.track===`signal`;if(i.edge===`hold`&&a.part.endWith===`in`&&(o||r.assetId===`builtin.voice.recovery`))return null;if(i.edge===`hold`)return a.part.longHold>0?Math.max(0,a.holdEnd+(i.seconds??0)):null;if(i.edge===`release`){if(a.part.longHold<=0)return null;if(o)return a.release;if(a.restEnd===a.holdEnd)return a.holdEnd+12;let t=e.assets[r.assetId],n=t?.speech?.[t.speech.length-1]?.[1]??t?.seconds??0;return Math.max(a.end,a.release-n+r.trimStart)}let s=t.find(e=>e.block.id===a.blockId),c=y(e,s,i.edge===`start`?a.start:i.breaths>0?a.beatEnd:a.end)-i.breaths*h(a.part);return Math.max(0,v(e,s,c))}let a=t.find(e=>e.block.id===r.blockId);if(!a)return null;let o=a.block.type===`song`?v(e,a,r.at):a.start+r.at;return Math.max(0,o)}function k(e,t){let n=-1,r=e.length;for(;r-n>1;){let i=n+r>>1;e[i].start<=t?n=i:r=i}return n}const A=e=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,e)));async function j(e){return(await navigator.storage.getDirectory()).getDirectoryHandle(e,{create:!0})}const M=e=>e.replace(/[^a-zA-Z0-9._-]/g,`_`);async function ee(e,t){try{return await(await(await j(e)).getFileHandle(M(t))).getFile()}catch{return null}}async function te(e,t,n=!1){let r=await(await(await j(e)).getFileHandle(M(t),{create:!0})).createSyncAccessHandle();return n||r.truncate(0),r}const N={columns:54,rows:62,vertices:63},e=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 size;
// 0: hills, 1: mountains, 2: sea, 3: sphere.
uniform int kind;
// The breath (0 to 1), the loudness of the music and a clock.
uniform float level, energy, flow;
// The position of the camera on its route.
uniform float route;
// 1.0 for the image, and -1.0 for the mirror image in the water.
uniform float mirror;
uniform vec3 sun, sunColor, zenith, horizon;
uniform float night, haze;
uniform vec3 colors[4];
// The number of particles. 1.0 is normal.
uniform float particles;
// For the sphere in front of another image: the height of its middle, its size, and its share. Otherwise 0, 1 and 0.
uniform vec3 ahead;

const float FOCUS = 1.35;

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
const mat2 TURN = mat2(0.8, 0.6, -0.6, 0.8);
float fbm(vec2 p) {
  float sum = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += noise(p) * a;
    p = TURN * p * 2.03 + 17.3;
    a *= 0.5;
  }
  return sum;
}

float road(float z) { return sin(z * 0.045) * 4.5; }

// The height of the land. The water is at height 0.
float land(vec2 p) {
  float h;
  if (kind == 0) {
    h = noise(p * 0.065) * 5.6 + noise(TURN * p * 0.15 + 9.0) * 2.4 + noise(p * 0.42) * 0.5 + noise(p * 1.1) * 0.12;
  } else {
    float a = 7.6, weight = 1.0;
    vec2 q = p * 0.055;
    h = 0.0;
    for (int i = 0; i < 6; i++) {
      float r = 1.0 - abs(noise(q) * 2.0 - 1.0);
      r *= r * weight;
      weight = clamp(r * 1.7, 0.0, 1.0);
      h += r * a;
      a *= 0.48;
      q = TURN * q * 2.07 + 5.1;
    }
  }
  float side = abs(p.x - road(p.y)) + (noise(p * 0.22 + 40.0) - 0.5) * 5.0;
  float valley = kind == 0 ? smoothstep(1.5, 17.0, side) : smoothstep(2.0, 24.0, side);
  return -0.45 + valley * (h + 0.75);
}

// Waves with sharp tops. Each wave pulls the next smaller waves with it.
float waves(vec2 p, int count) {
  float a = 1.0, f = 1.0, speed = 1.5, sum = 0.0, total = 0.0, turn = 0.0;
  p *= 0.32;
  for (int i = 0; i < count; i++) {
    vec2 d = vec2(sin(turn), cos(turn));
    float x = dot(d, p) * f + flow * speed;
    float v = exp(sin(x) - 1.0);
    p -= d * v * cos(x) * a * 0.3;
    sum += v * a;
    total += a;
    a *= 0.81;
    f *= 1.19;
    speed *= 1.07;
    turn += 1232.399963;
  }
  return sum / total;
}
float seaHeight(vec2 p, int count) { return (waves(p, count) - 0.45) * (1.9 + 1.5 * level); }

vec3 eye() {
  float y = kind == 0 ? 2.1 : kind == 1 ? 2.3 : 2.5;
  return vec3(road(route), y + 0.55 * level, route);
}
float yaw() { return 0.16 * cos(route * 0.045); }
const float PITCH = 0.045;

vec4 project(vec3 p) {
  vec3 d = p - eye();
  float s = sin(yaw()), c = cos(yaw());
  d = vec3(d.x * c - d.z * s, d.y, d.x * s + d.z * c);
  d = vec3(d.x, d.y * cos(PITCH) + d.z * sin(PITCH), d.z * cos(PITCH) - d.y * sin(PITCH));
  return vec4(d.x * FOCUS * size.y / size.x, d.y * FOCUS, 160.0 * (d.z - 0.1) / 159.9 * 2.0 - d.z, d.z);
}
// The direction of a pixel. "at" goes from -1 to 1.
vec3 direction(vec2 at) {
  vec3 d = vec3(at.x * size.x / size.y / FOCUS, at.y / FOCUS, 1.0);
  d = vec3(d.x, d.y * cos(PITCH) - d.z * sin(PITCH), d.z * cos(PITCH) + d.y * sin(PITCH));
  float s = sin(yaw()), c = cos(yaw());
  return normalize(vec3(d.x * c + d.z * s, d.y, d.z * c - d.x * s));
}

// Without the clouds and the sun itself. The mist in the distance has this color.
vec3 air(vec3 d) {
  vec3 color = mix(horizon, zenith, 1.0 - exp(-max(d.y, 0.0) * 3.2));
  float s = max(dot(d, sun), 0.0);
  return color + sunColor * (pow(s, 5.0) * 0.12 + pow(s, 40.0) * 0.3) * (0.6 + 0.7 * level);
}
vec3 sky(vec3 d) {
  vec3 color = air(d);
  if (d.y > 0.0) {
    vec2 p = d.xz / (d.y + 0.16);
    float n = fbm(p * 0.75 + vec2(flow * 0.012, 3.0));
    float cover = smoothstep(0.46, 0.8, n) * smoothstep(0.0, 0.16, d.y);
    float thick = smoothstep(0.5, 0.95, fbm(p * 0.75 + sun.xz * 0.16 + vec2(flow * 0.012, 3.0)));
    float s = max(dot(d, sun), 0.0);
    vec3 cloud = mix(horizon * 1.1 + sunColor * (0.22 + 0.5 * pow(s, 8.0)), mix(zenith, horizon, 0.45), thick * 0.75);
    if (night > 0.0) {
      vec2 q = d.xy / (d.z + 0.6) * 95.0;
      vec2 cell = floor(q);
      float star = hash(cell + 11.0);
      vec2 place = fract(q) - 0.5 - 0.5 * (vec2(hash(cell + 31.0), hash(cell + 57.0)) - 0.5);
      color += night * step(0.93, star) * smoothstep(0.13, 0.0, length(place)) * (star - 0.9) * 9.0 * smoothstep(0.02, 0.3, d.y) * vec3(0.8, 0.9, 1.0);
    }
    float disk = night > 0.0 ? smoothstep(0.99925, 0.99945, s) : smoothstep(0.9993, 0.9997, s);
    color += sunColor * disk * (night > 0.0 ? 1.1 : 3.0);
    color = mix(color, cloud, cover * 0.72);
  }
  return color;
}
// The breath opens the mist.
vec3 mist(vec3 color, vec3 d, float far) {
  float x = far * haze * (1.25 - 0.5 * level);
  return mix(color, air(vec3(d.x, max(d.y, 0.02), d.z)), 1.0 - exp(-x * sqrt(x)));
}
`,t=`${e}
// Converts light into a color for the screen. A little noise prevents bands.
vec4 shown(vec3 light) {
  vec3 x = max(light, 0.0) * 0.95;
  x = clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
  return vec4(pow(x, vec3(1.0 / 2.2)) + (hash(gl_FragCoord.xy) - 0.5) / 255.0, 1.0);
}
`,n=`#version 300 es
out vec2 at;
void main() {
  at = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(at, 0.0, 1.0);
}`,r=`${t}
in vec2 at;
out vec4 result;
void main() {
  if (kind == 3) {
    // A dark room with a soft light around the sphere.
    float r = length(at * vec2(size.x / size.y, 1.0));
    vec3 dark = pow(colors[2], vec3(2.2)) * 0.07;
    vec3 glow = pow(mix(colors[1], colors[2], 0.4), vec3(2.2));
    float wide = 0.42 + 0.4 * level;
    vec3 color = dark * (1.25 - 0.35 * r) + glow * (0.05 + 0.2 * level) * exp(-r * r / (wide * wide));
    result = shown(color);
    return;
  }
  result = shown(sky(direction(at)));
}`,ie=`${e}
out vec3 place;
out vec3 normal;
out float shade;
float height(vec2 p) { return kind == 2 ? seaHeight(p, 10) : land(p); }
void main() {
  float i = float(gl_VertexID % 321 - 160);
  float row = float(gl_VertexID / 321);
  // The points stay at the same place in the world when the camera moves.
  float x = i * 0.13 + sign(i) * i * i * 0.0031;
  float z = (floor(route / 0.3) + row) * 0.3;
  float h = height(vec2(x, z));
  shade = 1.0;
  if (kind == 2) {
    normal = vec3(0.0, 1.0, 0.0);
  } else {
    float e = 0.12;
    normal = vec3(h - land(vec2(x + e, z)), e, h - land(vec2(x, z + e)));
    // Look for higher land in the direction of the sun.
    vec2 way = sun.xz / max(length(sun.xz), 0.001);
    float rise = sun.y / max(length(sun.xz), 0.001);
    float t = 0.5;
    for (int k = 0; k < 7; k++) {
      shade = min(shade, 0.5 + 2.2 * (h + 0.05 + rise * t - land(vec2(x, z) + way * t)) / t);
      t *= 1.7;
    }
    shade = clamp(shade, 0.0, 1.0);
  }
  place = vec3(x, h, z);
  gl_Position = project(vec3(x, h * mirror, z));
}`,ae=`${t}
in vec3 place;
in vec3 normal;
in float shade;
out vec4 result;

vec3 sea(vec3 d, float far) {
  float e = 0.012 + far * 0.0012;
  float h = seaHeight(place.xz, 16);
  vec3 n = normalize(vec3(h - seaHeight(place.xz + vec2(e, 0), 16), e, h - seaHeight(place.xz + vec2(0, e), 16)));
  n = normalize(mix(n, vec3(0, 1, 0), 0.85 * min(1.0, sqrt(far * 0.009))));
  float facing = max(dot(n, -d), 0.0);
  float mirrorPart = 0.03 + 0.97 * pow(1.0 - facing, 5.0);
  vec3 r = reflect(d, n);
  r.y = abs(r.y);
  vec3 deep = mix(horizon, zenith, 0.6) * vec3(0.05, 0.13, 0.16) + sunColor * vec3(0.0, 0.02, 0.022);
  // Light goes through the tops of the waves.
  float top = smoothstep(0.1, 1.5, place.y);
  vec3 through = (horizon * vec3(0.1, 0.3, 0.28) + sunColor * vec3(0.03, 0.1, 0.09)) * top;
  vec3 color = mix(deep + through, air(r), mirrorPart);
  color += sunColor * pow(max(dot(r, sun), 0.0), 420.0) * 3.0;
  float foam = smoothstep(0.62, 1.0, waves(place.xz, 16) + 0.12 * noise(place.xz * 5.0)) * (1.0 - smoothstep(10.0, 40.0, far));
  return mix(color, horizon * 0.7 + sunColor * 0.3, foam * 0.5);
}

void main() {
  vec3 way = place - eye();
  float far = length(way);
  vec3 d = way / far;
  if (kind == 2) {
    result = shown(mist(sea(d, far), d, far * 0.8));
    return;
  }
  // The mirror image shows only the land above the water, and the image shows no land below the water.
  if (place.y < 0.0) discard;
  // Small bumps give detail between the points of the net.
  vec2 p = place.xz;
  float near = 1.0 / (1.0 + far * 0.09);
  float e = 0.03;
  float b0 = noise(p * 2.6) * 0.09 + noise(p * 8.0) * 0.03;
  vec2 bump = vec2(noise((p + vec2(e, 0)) * 2.6) * 0.09 + noise((p + vec2(e, 0)) * 8.0) * 0.03, noise((p + vec2(0, e)) * 2.6) * 0.09 + noise((p + vec2(0, e)) * 8.0) * 0.03);
  vec3 n = normalize(normalize(normal) + vec3(b0 - bump.x, 0.0, b0 - bump.y) / e * near * (kind == 1 ? 1.3 : 0.7));
  float flat_ = normalize(normal).y;
  float broad = noise(p * 0.35 + 3.0), fine = noise(p * 3.1), grain = mix(0.5, noise(p * 11.0), near);
  vec3 color;
  if (kind == 0) {
    color = mix(vec3(0.045, 0.105, 0.02), vec3(0.17, 0.2, 0.045), broad * 0.75 + fine * 0.25);
    color = mix(color, vec3(0.22, 0.16, 0.075), smoothstep(0.55, 0.9, noise(p * 0.8 + 30.0)) * 0.35);
    color *= 0.72 + 0.56 * grain;
    color = mix(color, vec3(0.17, 0.14, 0.11) * (0.7 + 0.6 * fine), smoothstep(0.78, 0.6, flat_));
  } else {
    float layers = noise(vec2(place.y * 2.4 + broad * 3.0, broad * 4.0));
    color = mix(vec3(0.09, 0.08, 0.075), vec3(0.24, 0.215, 0.19), layers * 0.6 + fine * 0.4) * (0.75 + 0.5 * grain);
    vec3 grass = mix(vec3(0.05, 0.09, 0.025), vec3(0.13, 0.15, 0.05), fine);
    color = mix(color, grass, smoothstep(3.4, 1.6, place.y + broad * 1.6) * smoothstep(0.6, 0.8, flat_));
    float snow = smoothstep(4.6, 6.4, place.y + (fine - 0.5) * 1.6 + broad * 1.8) * smoothstep(0.42, 0.62, flat_ + (grain - 0.5) * 0.15);
    color = mix(color, vec3(0.78, 0.83, 0.9), snow);
  }
  color = mix(vec3(0.15, 0.125, 0.09) * (0.8 + 0.4 * grain), color, smoothstep(0.02, 0.35, place.y + (fine - 0.5) * 0.2));
  float direct = max(dot(n, sun), 0.0) * shade;
  vec3 above = mix(horizon, zenith, 0.5);
  vec3 light = sunColor * direct * 2.6 + above * (0.42 + 0.5 * n.y) * (0.65 + 0.35 * shade) + horizon * 0.14 * (1.0 - n.y);
  // A thin edge of light when the sun is behind the land.
  light += sunColor * pow(1.0 - max(dot(n, -d), 0.0), 4.0) * max(dot(d, sun), 0.0) * 0.6 * shade;
  color = mist(color * light, d, far);
  result = shown(color);
  if (mirror < 0.0) {
    // The water shows less of the land when you look down into it.
    result.a = 0.3 + 0.55 * pow(1.0 - clamp(place.y / far * 1.6, 0.0, 1.0), 3.0);
  }
}`,oe=`${e}
out vec3 place;
void main() {
  vec2 p = vec2(gl_VertexID % 2, gl_VertexID / 2);
  place = vec3((p.x - 0.5) * 300.0, 0.0, route - 1.0 + p.y * 150.0);
  gl_Position = project(place);
}`,se=`${t}
in vec3 place;
out vec4 result;
float ripple(vec2 p) { return noise(p * vec2(1.6, 2.6) + vec2(flow * 0.3, flow * 0.45)) * 0.6 + noise(p * vec2(4.1, 6.3) - vec2(flow * 0.5, -flow * 0.4)) * 0.25; }
void main() {
  vec3 way = place - eye();
  float far = length(way);
  vec3 d = way / far;
  float e = 0.05;
  float h = ripple(place.xz);
  vec2 slope = vec2(h - ripple(place.xz + vec2(e, 0)), h - ripple(place.xz + vec2(0, e))) / e;
  vec3 n = normalize(vec3(slope.x, 1.0 / (0.07 / (1.0 + far * 0.12)), slope.y));
  float mirrorPart = 0.04 + 0.96 * pow(1.0 - max(dot(n, -d), 0.0), 5.0);
  vec3 r = reflect(d, n);
  r.y = abs(r.y);
  vec3 deep = mix(horizon, zenith, 0.5) * vec3(0.06, 0.12, 0.13);
  vec3 color = mix(deep, sky(r), clamp(mirrorPart * 1.15, 0.0, 1.0)) + sunColor * pow(max(dot(r, sun), 0.0), 500.0) * 2.0;
  result = shown(mist(color, d, far));
}`,ce=`${e}
out vec3 place;
out vec3 normal;
out float inside;
out float tint;
void main() {
  vec2 cell = vec2(gl_InstanceID % ${N.columns} - ${N.columns/2}, float(gl_InstanceID / ${N.columns}) + floor(route / 1.05));
  vec2 p = (cell + 0.9 * vec2(hash(cell + 3.0), hash(cell + 91.0))) * vec2(1.15, 1.05);
  float h = land(p);
  float wood = noise(p * 0.13 + 70.0);
  float highest = kind == 0 ? 5.2 : 3.4;
  float grows = step(hash(cell + 44.0), smoothstep(0.42, 0.62, wood)) * step(0.35, h) * step(h, highest);
  float tall = (0.55 + 0.75 * hash(cell + 17.0)) * (kind == 0 ? 1.0 : 0.72) * grows;
  // Three cones on top of each other, with seven sides each.
  int tier = gl_VertexID / 21, corner = gl_VertexID % 3, part = (gl_VertexID % 21) / 3;
  float low = 0.12 + float(tier) * 0.25;
  float high = tier == 2 ? 1.0 : low + 0.46;
  float wide = 0.27 - float(tier) * 0.065;
  float angle = (float(part) + (corner == 2 ? 1.0 : 0.0)) * 6.28318 / 7.0 + hash(cell + 5.0) * 6.0;
  vec2 around = vec2(cos(angle), sin(angle));
  vec3 v = corner == 0 ? vec3(0.0, high, 0.0) : vec3(around.x * wide, low, around.y * wide);
  float middle = (float(part) + 0.5) * 6.28318 / 7.0 + hash(cell + 5.0) * 6.0;
  normal = normalize(vec3(corner == 0 ? cos(middle) : around.x, 0.45, corner == 0 ? sin(middle) : around.y));
  inside = corner == 0 ? 0.55 + 0.2 * float(tier) : 1.0;
  tint = hash(cell + 8.0);
  // The tops move a little in the wind.
  v.x += sin(flow * 0.9 + p.x + p.y * 0.6) * 0.02 * v.y * v.y;
  place = vec3(p.x, h - 0.05, p.y) + v * tall;
  gl_Position = project(vec3(place.x, place.y * mirror, place.z));
}`,le=`${t}
in vec3 place;
in vec3 normal;
in float inside;
in float tint;
out vec4 result;
void main() {
  if (place.y < 0.0) discard;
  vec3 way = place - eye();
  float far = length(way);
  vec3 d = way / far;
  vec3 n = normalize(normal);
  float needles = mix(0.5, noise(vec2(atan(n.z, n.x) * 9.0, place.y * 26.0)), 1.0 / (1.0 + far * 0.12));
  vec3 color = mix(vec3(0.018, 0.045, 0.018), vec3(0.055, 0.09, 0.025), tint) * (0.45 + 1.1 * needles) * inside;
  vec3 light = sunColor * (max(dot(n, sun), 0.0) * 1.9 + pow(max(dot(d, sun), 0.0), 6.0) * 0.8) + mix(horizon, zenith, 0.5) * (0.5 + 0.4 * n.y);
  result = shown(mist(color * light, d, far));
  if (mirror < 0.0) result.a = 0.6;
}`,ue=`${e}
out vec2 corner;
out vec4 light;
void main() {
  vec2 id = vec2(gl_InstanceID % 256, gl_InstanceID / 256) + float(gl_InstanceID / 65536) * 0.219;
  vec3 r = vec3(hash(id + 0.5), hash(id + 70.3), hash(id + 151.7));
  float z = route + mod(r.z * 42.0 - route, 42.0);
  float x = road(z) + (r.x - 0.5) * 38.0 + sin(flow * 0.25 + r.y * 40.0) * 0.9;
  float floor_ = kind == 2 ? seaHeight(vec2(x, z), 4) : max(land(vec2(x, z)), 0.0);
  // The particles rise with the inhalation and go down with the exhalation.
  float y = floor_ + 0.12 + r.y * r.y * 5.5 * (0.35 + 0.85 * level) + sin(flow * 0.45 + r.x * 50.0) * 0.22;
  corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  vec4 p = project(vec3(x, y, z));
  // Particles that are too near are larger and softer, as in a photo.
  float blur = max(0.0, 3.2 - p.w) * 0.02;
  float wide = 0.012 + 0.018 * fract(r.x * 91.0) + 0.01 * energy + blur;
  // A particle is never smaller than one pixel, so it does not blink.
  float least = p.w * 1.6 / (size.y * FOCUS);
  float dim = min(1.0, wide * wide / (least * least));
  p.xy += corner * max(wide, least) * vec2(FOCUS * size.y / size.x, FOCUS);
  float strong = smoothstep(0.5, 1.6, p.w) * (1.0 - smoothstep(18.0, 41.0, p.w)) * dim * (0.25 + 0.65 * level) / (1.0 + blur * 45.0);
  vec3 base = mix(pow(colors[0], vec3(1.5)), vec3(1.0, 0.97, 0.9), 0.55);
  light = vec4(mix(base, min(sunColor * 0.8 + 0.25, 1.0), 0.4), strong * pow(particles, -0.25) * (0.55 + 0.45 * sin(flow * (0.6 + r.y) + r.x * 60.0)));
  gl_Position = p;
}`,de=`${e}
out vec2 corner;
out vec4 light;
float cloud(vec3 p) { return noise(p.xy * 1.7 + p.z + 40.0) + noise(p.yz * 1.7 - p.x + 90.0) - 1.0; }
void main() {
  vec2 id = vec2(gl_InstanceID % 256, gl_InstanceID / 256) + float(gl_InstanceID / 65536) * 0.219;
  float a = hash(id + 0.5), b = hash(id + 70.3), c = hash(id + 151.7), k = hash(id + 33.1);
  float open = level * level * (3.0 - 2.0 * level);
  float radius = 0.68 + 0.62 * open;
  corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  vec3 p;
  float bright, warm;
  bool isDust = k > 0.94;
  if (isDust) {
    // A few particles move freely around the sphere.
    float angle = a * 6.28318 + flow * 0.05 * (0.4 + b);
    float r = 1.25 + 1.9 * c;
    p = vec3(cos(angle) * r, (b - 0.5) * 3.2 + sin(flow * 0.2 + a * 30.0) * 0.12, sin(angle) * r);
    bright = 0.25;
    warm = 0.2;
  } else {
    // Each particle goes up through the middle of the sphere and comes back along the outside.
    float u = fract(a + flow * 0.022 * (0.7 + 0.6 * b));
    float turn = c * 6.28318;
    float edge;
    if (u < 0.36) {
      float s = u / 0.36;
      float wide = sin(3.14159 * s) * (0.05 + 0.62 * b * b);
      float angle = turn + s * 3.4 + flow * 0.12;
      p = vec3(cos(angle) * wide, (s * 2.0 - 1.0) * 0.97, sin(angle) * wide);
      edge = wide;
      warm = 1.0;
    } else {
      float s = (u - 0.36) / 0.64;
      float y = 1.0 - 2.0 * s;
      float wide = sqrt(max(0.0, 1.0 - y * y));
      float angle = turn + 3.4 + s * 1.5 + flow * 0.12;
      float layer = 0.9 + 0.1 * sqrt(b);
      p = vec3(cos(angle) * wide, y, sin(angle) * wide) * layer;
      edge = wide;
      warm = 0.0;
    }
    // Soft streams move the surface. The music makes them stronger.
    float push = cloud(p * 1.25 + vec3(0.0, flow * 0.11, flow * 0.05));
    p *= 1.0 + push * (0.05 + 0.09 * energy);
    bright = (0.3 + 0.5 * smoothstep(-0.3, 0.4, push)) * (warm > 0.5 ? 1.5 : 0.8) * smoothstep(0.0, 0.3, edge);
    p *= radius;
  }
  float s = sin(flow * 0.07), q = cos(flow * 0.07);
  p = vec3(p.x * q - p.z * s, p.y, p.x * s + p.z * q);
  p = vec3(p.x * 0.956 - p.y * 0.292, p.x * 0.292 + p.y * 0.956, p.z);
  p = vec3(p.x, p.y * 0.94 - p.z * 0.342, p.y * 0.342 + p.z * 0.94);
  float depth = p.z + 4.6;
  float front = clamp(0.5 - p.z / (2.0 * radius), 0.0, 1.0);
  float blur = abs(p.z + radius * 0.55) * 0.0035;
  // Fewer particles are larger, so the sphere keeps its shape.
  float wide = (0.0055 + 0.006 * fract(b * 77.0) + 0.002 * energy) * pow(particles, -0.3) + blur;
  vec2 place = p.xy * 2.75 / depth;
  float scale = wide * 2.75 / depth * 1.6 * ahead.y;
  float least = 1.5 / size.y;
  float dim = min(1.0, scale * scale / (least * least));
  scale = max(scale, least);
  place = place * ahead.y + vec2(0.0, ahead.x);
  gl_Position = vec4((place + corner * scale) * vec2(size.y / size.x, 1.0), 0.0, 1.0);
  vec3 outer = mix(colors[1], colors[0], smoothstep(-0.8, 0.9, p.y / radius));
  vec3 color = mix(outer, mix(colors[0], colors[3], 0.75), warm * 0.8);
  color = mix(color, colors[3], 0.35 * smoothstep(0.55, 0.85, bright));
  light = vec4(color, bright * dim * (0.28 + 0.72 * front) * (0.45 + 0.45 * open) / (1.0 + blur * 90.0) * pow(particles, -0.2));
  if (ahead.z > 0.0) light.a *= isDust ? 0.0 : 0.5 * ahead.z;
}`,I=`#version 300 es
precision highp float;
in vec2 corner;
in vec4 light;
out vec4 result;
void main() {
  float d = dot(corner, corner);
  float alpha = light.a * (1.0 - smoothstep(0.0, 1.0, d));
  // The particle covers only a part of the color behind it, so many particles together give light.
  result = vec4(light.rgb * alpha, alpha * 0.45);
}`,et=`${t}
in vec2 at;
out vec4 result;
void main() {
  float r = length(at * vec2(size.x / size.y, 1.0) - vec2(0.0, ahead.x)) / ahead.y;
  float radius = 0.44 + 0.38 * level * level * (3.0 - 2.0 * level);
  float shadow = 0.62 * smoothstep(radius * 1.35, radius * 0.45, r) * ahead.z;
  float glow = 0.2 * exp(-r * r / (radius * radius * 1.6)) * (0.3 + 0.7 * level) * ahead.z;
  vec3 dark = colors[2] * 0.22;
  result = vec4(dark * shadow + colors[1] * glow, shadow);
}`,tt={sky:[n,r],land:[ie,ae],water:[oe,se],tree:[ce,le],dust:[ue,I],sphere:[de,I],halo:[n,et],finish:[n,`#version 300 es
precision highp float;
uniform vec2 size;
uniform float calm;
uniform sampler2D image, label;
out vec4 result;
void main() {
  vec3 color = texelFetch(image, ivec2(gl_FragCoord.xy), 0).rgb * (1.0 - 0.1 * calm);
  vec4 text = texture(label, vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size);
  result = vec4(color * (1.0 - text.a) + text.rgb, 1.0);
}`]},nt=[`hills`,`mountains`,`sea`,`sphere`],L={lagoon:{sun:[-.55,.42,.75],sunColor:[1,.86,.64],zenith:[.09,.25,.56],horizon:[.5,.66,.78],night:0,haze:.019},dusk:{sun:[.3,.13,.95],sunColor:[1,.5,.22],zenith:[.1,.1,.32],horizon:[.72,.34,.27],night:0,haze:.021},forest:{sun:[-.35,.27,.9],sunColor:[.95,.85,.55],zenith:[.2,.37,.4],horizon:[.6,.68,.55],night:0,haze:.033},night:{sun:[-.3,.34,.9],sunColor:[.42,.52,.72],zenith:[.006,.012,.045],horizon:[.05,.085,.18],night:1,haze:.02}};var R=class{gl;plain;programs={};locations=/* @__PURE__ */ new Map;shapes;indexCount=537600;samples=null;flat=null;image=null;stores=[];width=0;height=0;constructor(e,t){this.gl=e,this.plain=t;let n=Object.entries(tt).map(([t,n])=>{let r=e.createProgram(),i=n.map((t,n)=>{let i=e.createShader(n?e.FRAGMENT_SHADER:e.VERTEX_SHADER);return e.shaderSource(i,t),e.compileShader(i),e.attachShader(r,i),i});return e.linkProgram(r),{name:t,program:r,shaders:i}});for(let{name:t,program:r,shaders:i}of n){if(!e.getProgramParameter(r,e.LINK_STATUS)&&!e.isContextLost())throw Error(`${t}: ${i.map(t=>e.getShaderInfoLog(t)).join(` `)} ${e.getProgramInfoLog(r)}`);this.programs[t]=r}this.shapes=e.createVertexArray(),e.bindVertexArray(this.shapes);let r=new Uint32Array(this.indexCount),i=0;for(let e=0;e<280;e++)for(let t=0;t<320;t++){let n=e*321+t;r.set([n,n+1,n+321,n+1,n+321+1,n+321],i),i+=6}e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r,e.STATIC_DRAW),e.bindVertexArray(t)}at(e,t){let n=`${e}.${t}`,r=this.locations.get(n);return r===void 0&&(r=this.gl.getUniformLocation(this.programs[e],t),this.locations.set(n,r)),r}setSize(e,t){if(e===this.width&&t===this.height)return;let{gl:n}=this;this.width=e,this.height=t;for(let e of this.stores)n.deleteRenderbuffer(e);n.deleteFramebuffer(this.samples),n.deleteFramebuffer(this.flat),n.deleteTexture(this.image),this.samples=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,this.samples),this.stores=[[n.RGBA8,n.COLOR_ATTACHMENT0],[n.DEPTH_COMPONENT24,n.DEPTH_ATTACHMENT]].map(([r,i])=>{let a=n.createRenderbuffer();return n.bindRenderbuffer(n.RENDERBUFFER,a),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,r,e,t),n.framebufferRenderbuffer(n.FRAMEBUFFER,i,n.RENDERBUFFER,a),a}),this.image=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.image),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,e,t),this.flat=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,this.flat),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.image,0)}use(e,t,n,r,i,a,o,s=1,c=[0,1,0]){let{gl:l}=this,u=L[r]??L.lagoon,d=Math.hypot(...u.sun);l.useProgram(this.programs[e]),l.uniform2f(this.at(e,`size`),a,o),l.uniform1i(this.at(e,`kind`),n),l.uniform1f(this.at(e,`level`),t.level),l.uniform1f(this.at(e,`energy`),t.energy),l.uniform1f(this.at(e,`flow`),t.flow),l.uniform1f(this.at(e,`route`),t.flow*.85+20),l.uniform1f(this.at(e,`mirror`),s),l.uniform3fv(this.at(e,`sun`),u.sun.map(e=>e/d)),l.uniform3fv(this.at(e,`sunColor`),u.sunColor),l.uniform3fv(this.at(e,`zenith`),u.zenith),l.uniform3fv(this.at(e,`horizon`),u.horizon),l.uniform1f(this.at(e,`night`),u.night),l.uniform1f(this.at(e,`haze`),u.haze),l.uniform3fv(this.at(e,`colors`),i),l.uniform1f(this.at(e,`particles`),t.particles),l.uniform3fv(this.at(e,`ahead`),c)}drawFront(e,t,n,r,i,a,o){let{gl:s}=this,c=[.12,.8,o];s.bindVertexArray(this.shapes),s.bindFramebuffer(s.FRAMEBUFFER,a),s.viewport(0,0,r,i),s.enable(s.BLEND),s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE),this.use(`halo`,e,3,t,n,r,i,1,c),s.drawArrays(s.TRIANGLES,0,3),this.use(`sphere`,e,3,t,n,r,i,1,c),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,Math.round(46e3*e.particles)),s.disable(s.BLEND),s.bindVertexArray(this.plain)}draw(e,t,n,r,i,a,o,s,c){let{gl:l}=this;this.setSize(a,o);let u=Math.max(0,nt.indexOf(t)),d=(t,i=1)=>this.use(t,e,u,n,r,a,o,i),f=e=>{d(`land`,e),l.drawElements(l.TRIANGLES,this.indexCount,l.UNSIGNED_INT,0),u!==2&&(d(`tree`,e),l.drawArraysInstanced(l.TRIANGLES,0,N.vertices,N.columns*N.rows))};l.bindVertexArray(this.shapes),l.bindFramebuffer(l.FRAMEBUFFER,this.samples),l.viewport(0,0,a,o),l.clear(l.DEPTH_BUFFER_BIT),d(`sky`),l.drawArrays(l.TRIANGLES,0,3),u<3&&(u<2&&(d(`water`),l.drawArrays(l.TRIANGLE_STRIP,0,4),l.enable(l.DEPTH_TEST),l.enable(l.BLEND),l.blendFuncSeparate(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA,l.ONE,l.ONE),f(-1),l.disable(l.BLEND),l.clear(l.DEPTH_BUFFER_BIT)),l.enable(l.DEPTH_TEST),f(1)),l.enable(l.BLEND),l.blendFuncSeparate(l.ONE,l.ONE_MINUS_SRC_ALPHA,l.ONE,l.ONE),l.depthMask(!1),d(u===3?`sphere`:`dust`),l.drawArraysInstanced(l.TRIANGLE_STRIP,0,4,Math.round((u===3?46e3:9e3)*e.particles)),l.depthMask(!0),l.disable(l.BLEND),l.disable(l.DEPTH_TEST),l.bindFramebuffer(l.READ_FRAMEBUFFER,this.samples),l.bindFramebuffer(l.DRAW_FRAMEBUFFER,this.flat),l.blitFramebuffer(0,0,a,o,0,0,a,o,l.COLOR_BUFFER_BIT,l.NEAREST),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,[l.COLOR_ATTACHMENT0,l.DEPTH_ATTACHMENT]),l.bindFramebuffer(l.FRAMEBUFFER,s),l.useProgram(this.programs.finish),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,i),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,this.image),l.uniform1i(this.at(`finish`,`image`),0),l.uniform1i(this.at(`finish`,`label`),1),l.uniform2f(this.at(`finish`,`size`),a,o),l.uniform1f(this.at(`finish`,`calm`),e.calm),c<1&&(l.enable(l.BLEND),l.blendColor(0,0,0,c),l.blendFunc(l.CONSTANT_ALPHA,l.ONE_MINUS_CONSTANT_ALPHA)),l.drawArrays(l.TRIANGLES,0,3),l.disable(l.BLEND),l.bindVertexArray(this.plain)}};const z=[{id:`contours`,name:`Golvende lijnen`},{id:`silk`,name:`Vloeiende zijde`},{id:`bloom`,name:`Ademende bloem`},{id:`sphere`,name:`Bol van deeltjes`},{id:`hills`,name:`Heuvels`},{id:`mountains`,name:`Bergen`},{id:`sea`,name:`Zee`}],rt=[{id:`none`,name:`Geen`},{id:`sphere`,name:`Bol van deeltjes`},{id:`contours`,name:`Golvende lijnen`},{id:`bloom`,name:`Ademende bloem`}],B={id:`varied`,name:`Elk nummer een ander 3D-beeld`},V=[`hills`,`sphere`,`sea`,`mountains`],H=e=>V.includes(e);function it({blocks:e,project:t}){let n=e=>z.find(t=>t.id===e)?.id,r=(e,t)=>{let n=rt.find(t=>t.id===e)?.id??`none`;return n===`none`||n===t?null:n},i=t.settings.visual,a=[],o=0,s=0;for(let{block:c,start:l,end:u}of e){if(c.type!==`song`)continue;let e=n(c.visual)??(i===B.id?V[o%V.length]:n(i))??`contours`,d=r(c.front??t.settings.front,e);o++;let f=a[a.length-1];f?(f.visual!==e||f.front!==d)&&a.push({time:Math.max((s+l)/2,f.time+5),visual:e,front:d}):a.push({time:-5,visual:e,front:d}),s=u}if(a.length===0){let e=i===B.id?V[0]:n(i)??`contours`;a.push({time:-5,visual:e,front:r(t.settings.front,e)})}return a}const at=e=>[0,2,4].map(t=>parseInt(e.slice(t,t+2),16)/255),U=[{id:`lagoon`,name:`Lagune`,colors:[`3fe6b8`,`55b4d8`,`6e74f0`,`ffffff`]},{id:`dusk`,name:`Schemering`,colors:[`ffb199`,`c66bd6`,`3a2f9e`,`fff1e0`]},{id:`forest`,name:`Bos`,colors:[`d7f29b`,`3f9f7f`,`0e4a4f`,`f4ffe6`]},{id:`night`,name:`Nacht`,colors:[`5f7bff`,`26339c`,`0a0f3a`,`b7f7e4`]}].map(e=>({id:e.id,name:e.name,css:e.colors.map(e=>`#${e}`),colors:e.colors.map(at)})),W=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,G=e=>(U.find(t=>t.id===e)??U[0]).colors.flat();var ot=class{canvas;gl;program;label;shapes;spatial=null;locations=/* @__PURE__ */ new Map;textCanvas=new OffscreenCanvas(2,2);text=null;textSize=0;constructor(e){this.canvas=e;let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,preserveDrawingBuffer:!0,powerPreference:`high-performance`});if(!t)throw Error(`WebGL 2 is not available.`);this.gl=t,this.program=t.createProgram();for(let[e,n]of[[t.VERTEX_SHADER,W],[t.FRAGMENT_SHADER,`#version 300 es
precision highp float;
uniform vec2 size;
uniform float level, energy, calm, flow;
uniform int style;
// The number of lines. 1.0 is normal.
uniform float lines;
// With a share above 0.0, the image is in front of another image.
uniform float front;
uniform vec3 colors[4];
uniform sampler2D label;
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

// Wavy rings that become larger with the breath. "solid" is the part that hides the image behind it.
vec3 contours(vec2 p, out float solid) {
  float r = length(p), a = atan(p.y, p.x);
  vec2 d = vec2(cos(a), sin(a));
  float t = flow * 0.12;
  float wave = (noise(d * 1.1 + vec2(t, -t) + r * 0.5 + 20.0) - 0.5) * 0.5
             + (noise(d * 2.3 - vec2(t * 1.3, t) + r * 0.8 + 60.0) - 0.5) * (0.12 + 0.12 * energy);
  float scale = 0.74 + 0.72 * level;
  float x = (r + wave * smoothstep(0.0, 0.7, r)) / scale;
  vec3 color = ramp(x * 0.6);
  color += colors[3] * 0.18 * exp(-x * x * 9.0) * (0.4 + level);
  float rings = x * 20.0 * lines;
  float w = max(fwidth(rings), 0.0001);
  float edge = abs(fract(rings - 0.5) - 0.5);
  float line = 1.0 - smoothstep(0.055 * (1.0 + energy * 0.8), 0.055 * (1.0 + energy * 0.8) + w * 1.3, edge);
  float fade = smoothstep(1.25, 0.55, x) * smoothstep(0.02, 0.09, x);
  line *= fade * (0.45 + 0.4 * level);
  solid = max(line * 1.15, 0.5 * smoothstep(1.15, 0.0, x));
  return mix(color, colors[3], line);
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
vec3 bloom(vec2 p, out float solid) {
  p *= 0.68;
  float r = length(p), a = atan(p.y, p.x);
  float t = flow * 0.06;
  float soft = (noise(p * 1.2 + t + 30.0) - 0.5) * 0.3;
  vec3 color = ramp(0.62 + r * 0.35 + soft);
  solid = 0.0;
  int count = int(6.0 * lines + 0.5);
  for (int i = count - 1; i >= 0; i--) {
    // With more leaves, the flower keeps its size.
    float k = float(i) * 5.0 / float(count - 1);
    float turn = t * (0.7 + 0.12 * k) * (i % 2 == 0 ? 1.0 : -1.0) + k * 0.41;
    float open = 0.16 + 0.115 * k * (0.35 + 0.75 * level) + 0.10 * level;
    float leaf = 0.5 + 0.5 * cos((a + turn) * 6.0);
    float edge = open * (0.68 + 0.42 * pow(leaf, 0.8) + 0.05 * energy);
    float w = 0.012 + 0.02 * k;
    float inside = smoothstep(edge + w, edge - w, r);
    float rim = exp(-pow((r - edge) / (0.012 + 0.004 * k), 2.0));
    color = mix(color, ramp(0.1 + 0.11 * k + r * 0.35), inside * 0.42);
    color += colors[3] * rim * (0.08 + 0.1 * level + 0.08 * energy);
    solid = 1.0 - (1.0 - solid) * (1.0 - inside * 0.2) * (1.0 - rim * 0.3);
  }
  return color + colors[3] * 0.24 * exp(-r * r * (26.0 - 14.0 * level));
}

void main() {
  vec2 p = (gl_FragCoord.xy * 2.0 - size) / size.y;
  float solid = 1.0;
  if (front > 0.0) p = (p - vec2(0.0, 0.08)) / 0.78;
  vec3 color = style == 0 ? contours(p, solid) : style == 1 ? silk(p) : bloom(p, solid);
  color *= 1.0 - 0.14 * calm;
  vec4 text = texture(label, vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size);
  if (front > 0.0) {
    // The text stays in front of all images.
    solid = min(solid, 1.0) * (1.0 - text.a) * front;
    result = vec4(color * solid, solid);
    return;
  }
  color = color * (1.0 - text.a) + text.rgb;
  // Noise of less than one step prevents bands in the gradients.
  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  result = vec4(color, 1.0);
}`]]){let r=t.createShader(e);if(t.shaderSource(r,n),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS)&&!t.isContextLost())throw Error(t.getShaderInfoLog(r)??`The shader has an error.`);t.attachShader(this.program,r)}t.linkProgram(this.program);for(let e of[`size`,`level`,`energy`,`calm`,`flow`,`style`,`lines`,`front`,`colors`,`label`])this.locations.set(e,t.getUniformLocation(this.program,e));this.shapes=t.createVertexArray(),t.bindVertexArray(this.shapes),this.label=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.label);for(let[e,n]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,e,n);t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0)}at(e){return this.locations.get(e)??null}refreshText(){this.text=null}setText(e,t){let{width:n,height:r}=this.canvas,i=`${e}
${t}`;if(i===this.text&&n*1e4+r===this.textSize)return;this.text=i,this.textSize=n*1e4+r,this.textCanvas.width=n,this.textCanvas.height=r;let a=this.textCanvas.getContext(`2d`);a.clearRect(0,0,n,r),a.font=`500 ${Math.round(r*.052)}px Poppins, sans-serif`,a.fillStyle=`#ffffff`,a.shadowColor=`rgba(2, 30, 170, 0.45)`,a.shadowBlur=r*.02,a.fillText(e,r*.075,r*.925),a.font=`500 ${Math.round(r*.036)}px Poppins, sans-serif`,a.textAlign=`right`,a.fillText(function(e,t,n){let r=t;for(let i=t.length-1;i>8&&e.measureText(r).width>n;i--){let e=Math.min(12,i>>1);r=`${t.slice(0,i-e)}…${t.slice(-e)}`}return r}(a,t,n*.8),n-r*.055,r*.085);let o=this.gl;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,this.label),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,this.textCanvas)}prepare(e){e.some(H)&&(this.spatial??=new R(this.gl,this.shapes))}draw(e,t,n=null){this.setText(e.text,e.caption),this.drawOne(e,e.visual,t,n,1),e.front&&this.drawFront(e,e.front,t,n,1),e.next&&(this.drawOne(e,e.next.visual,t,n,e.mix),e.next.front&&this.drawFront(e,e.next.front,t,n,e.mix))}drawFront(e,t,n,r,i){let{gl:a,canvas:o}=this;t===`sphere`?(this.prepare([t]),this.spatial.drawFront(e,n,G(n),o.width,o.height,r,i)):(this.setFlat(e,t,n,r,i),a.enable(a.BLEND),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE),a.drawArrays(a.TRIANGLES,0,3),a.disable(a.BLEND))}drawOne(e,t,n,r,i){let{gl:a,canvas:o}=this;H(t)?(this.prepare([t]),this.spatial.draw(e,t,n,G(n),this.label,o.width,o.height,r,i)):(this.setFlat(e,t,n,r,0),i<1&&(a.enable(a.BLEND),a.blendColor(0,0,0,i),a.blendFunc(a.CONSTANT_ALPHA,a.ONE_MINUS_CONSTANT_ALPHA)),a.drawArrays(a.TRIANGLES,0,3),a.disable(a.BLEND))}setFlat(e,t,n,r,i){let{gl:a,canvas:o}=this;a.bindFramebuffer(a.FRAMEBUFFER,r),a.useProgram(this.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.label),a.viewport(0,0,o.width,o.height),a.uniform2f(this.at(`size`),o.width,o.height),a.uniform1f(this.at(`level`),e.level),a.uniform1f(this.at(`energy`),e.energy),a.uniform1f(this.at(`calm`),e.calm),a.uniform1f(this.at(`flow`),e.flow),a.uniform1i(this.at(`style`),z.findIndex(e=>e.id===t)),a.uniform1f(this.at(`lines`),e.lines),a.uniform1f(this.at(`front`),i),a.uniform3fv(this.at(`colors`),G(n))}};const K=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D source;
uniform ivec2 size;
out vec4 result;

vec3 pixel(int x, int y) {
  return texelFetch(source, ivec2(x, size.y - 1 - y), 0).rgb;
}`,st=`${K}
// BT.709 with the limited range of video.
float luma(vec3 c) {
  return (16.0 + 219.0 * dot(c, vec3(0.2126, 0.7152, 0.0722))) / 255.0;
}
vec2 chroma(int x, int y) {
  vec3 c = (pixel(x, y) + pixel(x + 1, y) + pixel(x, y + 1) + pixel(x + 1, y + 1)) * 0.25;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return (128.0 + 224.0 * vec2((c.b - l) / 1.8556, (c.r - l) / 1.5748)) / 255.0;
}
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  int x = at.x * 4;
  if (at.y < size.y) {
    result = vec4(luma(pixel(x, at.y)), luma(pixel(x + 1, at.y)), luma(pixel(x + 2, at.y)), luma(pixel(x + 3, at.y)));
  } else {
    int y = (at.y - size.y) * 2;
    result = vec4(chroma(x, y), chroma(x + 2, y));
  }
}`,ct=`${K}
void main() {
  result = vec4(pixel(int(gl_FragCoord.x), int(gl_FragCoord.y)), 1.0);
}`;var lt=class{gl;format;width;height;target;image;program;packed;slots=[];bytes;started=0;finished=0;columns;rows;constructor(e,t,n,r){this.gl=e,this.format=t,this.width=n,this.height=r,this.columns=t===`NV12`?n/4:n,this.rows=t===`NV12`?r*3/2:r,this.bytes=this.columns*this.rows*4;let i=(t,n)=>{let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,t,n);let i=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),{texture:r,buffer:i}},a=i(n,r);this.image=a.texture,this.target=a.buffer,this.packed=i(this.columns,this.rows).buffer,this.program=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,W],[e.FRAGMENT_SHADER,t===`NV12`?st:ct]]){let t=e.createShader(n);e.shaderSource(t,r),e.compileShader(t),e.attachShader(this.program,t)}if(e.linkProgram(this.program),!e.getProgramParameter(this.program,e.LINK_STATUS))throw Error(`The conversion shader has an error.`);e.useProgram(this.program),e.uniform2i(e.getUniformLocation(this.program,`size`),n,r);for(let t=0;t<5;t++){let t=e.createBuffer();e.bindBuffer(e.PIXEL_PACK_BUFFER,t),e.bufferData(e.PIXEL_PACK_BUFFER,this.bytes,e.STREAM_READ),this.slots.push({buffer:t,sync:null})}e.bindBuffer(e.PIXEL_PACK_BUFFER,null)}get waiting(){return this.started-this.finished}get isFull(){return this.waiting===5}start(){let{gl:e,columns:t,rows:n}=this,r=this.slots[this.started++%5];e.bindFramebuffer(e.FRAMEBUFFER,this.packed),e.useProgram(this.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.image),e.viewport(0,0,t,n),e.drawArrays(e.TRIANGLES,0,3),e.bindBuffer(e.PIXEL_PACK_BUFFER,r.buffer),e.readPixels(0,0,t,n,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),r.sync=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()}async next(e,t){return q(this.format,await this.read(),this.width,this.height,e,t)}async read(){let{gl:e}=this,t=this.slots[this.finished%5];for(;;){let n=e.clientWaitSync(t.sync,0,0);if(n===e.ALREADY_SIGNALED||n===e.CONDITION_SATISFIED)break;if(n===e.WAIT_FAILED||e.isContextLost())throw Error(`The graphics card stopped.`);await new Promise(e=>setTimeout(e))}e.deleteSync(t.sync),t.sync=null,this.finished++;let n=new Uint8Array(this.bytes);return e.bindBuffer(e.PIXEL_PACK_BUFFER,t.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,n),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),n}};function q(e,t,n,r,i,a){return new VideoFrame(t,{format:e,codedWidth:n,codedHeight:r,timestamp:i,duration:a,layout:e===`NV12`?[{offset:0,stride:n},{offset:n*r,stride:n}]:[{offset:0,stride:n*4}],colorSpace:e===`NV12`?{primaries:`bt709`,transfer:`bt709`,matrix:`bt709`,fullRange:!1}:{primaries:`bt709`,transfer:`iec61966-2-1`,matrix:`rgb`,fullRange:!0},transfer:[t.buffer]})}async function ut(e,t){let n=t.reduce((e,t)=>e+24+t.data.length,4),r=new Uint8Array(n),i=new DataView(r.buffer),a=0;for(let e of t)i.setUint32(a,e.data.length),i.setUint32(a+4,+!!e.key),i.setFloat64(a+8,e.timestamp),i.setFloat64(a+16,e.duration),r.set(e.data,a+24),a+=24+e.data.length;i.setUint32(a,0xffffffff);let o=await te(`render`,e);o.write(r),o.flush(),o.close()}var dt=class{session;track;key;from;frames;onFrames;packets=[];failure=null;stored=null;image;reader;canvas;encoder;constructor(e,t,{input:n,config:r},i,a,o,s){this.session=e,this.track=t,this.key=i,this.from=a,this.frames=o,this.onFrames=s,this.canvas=new OffscreenCanvas(r.width,r.height),this.image=new ot(this.canvas),this.image.prepare(t.visuals),this.reader=n===`canvas`?null:new lt(this.image.gl,n,r.width,r.height),this.encoder=new VideoEncoder({output:(e,t)=>{var n,r,i,a;let o=new Uint8Array(e.byteLength);e.copyTo(o),this.packets.push({data:o,key:e.type===`key`,timestamp:e.timestamp,duration:e.duration??1e6/30}),t?.decoderConfig&&(this.stored??=(n=t.decoderConfig,r=n.description,i=r&&(ArrayBuffer.isView(r)?new Uint8Array(r.buffer,r.byteOffset,r.byteLength):new Uint8Array(r)),a=n.colorSpace,{codec:n.codec,codedWidth:n.codedWidth,codedHeight:n.codedHeight,description:i&&[...i],colorSpace:a&&{primaries:a.primaries,transfer:a.transfer,matrix:a.matrix,fullRange:a.fullRange}}))},error:e=>this.failure=e}),this.encoder.configure(r)}async encode(e,t){let{encoder:n,canvas:r,track:i,reader:a,image:o}=this,{palette:s}=this.session.project.settings,c=e=>Math.round(e*1e6/30),l=async(e,t)=>{for(n.encode(t,{keyFrame:e%60==0}),t.close();n.encodeQueueSize>6&&!this.failure;)await new Promise(e=>{n.addEventListener(`dequeue`,e,{once:!0}),setTimeout(e,20)});if(this.failure)throw this.failure},u=0,d=0,f=async()=>{let t=e+d++;await l(t,await a.next(c(t),c(t+1)-c(t)))};for(;t(u);u++){let t=e+u,n=i.at(this.from+t/30);a?(a.isFull&&await f(),o.draw(n,s,a.target),a.start()):(o.draw(n,s),await l(t,new VideoFrame(r,{timestamp:c(t),duration:c(t+1)-c(t),alpha:`discard`})))}for(;a&&a.waiting>0;)await f();if(await n.flush(),this.failure)throw this.failure;return u}async make(e){let t=e*300,n=Math.min(this.frames,t+300)-t,r=0;if(await this.encode(t,e=>(e-r>=15&&(this.onFrames(e-r),r=e),e<n)),!this.stored)throw Error(`The video encoder gives no configuration.`);return await ut(((e,t)=>`${e}-${t}.part`)(this.key,e),this.packets),this.packets=[],this.onFrames(n-r),this.stored}async measure(e){await this.encode(0,e=>e<6);let t=performance.now(),n=await this.encode(60,n=>n<6||performance.now()-t<e*1e3);return this.packets=[],{count:n,seconds:(performance.now()-t)/1e3}}close(){this.encoder.state!==`closed`&&this.encoder.close(),this.image.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}};const en={song:-15,rest:-19,voice:-15,signal:-12.5},tn={song:1.4,rest:1.4,voice:1.4,signal:1};function J(e,t,n){let r=e.assets[t]?.loudness;if(!e.settings.balance||!r)return 1;let i=n===`signal`?r.loudest:r.mean,a=10**((en[n]-i)/20);return a<=1?a:Math.max(1,Math.min(a,8,tn[n]/Math.max(.001,r.peak)))}function nn(e,t){let n=t.type===`song`?t.assetId:t.source.kind===`asset`?t.source.assetId:``,r=e.assets[n];return r?t.type===`song`?{asset:r,range:[t.from,t.to]}:{asset:r,range:t.source.kind===`asset`&&t.source.range||[0,r.seconds]}:null}var rn=class{session;energy;calm;flow;plan;constructor(e,t){this.session=e;let n=Math.ceil(e.duration*20)+2,r=new Float32Array(n),i=new Float32Array(n).fill(1);for(let i of e.blocks){let{block:a,start:s,end:l,fadeIn:u,fadeOut:d}=i,p=a.type===`song`?a.assetId:a.source.kind===`asset`?a.source.assetId:null,m=p?t.get(p):void 0,h=p?J(e.project,p,a.type===`song`?`song`:`rest`):1,g=a.type===`song`?f(a):null,[_,v]=nn(e.project,a)?.range??[0,1],y=a.type===`song`?o(a):null;for(let e=Math.max(0,Math.ceil(s*20));e<Math.min(n,l*20);e++){let t=e/20,n=.25;if(m?.length){let e=_+(g?g.toMusic(t-s):(t-s)%(v-_)),r=Math.floor((y?c(y,e):e)*50)%m.length;n=Math.min(1,h*Math.max(m[r]??0,m[r+1]??0)/255)}let i=Math.min(1,u?(t-s)/u:1,d?(l-t)/d:1);r[e]+=n*Math.max(0,i)*Math.min(1,a.gain)}}for(let t of e.breaths)t.phase!==`long`&&t.phase!==`longIn`&&i.fill(0,Math.floor(t.start*20),Math.ceil(t.end*20));this.plan=it(e),this.energy=Y(r,.12),this.calm=Y(i,2),this.flow=new Float64Array(n);for(let e=1;e<n;e++)this.flow[e]=this.flow[e-1]+(.35+.65*(1-this.calm[e]))/20}get visuals(){return this.plan.flatMap(e=>e.front?[e.visual,e.front]:[e.visual])}at(e){let t=Math.max(0,Math.min(this.flow.length-1.001,e*20)),n=Math.floor(t),r=e=>e[n]+(t-n)*(e[n+1]-e[n]),i=function(e,t){let{breaths:n}=e,r=k(n,t),i=n[r];if(i&&t<i.end){let e=(t-i.start)/(i.end-i.start),n=i.phase===`in`?A(e):i.phase===`out`?1-A(e):+(i.phase===`holdIn`||i.phase===`longIn`);return{phase:i.phase,level:n,remaining:i.end-t}}let a=i?t-i.end:t+10,o=n[r+1]?n[r+1].start-t:1e9;return{phase:`rest`,level:A(a/8)*A(o/8)*(.35+.15*Math.sin(2*Math.PI*t/19)),remaining:o}}(this.session,e);return{level:i.level,energy:Math.min(1,r(this.energy)),calm:r(this.calm),flow:r(this.flow),text:this.session.project.settings.showText?on(i):``,caption:an(this.session,e),particles:this.session.project.settings.particles,lines:this.session.project.settings.lines,...function(e,t){let n=e.length-1;for(;n>0&&e[n].time-2.5>t;)n--;let r=(t-e[n].time)/5+.5;if(n===0||r>=1)return{visual:e[n].visual,front:e[n].front,next:null,mix:0};let{visual:i,front:a}=e[n];return{visual:e[n-1].visual,front:e[n-1].front,next:{visual:i,front:a},mix:r*r*(3-2*r)}}(this.plan,e)}}};function Y(e,t){let n=1-Math.exp(-1/(t*20)),r=e.slice();for(let e=1;e<r.length;e++)r[e]=r[e-1]+n*(r[e]-r[e-1]);for(let e=r.length-2;e>=0;e--)r[e]=r[e+1]+n*(r[e]-r[e+1]);return r}function an({blocks:e,project:t},n){let r=e[k(e,n)],i=r?.block;if(i?.type!==`song`)return``;let{showTitle:a,showBpm:o}=t.settings,s=t.assets[i.assetId],c=f(i);return[a?s?.name:``,o&&s?.grid?`${Math.round(P(s).bpm*c.speedAt(c.toMusic(n-r.start)))} BPM`:``].filter(Boolean).join(`, `)}function on({phase:e,remaining:t}){if(e===`in`)return`Adem in`;if(e===`out`)return`Adem uit`;if(e===`holdIn`||e===`holdOut`)return`Vasthouden`;if(e===`long`||e===`longIn`){let e=Math.ceil(t);return`Vasthouden, nog ${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}return`Rust`}const X=e=>self.postMessage(e);let Z=null,Q;async function sn(e){if(e.type===`part`){X({type:`part`,part:e.part,config:await Z.make(e.part)});return}if(e.type===`measure`){if(e.method.input!==`canvas`&&!function(e){let t=[20,60,110],n=1024,r=new Uint8Array(e===`NV12`?n*1.5:n*4);if(e===`NV12`){let e=.2126*t[0]+.7152*t[1]+.0722*t[2];r.fill(Math.round(16+219/255*e),0,n);for(let i=n;i<r.length;i+=2)r[i]=Math.round(128+224/255*(t[2]-e)/1.8556),r[i+1]=Math.round(128+224/255*(t[0]-e)/1.5748)}else for(let e=0;e<r.length;e+=4)r.set([...t,255],e);let i=q(e,r,32,32,0,0),a=new OffscreenCanvas(32,32).getContext(`2d`);a.drawImage(i,0,0),i.close();let o=a.getImageData(16,16,1,1).data;return t.every((e,t)=>Math.abs(e-o[t])<=9)}(e.method.input))throw Error(`The colors are not correct.`);let t=Q(e.method);try{X({type:`measured`,...await t.measure(e.seconds)})}finally{t.close()}return}await new FontFace(`Poppins`,`url(${ne})`,{weight:`500`}).load().then(e=>self.fonts.add(e)).catch(()=>void 0);let t=/* @__PURE__ */ new Map;for(let n of Object.keys(e.project.assets)){let e=await ee(`envelope`,n);e&&t.set(n,new Uint8Array(await e.arrayBuffer()))}let n=function(e){return T(e,0)}(e.project),r=new rn(n,t);Q=t=>new dt(n,r,t,e.key,e.from,e.frames,e=>X({type:`frames`,count:e})),e.method&&(Z=Q(e.method))}let $=Promise.resolve();self.onmessage=({data:e})=>{$=$.then(()=>sn(e)).catch(e=>X({type:`error`,name:e.name,message:e.message}))};