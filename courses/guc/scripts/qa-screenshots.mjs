// Playwright tabanlı görsel QA: kapak, tüm sahne kareleri (%62), laboratuvarlar, çekmeceler, mobil/tablet
// Sabit port kullanmaz: boş port bulur, vite preview başlatır, iş bitince süreci kapatır.
// Kullanım:
//   node scripts/qa-screenshots.mjs --all --ui --labs
//   node scripts/qa-screenshots.mjs --ch 0 --sc 0 --p 0.62 --name test.jpg
//   node scripts/qa-screenshots.mjs --mobile
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const OUT = path.join(root, 'docs', 'qa');
fs.mkdirSync(OUT, { recursive: true });
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, def = null) => { const i = args.indexOf(name); return i >= 0 && args[i + 1] ? args[i + 1] : def; };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const freePort = () => new Promise((res, rej) => {
  const s = net.createServer();
  s.on('error', rej);
  s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); });
});
const reachable = async (url) => { try { const r = await fetch(url, { signal: AbortSignal.timeout(1200) }); return r.ok; } catch { return false; } };

let server = null;
let URL_BASE = process.env.APP_URL || '';
if (!URL_BASE) {
  const port = await freePort();
  URL_BASE = `http://127.0.0.1:${port}/`;
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/ bulunamadı; önce `npm run build` çalıştırın.');
    process.exit(2);
  }
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(URL_BASE)); i++) await sleep(250);
  if (!(await reachable(URL_BASE))) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
  console.log(`[qa] preview ${URL_BASE}`);
}
if (!CHROME) { if (server) server.kill(); console.error('Chrome/Edge bulunamadı.'); process.exit(2); }

const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--disable-features=CalculateNativeWinOcclusion', '--hide-scrollbars'] });
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

const shot = async (file, opts = {}) => page.screenshot({ path: path.join(OUT, file), type: 'jpeg', quality: 88, ...opts });
const shotFrame = async (file) => { const el = page.locator('#stage-frame'); await el.screenshot({ path: path.join(OUT, file), type: 'jpeg', quality: 90 }); };

try {
  await page.goto(URL_BASE, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 25000 });
  await page.evaluate(async () => { await document.fonts.ready; if (window.__app.imagesReady) await window.__app.imagesReady; });
  await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
  await page.waitForTimeout(350);

  async function ensureCinema() {
    const open = await page.evaluate(() => window.__app.state.coverOpen);
    if (open) {
      await page.evaluate(() => window.__app.startJourney());
      await page.waitForTimeout(350);
      await page.evaluate(() => window.__app.pause({ save: false, pulse: false }));
      await page.waitForTimeout(250);
    }
    await page.evaluate(() => { if (window.__app.state.playing) window.__app.pause({ save: false, pulse: false }); });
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
    await shot('cover.jpg');
    console.log('✓ cover.jpg');
  }

  if (opt('--ch') !== null) {
    const ch = Number(opt('--ch')); const sc = Number(opt('--sc', '0')); const p = Number(opt('--p', '0.62'));
    const name = opt('--name') || `ch${String(ch).padStart(2, '0')}-s${sc + 1}.jpg`;
    await setScene(ch, sc, p);
    await shotFrame(name);
    console.log('✓', name);
  }

  if (flag('--ui')) {
    await ensureCinema();
    await setScene(4, 0, 0.62);
    await shot('ui-cinema.jpg');
    await page.evaluate(() => window.__app.openDrawer('sidebar'));
    await page.waitForTimeout(500);
    await shot('ui-sidebar.jpg');
    await page.evaluate(() => window.__app.closeDrawer());
    await setScene(9, 1, 0.62);
    await page.evaluate(() => window.__app.openDrawer('ency', 'deep'));
    await page.waitForTimeout(700);
    await shot('ui-ency-deep.jpg');
    for (const tab of ['quiz', 'glossary', 'timeline', 'table']) {
      await page.evaluate((t) => { document.querySelector(`.ency-tab[data-tab="${t}"]`).click(); }, tab);
      await page.waitForTimeout(520);
      await shot(`ui-ency-${tab}.jpg`);
    }
    await page.evaluate(() => window.__app.closeDrawer());
    console.log('✓ ui-*.jpg');
  }

  if (flag('--labs') || flag('--all')) {
    await ensureCinema();
    const labIds = ['buckboost', 'pwm', 'chb', 'loss', 'foc', 'grid'];
    for (const id of labIds) {
      await page.evaluate((id) => window.__app.openLab(id), id);
      await page.waitForTimeout(1100);
      await shot(`lab-${id}.jpg`);
      console.log(`✓ lab-${id}.jpg`);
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
        await shotFrame(`ch${String(c.id).padStart(2, '0')}-s${s + 1}.jpg`);
      }
      console.log(`✓ bölüm ${String(c.id).padStart(2, '0')} (${c.n} sahne)`);
    }
  }

  if (flag('--mobile')) {
    // kapak + mobil/tablet taşma ve altyazı konumu
    for (const [label, w, h] of [['mobile', 390, 844], ['tablet', 768, 1024]]) {
      await page.setViewportSize({ width: w, height: h });
      await page.evaluate(() => window.__app.showCover());
      await page.waitForTimeout(600);
      await shot(`qa-${label}-cover.jpg`);
      await page.evaluate(() => { const A = window.__app; A.startJourney(); A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.seek(A.state.duration * 0.55, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
      await page.waitForTimeout(700);
      await shot(`qa-${label}-cinema.jpg`);
      const overflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, bw: document.body.scrollWidth }));
      console.log(`  ${label} taşma: scrollWidth=${overflow.sw} clientWidth=${overflow.cw} body=${overflow.bw}`);
    }
    await page.setViewportSize({ width: 1600, height: 900 });
  }
} catch (err) {
  console.error('QA hatası:', err);
  errors.push(String(err));
} finally {
  if (errors.length) {
    const uniq = [...new Set(errors)];
    console.log('\n--- HATALAR ---');
    uniq.slice(0, 40).forEach((e) => console.log(e));
    fs.writeFileSync(path.join(OUT, 'console-errors.log'), uniq.join('\n'), 'utf8');
    console.log(`${uniq.length} benzersiz hata`);
  } else {
    console.log('\nKonsol hatası yok.');
  }
  await browser.close().catch(() => {});
  if (server) { try { server.kill(); } catch { /* */ } }
}
