// Dinamizm & ctx save/restore denetimi — tüm sahneler ve lablar
// Kullanım: node scripts/motion-check.mjs
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const freePort = () => new Promise((res, rej) => { const s = net.createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); }); s.on('error', rej); });
const port = await freePort();
const server = spawn(process.execPath, [path.join(root, 'node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
const url = `http://127.0.0.1:${port}/`;
for (let i = 0; i < 80; i++) { try { const r = await fetch(url); if (r.ok) break; } catch { /* */ } await sleep(250); }
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--disable-features=CalculateNativeWinOcclusion'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(e.message));
await page.addInitScript(() => {
  const sd = { depth: 0, max: 0 };
  window.__sd = sd;
  const save = CanvasRenderingContext2D.prototype.save;
  const restore = CanvasRenderingContext2D.prototype.restore;
  CanvasRenderingContext2D.prototype.save = function (...a) { sd.depth++; if (sd.depth > sd.max) sd.max = sd.depth; return save.apply(this, a); };
  CanvasRenderingContext2D.prototype.restore = function (...a) { sd.depth--; return restore.apply(this, a); };
});
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
await page.evaluate(async () => { await document.fonts.ready; if (window.__app.imagesReady) await window.__app.imagesReady; });
await page.evaluate(() => window.__app.startJourney());
await sleep(500);
await page.evaluate(() => window.__app.pause({ save: false, pulse: false }));

const sig = () => page.evaluate(() => {
  const cv = document.getElementById('stage-canvas');
  const c = document.createElement('canvas'); c.width = 96; c.height = 54;
  const x = c.getContext('2d');
  x.drawImage(cv, 0, 0, 96, 54);
  const d = x.getImageData(0, 0, 96, 54).data;
  const out = [];
  for (let i = 0; i < d.length; i += 4) out.push(Math.round((d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114)));
  return out;
});
const diff = (a, b) => { let s = 0, n = 0; for (let i = 0; i < a.length; i++) { const d = Math.abs(a[i] - b[i]); if (d > 4) n++; s += d; } return { mean: s / a.length, changed: (n / a.length) * 100 }; };

const chapters = await page.evaluate(() => window.__app.chapters.map((c) => ({ id: c.id, n: c.scenes.length })));
let low = [], leaks = [], total = 0;
for (const ch of chapters) {
  for (let s = 0; s < ch.n; s++) {
    const run = async (p) => {
      await page.evaluate(({ ch, s, p }) => {
        const A = window.__app;
        A.loadScene(ch, s, { autoplay: false, announce: false });
        A.pause({ save: false, pulse: false });
        A.seek(A.state.duration * p, { noSave: true });
        A.state.forceRender = true; A.state.dirty = true;
      }, { ch: ch.id, s, p });
      await sleep(240);
    };
    await run(0.30);
    const d1 = await page.evaluate(() => window.__sd.depth);
    const s1 = await sig();
    await sleep(320);
    const d2 = await page.evaluate(() => window.__sd.depth);
    await run(0.58);
    const s2 = await sig();
    const dd = await page.evaluate(() => window.__sd.depth);
    const df = diff(s1, s2);
    total++;
    if (d1 !== d2 || d2 !== dd) leaks.push({ scene: `${ch.id}-${s + 1}`, d1, d2, dd: dd });
    if (df.changed < 0.5) low.push({ scene: `${ch.id}-${s + 1}`, ...df });
  }
}
console.log(`Sahneler: ${total} · düşük hareket: ${low.length} · save/restore sızıntısı: ${leaks.length}`);
for (const l of low) console.log('  [düşük hareket]', l.scene, l.changed.toFixed(2) + '%', 'ort', l.mean.toFixed(2));
for (const l of leaks) console.log('  [ctx dengesiz]', JSON.stringify(l));

// Lablar
await page.evaluate(() => window.__app.startJourney());
await sleep(300);
  for (const id of ['gpio', 'nvic', 'timer', 'proto', 'rtos', 'ringcrc']) {
  await page.evaluate((id) => window.__app.openLab(id), id);
  await sleep(500);
  if (id === 'gpio') {
    await page.locator('#grid-rcc [data-bit="rcc0"]').click();
    await page.locator('#seg-moder [data-v="1"]').click();
  } else if (id === 'nvic') {
    await page.locator('#btn-burst').click();
  }
  await sleep(450);
  const d1 = await page.evaluate(() => window.__sd.depth);
  const sigLab = () => page.evaluate(() => {
    const cv = document.getElementById('lab-canvas');
    if (!cv) return [];
    const c = document.createElement('canvas'); c.width = 96; c.height = 39;
    const x = c.getContext('2d'); x.drawImage(cv, 0, 0, 96, 39);
    const d = x.getImageData(0, 0, 96, 39).data; const out = [];
    for (let i = 0; i < d.length; i += 4) out.push(Math.round(d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114));
    return out;
  });
  const a = await sigLab();
  await sleep(360);
  const d2 = await page.evaluate(() => window.__sd.depth);
  const b = await sigLab();
  const df = diff(a, b);
  console.log(`  lab-${id}: hareket ${df.changed.toFixed(1)}% (ort ${df.mean.toFixed(2)}) · ctx ${d1}→${d2}`);
  await page.evaluate(() => window.__app.closeLab());
  await sleep(200);
}
if (errors.length) { console.log('Konsol hataları:', [...new Set(errors)].slice(0, 5)); }
else console.log('Konsol hatası yok.');
await browser.close();
server.kill();
if (low.length || leaks.length || errors.length) process.exit(1);
