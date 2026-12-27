import{n as e,r as t,t as n}from"./image-jQEwlAJ2.js";var r=5,i=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D source;
uniform ivec2 size;
out vec4 result;

vec3 pixel(int x, int y) {
  return texelFetch(source, ivec2(x, size.y - 1 - y), 0).rgb;
}`,a=`${i}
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
}`,o=`${i}
void main() {
  result = vec4(pixel(int(gl_FragCoord.x), int(gl_FragCoord.y)), 1.0);
}`,s=class{gl;format;width;height;target;image;program;packed;slots=[];bytes;started=0;finished=0;columns;rows;constructor(e,n,i,s){this.gl=e,this.format=n,this.width=i,this.height=s,this.columns=n===`NV12`?i/4:i,this.rows=n===`NV12`?s*3/2:s,this.bytes=this.columns*this.rows*4;let c=(t,n)=>{let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,t,n);let i=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),{texture:r,buffer:i}},l=c(i,s);this.image=l.texture,this.target=l.buffer,this.packed=c(this.columns,this.rows).buffer,this.program=e.createProgram();for(let[r,i]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n===`NV12`?a:o]]){let t=e.createShader(r);e.shaderSource(t,i),e.compileShader(t),e.attachShader(this.program,t)}if(e.linkProgram(this.program),!e.getProgramParameter(this.program,e.LINK_STATUS))throw Error(`The conversion shader has an error.`);e.useProgram(this.program),e.uniform2i(e.getUniformLocation(this.program,`size`),i,s);for(let t=0;t<r;t++){let t=e.createBuffer();e.bindBuffer(e.PIXEL_PACK_BUFFER,t),e.bufferData(e.PIXEL_PACK_BUFFER,this.bytes,e.STREAM_READ),this.slots.push({buffer:t,sync:null})}e.bindBuffer(e.PIXEL_PACK_BUFFER,null)}get waiting(){return this.started-this.finished}get isFull(){return this.waiting===r}start(){let{gl:e,columns:t,rows:n}=this,i=this.slots[this.started++%r];e.bindFramebuffer(e.FRAMEBUFFER,this.packed),e.useProgram(this.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.image),e.viewport(0,0,t,n),e.drawArrays(e.TRIANGLES,0,3),e.bindBuffer(e.PIXEL_PACK_BUFFER,i.buffer),e.readPixels(0,0,t,n,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),i.sync=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()}async next(e,t){return function(e,t,n,r,i,a){return new VideoFrame(t,{format:e,codedWidth:n,codedHeight:r,timestamp:i,duration:a,layout:e===`NV12`?[{offset:0,stride:n},{offset:n*r,stride:n}]:[{offset:0,stride:n*4}],colorSpace:e===`NV12`?{primaries:`bt709`,transfer:`bt709`,matrix:`bt709`,fullRange:!1}:{primaries:`bt709`,transfer:`iec61966-2-1`,matrix:`rgb`,fullRange:!0},transfer:[t.buffer]})}(this.format,await this.read(),this.width,this.height,e,t)}async read(){let{gl:e}=this,t=this.slots[this.finished%r];for(;;){let n=e.clientWaitSync(t.sync,0,0);if(n===e.ALREADY_SIGNALED||n===e.CONDITION_SATISFIED)break;if(n===e.WAIT_FAILED||e.isContextLost())throw Error(`The graphics card stopped.`);await new Promise(e=>setTimeout(e))}e.deleteSync(t.sync),t.sync=null,this.finished++;let n=new Uint8Array(this.bytes);return e.bindBuffer(e.PIXEL_PACK_BUFFER,t.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,n),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),n}},c=e=>e>720?5e6:3e6;async function l(e,t){let n=[[`avc`,t>720?`avc1.640028`:`avc1.64001f`],[`avc`,t>720?`avc1.4d0028`:`avc1.4d001f`],[`hevc`,`hvc1.1.6.L120.B0`],[`vp9`,`vp09.00.40.08`],[`av1`,`av01.0.08M.08`]];for(let[r,i]of n)for(let n of[`prefer-hardware`,`no-preference`]){let a={codec:i,width:e,height:t,hardwareAcceleration:n,bitrate:c(t),framerate:30,latencyMode:`quality`,...r===`avc`?{avc:{format:`avc`}}:{},...r===`hevc`?{hevc:{format:`hevc`}}:{}};if((await VideoEncoder.isConfigSupported(a).catch(()=>null))?.supported)return{codec:r,config:a}}throw new DOMException(`This browser cannot encode video.`,`NotSupportedError`)}var u=[{id:0,name:`Heuvels`,palette:`lagoon`},{id:1,name:`Bergen`,palette:`dusk`},{id:2,name:`Zee`,palette:`night`}],d=3e4;function f(){let e=new Uint32Array(499200),t=0;for(let n=0;n<260;n++)for(let r=0;r<320;r++){let i=n*321+r;for(let n of[i,i+1,i+321,i+1,i+321+1,i+321])e[t++]=n}return e}function p(e){let t=new OffscreenCanvas(16,9).getContext(`2d`);t.drawImage(e,0,0,16,9);let{data:n}=t.getImageData(0,0,16,9);return n.every((e,t)=>t%4==3||e<4)}function m(e){return{level:.5-.5*Math.cos(e*Math.PI*2/6),energy:.35+.25*Math.sin(e*1.7),flow:e}}function h(e,t,r,i,a){let o=(n.find(e=>e.id===a)??n[0]).colors;return new Float32Array([e,t,r.flow,r.level,r.energy,i,r.flow*1.1,0,...o.flatMap(e=>[...e,1])])}var g=`#version 300 es
precision highp float;
layout(std140) uniform Scene { vec4 a; vec4 b; vec4 colors[4]; };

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
float road(float z) { return sin(z * 0.05) * 4.0; }
float ground(vec2 p) {
  float h;
  if (b.y < 0.5) {
    h = noise(p * 0.10) * 6.0 + noise(p * 0.24 + 9.0) * 2.0;
  } else if (b.y < 1.5) {
    float r = 1.0 - abs(noise(p * 0.085) * 2.0 - 1.0);
    h = r * r * 9.0 + (1.0 - abs(noise(p * 0.23 + 5.0) * 2.0 - 1.0)) * 2.4 + noise(p * 0.8) * 0.4;
  } else {
    h = sin(p.x * 0.35 + a.z * 0.6) * 0.5 + sin(p.y * 0.55 + p.x * 0.2 - a.z * 0.8) * 0.45 + noise(p * 0.5 + a.z * 0.18) * 1.1;
    return h * (0.6 + 0.8 * a.w);
  }
  float valley = smoothstep(1.0, 15.0, abs(p.x - road(p.y)));
  return h * valley * (0.8 + 0.35 * a.w);
}
vec3 eye() { return vec3(road(b.z), 2.7 + 0.5 * a.w, b.z); }
vec4 project(vec3 p) {
  vec3 d = p - eye();
  float yaw = 0.2 * cos(b.z * 0.05) * 0.8;
  d = vec3(d.x * cos(yaw) - d.z * sin(yaw), d.y, d.x * sin(yaw) + d.z * cos(yaw));
  d = vec3(d.x, d.y * 0.995 + d.z * 0.0998, d.z * 0.995 - d.y * 0.0998);
  return vec4(d.x * 1.3 * a.y / a.x, d.y * 1.3, 100.0 * (d.z - 0.1) / 99.9 * 2.0 - d.z, d.z);
}
vec3 horizon() { return mix(colors[1].rgb, colors[3].rgb, 0.3 + 0.15 * a.w); }
`,_=`#version 300 es
out vec2 at;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  at = p;
  gl_Position = vec4(p, 0.0, 1.0);
}`,v=`${g}
in vec2 at;
out vec4 result;
void main() {
  vec2 p = vec2(at.x * a.x / a.y, at.y - 0.16);
  vec3 color = mix(horizon(), colors[2].rgb, smoothstep(0.0, 0.85, p.y));
  float r = length(p - vec2(0.0, 0.22));
  color += colors[3].rgb * 0.5 * exp(-r * r * (9.0 - 5.0 * a.w)) * (0.35 + 0.65 * a.w);
  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  result = vec4(color, 1.0);
}`,y=`${g}
out vec3 place;
out vec3 normal;
void main() {
  float i = float(gl_VertexID % 321 - 160);
  float x = i * 0.2 + sign(i) * i * i * 0.0022;
  float z = (floor(b.z / 0.28) + float(gl_VertexID / 321)) * 0.28;
  float h = ground(vec2(x, z));
  normal = vec3(h - ground(vec2(x + 0.2, z)), 0.2, h - ground(vec2(x, z + 0.2)));
  place = vec3(x, h, z);
  gl_Position = project(place);
}`,b=`${g}
in vec3 place;
in vec3 normal;
out vec4 result;
void main() {
  vec3 n = normalize(normal);
  float far = place.z - b.z;
  float high = clamp(place.y / (b.y < 1.5 ? 7.0 : 2.4) + 0.12, 0.0, 1.0);
  vec3 color = mix(colors[2].rgb * 0.5, mix(colors[1].rgb, colors[0].rgb, high), 0.25 + 0.75 * high);
  color *= 0.55 + 0.6 * clamp(dot(n, normalize(vec3(-0.5, 0.7, -0.35))), 0.0, 1.0);
  float x = place.y * (b.y < 1.5 ? 2.2 : 5.0) - a.z * 0.15;
  float w = max(fwidth(x), 0.0001);
  float line = 1.0 - smoothstep(0.03, 0.03 + w * 1.4, abs(fract(x) - 0.5));
  color = mix(color, colors[3].rgb, line * clamp(0.35 / w, 0.0, 1.0) * (0.2 + 0.35 * a.w + 0.2 * b.x));
  color = mix(color, horizon(), smoothstep(12.0, 66.0, far));
  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  result = vec4(color, 1.0);
}`,x=`${g}
out vec2 corner;
out float light;
void main() {
  vec2 id = vec2(gl_InstanceID % 256, gl_InstanceID / 256);
  vec3 r = vec3(hash(id + 0.5), hash(id + 70.3), hash(id + 151.7));
  float z = b.z + mod(r.z * 60.0 - b.z, 60.0);
  float x = (r.x - 0.5) * 70.0 + sin(a.z * 0.3 + r.y * 40.0) * 0.8;
  float up = r.y * r.y * 7.0;
  float y = ground(vec2(x, z)) + 0.15 + up * (0.45 + 0.75 * a.w) + sin(a.z * 0.5 + r.x * 50.0) * 0.25;
  corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0;
  vec4 p = project(vec3(x, y, z));
  float size = 0.028 + 0.035 * fract(r.x * 91.0) + 0.02 * b.x;
  p.xy += corner * size * vec2(1.3 * a.y / a.x, 1.3);
  light = smoothstep(0.6, 3.0, p.w) * (1.0 - smoothstep(25.0, 58.0, p.w)) * (0.35 + 0.5 * a.w);
  gl_Position = p;
}`,S=`${g}
in vec2 corner;
in float light;
out vec4 result;
void main() {
  float d = dot(corner, corner);
  float alpha = light * (1.0 - smoothstep(0.0, 1.0, d));
  result = vec4(mix(colors[0].rgb, colors[3].rgb, 0.75) * alpha, alpha);
}`,C=class{gl;width;height;programs;buffer;count;samples;constructor(e,t,n){this.gl=e,this.width=t,this.height=n,this.programs=[[_,v],[y,b],[x,S]].map(t=>{let n=e.createProgram();if(t.forEach((t,r)=>{let i=e.createShader(r?e.FRAGMENT_SHADER:e.VERTEX_SHADER);if(e.shaderSource(i,t),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(i)??`The shader has an error.`);e.attachShader(n,i)}),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw Error(e.getProgramInfoLog(n)??`The program has an error.`);let r=e.getUniformBlockIndex(n,`Scene`);return r!==e.INVALID_INDEX&&e.uniformBlockBinding(n,r,0),n}),this.buffer=e.createBuffer(),e.bindBufferBase(e.UNIFORM_BUFFER,0,this.buffer),e.bufferData(e.UNIFORM_BUFFER,96,e.DYNAMIC_DRAW);let r=f();this.count=r.length,e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r,e.STATIC_DRAW),this.samples=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.samples);for(let[r,i]of[[e.RGBA8,e.COLOR_ATTACHMENT0],[e.DEPTH_COMPONENT24,e.DEPTH_ATTACHMENT]]){let a=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,a),e.renderbufferStorageMultisample(e.RENDERBUFFER,4,r,t,n),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}draw(e,t,n){let{gl:r,width:i,height:a,programs:o}=this;r.bindBuffer(r.UNIFORM_BUFFER,this.buffer),r.bufferSubData(r.UNIFORM_BUFFER,0,h(i,a,m(e),t,u[t].palette)),r.bindFramebuffer(r.FRAMEBUFFER,this.samples),r.viewport(0,0,i,a),r.clear(r.DEPTH_BUFFER_BIT),r.useProgram(o[0]),r.drawArrays(r.TRIANGLES,0,3),r.enable(r.DEPTH_TEST),r.useProgram(o[1]),r.drawElements(r.TRIANGLES,this.count,r.UNSIGNED_INT,0),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.depthMask(!1),r.useProgram(o[2]),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,d),r.depthMask(!0),r.disable(r.BLEND),r.disable(r.DEPTH_TEST),r.bindFramebuffer(r.READ_FRAMEBUFFER,this.samples),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,n),r.blitFramebuffer(0,0,i,a,0,0,i,a,r.COLOR_BUFFER_BIT,r.NEAREST),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[r.COLOR_ATTACHMENT0,r.DEPTH_ATTACHMENT]),r.bindFramebuffer(r.FRAMEBUFFER,n)}};function w(t,n,r){let{width:i,height:a}=t,o=n?null:new e(t),c=o?.gl??t.getContext(`webgl2`,{antialias:!1,depth:!1,powerPreference:`high-performance`});if(!c)throw Error(`WebGL 2 is not available.`);n&&c.bindVertexArray(c.createVertexArray());let l=r?new s(c,`RGBX`,i,a):null,u=n?new C(c,i,a):null,d=l?.target??null;return{draw(e,t){u&&t!==null?u.draw(e,t,d):o.draw({...m(e),calm:0,text:``,caption:``},`contours`,`lagoon`,d)},start:()=>l.start(),next:(e,t)=>l.next(e,t),get waiting(){return l?.waiting??0},close:()=>c.getExtension(`WEBGL_lose_context`)?.loseContext()}}var T=`
struct Scene { a: vec4f, b: vec4f, colors: array<vec4f, 4> }
@group(0) @binding(0) var<uniform> s: Scene;

fn hash(v: vec2f) -> f32 {
  let p = v - 256.0 * floor(v / 256.0);
  var q = fract(vec3f(p.x, p.y, p.x) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
fn noise(p: vec2f) -> f32 {
  let i = floor(p);
  var f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2f(1, 0)), f.x), mix(hash(i + vec2f(0, 1)), hash(i + vec2f(1, 1)), f.x), f.y);
}
struct SkyOut { @builtin(position) position: vec4f, @location(0) at: vec2f }
@vertex fn full(@builtin(vertex_index) i: u32) -> SkyOut {
  let p = vec2f(select(-1.0, 3.0, i == 1), select(-1.0, 3.0, i == 2));
  return SkyOut(vec4f(p, 0.0, 1.0), p);
}
`,E=`${T}
fn road(z: f32) -> f32 { return sin(z * 0.05) * 4.0; }
fn ground(p: vec2f) -> f32 {
  var h: f32;
  if (s.b.y < 0.5) {
    h = noise(p * 0.10) * 6.0 + noise(p * 0.24 + 9.0) * 2.0;
  } else if (s.b.y < 1.5) {
    let r = 1.0 - abs(noise(p * 0.085) * 2.0 - 1.0);
    h = r * r * 9.0 + (1.0 - abs(noise(p * 0.23 + 5.0) * 2.0 - 1.0)) * 2.4 + noise(p * 0.8) * 0.4;
  } else {
    h = sin(p.x * 0.35 + s.a.z * 0.6) * 0.5 + sin(p.y * 0.55 + p.x * 0.2 - s.a.z * 0.8) * 0.45 + noise(p * 0.5 + s.a.z * 0.18) * 1.1;
    return h * (0.6 + 0.8 * s.a.w);
  }
  let valley = smoothstep(1.0, 15.0, abs(p.x - road(p.y)));
  return h * valley * (0.8 + 0.35 * s.a.w);
}
fn project(p: vec3f) -> vec4f {
  var d = p - vec3f(road(s.b.z), 2.7 + 0.5 * s.a.w, s.b.z);
  let yaw = 0.2 * cos(s.b.z * 0.05) * 0.8;
  d = vec3f(d.x * cos(yaw) - d.z * sin(yaw), d.y, d.x * sin(yaw) + d.z * cos(yaw));
  d = vec3f(d.x, d.y * 0.995 + d.z * 0.0998, d.z * 0.995 - d.y * 0.0998);
  return vec4f(d.x * 1.3 * s.a.y / s.a.x, d.y * 1.3, 100.0 * (d.z - 0.1) / 99.9, d.z);
}
fn horizon() -> vec3f { return mix(s.colors[1].rgb, s.colors[3].rgb, 0.3 + 0.15 * s.a.w); }

@fragment fn sky(v: SkyOut) -> @location(0) vec4f {
  let p = vec2f(v.at.x * s.a.x / s.a.y, v.at.y - 0.16);
  var color = mix(horizon(), s.colors[2].rgb, smoothstep(0.0, 0.85, p.y));
  let r = length(p - vec2f(0.0, 0.22));
  color += s.colors[3].rgb * 0.5 * exp(-r * r * (9.0 - 5.0 * s.a.w)) * (0.35 + 0.65 * s.a.w);
  color += (hash(v.position.xy) - 0.5) / 255.0;
  return vec4f(color, 1.0);
}

struct GroundOut { @builtin(position) position: vec4f, @location(0) place: vec3f, @location(1) normal: vec3f }
@vertex fn groundVertex(@builtin(vertex_index) n: u32) -> GroundOut {
  let i = f32(i32(n % 321) - 160);
  let x = i * 0.2 + sign(i) * i * i * 0.0022;
  let z = (floor(s.b.z / 0.28) + f32(n / 321)) * 0.28;
  let h = ground(vec2f(x, z));
  let normal = vec3f(h - ground(vec2f(x + 0.2, z)), 0.2, h - ground(vec2f(x, z + 0.2)));
  let place = vec3f(x, h, z);
  return GroundOut(project(place), place, normal);
}
@fragment fn groundColor(v: GroundOut) -> @location(0) vec4f {
  let n = normalize(v.normal);
  let far = v.place.z - s.b.z;
  let high = clamp(v.place.y / select(2.4, 7.0, s.b.y < 1.5) + 0.12, 0.0, 1.0);
  var color = mix(s.colors[2].rgb * 0.5, mix(s.colors[1].rgb, s.colors[0].rgb, high), 0.25 + 0.75 * high);
  color *= 0.55 + 0.6 * clamp(dot(n, normalize(vec3f(-0.5, 0.7, -0.35))), 0.0, 1.0);
  let x = v.place.y * select(5.0, 2.2, s.b.y < 1.5) - s.a.z * 0.15;
  let w = max(fwidth(x), 0.0001);
  let line = 1.0 - smoothstep(0.03, 0.03 + w * 1.4, abs(fract(x) - 0.5));
  color = mix(color, s.colors[3].rgb, line * clamp(0.35 / w, 0.0, 1.0) * (0.2 + 0.35 * s.a.w + 0.2 * s.b.x));
  color = mix(color, horizon(), smoothstep(12.0, 66.0, far));
  color += (hash(v.position.xy) - 0.5) / 255.0;
  return vec4f(color, 1.0);
}

struct ParticleOut { @builtin(position) position: vec4f, @location(0) corner: vec2f, @location(1) light: f32 }
@vertex fn particleVertex(@builtin(vertex_index) v: u32, @builtin(instance_index) n: u32) -> ParticleOut {
  let id = vec2f(f32(n % 256), f32(n / 256));
  let r = vec3f(hash(id + 0.5), hash(id + 70.3), hash(id + 151.7));
  let offset = r.z * 60.0 - s.b.z;
  let z = s.b.z + offset - 60.0 * floor(offset / 60.0);
  let x = (r.x - 0.5) * 70.0 + sin(s.a.z * 0.3 + r.y * 40.0) * 0.8;
  let up = r.y * r.y * 7.0;
  let y = ground(vec2f(x, z)) + 0.15 + up * (0.45 + 0.75 * s.a.w) + sin(s.a.z * 0.5 + r.x * 50.0) * 0.25;
  let corner = vec2f(f32(v % 2), f32(v / 2)) * 2.0 - 1.0;
  var p = project(vec3f(x, y, z));
  let size = 0.028 + 0.035 * fract(r.x * 91.0) + 0.02 * s.b.x;
  p = vec4f(p.xy + corner * size * vec2f(1.3 * s.a.y / s.a.x, 1.3), p.zw);
  let light = smoothstep(0.6, 3.0, p.w) * (1.0 - smoothstep(25.0, 58.0, p.w)) * (0.35 + 0.5 * s.a.w);
  return ParticleOut(p, corner, light);
}
@fragment fn particleColor(v: ParticleOut) -> @location(0) vec4f {
  let alpha = v.light * (1.0 - smoothstep(0.0, 1.0, dot(v.corner, v.corner)));
  return vec4f(mix(s.colors[0].rgb, s.colors[3].rgb, 0.75) * alpha, alpha);
}
`,D=`${T}
fn ramp(v: f32) -> vec3f {
  let x = clamp(v, 0.0, 1.0);
  if (x < 0.5) { return mix(s.colors[0].rgb, s.colors[1].rgb, smoothstep(0.0, 0.5, x)); }
  return mix(s.colors[1].rgb, s.colors[2].rgb, smoothstep(0.5, 1.0, x));
}
@fragment fn contours(v: SkyOut) -> @location(0) vec4f {
  let p = vec2f(v.at.x * s.a.x / s.a.y, v.at.y);
  let level = s.a.w;
  let energy = s.b.x;
  let r = length(p);
  let angle = atan2(p.y, p.x);
  let d = vec2f(cos(angle), sin(angle));
  let t = s.a.z * 0.12;
  let wave = (noise(d * 1.1 + vec2f(t, -t) + r * 0.5 + 20.0) - 0.5) * 0.5
           + (noise(d * 2.3 - vec2f(t * 1.3, t) + r * 0.8 + 60.0) - 0.5) * (0.12 + 0.12 * energy);
  let x = (r + wave * smoothstep(0.0, 0.7, r)) / (0.74 + 0.72 * level);
  var color = ramp(x * 0.6);
  color += s.colors[3].rgb * 0.18 * exp(-x * x * 9.0) * (0.4 + level);
  let rings = x * 20.0;
  let w = max(fwidth(rings), 0.0001);
  let edge = abs(fract(rings - 0.5) - 0.5);
  let thick = 0.055 * (1.0 + energy * 0.8);
  let line = 1.0 - smoothstep(thick, thick + w * 1.3, edge);
  let fade = (1.0 - smoothstep(0.55, 1.25, x)) * smoothstep(0.02, 0.09, x);
  color = mix(color, s.colors[3].rgb, line * fade * (0.45 + 0.4 * level));
  color += (hash(v.position.xy) - 0.5) / 255.0;
  return vec4f(color, 1.0);
}
`,O=`rgba8unorm`;async function k(e,t,n){let r=await navigator.gpu?.requestAdapter({powerPreference:`high-performance`});if(!r)throw Error(`WebGPU is not available.`);let i=await r.requestDevice(),a=null;i.onuncapturederror=e=>a??=e.error.message;let{width:o,height:s}=e,c=n?null:e.getContext(`webgpu`),l=n?O:navigator.gpu.getPreferredCanvasFormat();c?.configure({device:i,format:l,alphaMode:`opaque`});let p=i.createShaderModule({code:t?E:D}),g=i.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{}}]}),_=(e,t,n,r=`triangle-list`)=>i.createRenderPipelineAsync({layout:i.createPipelineLayout({bindGroupLayouts:[g]}),vertex:{module:p,entryPoint:e},fragment:{module:p,entryPoint:t,targets:[{format:l,...n===`light`?{blend:{color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`}}}:{}}]},primitive:{topology:r},...n===`plain`?{}:{multisample:{count:4},depthStencil:{format:`depth24plus`,depthWriteEnabled:n===`solid`,depthCompare:n===`back`?`always`:`less`}}}),v=await Promise.all(t?[_(`full`,`sky`,`back`),_(`groundVertex`,`groundColor`,`solid`),_(`particleVertex`,`particleColor`,`light`,`triangle-strip`)]:[_(`full`,`contours`,`plain`)]),y=i.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),b=i.createBindGroup({layout:g,entries:[{binding:0,resource:{buffer:y}}]}),x=t?f():null,S=x&&i.createBuffer({size:x.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});x&&S&&i.queue.writeBuffer(S,0,x);let C=(e,t,n)=>i.createTexture({size:[o,s],format:e,sampleCount:t,usage:n}),w=t?C(l,4,GPUTextureUsage.RENDER_ATTACHMENT).createView():null,T=t?C(`depth24plus`,4,GPUTextureUsage.RENDER_ATTACHMENT).createView():null,k=n?C(O,1,GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC):null,A=Math.ceil(o*4/256)*256,j=n?Array.from({length:5},()=>({buffer:i.createBuffer({size:A*s,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),ready:Promise.resolve()})):[],M=0,N=0;return{draw(e,t){if(a)throw Error(a);i.queue.writeBuffer(y,0,h(o,s,m(e),t??0,t===null?`lagoon`:u[t].palette));let n=i.createCommandEncoder(),r=(k??c.getCurrentTexture()).createView(),l=n.beginRenderPass({colorAttachments:[w?{view:w,resolveTarget:r,loadOp:`clear`,storeOp:`discard`}:{view:r,loadOp:`clear`,storeOp:`store`}],...T?{depthStencilAttachment:{view:T,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}}:{}});l.setBindGroup(0,b),l.setPipeline(v[0]),l.draw(3),S&&(l.setPipeline(v[1]),l.setIndexBuffer(S,`uint32`),l.drawIndexed(499200),l.setPipeline(v[2]),l.draw(4,d)),l.end(),i.queue.submit([n.finish()])},start(){let e=j[M++%5],t=i.createCommandEncoder();t.copyTextureToBuffer({texture:k},{buffer:e.buffer,bytesPerRow:A},[o,s]),i.queue.submit([t.finish()]),e.ready=e.buffer.mapAsync(GPUMapMode.READ),e.ready.catch(()=>void 0)},async next(e,t){let n=j[N++%5];await n.ready;let r=new Uint8Array(n.buffer.getMappedRange()).slice();return n.buffer.unmap(),new VideoFrame(r,{format:`RGBX`,codedWidth:o,codedHeight:s,timestamp:e,duration:t,layout:[{offset:0,stride:A}],colorSpace:{primaries:`bt709`,transfer:`iec61966-2-1`,matrix:`rgb`,fullRange:!0},transfer:[r.buffer]})},get waiting(){return M-N},close:()=>i.destroy()}}var A=1.5,j=3e4,M=e=>document.getElementById(e),N=0,P=null,F=!1;async function I(e,t,n){let r=Array.from({length:n},()=>new Worker(new URL(new URL(`worker-ZgIkYdQa.js`,import.meta.url).href,``+import.meta.url),{type:`module`})),i=(e,t)=>new Promise((n,r)=>{let i=setTimeout(()=>r(Error(`duurde te lang`)),j);e.onerror=e=>r(Error(e.message||`gestopt`)),e.onmessage=({data:e})=>{e.type===`error`?r(Error(e.message)):e.type===t&&(clearTimeout(i),n(e))}});try{await Promise.all(r.map((n,r)=>{let a=i(n,`ready`);return n.postMessage({...e,config:t,seconds:A,first:r*300}),a}));let n=await Promise.all(r.map(e=>{let t=i(e,`done`);return e.postMessage(`go`),t})),a=0,o=null;for(let e of n)e.type===`done`&&(a+=e.count/e.seconds,o??=e.picture);return{speed:a,picture:o,error:null}}catch(e){return{speed:0,picture:null,error:e.message}}finally{for(let e of r)e.terminate()}}var L=[null,1].flatMap(e=>[`copy`,`canvas`].flatMap(t=>[`webgl`,`webgpu`].map(n=>({api:n,input:t,landscape:e,name:`${e===null?`Huidig beeld`:`3D-landschap`}, ${n===`webgl`?`WebGL`:`WebGPU`}, ${t===`copy`?`via geheugen`:`direct`}`}))));async function R(){let e=M(`start`);e.disabled=!0,F=!0,M(`results`).hidden=!0;let{config:t}=await l(1920,1080),n=L.map(()=>({speed:0,picture:null,error:null})),r=[...L.keys(),...[...L.keys()].reverse()];for(let[e,i]of r.entries()){M(`progress`).textContent=`Meting ${e+1} van ${r.length}: ${L[i].name}`;let a=await I(L[i],t,2),o=n[i];n[i]={speed:Math.max(o.speed,a.speed),picture:o.picture??a.picture,error:a.error??o.error}}F=!1,e.disabled=!1,M(`progress`).textContent=`Klaar.`;let i=e=>e.speed?`${e.speed.toFixed(0)} beelden per seconde`:`werkt niet (${e.error})`;M(`table`).replaceChildren(...L.map((e,t)=>{let r=document.createElement(`li`),a=document.createElement(`canvas`);a.width=480,a.height=270;let{picture:o}=n[t];o&&a.getContext(`2d`).drawImage(o,0,0);let s=document.createElement(`span`);s.textContent=e.name;let c=document.createElement(`strong`);return c.textContent=i(n[t]),r.append(a,s,c),r}));let a=[...L.map((e,t)=>`${e.name}: ${i(n[t])}`),`Encoder: ${t.codec}, ${t.hardwareAcceleration}, 1080p, 2 tegelijk`,navigator.userAgent].join(`
`);M(`text`).value=a,M(`results`).hidden=!1}(function(){let e=u.map(({id:t,name:n})=>{let r=document.createElement(`button`);return r.textContent=n,r.onclick=()=>{N=t,e.forEach((e,n)=>e.setAttribute(`aria-pressed`,String(n===t)))},r.setAttribute(`aria-pressed`,String(t===N)),r});M(`choices`).replaceChildren(...e)})(),async function(){let e=()=>{let e=document.createElement(`canvas`);return e.width=1280,e.height=720,e},t=e();try{let e=await k(t,!0,!1);if(e.draw(1,N),p(t))throw Error(`The image is empty.`);P={painter:e,api:`WebGPU`}}catch{t=e(),P={painter:w(t,!0,!1),api:`WebGL`}}M(`live`).replaceChildren(t),M(`api`).textContent=`Dit voorbeeld gebruikt ${P.api}.`;let n=e=>{F||P.painter.draw(e/1e3,N),requestAnimationFrame(n)};requestAnimationFrame(n)}().catch(e=>M(`api`).textContent=`Het voorbeeld werkt niet: ${e.message}`),M(`start`).onclick=()=>R().catch(e=>{F=!1,M(`start`).disabled=!1,M(`progress`).textContent=`De meting is gestopt: ${e.message}`}),M(`copy`).onclick=async()=>{await navigator.clipboard.writeText(M(`text`).value),M(`copy`).textContent=`Gekopieerd`};