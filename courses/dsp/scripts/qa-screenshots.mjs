// Playwright tabanlı görsel QA: kapak, bölüm/sahne %62 kareleri, laboratuvarlar, çekmeceler, mobil
// Boş port bulur, vite preview başlatır, iş bitince kapatır.
// Kullanım:
//   node scripts/qa-screenshots.mjs --all --ui --labs
//   node scripts/qa-screenshots.mjs --ch 0 --sc 0 --p 0.62 --name test.png
//   node scripts/qa-screenshots.mjs --two --ch 4 --sc 1     (iki zaman karesi: hareket kanıtı)
//   node scripts/qa-screenshots.mjs --mobile
// Ortam: APP_URL varsa harici sunucu kullanılır (port açılmaz).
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
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
const LABS = ['sampling', 'spectrum', 'fir', 'biquad', 'lms', 'iq'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const freePort = () => new Promise((resolve, reject) => {
  const s = net.createServer();
  s.unref();
  s.on('error', reject);
  s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
});
const reachable = async (url) => { try { const r = await fetch(url, { signal: AbortSignal.timeout(1500) }); return r.ok; } catch { return false; } };

let server = null, base = process.env.APP_URL || '';
if (!base) {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) { console.error('dist/ yok. Önce `npm run build` alın.'); process.exit(2); }
  const port = await freePort();
  base = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(base)); i++) await sleep(200);
  if (!(await reachable(base))) { try { server.kill(); } catch { /* */ } console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
  console.log(`(önizleme: ${base})`);
}

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, def = null) => { const i = args.indexOf(name); return i >= 0 && args[i + 1] ? args[i + 1] : def; };

const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--disable-features=CalculateNativeWinOcclusion', '--hide-scrollbars'] });
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

try {
  await page.goto(base, { waitUntil: 'networkidle' });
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
  async function shotFrame(file) { await page.locator('#stage-frame').screenshot({ path: path.join(OUT, file) }); }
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
    await page.waitForTimeout(560);
  }

  if (flag('--cover') || flag('--all')) {
    await page.evaluate(() => window.__app.showCover());
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT, 'cover.png') });
    console.log('→ cover.png');
  }

  if (opt('--ch') !== null) {
    const ch = Number(opt('--ch')); const sc = Number(opt('--sc', '0')); const p = Number(opt('--p', '0.62'));
    const name = opt('--name') || `ch${String(ch).padStart(2, '0')}-s${sc + 1}-p${String(p).replace('.', '')}.png`;
    await setScene(ch, sc, p);
    await shotFrame(name);
    console.log('→', name);
  }

  if (flag('--two')) {
    const ch = Number(opt('--ch', '0')), sc = Number(opt('--sc', '0'));
    const p1 = Number(opt('--p1', '0.3')), p2 = Number(opt('--p2', '0.72'));
    await setScene(ch, sc, p1);
    await shotFrame(`motion-ch${String(ch).padStart(2, '0')}-s${sc + 1}-a.png`);
    await page.waitForTimeout(350);
    await setScene(ch, sc, p2);
    await shotFrame(`motion-ch${String(ch).padStart(2, '0')}-s${sc + 1}-b.png`);
    console.log('→ motion çifti');
  }

  if (flag('--ui')) {
    await ensureCinema();
    await setScene(0, 0, 0.62);
    await page.screenshot({ path: path.join(OUT, 'ui-cinema.png') });
    await page.evaluate(() => window.__app.openDrawer('sidebar'));
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT, 'ui-sidebar.png') });
    await page.evaluate(() => { window.__app.closeDrawer(); window.__app.loadScene(5, 2, { autoplay: false, announce: false }); window.__app.pause({ save: false }); window.__app.seek(12); });
    await page.waitForTimeout(250);
    await page.evaluate(() => window.__app.openDrawer('ency', 'deep'));
    await page.waitForTimeout(750);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-deep.png') });
    await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="quiz"]').click(); });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-quiz.png') });
    await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="formulas"]').click(); });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-formulas.png') });
    await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="glossary"]').click(); });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-glossary.png') });
    await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="timeline"]').click(); });
    await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-timeline.png') });
    await page.evaluate(() => window.__app.closeDrawer());
    console.log('→ ui-*.png');
  }

  if (flag('--labs') || flag('--all') || opt('--lab')) {
    await ensureCinema();
    const ids = opt('--lab') ? [opt('--lab')] : LABS;
    for (const id of ids) {
      await page.evaluate((id) => window.__app.openLab(id), id);
      await page.waitForTimeout(800);
      await page.screenshot({ path: path.join(OUT, `lab-${id}.png`) });
      console.log(`→ lab-${id}.png`);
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
      for (let s = 0; s < n; s++) await setScene(ch, s, p), await shotFrame(`ch${String(ch).padStart(2, '0')}-s${s + 1}.png`);
      console.log(`→ ch${ch} (${n} sahne)`);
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
      console.log(`→ bölüm ${String(c.id).padStart(2, '0')} (${c.n} sahne)`);
    }
  }

  if (flag('--mobile')) {
    await ensureCinema();
    for (const [label, w, h] of [['mobil', 390, 844], ['tablet', 768, 1024]]) {
      await page.setViewportSize({ width: w, height: h });
      await page.evaluate(() => { window.__app.showCover(); });
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT, `mobile-${label}-cover.png`) });
      await page.evaluate(() => { window.__app.startJourney(); window.__app.pause({ save: false, pulse: false }); });
      await page.waitForTimeout(400);
      await page.evaluate(() => {
        const A = window.__app; A.loadScene(1, 1, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.seek(A.state.duration * 0.55, { noSave: true });
      });
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(OUT, `mobile-${label}-cinema.png`) });
      await page.evaluate(() => window.__app.openDrawer('ency', 'deep'));
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT, `mobile-${label}-ency.png`) });
      await page.evaluate(() => window.__app.closeDrawer());
      await page.evaluate(() => window.__app.openLab('spectrum'));
      await page.waitForTimeout(700);
      await page.screenshot({ path: path.join(OUT, `mobile-${label}-lab.png`) });
      await page.evaluate(() => window.__app.closeLab());
      await page.waitForTimeout(250);
    }
    await page.setViewportSize({ width: 1600, height: 900 });
    console.log('→ mobile-*.png');
  }
} catch (err) {
  console.error('QA hatsı:', err);
  errors.push(`[qa] ${err.message}`);
} finally {
  await browser.close().catch(() => {});
  if (server) { try { server.kill(); } catch { /* */ } }
}

if (errors.length) {
  const uniq = [...new Set(errors)];
  console.log('\n--- HATALAR ---');
  uniq.slice(0, 40).forEach((e) => console.log(e));
  fs.writeFileSync(path.join(OUT, 'console-errors.log'), uniq.join('\n'), 'utf8');
  console.log(`${uniq.length} benzersiz hata`);
  process.exitCode = 1;
} else {
  console.log('\nKonsol hatası yok.');
}
