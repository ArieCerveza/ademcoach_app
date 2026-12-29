/** Tests the website in the real Safari, through the WebDriver of Apple. */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { extname } from 'node:path';

const isPhone = process.argv[2] === 'iphone';
const phone = process.env.PHONE;
const KEY = 'element-6066-11e4-a52e-4f735466cecf';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync('pictures', { recursive: true });

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.wasm': 'application/wasm', '.json': 'application/json', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4' };
const server = createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  try {
    const data = readFileSync(`.${path.endsWith('/') ? `${path}index.html` : path}`);
    response.writeHead(200, { 'content-type': TYPES[extname(path)] ?? (path.endsWith('/') ? 'text/html' : 'application/octet-stream') }).end(data);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(4173, done));

async function send(method, path, body) {
  const reply = await fetch(`http://localhost:4444${path}`, { method, body: body && JSON.stringify(body), headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(240000) });
  const { value } = await reply.json();
  if (value?.error) throw new Error(`${path}: ${value.error} ${value.message}`);
  return value;
}

const capabilities = isPhone
  ? { browserName: 'safari', platformName: 'iOS', 'safari:useSimulator': true, 'safari:deviceUDID': phone }
  : { browserName: 'safari' };
let session;
// The first start of a simulated iPhone takes some time.
for (let i = 0; !session; i++) {
  try {
    session = await send('POST', '/session', { capabilities: { alwaysMatch: capabilities } });
  } catch (error) {
    console.log(`Start ${i + 1}: ${error.message}`);
    if (i === 4) process.exit(1);
    await wait(10000);
  }
}
const base = `/session/${session.sessionId}`;
console.log(`${session.capabilities.browserName} ${session.capabilities.browserVersion} ${session.capabilities.platformName} ${session.capabilities['safari:platformVersion'] ?? ''}`);

const run = (code, ...args) => send('POST', `${base}/execute/sync`, { script: code, args });
const picture = async (name) => {
  const path = `pictures/${isPhone ? 'iphone' : 'mac'}-${name}.png`;
  // On the Macs of GitHub, the picture of the driver is empty. The picture of the screen shows what a user sees.
  if (!isPhone) execFileSync('screencapture', ['-x', path]);
  else writeFileSync(path, Buffer.from(await send('GET', `${base}/screenshot`), 'base64'));
};
function check(name, isGood) {
  console.log(`${isGood ? 'ok  ' : 'FAIL'} ${name}`);
  if (!isGood) process.exitCode = 1;
}
async function until(code, ms, ...args) {
  for (const end = Date.now() + ms; Date.now() < end; await wait(300)) if (await run(code, ...args)) return true;
  return false;
}


const show = async (name) => { await wait(1500); await picture(name); };
const probe = async (name, fn) => { try { console.log(`     [${name}] ${JSON.stringify(await fn())}`); } catch (e) { console.log(`     [${name}] ERROR ${e.message.slice(0, 300)}`); } };
const go = async (path) => { await send('POST', `${base}/url`, { url: `http://localhost:4173${path}` }); await wait(2500); };
const LISTEN = `window.seen = []; for (const t of ['pointerdown', 'pointerup', 'pointercancel', 'touchstart', 'touchend', 'mousedown', 'click']) addEventListener(t, (e) => seen.push(t + ' ' + e.target.tagName + ' ' + (e.target.textContent || '').trim().slice(0, 18) + ' ' + Math.round(e.clientX ?? e.touches?.[0]?.clientX ?? -1) + ',' + Math.round(e.clientY ?? e.touches?.[0]?.clientY ?? -1) + (e.defaultPrevented ? ' prevented' : '')), true);`;
const element = async (text) => run(`return [...document.querySelectorAll('button, summary')].filter((e) => e.checkVisibility()).findLast((e) => e.textContent.trim() === arguments[0])`, text);
const box = (e) => run(`const b = arguments[0].getBoundingClientRect(); return [b.x, b.y, b.width, b.height, innerWidth, innerHeight, visualViewport.offsetTop, scrollY, document.hasFocus(), document.visibilityState]`, e);
try {
  if (!isPhone) await send('POST', `${base}/window/rect`, { x: 0, y: 0, width: 1024, height: 700 });
  await go('/.github/safari/plain.html');
  await probe('plain page', () => run(`return document.body.innerText + navigator.userAgent`));
  await show('a-plain');
  await probe('plain click', async () => { await run(LISTEN); await send('POST', `${base}/element/${(await element('Knop'))[KEY]}/click`, {}); await wait(800); return run('return seen'); });
  await go('/');
  await show('b-password');
  await run(`localStorage.setItem('password', 'lp2652')`);
  await go('/');
  await show('c-start');
  await probe('canvas', () => run(`const c = document.querySelector('.preview canvas'); const g = c?.getContext('webgl2'); const d = g?.getExtension('WEBGL_debug_renderer_info'); return [c?.width, c?.height, c?.clientWidth, g?.isContextLost(), d && g.getParameter(d.UNMASKED_RENDERER_WEBGL), document.querySelector('.preview')?.innerText]`));
  await run(LISTEN);
  for (const [name, text] of [['click', 'Kies een template'], ['touch', 'Kies een template'], ['mouse', 'Kies een template']]) {
    await probe(`${name} ${text}`, async () => {
      const e = await element(text);
      const where = await box(e);
      if (name === 'click') await send('POST', `${base}/element/${e[KEY]}/click`, {});
      else await send('POST', `${base}/actions`, { actions: [{ type: 'pointer', id: name, parameters: { pointerType: name }, actions: [{ type: 'pointerMove', duration: 0, origin: e, x: 0, y: 0 }, { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 80 }, { type: 'pointerUp', button: 0 }] }] });
      await wait(1500);
      const result = await run(`const r = [seen.splice(0), !!document.querySelector('dialog[open]')]; document.querySelector('dialog[open]')?.close(); return r;`);
      return [where, ...result];
    });
  }
  await show('d-clicks');
  // Without the layers of the timeline and the canvas, is there still a white page?
  await run(`document.querySelector('.preview')?.remove()`);
  await show('e-no-canvas');
} finally {
  await send('DELETE', base).catch(() => undefined);
  server.close();
  server.closeAllConnections();
}
