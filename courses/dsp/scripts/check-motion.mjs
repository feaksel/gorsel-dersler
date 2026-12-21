// Dinamizm kontrolü: her sahne iki farklı zaman karesinde (p=0.25 ve p=0.72) farklı piksel mi üretiyor?
// Kullanım: node scripts/check-motion.mjs   (dist/ önizlemesi boş portta başlatılır)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reachable = async (url) => { try { const r = await fetch(url, { signal: AbortSignal.timeout(1500) }); return r.ok; } catch { return false; } };
const port = await new Promise((res, rej) => { const s = net.createServer(); s.on('error', rej); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); }); });
const base = `http://127.0.0.1:${port}/`;
const server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
for (let i = 0; i < 80 && !(await reachable(base)); i++) await sleep(200);
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--hide-scrollbars'] });
const page = await (await browser.newContext({ viewport: { width: 1600, height: 900 } })).newPage();
await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
await page.evaluate(() => window.__app.startJourney());
await sleep(500);
await page.evaluate(() => window.__app.pause({ save: false, pulse: false }));
const list = await page.evaluate(() => window.__app.chapters.map((c) => ({ id: c.id, n: c.scenes.length })));
let bad = 0, total = 0;
for (const c of list) {
  for (let s = 0; s < c.n; s++) {
    const res = await page.evaluate(async ({ ch, sc }) => {
      const A = window.__app; const hash = async (p) => {
        A.loadScene(ch, sc, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false });
        A.seek(A.state.duration * p, { noSave: true }); A.state.forceRender = true; A.state.dirty = true;
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const url = document.getElementById('stage-canvas').toDataURL('image/png');
        let h = 0; for (let i = 0; i < url.length; i += 97) h = (h * 31 + url.charCodeAt(i)) >>> 0;
        return { len: url.length, h };
      };
      const a = await hash(0.25), b = await hash(0.72);
      return { diff: a.h !== b.h, len: Math.min(a.len, b.len) };
    }, { ch: c.id, sc: s });
    total++;
    const ok = res.diff && res.len > 20000;
    if (!ok) { bad++; console.log(`✗ ch${String(c.id).padStart(2, '0')}-s${s + 1}: ${res.diff ? 'statik' : 'farklı'} (len ${res.len})`); }
  }
}
console.log(`Dinamizm: ${total - bad}/${total} sahnede iki zaman karesi farklı.`);
await browser.close();
try { server.kill(); } catch { /* */ }
process.exit(bad ? 1 : 0);
