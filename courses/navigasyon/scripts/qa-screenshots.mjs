// Playwright tabanlı görsel QA: kapak, tüm sahne %62 kareleri, UI çekmeceleri, 6 lab, mobil/tablet
// Sabit port kullanmaz: boş port bulur, vite preview başlatır, iş bitince kapatır.
// Kullanım:
//   node scripts/qa-screenshots.mjs --all --ui --labs --devices
//   node scripts/qa-screenshots.mjs --ch 9 --sc 0 --p 0.62 --name test.png
//   node scripts/qa-screenshots.mjs --lab kalman1d
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const OUT = path.join(root, 'docs', 'qa');
fs.mkdirSync(OUT, { recursive: true });
const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].find((p) => fs.existsSync(p));
if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); process.exit(2); }

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, def = null) => { const i = args.indexOf(name); return i >= 0 && args[i + 1] ? args[i + 1] : def; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function freePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}
const reachable = async (url) => { try { const r = await fetch(url, { signal: AbortSignal.timeout(1500) }); return r.ok; } catch { return false; } };

let server = null, URL = process.env.QA_URL || null;
if (!URL) {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/ bulunamadı. Önce `npm run build` çalıştırın.');
    process.exit(2);
  }
  const port = await freePort();
  URL = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(URL)); i++) await sleep(250);
  if (!(await reachable(URL))) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
}
console.log(`QA sunucusu: ${URL}`);

const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--disable-features=CalculateNativeWinOcclusion', '--hide-scrollbars'] });
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

await page.goto(URL, { waitUntil: 'networkidle' });
await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
await page.evaluate(async () => { await document.fonts.ready; if (window.__app.imagesReady) await window.__app.imagesReady; });
await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
await page.waitForTimeout(350);

async function ensureCinema() {
  const open = await page.evaluate(() => window.__app.state.coverOpen);
  if (open) {
    await page.evaluate(() => { window.__app.startJourney(); });
    await page.waitForTimeout(420);
    await page.evaluate(() => { window.__app.pause({ save: false, pulse: false }); });
    await page.waitForTimeout(280);
  }
  await page.evaluate(() => { if (window.__app.state.playing) window.__app.pause({ save: false, pulse: false }); });
}
async function shotFrame(file) {
  await page.locator('#stage-frame').screenshot({ path: path.join(OUT, file) });
}
async function setScene(ch, sc, p) {
  await ensureCinema();
  await page.evaluate(({ ch, sc, p }) => {
    const A = window.__app;
    A.state.drawer && A.closeDrawer();
    A.loadScene(ch, sc, { autoplay: false, announce: false });
    A.pause({ save: false, pulse: false });
    A.seek(A.state.duration * p, { noSave: true });
    A.state.forceRender = true; A.state.dirty = true;
  }, { ch, sc, p });
  await page.waitForTimeout(520);
}
async function shot(name, target = page) {
  await target.screenshot({ path: path.join(OUT, name) });
  console.log('✓', name);
}

if (flag('--cover') || flag('--all')) {
  await page.evaluate(() => window.__app.showCover());
  await page.waitForTimeout(1500);
  await shot('cover.png');
}

if (opt('--ch') !== null) {
  const ch = Number(opt('--ch')); const sc = Number(opt('--sc', '0')); const p = Number(opt('--p', '0.62'));
  const name = opt('--name') || `ch${String(ch).padStart(2, '0')}-s${sc + 1}-p${String(p).replace('.', '')}.png`;
  await setScene(ch, sc, p);
  await shotFrame(name);
  console.log('✓', name);
}

if (flag('--ui')) {
  await ensureCinema();
  await setScene(9, 3, 0.62);
  await shot('ui-cinema.png');
  await page.evaluate(() => window.__app.openDrawer('sidebar'));
  await page.waitForTimeout(450);
  await shot('ui-sidebar.png');
  await page.evaluate(() => window.__app.closeDrawer());
  await page.evaluate(() => { window.__app.loadScene(9, 3, { autoplay: false, announce: false }); window.__app.pause({ save: false }); window.__app.seek(12); });
  await page.waitForTimeout(250);
  await page.evaluate(() => window.__app.openDrawer('ency', 'deep'));
  await page.waitForTimeout(650);
  await shot('ui-ency-deep.png');
  for (const [tab, file] of [['quiz', 'ui-ency-quiz.png'], ['glossary', 'ui-ency-glossary.png'], ['timeline', 'ui-ency-timeline.png'], ['kart', 'ui-ency-kart.png']]) {
    await page.evaluate((t) => { document.querySelector(`.ency-tab[data-tab="${t}"]`).click(); }, tab);
    await page.waitForTimeout(tab === 'timeline' ? 700 : 350);
    await shot(file);
  }
  await page.evaluate(() => window.__app.closeDrawer());
}

const labIds = ['coord', 'gyro', 'compfilter', 'kalman1d', 'ekf2d', 'gnss'];
if (flag('--labs') || flag('--all') || opt('--lab')) {
  await ensureCinema();
  const ids = opt('--lab') ? [opt('--lab')] : labIds;
  for (const id of ids) {
    await page.evaluate((id) => window.__app.openLab(id), id);
    await page.waitForTimeout(900);
    await shot(`lab-${id}.png`);
    await page.evaluate(() => window.__app.closeLab());
    await page.waitForTimeout(250);
  }
}

if (opt('--chapters')) {
  const list = opt('--chapters').split(',').map(Number);
  const p = Number(opt('--p', 0.6));
  await ensureCinema();
  for (const ch of list) {
    const n = await page.evaluate((ch) => window.__app.chapters[ch].scenes.length, ch);
    for (let s = 0; s < n; s++) {
      await setScene(ch, s, p);
      await shotFrame(`c${String(ch).padStart(2, '0')}s${s + 1}.png`);
    }
    console.log(`✓ ch${ch} (${n} sahne)`);
  }
}

if (flag('--all')) {
  const scenes = await page.evaluate(() => window.__app.chapters.map((c) => ({ id: c.id, n: c.scenes.length })));
  await ensureCinema();
  for (const c of scenes) {
    for (let s = 0; s < c.n; s++) {
      await setScene(c.id, s, 0.62);
      await shotFrame(`ch${String(c.id).padStart(2, '0')}-s${s + 1}.png`);
    }
    console.log(`✓ bölüm ${String(c.id).padStart(2, '0')} (${c.n} sahne)`);
  }
}

if (flag('--devices')) {
  for (const [label, w, h] of [['mobile', 390, 844], ['tablet', 768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.evaluate(() => window.__app.showCover());
    await page.waitForTimeout(700);
    await shot(`device-${label}-cover.png`);
    await ensureCinema();
    await setScene(9, 3, 0.62);
    await shot(`device-${label}-cinema.png`);
    await page.evaluate(() => window.__app.openDrawer('sidebar'));
    await page.waitForTimeout(400);
    await shot(`device-${label}-sidebar.png`);
    await page.evaluate(() => window.__app.closeDrawer());
    for (const id of ['coord', 'ekf2d']) {
      await page.evaluate((id) => window.__app.openLab(id), id);
      await page.waitForTimeout(700);
      await shot(`device-${label}-lab-${id}.png`);
      await page.evaluate(() => window.__app.closeLab());
      await page.waitForTimeout(200);
    }
  }
  await page.setViewportSize({ width: 1600, height: 900 });
}

if (flag('--motion')) {
  // Dinamizm kontrolü: her sahnenin %25 ve %75 anlarını yakala (docs/qa/motion/)
  const mout = path.join(OUT, 'motion');
  fs.mkdirSync(mout, { recursive: true });
  const scenes = await page.evaluate(() => window.__app.chapters.map((c) => ({ id: c.id, n: c.scenes.length })));
  await ensureCinema();
  for (const c of scenes) {
    for (let s = 0; s < c.n; s++) {
      for (const [tag, p] of [['a', 0.25], ['b', 0.75]]) {
        await setScene(c.id, s, p);
        await page.locator('#stage-frame').screenshot({ path: path.join(mout, `ch${String(c.id).padStart(2, '0')}-s${s + 1}-${tag}.png`) });
      }
    }
  }
  console.log('✓ motion kareleri (docs/qa/motion)');
}

if (errors.length) {
  console.log('\n--- HATALAR ---');
  const uniq = [...new Set(errors)];
  uniq.slice(0, 40).forEach((e) => console.log(e));
  fs.writeFileSync(path.join(OUT, 'console-errors.log'), uniq.join('\n'), 'utf8');
  console.log(`${uniq.length} benzersiz hata`);
} else {
  console.log('\nKonsol hatası yok.');
}
await browser.close();
if (server) {
  try { server.kill(); } catch { /* */ }
  await sleep(300);
}
if (errors.length) process.exit(1);
