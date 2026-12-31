/** Finds out if Safari stays silent after its page process stood still, and if a new sample rate repairs this. */
import { execFileSync, execSync } from 'node:child_process';
import { createServer } from 'node:http';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const sh = (c) => { try { return execSync(c, { encoding: 'utf8', timeout: 60000, stdio: ['ignore', 'pipe', 'pipe'] }).trim(); } catch (e) { return `(${String(e.stderr || e.message).slice(0, 300)})`; } };
const PAGE = `<!doctype html><title>Tone</title><button id="b" style="font-size:40px;padding:40px">Sound</button><script>
const code = "registerProcessor('tone', class extends AudioWorkletProcessor { constructor() { super(); this.n = 0; } process(i, o) { for (let k = 0; k < o[0][0].length; k++) { const x = 0.3 * Math.sin(2 * Math.PI * 440 * this.n++ / sampleRate); for (const c of o[0]) c[k] = x; } return true; } })";
window.rate = 48000; let context;
b.onclick = async () => {
  window.done = '';
  try {
    if (context) await context.close();
    context = new AudioContext({ sampleRate: rate });
    await context.resume();
    await context.audioWorklet.addModule(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })));
    new AudioWorkletNode(context, 'tone', { numberOfInputs: 0, outputChannelCount: [2] }).connect(context.destination);
    window.done = 'started ' + context.sampleRate;
  } catch (e) { window.done = 'error ' + e; }
};
window.clock = () => [context && context.state, context && context.currentTime];
</script>`;
createServer((q, r) => r.writeHead(200, { 'content-type': 'text/html' }).end(PAGE)).listen(4173);
async function send(method, path, body) {
  const reply = await fetch(`http://localhost:4444${path}`, { method, body: body && JSON.stringify(body), headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(60000) });
  const { value } = await reply.json();
  if (value?.error) throw new Error(`${path}: ${value.error} ${value.message}`);
  return value;
}
const session = await send('POST', '/session', { capabilities: { alwaysMatch: { browserName: 'safari' } } });
console.log(session.capabilities.browserVersion, sh('sw_vers -productVersion'), 'output:', sh('system_profiler SPAudioDataType | grep -B8 "Default Output Device: Yes" | head -9 | tr -s " " | tr "\\n" ";"'));
const base = `/session/${session.sessionId}`;
const run = (script, ...args) => send('POST', `${base}/execute/sync`, { script, args });
const load = () => send('POST', `${base}/url`, { url: 'http://localhost:4173/' });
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
await load();
console.log('    ', await start(48000));
await measure('1 first start, 48000');
const pids = sh('pgrep -f com.apple.WebKit.WebContent').split('\n').join(' ');
const freeze = async (ms) => { sh(`sudo kill -STOP ${pids}`); await wait(ms); sh(`sudo kill -CONT ${pids}`); await wait(3000); };
await freeze(700);
await measure('2 after the page process stood still for 0.7 s');
await freeze(5000);
await measure('3 after the page process stood still for 5 s');
console.log('    ', await start(48000));
await measure('4 new context, 48000');
await load();
console.log('    ', await start(48000));
await measure('5 page loaded again, 48000');
console.log('    ', await start(47999));
await measure('6 new context, 47999');
await send('DELETE', base);
process.exit();
