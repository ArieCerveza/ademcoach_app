(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e=[{id:`contours`,name:`Golvende lijnen`},{id:`silk`,name:`Vloeiende zijde`},{id:`bloom`,name:`Ademende bloem`}],t=e=>[0,2,4].map(t=>parseInt(e.slice(t,t+2),16)/255),n=[{id:`lagoon`,name:`Lagune`,colors:[`3fe6b8`,`55b4d8`,`6e74f0`,`ffffff`]},{id:`dusk`,name:`Schemering`,colors:[`ffb199`,`c66bd6`,`3a2f9e`,`fff1e0`]},{id:`forest`,name:`Bos`,colors:[`d7f29b`,`3f9f7f`,`0e4a4f`,`f4ffe6`]},{id:`night`,name:`Nacht`,colors:[`5f7bff`,`26339c`,`0a0f3a`,`b7f7e4`]}].map(e=>({id:e.id,name:e.name,css:e.colors.map(e=>`#${e}`),colors:e.colors.map(t)})),r=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,i=`#version 300 es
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
}`,a=class{canvas;gl;program;label;locations=new Map;textCanvas=new OffscreenCanvas(2,2);text=null;textSize=0;constructor(e){this.canvas=e;let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,preserveDrawingBuffer:!0,powerPreference:`high-performance`});if(!t)throw Error(`WebGL 2 is not available.`);this.gl=t,this.program=t.createProgram();for(let[e,n]of[[t.VERTEX_SHADER,r],[t.FRAGMENT_SHADER,i]]){let r=t.createShader(e);if(t.shaderSource(r,n),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS)&&!t.isContextLost())throw Error(t.getShaderInfoLog(r)??`The shader has an error.`);t.attachShader(this.program,r)}t.linkProgram(this.program);for(let e of[`size`,`level`,`energy`,`calm`,`flow`,`style`,`colors`,`label`])this.locations.set(e,t.getUniformLocation(this.program,e));t.bindVertexArray(t.createVertexArray()),this.label=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.label);for(let[e,n]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,e,n);t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0)}at(e){return this.locations.get(e)??null}refreshText(){this.text=null}setText(e,t){let{width:n,height:r}=this.canvas,i=`${e}
${t}`;if(i===this.text&&n*1e4+r===this.textSize)return;this.text=i,this.textSize=n*1e4+r,this.textCanvas.width=n,this.textCanvas.height=r;let a=this.textCanvas.getContext(`2d`);a.clearRect(0,0,n,r),a.font=`500 ${Math.round(r*.052)}px Poppins, sans-serif`,a.fillStyle=`#ffffff`,a.shadowColor=`rgba(2, 30, 170, 0.45)`,a.shadowBlur=r*.02,a.fillText(e,r*.075,r*.925),a.font=`500 ${Math.round(r*.036)}px Poppins, sans-serif`,a.textAlign=`right`,a.fillText(function(e,t,n){let r=t;for(let i=t.length-1;i>8&&e.measureText(r).width>n;i--){let e=Math.min(12,i>>1);r=`${t.slice(0,i-e)}…${t.slice(-e)}`}return r}(a,t,n*.8),n-r*.055,r*.085);let o=this.gl;o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,this.textCanvas)}draw(t,r,i,a=null){let{gl:o,canvas:s}=this;o.bindFramebuffer(o.FRAMEBUFFER,a),o.useProgram(this.program),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,this.label),o.viewport(0,0,s.width,s.height),this.setText(t.text,t.caption),o.uniform2f(this.at(`size`),s.width,s.height),o.uniform1f(this.at(`level`),t.level),o.uniform1f(this.at(`energy`),t.energy),o.uniform1f(this.at(`calm`),t.calm),o.uniform1f(this.at(`flow`),t.flow),o.uniform1i(this.at(`style`),Math.max(0,e.findIndex(e=>e.id===r)));let c=(n.find(e=>e.id===i)??n[0]).colors;o.uniform3fv(this.at(`colors`),c.flat()),o.drawArrays(o.TRIANGLES,0,3)}};export{e as i,a as n,r,n as t};