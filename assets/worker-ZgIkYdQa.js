const e=[{id:`contours`,name:`Golvende lijnen`},{id:`silk`,name:`Vloeiende zijde`},{id:`bloom`,name:`Ademende bloem`}],t=e=>[0,2,4].map(t=>parseInt(e.slice(t,t+2),16)/255),n=[{id:`lagoon`,name:`Lagune`,colors:[`3fe6b8`,`55b4d8`,`6e74f0`,`ffffff`]},{id:`dusk`,name:`Schemering`,colors:[`ffb199`,`c66bd6`,`3a2f9e`,`fff1e0`]},{id:`forest`,name:`Bos`,colors:[`d7f29b`,`3f9f7f`,`0e4a4f`,`f4ffe6`]},{id:`night`,name:`Nacht`,colors:[`5f7bff`,`26339c`,`0a0f3a`,`b7f7e4`]}].map(e=>({id:e.id,name:e.name,css:e.colors.map(e=>`#${e}`),colors:e.colors.map(t)})),r=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`;var i=class{canvas;gl;program;label;locations=/* @__PURE__ */ new Map;textCanvas=new OffscreenCanvas(2,2);text=null;textSize=0;constructor(e){this.canvas=e;let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,preserveDrawingBuffer:!0,powerPreference:`high-performance`});if(!t)throw Error(`WebGL 2 is not available.`);this.gl=t,this.program=t.createProgram();for(let[e,n]of[[t.VERTEX_SHADER,r],[t.FRAGMENT_SHADER,`#version 300 es
precision highp float;
uniform vec2 size;
uniform float level, energy, calm, flow;
uniform int style;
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

// Wavy rings that become larger with the breath.
vec3 contours(vec2 p) {
  float r = length(p), a = atan(p.y, p.x);
  vec2 d = vec2(cos(a), sin(a));
  float t = flow * 0.12;
  float wave = (noise(d * 1.1 + vec2(t, -t) + r * 0.5 + 20.0) - 0.5) * 0.5
             + (noise(d * 2.3 - vec2(t * 1.3, t) + r * 0.8 + 60.0) - 0.5) * (0.12 + 0.12 * energy);
  float scale = 0.74 + 0.72 * level;
  float x = (r + wave * smoothstep(0.0, 0.7, r)) / scale;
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

void main() {
  vec2 p = (gl_FragCoord.xy * 2.0 - size) / size.y;
  vec3 color = style == 0 ? contours(p) : style == 1 ? silk(p) : bloom(p);
  color *= 1.0 - 0.14 * calm;
  vec4 text = texture(label, vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size);
  color = color * (1.0 - text.a) + text.rgb;
  // Noise of less than one step prevents bands in the gradients.
  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  result = vec4(color, 1.0);
}`]]){let r=t.createShader(e);if(t.shaderSource(r,n),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS)&&!t.isContextLost())throw Error(t.getShaderInfoLog(r)??`The shader has an error.`);t.attachShader(this.program,r)}t.linkProgram(this.program);for(let e of[`size`,`level`,`energy`,`calm`,`flow`,`style`,`colors`,`label`])this.locations.set(e,t.getUniformLocation(this.program,e));t.bindVertexArray(t.createVertexArray()),this.label=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.label);for(let[e,n]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,e,n);t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0)}at(e){return this.locations.get(e)??null}refreshText(){this.text=null}setText(e,t){let{width:n,height:r}=this.canvas,i=`${e}
${t}`;if(i===this.text&&n*1e4+r===this.textSize)return;this.text=i,this.textSize=n*1e4+r,this.textCanvas.width=n,this.textCanvas.height=r;let a=this.textCanvas.getContext(`2d`);a.clearRect(0,0,n,r),a.font=`500 ${Math.round(r*.052)}px Poppins, sans-serif`,a.fillStyle=`#ffffff`,a.shadowColor=`rgba(2, 30, 170, 0.45)`,a.shadowBlur=r*.02,a.fillText(e,r*.075,r*.925),a.font=`500 ${Math.round(r*.036)}px Poppins, sans-serif`,a.textAlign=`right`,a.fillText(function(e,t,n){let r=t;for(let i=t.length-1;i>8&&e.measureText(r).width>n;i--){let e=Math.min(12,i>>1);r=`${t.slice(0,i-e)}…${t.slice(-e)}`}return r}(a,t,n*.8),n-r*.055,r*.085);let o=this.gl;o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,this.textCanvas)}draw(t,r,i,a=null){let{gl:o,canvas:s}=this;o.bindFramebuffer(o.FRAMEBUFFER,a),o.useProgram(this.program),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,this.label),o.viewport(0,0,s.width,s.height),this.setText(t.text,t.caption),o.uniform2f(this.at(`size`),s.width,s.height),o.uniform1f(this.at(`level`),t.level),o.uniform1f(this.at(`energy`),t.energy),o.uniform1f(this.at(`calm`),t.calm),o.uniform1f(this.at(`flow`),t.flow),o.uniform1i(this.at(`style`),Math.max(0,e.findIndex(e=>e.id===r)));let c=(n.find(e=>e.id===i)??n[0]).colors;o.uniform3fv(this.at(`colors`),c.flat()),o.drawArrays(o.TRIANGLES,0,3)}};const a=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D source;
uniform ivec2 size;
out vec4 result;

vec3 pixel(int x, int y) {
  return texelFetch(source, ivec2(x, size.y - 1 - y), 0).rgb;
}`,o=`${a}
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
}`,s=`${a}
void main() {
  result = vec4(pixel(int(gl_FragCoord.x), int(gl_FragCoord.y)), 1.0);
}`;var c=class{gl;format;width;height;target;image;program;packed;slots=[];bytes;started=0;finished=0;columns;rows;constructor(e,t,n,i){this.gl=e,this.format=t,this.width=n,this.height=i,this.columns=t===`NV12`?n/4:n,this.rows=t===`NV12`?i*3/2:i,this.bytes=this.columns*this.rows*4;let a=(t,n)=>{let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,t,n);let i=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),{texture:r,buffer:i}},c=a(n,i);this.image=c.texture,this.target=c.buffer,this.packed=a(this.columns,this.rows).buffer,this.program=e.createProgram();for(let[n,i]of[[e.VERTEX_SHADER,r],[e.FRAGMENT_SHADER,t===`NV12`?o:s]]){let t=e.createShader(n);e.shaderSource(t,i),e.compileShader(t),e.attachShader(this.program,t)}if(e.linkProgram(this.program),!e.getProgramParameter(this.program,e.LINK_STATUS))throw Error(`The conversion shader has an error.`);e.useProgram(this.program),e.uniform2i(e.getUniformLocation(this.program,`size`),n,i);for(let t=0;t<5;t++){let t=e.createBuffer();e.bindBuffer(e.PIXEL_PACK_BUFFER,t),e.bufferData(e.PIXEL_PACK_BUFFER,this.bytes,e.STREAM_READ),this.slots.push({buffer:t,sync:null})}e.bindBuffer(e.PIXEL_PACK_BUFFER,null)}get waiting(){return this.started-this.finished}get isFull(){return this.waiting===5}start(){let{gl:e,columns:t,rows:n}=this,r=this.slots[this.started++%5];e.bindFramebuffer(e.FRAMEBUFFER,this.packed),e.useProgram(this.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.image),e.viewport(0,0,t,n),e.drawArrays(e.TRIANGLES,0,3),e.bindBuffer(e.PIXEL_PACK_BUFFER,r.buffer),e.readPixels(0,0,t,n,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),r.sync=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()}async next(e,t){return function(e,t,n,r,i,a){return new VideoFrame(t,{format:e,codedWidth:n,codedHeight:r,timestamp:i,duration:a,layout:e===`NV12`?[{offset:0,stride:n},{offset:n*r,stride:n}]:[{offset:0,stride:n*4}],colorSpace:e===`NV12`?{primaries:`bt709`,transfer:`bt709`,matrix:`bt709`,fullRange:!1}:{primaries:`bt709`,transfer:`iec61966-2-1`,matrix:`rgb`,fullRange:!0},transfer:[t.buffer]})}(this.format,await this.read(),this.width,this.height,e,t)}async read(){let{gl:e}=this,t=this.slots[this.finished%5];for(;;){let n=e.clientWaitSync(t.sync,0,0);if(n===e.ALREADY_SIGNALED||n===e.CONDITION_SATISFIED)break;if(n===e.WAIT_FAILED||e.isContextLost())throw Error(`The graphics card stopped.`);await new Promise(e=>setTimeout(e))}e.deleteSync(t.sync),t.sync=null,this.finished++;let n=new Uint8Array(this.bytes);return e.bindBuffer(e.PIXEL_PACK_BUFFER,t.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,n),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),n}};const l=[{id:0,name:`Heuvels`,palette:`lagoon`},{id:1,name:`Bergen`,palette:`dusk`},{id:2,name:`Zee`,palette:`night`}];function u(){let e=/* @__PURE__ */ new Uint32Array(499200),t=0;for(let n=0;n<260;n++)for(let r=0;r<320;r++){let i=n*321+r;for(let n of[i,i+1,i+321,i+1,i+321+1,i+321])e[t++]=n}return e}function d(e){let t=new OffscreenCanvas(16,9).getContext(`2d`);t.drawImage(e,0,0,16,9);let{data:n}=t.getImageData(0,0,16,9);return n.every((e,t)=>t%4==3||e<4)}function f(e){return{level:.5-.5*Math.cos(e*Math.PI*2/6),energy:.35+.25*Math.sin(e*1.7),flow:e}}function p(e,t,r,i,a){let o=(n.find(e=>e.id===a)??n[0]).colors;return new Float32Array([e,t,r.flow,r.level,r.energy,i,r.flow*1.1,0,...o.flatMap(e=>[...e,1])])}const m=`#version 300 es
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
`,h=`${m}
in vec2 at;
out vec4 result;
void main() {
  vec2 p = vec2(at.x * a.x / a.y, at.y - 0.16);
  vec3 color = mix(horizon(), colors[2].rgb, smoothstep(0.0, 0.85, p.y));
  float r = length(p - vec2(0.0, 0.22));
  color += colors[3].rgb * 0.5 * exp(-r * r * (9.0 - 5.0 * a.w)) * (0.35 + 0.65 * a.w);
  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  result = vec4(color, 1.0);
}`,g=`${m}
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
}`,_=`${m}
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
}`,v=`${m}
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
}`,y=`${m}
in vec2 corner;
in float light;
out vec4 result;
void main() {
  float d = dot(corner, corner);
  float alpha = light * (1.0 - smoothstep(0.0, 1.0, d));
  result = vec4(mix(colors[0].rgb, colors[3].rgb, 0.75) * alpha, alpha);
}`;var b=class{gl;width;height;programs;buffer;count;samples;constructor(e,t,n){this.gl=e,this.width=t,this.height=n,this.programs=[[`#version 300 es
out vec2 at;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  at = p;
  gl_Position = vec4(p, 0.0, 1.0);
}`,h],[g,_],[v,y]].map(t=>{let n=e.createProgram();if(t.forEach((t,r)=>{let i=e.createShader(r?e.FRAGMENT_SHADER:e.VERTEX_SHADER);if(e.shaderSource(i,t),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(i)??`The shader has an error.`);e.attachShader(n,i)}),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw Error(e.getProgramInfoLog(n)??`The program has an error.`);let r=e.getUniformBlockIndex(n,`Scene`);return r!==e.INVALID_INDEX&&e.uniformBlockBinding(n,r,0),n}),this.buffer=e.createBuffer(),e.bindBufferBase(e.UNIFORM_BUFFER,0,this.buffer),e.bufferData(e.UNIFORM_BUFFER,96,e.DYNAMIC_DRAW);let r=u();this.count=r.length,e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r,e.STATIC_DRAW),this.samples=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.samples);for(let[r,i]of[[e.RGBA8,e.COLOR_ATTACHMENT0],[e.DEPTH_COMPONENT24,e.DEPTH_ATTACHMENT]]){let a=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,a),e.renderbufferStorageMultisample(e.RENDERBUFFER,4,r,t,n),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}draw(e,t,n){let{gl:r,width:i,height:a,programs:o}=this;r.bindBuffer(r.UNIFORM_BUFFER,this.buffer),r.bufferSubData(r.UNIFORM_BUFFER,0,p(i,a,f(e),t,l[t].palette)),r.bindFramebuffer(r.FRAMEBUFFER,this.samples),r.viewport(0,0,i,a),r.clear(r.DEPTH_BUFFER_BIT),r.useProgram(o[0]),r.drawArrays(r.TRIANGLES,0,3),r.enable(r.DEPTH_TEST),r.useProgram(o[1]),r.drawElements(r.TRIANGLES,this.count,r.UNSIGNED_INT,0),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.depthMask(!1),r.useProgram(o[2]),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,3e4),r.depthMask(!0),r.disable(r.BLEND),r.disable(r.DEPTH_TEST),r.bindFramebuffer(r.READ_FRAMEBUFFER,this.samples),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,n),r.blitFramebuffer(0,0,i,a,0,0,i,a,r.COLOR_BUFFER_BIT,r.NEAREST),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[r.COLOR_ATTACHMENT0,r.DEPTH_ATTACHMENT]),r.bindFramebuffer(r.FRAMEBUFFER,n)}};const x=`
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
`,S=`${x}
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
`,C=`${x}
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
`,w=`rgba8unorm`;async function T(e,t,n){let r=await navigator.gpu?.requestAdapter({powerPreference:`high-performance`});if(!r)throw Error(`WebGPU is not available.`);let i=await r.requestDevice(),a=null;i.onuncapturederror=e=>a??=e.error.message;let{width:o,height:s}=e,c=n?null:e.getContext(`webgpu`),d=n?w:navigator.gpu.getPreferredCanvasFormat();c?.configure({device:i,format:d,alphaMode:`opaque`});let m=i.createShaderModule({code:t?S:C}),h=i.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{}}]}),g=(e,t,n,r=`triangle-list`)=>i.createRenderPipelineAsync({layout:i.createPipelineLayout({bindGroupLayouts:[h]}),vertex:{module:m,entryPoint:e},fragment:{module:m,entryPoint:t,targets:[{format:d,...n===`light`?{blend:{color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`}}}:{}}]},primitive:{topology:r},...n===`plain`?{}:{multisample:{count:4},depthStencil:{format:`depth24plus`,depthWriteEnabled:n===`solid`,depthCompare:n===`back`?`always`:`less`}}}),_=await Promise.all(t?[g(`full`,`sky`,`back`),g(`groundVertex`,`groundColor`,`solid`),g(`particleVertex`,`particleColor`,`light`,`triangle-strip`)]:[g(`full`,`contours`,`plain`)]),v=i.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),y=i.createBindGroup({layout:h,entries:[{binding:0,resource:{buffer:v}}]}),b=t?u():null,x=b&&i.createBuffer({size:b.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});b&&x&&i.queue.writeBuffer(x,0,b);let T=(e,t,n)=>i.createTexture({size:[o,s],format:e,sampleCount:t,usage:n}),E=t?T(d,4,GPUTextureUsage.RENDER_ATTACHMENT).createView():null,D=t?T(`depth24plus`,4,GPUTextureUsage.RENDER_ATTACHMENT).createView():null,O=n?T(w,1,GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC):null,k=Math.ceil(o*4/256)*256,A=n?Array.from({length:5},()=>({buffer:i.createBuffer({size:k*s,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),ready:Promise.resolve()})):[],j=0,M=0;return{draw(e,t){if(a)throw Error(a);i.queue.writeBuffer(v,0,p(o,s,f(e),t??0,t===null?`lagoon`:l[t].palette));let n=i.createCommandEncoder(),r=(O??c.getCurrentTexture()).createView(),u=n.beginRenderPass({colorAttachments:[E?{view:E,resolveTarget:r,loadOp:`clear`,storeOp:`discard`}:{view:r,loadOp:`clear`,storeOp:`store`}],...D?{depthStencilAttachment:{view:D,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}}:{}});u.setBindGroup(0,y),u.setPipeline(_[0]),u.draw(3),x&&(u.setPipeline(_[1]),u.setIndexBuffer(x,`uint32`),u.drawIndexed(499200),u.setPipeline(_[2]),u.draw(4,3e4)),u.end(),i.queue.submit([n.finish()])},start(){let e=A[j++%5],t=i.createCommandEncoder();t.copyTextureToBuffer({texture:O},{buffer:e.buffer,bytesPerRow:k},[o,s]),i.queue.submit([t.finish()]),e.ready=e.buffer.mapAsync(GPUMapMode.READ),e.ready.catch(()=>void 0)},async next(e,t){let n=A[M++%5];await n.ready;let r=new Uint8Array(n.buffer.getMappedRange()).slice();return n.buffer.unmap(),new VideoFrame(r,{format:`RGBX`,codedWidth:o,codedHeight:s,timestamp:e,duration:t,layout:[{offset:0,stride:k}],colorSpace:{primaries:`bt709`,transfer:`iec61966-2-1`,matrix:`rgb`,fullRange:!0},transfer:[r.buffer]})},get waiting(){return j-M},close:()=>i.destroy()}}const E=(e,t=[])=>self.postMessage(e,t);let D=()=>void 0;async function O({api:e,landscape:t,input:n,config:r,seconds:a,first:o}){let s=new OffscreenCanvas(r.width,r.height),l=n===`copy`,u=e===`webgl`?function(e,t,n){let{width:r,height:a}=e,o=t?null:new i(e),s=o?.gl??e.getContext(`webgl2`,{antialias:!1,depth:!1,powerPreference:`high-performance`});if(!s)throw Error(`WebGL 2 is not available.`);t&&s.bindVertexArray(s.createVertexArray());let l=n?new c(s,`RGBX`,r,a):null,u=t?new b(s,r,a):null,d=l?.target??null;return{draw(e,t){u&&t!==null?u.draw(e,t,d):o.draw({...f(e),calm:0,text:``,caption:``},`contours`,`lagoon`,d)},start:()=>l.start(),next:(e,t)=>l.next(e,t),get waiting(){return l?.waiting??0},close:()=>s.getExtension(`WEBGL_lose_context`)?.loseContext()}}(s,t!==null,l):await T(s,t!==null,l),p=null,m=new VideoEncoder({output:()=>void 0,error:e=>p=e});m.configure(r);let h=null,g=e=>Math.round(e*1e6/30),_=o,v=async(e,n)=>{let r=_,i=_,a=async e=>{for(n&&!h&&(h=await createImageBitmap(e,{resizeWidth:480,resizeHeight:270,resizeQuality:`high`})),m.encode(e,{keyFrame:i%60==0}),e.close(),i++;m.encodeQueueSize>6&&!p;)await new Promise(e=>{m.addEventListener(`dequeue`,e,{once:!0}),setTimeout(e,20)});if(p)throw p},o=async()=>a(await u.next(g(i),g(i+1)-g(i)));for(;e(_-r);_++)u.waiting===5&&await o(),u.draw(_/30,t),l?u.start():await a(new VideoFrame(s,{timestamp:g(_),duration:g(_+1)-g(_),alpha:`discard`}));for(;u.waiting>0;)await o();if(await m.flush(),p)throw p;return _-r};try{if(await v(e=>e<8,!0),h&&d(h))throw Error(`geeft een leeg beeld`);let e=new Promise(e=>D=e);E({type:`ready`}),await e;let t=performance.now(),n=await v(e=>e<6||performance.now()-t<a*1e3,!1);E({type:`done`,count:n,seconds:(performance.now()-t)/1e3,picture:h},h?[h]:[])}finally{m.state!==`closed`&&m.close(),u.close()}}self.onmessage=({data:e})=>{e===`go`?D():O(e).catch(e=>E({type:`error`,message:e.message||String(e)}))};