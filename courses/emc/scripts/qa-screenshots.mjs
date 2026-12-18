// Playwright tabanlı görsel QA: kapak, bölüm/sahne kareleri, laboratuvarlar, çekmeceler
// Boş port bulur, dist/ üzerinden vite preview başlatır ve iş bitince süreci kapatır.
// Kullanım:
//   node scripts/qa-screenshots.mjs --all --ui --labs
//   node scripts/qa-screenshots.mjs --ch 0 --sc 0 --p 0.62 --name test.png
//   node scripts/qa-screenshots.mjs --labs
//   node scripts/qa-screenshots.mjs --ui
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
const LAB_IDS = ['modes', 'filter', 'shielding', 'looparea', 'standards', 'esd'];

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
  try { const r = await fetch(url, { signal: AbortSignal.timeout(1500) }); return r.ok; } catch { return false; }
};

let server = null;
let URL_ = process.env.APP_URL || null;
if (!URL_) {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/ yok. Önce `npm run build` çalıştırın.');
    process.exit(2);
  }
  const port = await freePort();
  URL_ = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  let up = false;
  for (let i = 0; i < 80 && !(await reachable(URL_)); i++) await sleep(250);
  up = await reachable(URL_);
  if (!up) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
  console.log(`(QA: dist önizlemesi ${URL_})`);
}
if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); process.exit(2); }

const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--disable-features=CalculateNativeWinOcclusion', '--hide-scrollbars'] });
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

try {
  await page.goto(URL_, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.evaluate(async () => { await document.fonts.ready; if (window.__app.imagesReady) await window.__app.imagesReady; });
  // Headless Chrome kompozitör animasyonlarını çerçeve üretilene kadar askıya alabildiğinden QA'da geçişleri kapat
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
    await page.waitForTimeout(900);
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
    await page.evaluate(() => { window.__app.closeDrawer(); window.__app.loadScene(5, 2, { autoplay: false, announce: false }); window.__app.pause({ save: false }); window.__app.seek(12); });
    await page.waitForTimeout(250);
    await page.evaluate(() => window.__app.openDrawer('ency', 'deep'));
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-deep.png') });
    await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="quiz"]').click(); });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-quiz.png') });
    await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="glossary"]').click(); });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-glossary.png') });
    await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="timeline"]').click(); });
    await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-timeline.png') });
    await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="rules"]').click(); });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT, 'ui-ency-rules.png') });
    await page.evaluate(() => window.__app.closeDrawer());
    console.log('✓ ui-*.png');
  }

  if (flag('--labs') || flag('--all') || opt('--lab')) {
    await ensureCinema();
    const ids = opt('--lab') ? [opt('--lab')] : LAB_IDS;
    for (const id of ids) {
      await page.evaluate((id) => window.__app.openLab(id), id);
      await page.waitForTimeout(800);
      await page.screenshot({ path: path.join(OUT, `lab-${id}.png`) });
      console.log(`✓ lab-${id}.png`);
      await page.evaluate(() => window.__app.closeLab());
      await page.waitForTimeout(250);
    }
  }

  if (flag('--devices') || flag('--all')) {
    for (const [tag, w, h] of [['m390', 390, 844], ['t768', 768, 1024]]) {
      await page.setViewportSize({ width: w, height: h });
      await page.evaluate(() => window.__app.showCover());
      await page.waitForTimeout(700);
      await page.screenshot({ path: path.join(OUT, `dev-${tag}-cover.png`) });
      await page.evaluate(() => { const A = window.__app; A.startJourney(); A.pause({ save: false, pulse: false }); A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.45, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT, `dev-${tag}-cinema.png`) });
      await page.evaluate(() => window.__app.openDrawer('ency', 'rules'));
      await page.waitForTimeout(450);
      await page.screenshot({ path: path.join(OUT, `dev-${tag}-rules.png`) });
      await page.evaluate(() => { window.__app.closeDrawer(); window.__app.openLab('modes'); });
      await page.waitForTimeout(550);
      await page.screenshot({ path: path.join(OUT, `dev-${tag}-lab.png`) });
      await page.evaluate(() => window.__app.closeLab());
      await page.waitForTimeout(200);
      console.log(`✓ dev-${tag}-*.png`);
    }
    await page.setViewportSize({ width: 1600, height: 900 });
  }

  if (opt('--chapters')) {
    const list = opt('--chapters').split(',').map(Number);
    const p = Number(opt('--p', '0.62'));
    await ensureCinema();
    for (const ch of list) {
      const scenes = await page.evaluate((ch) => window.__app.chapters[ch].scenes.length, ch);
      for (let s = 0; s < scenes; s++) {
        await setScene(ch, s, p);
        await shotFrame(`c${String(ch).padStart(2, '0')}s${s + 1}.png`);
      }
      console.log(`✓ ch${ch} (${scenes} sahne)`);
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
} catch (err) {
  errors.push(`[qa-hata] ${err && err.message ? err.message : err}`);
  console.error('QA hatası:', err);
} finally {
  if (errors.length) {
    console.log('\n--- HATALAR ---');
    const uniq = [...new Set(errors)];
    uniq.slice(0, 40).forEach((e) => console.log(e));
    fs.writeFileSync(path.join(OUT, 'console-errors.log'), uniq.join('\n'), 'utf8');
    console.log(`${uniq.length} benzersiz hata`);
  } else {
    console.log('\nKonsol hatası yok.');
  }
  await browser.close().catch(() => {});
  if (server) server.kill();
  if (errors.some((e) => e.startsWith('[qa-hata]'))) process.exit(1);
}
