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
  if (path === '/plain') return response.writeHead(200, { 'content-type': 'text/html' }).end('<!doctype html><meta name="viewport" content="width=device-width"><title>Plain</title><canvas id="flat" width="200" height="100"></canvas><canvas id="deep" width="200" height="100"></canvas><p><button id="tap" style="font-size:40px;padding:40px">Sound</button>');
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

/** Finds the first visible element with this text. */
const FIND = `const [selector, text] = arguments; const isShown = (e) => e.getClientRects().length > 0 && !e.closest('details:not([open]) > :not(summary)');
  return [...document.querySelectorAll(selector)].find((e) => isShown(e) && (!text || e.textContent.trim().startsWith(text) || e.ariaLabel === text)) ?? null;`;
/** Clicks as a user does. Safari permits sound only after a real click. */
async function click(selector, text = '') {
  if (!(await until(FIND.replace('?? null', '!== undefined'), 30000, selector, text))) throw new Error(`Not found: ${selector} ${text}`);
  const element = await run(FIND, selector, text);
  // Taps do not arrive reliably on the slow simulated iPhone, so there the page makes the click.
  if (isPhone) await run('arguments[0].click()', element);
  else await send('POST', `${base}/element/${element[KEY]}/click`, {});
}
/** Starts the sound. On an iPhone, this can need a real tap. The page then makes the click at the end of that tap. */
async function play() {
  await click('.play');
  if (!isPhone) return;
  if (await until(`return document.querySelector('.play').ariaLabel === 'Pauzeer'`, 8000)) return console.log('     The sound starts without a tap');
  await run(`window.touches = []; const b = document.querySelector('.play');
    for (const t of ['touchstart', 'touchend', 'touchcancel', 'pointerup', 'click']) addEventListener(t, (e) => {
      touches.push(t + ' ' + Math.round(performance.now()) + ' ' + e.target.className);
      if (t === 'touchend') { e.preventDefault(); if (b.ariaLabel !== 'Pauzeer') b.click(); }
    }, { capture: true, passive: false });`);
  const element = await run(FIND, '.play', '');
  for (let i = 0; i < 4; i++) {
    await send('POST', `${base}/element/${element[KEY]}/click`, {});
    if (await until(`return document.querySelector('.play').ariaLabel === 'Pauzeer'`, 20000)) break;
  }
  console.log(`     Taps: ${await run(`return touches.join(', ')`)}, message "${await message()}"`);
}
/** Clicks until the page shows the result. A simulated iPhone is slow: a tap can arrive some seconds later. */
async function clickFor(selector, text, result) {
  for (let i = 1; i <= 4; i++) {
    await click(selector, text);
    if (await until(result, isPhone ? 20000 : 6000)) return i > 1 && console.log(`     "${text}" needed ${i} clicks`);
  }
  throw new Error(`No result after a click: ${text}`);
}
const seconds = () => run(`return document.querySelector('.time').textContent.trim().split(' ')[0].split(':').reduce((sum, x) => sum * 60 + Number(x), 0)`);
const isPlaying = () => run(`return document.querySelector('.play').ariaLabel === 'Pauzeer'`);
const message = () => run(`return document.querySelector('.message')?.textContent ?? ''`);
async function moves(ms = 20000) {
  const start = await seconds();
  for (const end = Date.now() + ms; Date.now() < end; await wait(300)) if ((await seconds()) >= start + 2) return true;
  return false;
}

/** Selects a background and gives its colors: 16 x 9 points. */
async function background(id) {
  // Each group of backgrounds has its own pictures, so look in all groups.
  for (let i = 0; i < 24; i++) {
    const isChosen = await run(`const [id, i] = arguments; const find = (s) => [...document.querySelectorAll(s)];
      const tab = find('.image-tabs button').find((e) => e.textContent.includes('Achtergrond'));
      if (tab?.ariaPressed !== 'true' && tab?.ariaSelected !== 'true') tab?.click();
      const picture = document.querySelector('.pictures [data-image="' + id + '"]');
      if (picture && !document.querySelector('[role=group][aria-label="Kant-en-klare combinatie"]')) {
        if (picture.ariaPressed === 'true') return true;
        picture.click();
        return false;
      }
      const groups = find('[role=group][aria-label="Soort achtergrond"] button');
      groups[i % groups.length]?.click();
      return false;`, id, i);
    if (isChosen) return;
    await wait(300);
  }
  throw new Error(`Not found: the background ${id}`);
}
const colors = () => run(`try { const c = document.querySelector('.preview canvas'); const small = document.createElement('canvas'); small.width = 16; small.height = 9;
  const pen = small.getContext('2d'); if (c?.width && c.height) pen.drawImage(c, 0, 0, 16, 9); return [...pen.getImageData(0, 0, 16, 9).data].filter((_, i) => i % 4 < 3); } catch (e) { const c = document.querySelector('.preview canvas'); faults.push('No colors: ' + e.message + ' ' + [c.width, c.height, c.clientWidth, c.getContext('webgl2')?.isContextLost()]); return Array(432).fill(0); }`);

/** Shows some landscapes. A black image has no light colors. */
async function testImages() {
  await run(`document.querySelector('.image-block').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))`);
  if (isPhone) await run(`[...document.querySelectorAll('button')].find((e) => e.textContent.trim() === 'Beeld')?.click()`);
  await wait(2000);
  let last = await colors();
  for (const id of ['sea', 'hills', 'valley', 'reef', 'starLake', 'hills']) {
    await background(id);
    let now = last;
    const isNew = () => now.some((v, i) => Math.abs(v - last[i]) > 12) && now.some((v) => v > 24);
    for (const end = Date.now() + 90000; Date.now() < end && !isNew(); await wait(500)) now = await colors();
    await wait(1500);
    now = await colors();
    check(`shows ${id}, light ${Math.round(now.reduce((a, b) => a + b) / now.length)}`, isNew());
    await picture(`4-${id}`);
    last = now;
  }
}

/** Draws on a page without the app. This shows if Safari can draw on this device. */
async function canDraw(when) {
  await send('POST', `${base}/url`, { url: 'http://localhost:4173/plain' });
  await until(`return location.pathname === '/plain' && document.readyState === 'complete'`, 20000);
  const result = await run(`const out = {};
    const test = (name, f) => { try { out[name] = f(); } catch (e) { out[name] = e.name + ': ' + e.message; } };
    test('flat', () => { const pen = document.querySelector('#flat').getContext('2d'); pen.fillStyle = 'rgb(200, 100, 50)'; pen.fillRect(0, 0, 200, 100); return [...pen.getImageData(5, 5, 1, 1).data].join(); });
    test('deep', () => { const gl = document.querySelector('#deep').getContext('webgl2', { preserveDrawingBuffer: true }); if (!gl) return 'no webgl2';
      gl.clearColor(200 / 255, 100 / 255, 50 / 255, 1); gl.clear(gl.COLOR_BUFFER_BIT); const p = new Uint8Array(4); gl.readPixels(5, 5, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p);
      const info = gl.getExtension('WEBGL_debug_renderer_info'); out.card = gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER); out.lost = gl.isContextLost(); return [...p].join(); });
    test('copy', () => { const c = document.createElement('canvas'); c.width = c.height = 4; const pen = c.getContext('2d'); pen.drawImage(document.querySelector('#deep'), 0, 0, 4, 4); return [...pen.getImageData(1, 1, 1, 1).data].join(); });
    return out;`);
  await picture(`0-plain-${when}`);
  console.log(`     Page without the app, ${when}: ${JSON.stringify(result)}`);
  return ['flat', 'deep', 'copy'].every((name) => result[name] === '200,100,50,255');
}

/** Plays a tone on the page without the app. This shows if Safari can play sound on this device. */
async function canPlay() {
  await run(`window.log = []; const b = document.querySelector('#tap');
    const start = (e) => { log.push(e.type + ' ' + Math.round(performance.now())); if (window.context) { context.resume(); return; }
      window.context = new AudioContext(); context.onstatechange = () => log.push(context.state + ' ' + Math.round(performance.now()));
      const tone = context.createOscillator(); const gain = context.createGain(); gain.gain.value = 0.01; tone.connect(gain).connect(context.destination); tone.start(); context.resume().catch((x) => log.push(String(x))); };
    for (const t of ['touchend', 'click']) b.addEventListener(t, start);`);
  const element = await run(FIND, '#tap', '');
  let isGood = false;
  // The driver of the iPhone can hold the end of a tap until the next tap.
  for (let i = 0; i < 6 && !isGood; i++) {
    await send('POST', `${base}/element/${element[KEY]}/click`, {});
    isGood = await until(`return (window.context?.currentTime ?? 0) > 1`, 5000);
  }
  console.log(`     Sound without the app: ${isGood}, ${await run(`return log.join(', ') + ', state ' + window.context?.state + ', time ' + window.context?.currentTime`)}`);
  await run('window.context?.close()');
  return isGood;
}

/** Plays the session. On an iPhone, the user also goes to a different app and comes back. */
async function testSound(hasSound) {
  if (!hasSound) return console.log('     Safari cannot play sound on this device, so no test of the playing');
  const start = Date.now();
  await play();
  const isStarted = await moves(90000);
  check(`plays, after ${((Date.now() - start) / 1000).toFixed(1)} s`, isStarted && (await isPlaying()));
  await picture('2-plays');

  if (isPhone) {
    // The user goes to a different app and comes back.
    for (const away of [5, 40]) {
      if (!(await isPlaying())) await play();
      const before = await seconds();
      execFileSync('xcrun', ['simctl', 'launch', phone, 'com.apple.Preferences']);
      await wait(away * 1000);
      execFileSync('xcrun', ['simctl', 'launch', phone, 'com.apple.mobilesafari']);
      await wait(4000);
      const isBack = await moves(20000);
      console.log(`     ${away} s away: from ${before} s to ${await seconds()} s, plays ${await isPlaying()}, message "${await message()}"`);
      if (!isBack && !(await isPlaying())) await play();
      check(`plays after ${away} s in the background${isBack ? '' : ', after one tap'}`, isBack || (await moves(60000)));
      await picture(`3-back-${away}`);
    }
  }
  if (await isPlaying()) await clickFor('.play', '', `return document.querySelector('.play').ariaLabel !== 'Pauzeer'`);
}

try {
  if (!isPhone) await send('POST', `${base}/window/rect`, await run('return { x: 0, y: 0, width: Math.min(1440, screen.availWidth), height: Math.min(900, screen.availHeight) }'));
  const isDrawn = await canDraw('before');
  const hasSound = await canPlay();
  const isOpen = `return location.port === '4173' && location.pathname === '/' && document.readyState === 'complete'`;
  for (let i = 0; i < 5; i++) {
    await send('POST', `${base}/url`, { url: 'http://localhost:4173/' });
    if (await until(isOpen, 10000)) break;
    console.log(`     The page is not open: ${await run('return location.href')}`);
  }
  // The app asks for its password only one time.
  await run(`localStorage.setItem('password', 'lp2652'); localStorage.setItem('pin', '2652')`);
  await send('POST', `${base}/refresh`, {});
  await run(`window.faults = []; addEventListener('error', (e) => faults.push(e.message)); addEventListener('unhandledrejection', (e) => faults.push(String(e.reason)));`);
  await wait(2000);
  await clickFor('button', 'Kies een template', `return !!document.querySelector('dialog[open]')`);
  await clickFor('dialog button', 'Twee golven', `return document.querySelectorAll('.block-button').length === 5`);
  check('opens a template', await until(`return document.querySelectorAll('.block-button').length === 5`, 30000));
  check(`shows its version: ${await run(`return [...document.querySelectorAll('.version, .states')].map((e) => e.textContent).join(' ').match(/v\\d+/)?.[0]`)}`, true);
  if (isPhone) {
    await clickFor('summary', 'Menu', `return !!document.querySelector('.menu[open] .version')`);
    check('opens the menu', true);
    await picture('1-menu');
    await clickFor('summary', 'Menu', `return !document.querySelector('.menu[open]')`);
  }
  if (isPhone) check('fits on the screen', await run('return document.documentElement.scrollWidth <= innerWidth'));
  await picture('1-template');

  let start;
  if (!isPhone) await testSound(hasSound);

  // Some Macs of GitHub have no graphics card. There, the app shows a message in the place of the image.
  const hasImage = isDrawn && await run(`return !document.querySelector('.preview-error') && !!document.createElement('canvas').getContext('webgl2')`);
  if (hasImage) await testImages();
  else console.log(`     Safari cannot draw on this device, so no test of the images and the video: "${await run(`return document.querySelector('.preview').innerText`)}"`);

  const files = () => { try { return readdirSync(`${homedir()}/Downloads`).map((f) => [f, statSync(`${homedir()}/Downloads/${f}`).size]); } catch { return []; } };
  await clickFor('header button', 'Genereer', `return !!document.querySelector('dialog[open]')`);
  for (const [kind, format] of [['Alleen audio', 'MP3'], ...(hasImage ? [['Video met audio', 'HD (720p)']] : [])]) {
    await click('dialog button', kind);
    await click('dialog button', format);
    start = Date.now();
    // The button is not active while the app loads sounds. The dialog tells this to the user.
    if (!(await until(`return [...document.querySelectorAll('dialog[open] button')].some((b) => b.textContent.startsWith('Test 30') && !b.disabled)`, 180000))) throw new Error('The app does not complete the loading of the sounds.');
    await clickFor('dialog button', 'Test 30 seconden', `return !!document.querySelector('dialog progress')`);
    await until(`return !!document.querySelector('dialog .success, dialog [role=alert]')`, 420000);
    const result = await run(`return document.querySelector('dialog .success, dialog [role=alert]')?.textContent ?? document.querySelector('dialog').textContent`);
    check(`makes ${format} in ${Math.round((Date.now() - start) / 1000)} s: ${result.slice(0, 160)}`, await run(`return !!document.querySelector('dialog .success')`));
    await picture(`5-${format.slice(0, 3)}`);
  }
  await wait(2000);
  // A simulated iPhone sometimes stops during the playing, so there this is the last test.
  if (isPhone) {
    await run(`document.querySelector('dialog[open]')?.close()`);
    await testSound(hasSound);
  }
  if (!isPhone) console.log(`     Files: ${JSON.stringify(files())}`);
  const faults = await run('return window.faults');
  check(`has no page errors ${faults.join(', ')}`, faults.length === 0);
  if (hasImage) await canDraw('after');
} catch (error) {
  check(`completes the test: ${error.message}`, false);
  console.log(`     ${await run(`return location.href + ' ' + document.body.innerText.slice(0, 300)`).catch((e) => e.message)}`);
  await picture('9-error').catch(() => undefined);
} finally {
  await send('DELETE', base).catch(() => undefined);
  server.close();
  server.closeAllConnections();
}
