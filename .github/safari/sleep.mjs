/** Finds out if Safari stays silent after its page process stood still, and if a new sample rate repairs this. */
import { execFileSync, execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname } from 'node:path';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const sh = (c) => { try { return execSync(c, { encoding: 'utf8', timeout: 60000, stdio: ['ignore', 'pipe', 'pipe'] }).trim(); } catch (e) { return `(${String(e.stderr || e.message).slice(0, 300)})`; } };
const PAGE = `<!doctype html><title>Tone</title><button id="b" style="font-size:40px;padding:40px">Sound</button><script>
const code = "registerProcessor('tone', class extends AudioWorkletProcessor { constructor() { super(); this.n = 0; } process(i, o) { const w = Date.now(); if (w - (this.w || w) > 300) this.port.postMessage('gap ' + (w - this.w) + ' ms at clock ' + currentTime.toFixed(2)); this.w = w; if (this.at && w > this.at) { this.port.postMessage('later: clock ' + currentTime.toFixed(2)); this.at = 0; } if (!this.first) { this.first = 1; } if (w - (this.w0 || (this.w0 = w)) > 500) { this.w0 = w; this.port.postMessage('w ' + (w % 100000) + ' c ' + currentTime.toFixed(2)); } for (let k = 0; k < o[0][0].length; k++) { const x = 0.3 * Math.sin(2 * Math.PI * 440 * this.n++ / sampleRate); for (const c of o[0]) c[k] = x; } return true; } })";
window.rate = 48000; let context;
b.onclick = async () => {
  window.done = '';
  try {
    if (context) await context.close();
    context = new AudioContext({ sampleRate: rate });
    await context.resume();
    await context.audioWorklet.addModule(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })));
    const node = new AudioWorkletNode(context, 'tone', { numberOfInputs: 0, outputChannelCount: [2] }); node.connect(context.destination); window.marks = []; node.port.onmessage = (e) => marks.push(e.data);
    window.done = 'started ' + context.sampleRate;
  } catch (e) { window.done = 'error ' + e; }
};
window.clock = () => [context && context.state, context && context.currentTime];
</script>`;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.wasm': 'application/wasm', '.json': 'application/json', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4' };
createServer((q, r) => {
  const path = decodeURIComponent(new URL(q.url, 'http://localhost').pathname);
  if (path === '/tone') return r.writeHead(200, { 'content-type': 'text/html' }).end(PAGE);
  try { const f = path.endsWith('/') ? `${path}index.html` : path; const data = readFileSync(`.${f}`); r.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }).end(data); } catch { r.writeHead(404).end(); }
}).listen(4173);
async function send(method, path, body) {
  const reply = await fetch(`http://localhost:4444${path}`, { method, body: body && JSON.stringify(body), headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(60000) });
  const { value } = await reply.json();
  if (value?.error) throw new Error(`${path}: ${value.error} ${value.message}`);
  return value;
}
const mode = process.argv[2];
const session = await send('POST', '/session', { capabilities: { alwaysMatch: { browserName: 'safari' } } });
console.log(session.capabilities.browserVersion, sh('sw_vers -productVersion'), 'output:', sh('system_profiler SPAudioDataType | grep -B8 "Default Output Device: Yes" | head -9 | tr -s " " | tr "\\n" ";"'));
const base = `/session/${session.sessionId}`;
const run = (script, ...args) => send('POST', `${base}/execute/sync`, { script, args });
const load = () => send('POST', `${base}/url`, { url: `http://localhost:4173/${mode === 'tone' ? 'tone' : mode === 'old' ? '' : 'new/'}` });
async function start(rate) {
  await run('window.rate = arguments[0]; window.done = ""', rate);
  const e = await send('POST', `${base}/element`, { using: 'css selector', value: '#b' });
  await send('POST', `${base}/element/${Object.values(e)[0]}/click`, {});
  for (let i = 0; i < 40 && !(await run('return window.done')); i++) await wait(250);
  await wait(1500);
  return run('return window.done');
}
async function measure(name) {
  const a = await run('return clock()');
  const level = sh('/tmp/level');
  const b = await run('return clock()');
  console.log(`${name}\n   state ${b[0]}, clock moved ${(b[1] - a[1]).toFixed(2)} s, recorded: ${level}`);
  // The audio service of the Mac counts the cycles with and without sound.
  const lines = sh(`log show --last 6s --style compact --info --predicate 'process == "coreaudiod" AND eventMessage CONTAINS "num_continuous" AND eventMessage CONTAINS "WebKit.GPU"'`).split('\n');
  const counts = lines.flatMap((l) => { const n = /nonzero_io_cycles": Optional\((\d+)/.exec(l); const z = /silent_io_cycles": Optional\((\d+)/.exec(l); return n && z ? [`${l.slice(11, 19)} sound ${n[1]} silent ${z[1]}`] : []; });
  console.log('   cycles:', counts.slice(-2).join('; ') || 'no report');
}

process.on('unhandledRejection', async (e) => { console.log('     stopped:', e.message); await send('DELETE', base).catch(() => undefined); process.exit(1); });
const freeze = async (ms) => { const pids = sh('pgrep -f com.apple.WebKit.WebContent').split('\n').join(' '); sh(`sudo kill -STOP ${pids}`); await wait(ms); sh(`sudo kill -CONT ${pids}`); await wait(3000); };
async function test() {
if (mode === 'tone') {
  await load();
  console.log('    ', await start(48000));
  await measure('1 first start, 48000');
  await freeze(5000);
  await measure('2 after the page process stood still for 5 s');
  console.log('     marks', (await run('return marks')).slice(-24).join(' | '));
  console.log('    ', await start(48000));
  await measure('3 new context, 48000');
  await run('setTimeout(() => location.reload(), 0)');
  await wait(3000);
  console.log('    ', await start(48000));
  await measure('4 the page did a reload, 48000');
  console.log('    ', await start(47999));
  await measure('5 new context, 47999');
  await freeze(5000);
  await measure('6 stood still again');
  console.log('    ', await start(47998));
  await measure('6b new context with a click, 47998');
  await freeze(1500);
  await measure('6c stood still for 1.5 s');
  await freeze(1500);
  await measure('6d again 1.5 s');
  await run('window.rate = 47997; setTimeout(() => b.onclick(), 0)');
  await wait(4000);
  console.log('    ', await run('return window.done'));
  await measure('7 new context without a click, 47997');
} else {
  const until = async (code, ms = 30000) => { for (const end = Date.now() + ms; Date.now() < end; await wait(250)) if (await run(code)) return true; throw new Error(`Not in time: ${code}`); };
  const click = async (selector, text = '') => {
    const find = `return [...document.querySelectorAll('${selector}')].find((e) => e.getClientRects().length && e.textContent.trim().startsWith('${text}')) ?? null`;
    await until(find.replace('?? null', '!== undefined'));
    await send('POST', `${base}/element/${Object.values(await run(find))[0]}/click`, {});
    await wait(1500);
  };
  await run(`window.clock = () => ['', 0]`).catch(() => undefined);
  const level = async (name) => console.log(`${name}\n   button "${await run(`return document.querySelector('.play').ariaLabel`)}", time ${await run(`return document.querySelector('.time b').textContent`)}, recorded: ${sh('/tmp/level')}, time ${await run(`return document.querySelector('.time b').textContent`)}`);
  await load();
  await run(`localStorage.setItem('password', 'lp2652')`);
  await load();
  await wait(2000);
  for (const [selector, text, result] of [['button', 'Een template', `!!document.querySelector('dialog[open]')`], ['dialog button', 'Twee golven', `!document.querySelector('dialog[open]')`]]) {
    for (let i = 0; i < 5; i++) {
      await click(selector, text);
      if (await until(`return ${result}`, 8000).catch(() => false)) break;
      console.log('     again', text, await run(`return document.body.innerText.slice(0, 200).replaceAll('\\n', ' / ')`));
    }
  }
  console.log('    ', await run(`return [...document.querySelectorAll('.version, .states')].map((e) => e.textContent).join(' ').match(/v\\d+\\+?/)?.[0]`));
  await wait(15000);
  await click('.play'); await wait(6000);
  await level('1 plays');
  await click('.play');
  await freeze(6000);
  await click('.play'); await wait(3000);
  await level('2 stood still during a pause, then play');
  await click('.play');
  await run('setTimeout(() => location.reload(), 0)');
  await wait(8000);
  await click('.play'); await wait(4000);
  await level('3 after a reload, play');
  await freeze(6000);
  await level('4 stood still while it played');
  console.log('     message:', await run(`return document.querySelector('.message')?.textContent ?? ''`));
  if (await run(`return document.querySelector('.play').ariaLabel === 'Pauzeer'`)) await click('.play');
  await click('.play'); await wait(3000);
  await level('5 play again');
}
}
await test().catch((e) => console.log('     stopped:', e.message));
await send('DELETE', base).catch(() => undefined);
process.exit();
