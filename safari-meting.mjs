// Measures the landscapes of the app in the real Safari on a Mac. Use: node tests/perf/safari.mjs [address of the app] [images, separated by commas] [port]
// Then open the address that it shows in Safari. The script sends the website to Safari, adds code that measures, and writes result.json.
import { createServer } from 'node:http';
import { writeFileSync } from 'node:fs';
const APP = process.argv[2] || 'https://ademcoach.diffusionsoftware.com';
const IDS = process.argv[3] || '';
// The browser remembers the last session for each port, and a measurement needs an empty app.
const PORT = Number(process.argv[4]) || 20000 + Math.floor(Math.random() * 20000);
function inPage(wanted) {
  const log = { calls: {}, frames: 0, js: 0, gaps: [], from: 0 };
  let gl = null, sync = false, waited = [];
  const get = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (...a) { const c = get.apply(this, a); if (a[0] === 'webgl2' && this.isConnected) gl = c; return c; };
  const P = WebGL2RenderingContext.prototype, read = P.readPixels;
  for (const k of Object.getOwnPropertyNames(P)) {
    const d = Object.getOwnPropertyDescriptor(P, k);
    if (typeof d.value !== 'function') continue;
    P[k] = function (...a) { const t = performance.now(), r = d.value.apply(this, a), x = performance.now() - t, e = log.calls[k] ??= [0, 0, 0]; e[0]++; e[1] += x; if (x > e[2]) e[2] = x; return r; };
  }
  // Safari keeps the shaders that it made before. A small addition makes each shader new, as for a user who opens an image for the first time.
  const source = P.shaderSource, salt = `salt${Date.now()}`;
  P.shaderSource = function (shader, code) {
    const isVertex = this.getShaderParameter(shader, this.SHADER_TYPE) === this.VERTEX_SHADER;
    return source.call(this, shader, code.replace(/void main\(\) *\{/, `uniform mediump float ${salt};\n$&\n if (${salt} > 5.0) { ${isVertex ? 'gl_Position = vec4(0.0);' : ''} return; }`));
  };
  const raf = window.requestAnimationFrame.bind(window), byte = new Uint8Array(4);
  window.requestAnimationFrame = (f) => raf((t) => { const s = performance.now(); f(t); const e = performance.now(); log.js += e - s; if (sync && gl) { read.call(gl, 0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, byte); waited.push(performance.now() - s); } });
  let last = 0, each = null;
  const tick = () => { const n = performance.now(); log.frames++; if (last && n - last > 34) log.gaps.push(Math.round(n - last)); last = n; each?.(n); raf(tick); };
  raf(tick);
  const reset = () => Object.assign(log, { calls: {}, frames: 0, js: 0, gaps: [], from: performance.now() });
  const result = () => (last && performance.now() - last > 34 && log.gaps.push(Math.round(performance.now() - last)), { ms: Math.round(performance.now() - log.from), frames: log.frames, js: Math.round(log.js), worst: Math.max(0, ...log.gaps), blocked: log.gaps.reduce((a, b) => a + b, 0), calls: Object.entries(log.calls).sort((a, b) => b[1][1] - a[1][1]).slice(0, 8).map(([k, v]) => `${k} n${v[0]} ${Math.round(v[1])}ms max${Math.round(v[2])}`) });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const until = async (f, ms = 20000) => { const end = Date.now() + ms; for (;;) { const v = f(); if (v) return v; if (Date.now() > end) throw new Error('waited too long: ' + f); await sleep(50); } };
  const button = (text, root = document) => [...root.querySelectorAll('button')].find((b) => b.textContent.match(text));
  const send = (o) => fetch('/__result', { method: 'POST', body: JSON.stringify(o) });
  const run = async () => {
    await until(() => document.querySelector('.empty'));
    button(/template/i, document.querySelector('.empty')).click();
    (await until(() => document.querySelector('.choice-row'))).click();
    await sleep(3000);
    const block = await until(() => document.querySelector('.image-block'));
    block.focus(); block.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); block.click();
    const tab = async (name) => (await until(() => document.querySelector('.image-tabs') && button(name, document.querySelector('.image-tabs')))).click();
    await tab(/Achtergrond/);
    await until(() => document.querySelector('.pictures button'));
    const ids = wanted ? wanted.split(',') : [...document.querySelectorAll('.pictures button')].map((b) => b.dataset.image);
    // The image has its largest size.
    document.querySelector('.preview canvas').style.cssText = 'position:fixed;left:0;top:0;width:960px;height:540px;max-width:none;z-index:9';
    await sleep(1000);
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    await send({ agent: navigator.userAgent, card: gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER), parallel: !!gl.getExtension('KHR_parallel_shader_compile'), ratio: devicePixelRatio, canvas: [gl.canvas.width, gl.canvas.height], window: [innerWidth, innerHeight] });
    for (const id of ids) {
      const out = { id };
      reset();
      document.querySelector(`.pictures [data-image="${id}"]`).click();
      await sleep(3000);
      out.select = result();
      // Draws a new image in each frame, as during playback: a slider of the image moves.
      await tab(/Camera/);
      const range = await until(() => document.querySelector('.look-part input[type=range]'));
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      const old = range.value;
      let n = 0;
      each = () => { const a = +range.min, b = +range.max, s = +range.step || 1, parts = Math.max(1, Math.round((b - a) / s)); set.call(range, a + s * (n++ % (parts + 1))); range.dispatchEvent(new Event('input', { bubbles: true })); };
      out.slider = document.querySelector(`label[for="${range.id}"]`)?.textContent;
      await sleep(300); reset(); await sleep(1000); out.moving = result();
      sync = true; waited = []; await sleep(1000); sync = false;
      waited.sort((a, b) => a - b); out.withCard = { n: waited.length, middle: +(waited[waited.length >> 1] ?? 0).toFixed(1), high: +(waited[Math.floor(waited.length * 0.95)] ?? 0).toFixed(1) };
      each = null; set.call(range, old); range.dispatchEvent(new Event('input', { bubbles: true }));
      await tab(/Achtergrond/); await sleep(300);
      await send(out);
    }
    await send({ done: true });
  };
  localStorage.setItem('password', 'lp2652');
  addEventListener('error', (e) => send({ error: e.message }));
  addEventListener('load', () => run().catch((e) => send({ error: String(e), done: true })));
}
const results = [];
createServer(async (q, r) => {
  if (q.url === '/__result') {
    let text = ''; for await (const c of q) text += c;
    r.end('ok'); const o = JSON.parse(text); results.push(o); console.log(JSON.stringify(o)); writeFileSync('result.json', JSON.stringify(results, null, 1));
    if (o.done) process.exit(0);
    return;
  }
  try {
    // A branch of the built website on raw.githubusercontent.com also works. That server gives no correct types.
    const path = q.url.endsWith('/') ? q.url + 'index.html' : q.url, a = await fetch(APP + path);
    const type = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', wasm: 'application/wasm', webp: 'image/webp', woff2: 'font/woff2' }[path.split('?')[0].split('.').pop()] ?? 'application/octet-stream';
    let body = Buffer.from(await a.arrayBuffer());
    if (type.includes('text/html')) body = Buffer.from(String(body).replace('<head>', () => `<head><script>(${inPage})(${JSON.stringify(IDS)})</script>`));
    r.writeHead(a.status, { 'content-type': type, 'cache-control': 'no-store' }); r.end(body);
  } catch (e) { r.writeHead(502); r.end(String(e)); }
}).listen(PORT, '127.0.0.1', () => console.log(`http://localhost:${PORT}/`));
setTimeout(() => { console.log('stopped after 5 minutes'); process.exit(1); }, 300000);
