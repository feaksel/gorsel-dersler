// Playwright tabanlı görsel QA: kapak, bölüm/sahne kareleri (%62), laboratuvarlar, çekmeceler
// Serbest port bulur, vite preview'ı kısa süreliğine başlatır ve iş bitince kapatır.
// Kullanım:
//   node scripts/qa-screenshots.mjs --all --ui --labs
//   node scripts/qa-screenshots.mjs --ch 0 --sc 0 --p 0.62
//   node scripts/qa-screenshots.mjs --ui --labs
//   node scripts/qa-screenshots.mjs --mobile   (390×844 kapak + sahne + lab)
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
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, def = null) => { const i = args.indexOf(name); return i >= 0 && args[i + 1] ? args[i + 1] : def; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const freePort = () => new Promise((resolve, reject) => {
  const s = net.createServer();
  s.once('error', reject);
  s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
});
const reachable = async (url) => { try { const r = await fetch(url, { signal: AbortSignal.timeout(1200) }); return r.ok; } catch { return false; } };

let server = null;
let base = process.env.APP_URL || null;
if (!base) {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/ yok. Önce `npm run build` çalıştırın.');
    process.exit(2);
  }
  const port = await freePort();
  base = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(base)); i++) await sleep(200);
  if (!(await reachable(base))) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
}
const cleanup = () => { try { if (server) server.kill(); } catch { /* */ } };
process.on('exit', cleanup);
process.on('SIGINT', () => { cleanup(); process.exit(130); });

if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); cleanup(); process.exit(2); }
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--disable-features=CalculateNativeWinOcclusion', '--hide-scrollbars'] });
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
await page.evaluate(async () => { await document.fonts.ready; if (window.__app.imagesReady) await window.__app.imagesReady; });
await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
await page.waitForTimeout(350);

async function ensureCinema() {
  const open = await page.evaluate(() => window.__app.state.coverOpen);
  if (open) {
    await page.evaluate(() => { window.__app.startJourney(); });
    await page.waitForTimeout(450);
    await page.evaluate(() => { window.__app.pause({ save: false, pulse: false }); });
    await page.waitForTimeout(300);
  }
  await page.evaluate(() => { if (window.__app.state.playing) window.__app.pause({ save: false, pulse: false }); });
}
async function shotFrame(file, locator = '#stage-frame') {
  await page.locator(locator).screenshot({ path: path.join(OUT, file) });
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
  await page.waitForTimeout(650);
}

let exitCode = 0;
try {
  if (flag('--cover') || flag('--all')) {
    await page.evaluate(() => window.__app.showCover());
    await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(OUT, 'cover.png') });
    console.log('✓ cover.png');
  }

  if (opt('--ch') !== null) {
    const ch = Number(opt('--ch')); const sc = Number(opt('--sc', '0')); const p = Number(opt('--p', '0.62'));
    const name = opt('--name') || `ch${String(ch).padStart(2, '0')}-s${sc + 1}-p${String(p).replace('0.', '')}.png`;
    await setScene(ch, sc, p);
    await shotFrame(name);
    console.log('✓', name);
  }

  if (flag('--ui')) {
    await ensureCinema();
    await setScene(0, 1, 0.62);
    await page.screenshot({ path: path.join(OUT, 'ui-cinema.png') });
    await page.evaluate(() => window.__app.openDrawer('sidebar'));
    await page.waitForTimeout(550);
    await page.screenshot({ path: path.join(OUT, 'ui-sidebar.png') });
    await page.evaluate(() => { window.__app.closeDrawer(); window.__app.loadScene(4, 2, { autoplay: false, announce: false }); window.__app.pause({ save: false }); window.__app.seek(12); });
    await page.waitForTimeout(280);
    await page.evaluate(() => window.__app.openDrawer('ency', 'deep'));
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-deep.png') });
    for (const tab of ['quiz', 'glossary', 'timeline', 'cheatsheet']) {
      await page.evaluate((tb) => { document.querySelector(`.ency-tab[data-tab="${tb}"]`).click(); }, tab);
      await page.waitForTimeout(tab === 'timeline' || tab === 'cheatsheet' ? 900 : 400);
      await page.screenshot({ path: path.join(OUT, `ui-ency-${tab}.png`) });
    }
    await page.evaluate(() => window.__app.closeDrawer());
    console.log('✓ ui-*.png');
  }

  if (flag('--labs') || flag('--all') || opt('--lab')) {
    // Laboratuvarlar 900 px yüksekliğe sığmayabilir; okumalar ve ipucu görünsün diye geçici uzun görünüm
    const vp = page.viewportSize();
    await page.setViewportSize({ width: 1600, height: 1340 });
    await ensureCinema();
    const ids = opt('--lab') ? [opt('--lab')] : ['piksel', 'konvolusyon', 'fft', 'kenar', 'morfo', 'sar'];
    for (const id of ids) {
      await page.evaluate((id) => window.__app.openLab(id), id);
      await page.waitForTimeout(1300);
      await page.screenshot({ path: path.join(OUT, `lab-${id}.png`) });
      console.log(`✓ lab-${id}.png`);
      await page.evaluate(() => window.__app.closeLab());
      await page.waitForTimeout(280);
    }
    await page.setViewportSize(vp);
    await page.waitForTimeout(250);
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

  if (flag('--mobile')) {
    const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const mp = await mctx.newPage();
    mp.on('console', (m) => { if (m.type() === 'error') errors.push(`[m-console] ${m.text()}`); });
    mp.on('pageerror', (e) => errors.push(`[m-pageerror] ${e.message}`));
    await mp.goto(base, { waitUntil: 'networkidle' });
    await mp.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
    await mp.waitForTimeout(800);
    await mp.screenshot({ path: path.join(OUT, 'mobile-cover.png') });
    await mp.evaluate(() => { window.__app.startJourney(); });
    await mp.waitForTimeout(500);
    await mp.evaluate(() => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.55, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
    await mp.waitForTimeout(500);
    await mp.screenshot({ path: path.join(OUT, 'mobile-cinema.png') });
    await mp.evaluate(() => { window.__app.openDrawer('ency', 'deep'); });
    await mp.waitForTimeout(600);
    await mp.screenshot({ path: path.join(OUT, 'mobile-ency.png') });
    await mp.evaluate(() => { window.__app.closeDrawer(); });
    await mp.evaluate(() => { window.__app.openLab('piksel'); });
    await mp.waitForTimeout(1300);
    await mp.screenshot({ path: path.join(OUT, 'mobile-lab.png') });
    await mp.evaluate(() => { window.__app.closeLab(); });
    await mctx.close();
    console.log('✓ mobile-*.png');
    const tctx = await browser.newContext({ viewport: { width: 768, height: 1024 }, deviceScaleFactor: 1 });
    const tp = await tctx.newPage();
    tp.on('console', (m) => { if (m.type() === 'error') errors.push(`[t-console] ${m.text()}`); });
    tp.on('pageerror', (e) => errors.push(`[t-pageerror] ${e.message}`));
    await tp.goto(base, { waitUntil: 'networkidle' });
    await tp.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
    await tp.waitForTimeout(800);
    await tp.screenshot({ path: path.join(OUT, 'tablet-cover.png') });
    await tp.evaluate(() => { window.__app.startJourney(); });
    await tp.waitForTimeout(500);
    await tp.evaluate(() => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(10, 2, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.55, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
    await tp.waitForTimeout(500);
    await tp.screenshot({ path: path.join(OUT, 'tablet-cinema.png') });
    await tp.evaluate(() => { window.__app.openLab('sar'); });
    await tp.waitForTimeout(1300);
    await tp.screenshot({ path: path.join(OUT, 'tablet-lab.png') });
    await tctx.close();
    console.log('✓ tablet-*.png');
  }
} catch (err) {
  console.error('QA hatası:', err);
  exitCode = 1;
}

if (errors.length) {
  const uniq = [...new Set(errors)];
  console.log('\n--- HATALAR ---');
  uniq.slice(0, 40).forEach((e) => console.log(e));
  fs.writeFileSync(path.join(OUT, 'console-errors.log'), uniq.join('\n'), 'utf8');
  console.log(`${uniq.length} benzersiz hata`);
  exitCode = 1;
} else {
  console.log('\nKonsol hatası yok.');
}
await browser.close();
cleanup();
process.exit(exitCode);
