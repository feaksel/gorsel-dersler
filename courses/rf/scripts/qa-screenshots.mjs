// Playwright tabanlı görsel QA: kapak, bölüm/sahne kareleri, laboratuvarlar, çekmeceler
// Kullanım:
//   node scripts/qa-screenshots.mjs --all --ui --labs
//   node scripts/qa-screenshots.mjs --ch 0 --sc 0 --p 0.62 --name test.png
//   node scripts/qa-screenshots.mjs --labs
//   node scripts/qa-screenshots.mjs --ui
//   node scripts/qa-screenshots.mjs --device      (mobil/tablet kontrolleri)
// Sabit port kullanmaz: boş port bulur, vite preview başlatır, iş bitince kapatır.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn, execSync } from 'node:child_process';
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

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, def = null) => { const i = args.indexOf(name); return i >= 0 && args[i + 1] ? args[i + 1] : def; };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const freePort = () => new Promise((resolve, reject) => {
  const srv = net.createServer();
  srv.unref();
  srv.on('error', reject);
  srv.listen(0, '127.0.0.1', () => { const { port } = srv.address(); srv.close(() => resolve(port)); });
});
const reachable = async (url) => {
  try { const r = await fetch(url, { signal: AbortSignal.timeout(1200) }); return r.ok; } catch { return false; }
};

let URL_APP = process.env.APP_URL || null;
let server = null;
if (!URL_APP) {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.log('[qa] dist bulunamadı, önce build alınıyor…');
    execSync('npm run build', { cwd: root, stdio: 'inherit' });
  }
  const port = await freePort();
  URL_APP = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  let up = false;
  for (let i = 0; i < 80; i++) { if (await reachable(URL_APP)) { up = true; break; } await sleep(250); }
  if (!up) { server.kill(); console.error('[qa] preview sunucusu başlatılamadı'); process.exit(2); }
}
if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); process.exit(2); }

const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--disable-features=CalculateNativeWinOcclusion', '--hide-scrollbars'] });
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

try {
  await page.goto(URL_APP, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.evaluate(async () => { await document.fonts.ready; if (window.__app.imagesReady) await window.__app.imagesReady; });
  await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
  await page.waitForTimeout(300);

  async function ensureCinema() {
    const open = await page.evaluate(() => window.__app.state.coverOpen);
    if (open) {
      await page.evaluate(() => { window.__app.startJourney(); });
      await page.waitForTimeout(400);
      await page.evaluate(() => { window.__app.pause({ save: false, pulse: false }); });
      await page.waitForTimeout(300);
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
    await page.waitForTimeout(620);
  }

  if (flag('--cover') || flag('--all')) {
    await page.evaluate(() => window.__app.showCover());
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(OUT, 'cover.png') });
    console.log('✓ cover.png');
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
    await setScene(0, 0, 0.62);
    await page.screenshot({ path: path.join(OUT, 'ui-cinema.png') });
    await page.evaluate(() => window.__app.openDrawer('sidebar'));
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT, 'ui-sidebar.png') });
    await page.evaluate(() => { window.__app.closeDrawer(); window.__app.loadScene(2, 2, { autoplay: false, announce: false }); window.__app.pause({ save: false }); window.__app.seek(12); });
    await page.waitForTimeout(250);
    await page.evaluate(() => window.__app.openDrawer('ency', 'deep'));
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-deep.png') });
    for (const tab of ['quiz', 'glossary', 'timeline', 'formulas']) {
      await page.evaluate((tb) => { document.querySelector(`.ency-tab[data-tab="${tb}"]`).click(); }, tab);
      await page.waitForTimeout(tab === 'timeline' ? 900 : 420);
      await page.screenshot({ path: path.join(OUT, `ui-ency-${tab}.png`) });
    }
    await page.evaluate(() => window.__app.closeDrawer());
    console.log('✓ ui-*.png');
  }

  if (flag('--labs') || flag('--all') || opt('--lab')) {
    await ensureCinema();
    const ids = opt('--lab') ? [opt('--lab')] : ['line', 'smith', 'vna', 'array', 'friis', 'noise'];
    for (const id of ids) {
      await page.evaluate((id) => window.__app.openLab(id), id);
      await page.waitForTimeout(800);
      await page.screenshot({ path: path.join(OUT, `lab-${id}.png`) });
      console.log(`✓ lab-${id}.png`);
      await page.evaluate(() => window.__app.closeLab());
      await page.waitForTimeout(250);
    }
  }

  if (opt('--chapters')) {
    const list = opt('--chapters').split(',').map(Number);
    const p = Number(opt('--p', '0.62'));
    await ensureCinema();
    for (const ch of list) {
      const n = await page.evaluate((ch) => window.__app.chapters[ch].scenes.length, ch);
      for (let s = 0; s < n; s++) {
        await setScene(ch, s, p);
        await shotFrame(`ch${String(ch).padStart(2, '0')}-s${s + 1}.png`);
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

  if (flag('--device')) {
    await ensureCinema();
    const cases = [['mobile', 390, 844], ['tablet', 768, 1024]];
    for (const [label, w, h] of cases) {
      await page.setViewportSize({ width: w, height: h });
      await page.evaluate(() => window.__app.showCover());
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT, `dev-${label}-cover.png`) });
      await page.evaluate(() => window.__app.startJourney());
      await page.waitForTimeout(500);
      await page.evaluate(() => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(1, 2, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.5, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
      await page.waitForTimeout(500);
      const overflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, bw: document.body.scrollWidth }));
      console.log(`[device] ${label} overflow:`, JSON.stringify(overflow));
      await page.screenshot({ path: path.join(OUT, `dev-${label}-cinema.png`) });
      await page.evaluate(() => window.__app.openDrawer('sidebar'));
      await page.waitForTimeout(450);
      await page.screenshot({ path: path.join(OUT, `dev-${label}-sidebar.png`) });
      await page.evaluate(() => { window.__app.closeDrawer(); window.__app.openDrawer('ency', 'deep'); });
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT, `dev-${label}-ency.png`) });
      await page.evaluate(() => window.__app.closeDrawer());
      for (const id of ['line', 'smith', 'friis']) {
        await page.evaluate((id) => window.__app.openLab(id), id);
        await page.waitForTimeout(500);
        await page.screenshot({ path: path.join(OUT, `dev-${label}-lab-${id}.png`) });
        await page.evaluate(() => window.__app.closeLab());
        await page.waitForTimeout(200);
      }
    }
    await page.setViewportSize({ width: 1600, height: 900 });
    console.log('✓ device shots');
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
} finally {
  await browser.close().catch(() => {});
  if (server) server.kill();
}
