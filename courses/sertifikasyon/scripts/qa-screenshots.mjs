// Playwright tabanlı görsel QA: kapak, tüm sahne %62 kareleri, UI sekmeleri, laboratuvarlar, cihaz görünümleri
// Kullanım (dist/ derlenmiş olmalı; gerekirse önce `npm run build`):
//   node scripts/qa-screenshots.mjs --all --ui --labs --device
//   node scripts/qa-screenshots.mjs --ch 0 --sc 0 --p 0.65 --name test.png
//   node scripts/qa-screenshots.mjs --labs
//   node scripts/qa-screenshots.mjs --ui
// Sabit port kullanmaz: boş bir port bulur, `vite preview` başlatır, iş bitince kapatır.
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

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, def = null) => { const i = args.indexOf(name); return i >= 0 && args[i + 1] ? args[i + 1] : def; };

const getFreePort = () => new Promise((resolve, reject) => {
  const s = net.createServer();
  s.once('error', reject);
  s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => resolve(port)); });
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let server = null;
let URL_ = process.env.APP_URL || null;
if (!URL_) {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/index.html bulunamadı — önce `npm run build` çalıştırın.');
    process.exit(2);
  }
  const port = await getFreePort();
  URL_ = `http://127.0.0.1:${port}/`;
  const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
  server = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80; i++) {
    try { const r = await fetch(URL_, { signal: AbortSignal.timeout(800) }); if (r.ok) break; } catch { /* bekle */ }
    await sleep(150);
  }
}

let browser = null;
let exitCode = 0;
try {
  if (!CHROME) throw new Error('Chrome/Edge bulunamadı.');
  browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--disable-features=CalculateNativeWinOcclusion', '--hide-scrollbars'] });
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

  await page.goto(URL_, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.evaluate(async () => { await document.fonts.ready; if (window.__app.imagesReady) await window.__app.imagesReady; });
  await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
  await page.waitForTimeout(300);

  async function ensureCinema() {
    const open = await page.evaluate(() => window.__app.state.coverOpen);
    if (open) {
      await page.evaluate(() => { window.__app.startJourney(); });
      await page.waitForTimeout(350);
      await page.evaluate(() => { window.__app.pause({ save: false, pulse: false }); });
      await page.waitForTimeout(250);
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
      if (A.state.drawer) A.closeDrawer();
      A.loadScene(ch, sc, { autoplay: false, announce: false });
      A.pause({ save: false, pulse: false });
      A.seek(A.state.duration * p, { noSave: true });
      A.state.forceRender = true; A.state.dirty = true;
    }, { ch, sc, p });
    await page.waitForTimeout(520);
  }

  if (flag('--cover') || flag('--all')) {
    await page.evaluate(() => window.__app.showCover());
    await page.waitForTimeout(700);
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
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT, 'ui-sidebar.png') });
    await page.evaluate(() => { window.__app.closeDrawer(); window.__app.loadScene(5, 2, { autoplay: false, announce: false }); window.__app.pause({ save: false }); window.__app.seek(12); });
    await page.waitForTimeout(300);
    await page.evaluate(() => window.__app.openDrawer('ency', 'deep'));
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-deep.png') });
    await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="quiz"]').click(); });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-quiz.png') });
    await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="glossary"]').click(); });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-glossary.png') });
    await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="timeline"]').click(); });
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-timeline.png') });
    await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="standards"]').click(); });
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-standards.png') });
    await page.evaluate(() => window.__app.closeDrawer());
    console.log('✓ ui-*.png');
  }

  if (flag('--labs') || flag('--all') || opt('--lab')) {
    await ensureCinema();
    const ids = opt('--lab') ? [opt('--lab')] : ['dal', 'traceability', 'lifecycle', 'do160', 'do254', 'ewis'];
    for (const id of ids) {
      await page.evaluate((labId) => window.__app.openLab(labId), id);
      await page.waitForTimeout(650);
      await page.screenshot({ path: path.join(OUT, `lab-${id}.png`) });
      console.log(`✓ lab-${id}.png`);
      await page.evaluate(() => window.__app.closeLab());
      await page.waitForTimeout(220);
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
    // Mobil 390×844 ve tablet 768×1024: kapak, sahne, çekmece, lab taşma kontrolleri
    const check = async (label, shot) => {
      const res = await page.evaluate(() => {
        const de = document.documentElement;
        const cap = document.getElementById('captions')?.getBoundingClientRect();
        const frame = document.getElementById('stage-frame')?.getBoundingClientRect();
        return {
          overflow: Math.max(de.scrollWidth - window.innerWidth, document.body.scrollWidth - window.innerWidth),
          capOverlap: cap && frame ? Math.max(0, Math.min(frame.bottom, cap.bottom) - Math.max(frame.top, cap.top)) : 0,
          capBottom: cap ? cap.bottom : 0, vh: window.innerHeight,
        };
      });
      console.log(`  ${label}: yatay taşma=${res.overflow}px, altyazı çakışma=${Math.round(res.capOverlap)}px`);
      if (res.overflow > 1 || res.capOverlap > 1) exitCode = 3;
      if (shot) await page.screenshot({ path: path.join(OUT, shot) });
    };
    for (const [name, w, h] of [['mobile', 390, 844], ['tablet', 768, 1024]]) {
      await page.setViewportSize({ width: w, height: h });
      if (name === 'mobile') {
        await page.evaluate(() => window.__app.showCover());
        await page.waitForTimeout(500);
        await check(`${name} kapak`, `${name}-cover.png`);
      }
      await page.evaluate(() => {
        const A = window.__app;
        if (A.state.coverOpen) A.startJourney();
        A.pause({ save: false, pulse: false });
        A.loadScene(2, 1, { autoplay: false, announce: false });
        A.seek(A.state.duration * 0.55, { noSave: true });
        A.state.forceRender = true; A.state.dirty = true;
      });
      await page.waitForTimeout(500);
      await check(`${name} sahne (ch02-s2)`, `${name}-scene.png`);
      await page.evaluate(() => window.__app.openDrawer('ency', 'glossary'));
      await page.waitForTimeout(400);
      await check(`${name} sözlük çekmecesi`, `${name}-drawer.png`);
      await page.evaluate(() => window.__app.closeDrawer());
      await page.evaluate(() => window.__app.openLab('do160'));
      await page.waitForTimeout(500);
      await check(`${name} lab do160`, `${name}-lab.png`);
      await page.evaluate(() => window.__app.closeLab());
      await page.waitForTimeout(250);
    }
    await page.setViewportSize({ width: 1600, height: 900 });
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
} catch (err) {
  console.error('QA hatası:', err);
  exitCode = 2;
} finally {
  if (browser) await browser.close().catch(() => {});
  if (server) { try { server.kill(); } catch { /* */ } }
}
process.exit(exitCode);
