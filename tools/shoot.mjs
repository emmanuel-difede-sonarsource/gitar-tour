// usage: [W=390 H=844 MOBILE=1] node tools/shoot.mjs <url> <out-prefix>
// Drives headless Chrome over CDP in real time (virtual-time screenshots hang on the page's endless render loop):
// captures the default view, then after a left-drag orbit, a wheel zoom, a right-drag pan and Reset view.
// The drags assume a wide viewport. ORBIT=0 skips the orbit; ZOOM_AT=x,y sets where the wheel zooms, ZOOM_STEPS how far.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, out] = process.argv.slice(2);
const CH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9300 + Math.floor(Math.random() * 500), prof = mkdtempSync(join(tmpdir(), 'gitar-shoot-'));
const chrome = spawn(CH, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`,
  '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files', '--no-first-run',
  '--window-size=1440,810', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tabs;
for (let i = 0; i < 50 && !tabs; i++) { await sleep(200); try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch {} }
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const pending = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true })).result?.result?.value;
const shot = async name => { const r = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(`${out}-${name}.png`, Buffer.from(r.result.data, 'base64')); };
const mouse = (type, x, y, button = 'left', extra = {}) => send('Input.dispatchMouseEvent', { type, x, y, button, buttons: type === 'mouseReleased' ? 0 : (button === 'left' ? 1 : 2), clickCount: 1, ...extra });
async function drag(x0, y0, x1, y1, button) {
  await mouse('mouseMoved', x0, y0, 'none'); await mouse('mousePressed', x0, y0, button);
  for (let i = 1; i <= 15; i++) { await mouse('mouseMoved', x0 + (x1 - x0) * i / 15, y0 + (y1 - y0) * i / 15, button); await sleep(30); }
  await mouse('mouseReleased', x1, y1, button);
}

await send('Emulation.setDeviceMetricsOverride', { width: +(process.env.W||1440), height: +(process.env.H||810), deviceScaleFactor: 1, mobile: !!process.env.MOBILE });
await send('Page.enable'); await send('Runtime.enable');
await send('Page.navigate', { url });
await sleep(9000);
console.log('state', await evalJs(`JSON.stringify({w: innerWidth, scene: document.documentElement.dataset.scene, err: document.documentElement.dataset.sceneError || null, moved: document.body.classList.contains('moved')})`));
await shot('default');
if (process.env.ORBIT !== '0') await drag(1100, 650, 760, 560, 'left'); await sleep(1500);
console.log('after orbit, moved =', await evalJs(`document.body.classList.contains('moved')`));
await shot('orbit');
const [zx, zy] = (process.env.ZOOM_AT || '720,600').split(',').map(Number);
for (let i = 0; i < +(process.env.ZOOM_STEPS || 6); i++) { await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: zx, y: zy, deltaX: 0, deltaY: -120 }); await sleep(60); }
await sleep(1500); await shot('zoom');
await drag(720, 600, 900, 520, 'right'); await sleep(1500); await shot('pan');
await evalJs(`document.querySelector('.view-reset').click()`); await sleep(2500);
console.log('after reset, moved =', await evalJs(`document.body.classList.contains('moved')`));
await shot('reset');
console.log('fps (swiftshader, software)', await send('Runtime.evaluate', { expression: `new Promise(r => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else r(n / 2); }; requestAnimationFrame(f); })`, awaitPromise: true, returnByValue: true }).then(m => m.result.result.value));
ws.close(); chrome.kill(); setTimeout(() => rmSync(prof, { recursive: true, force: true }), 500);
