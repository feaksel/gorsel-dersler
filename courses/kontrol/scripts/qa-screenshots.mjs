// Playwright tabanlı görsel QA: kapak, bölüm/sahne %62 kareleri, UI ekranları, 6 lab, mobil/tablet
// Kullanım:
//   node scripts/qa-screenshots.mjs --all --ui --labs        (tam QA seti)
//   node scripts/qa-screenshots.mjs --cover
//   node scripts/qa-screenshots.mjs --ch 3 --sc 1 --p 0.62 --name test.png
//   node scripts/qa-screenshots.mjs --chapters 0,4,8
//   node scripts/qa-screenshots.mjs --devices                (390×844, 768×1024, 844×390 + layout metrikleri)
// Çalışan sunucu gerekmez: boş port bulur, dist/ üzerinden vite preview başlatır, iş bitince kapatır.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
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
async function reachable(url) {
  try { const r = await fetch(url, { signal: AbortSignal.timeout(1500) }); return r.ok; } catch { return false; }
}

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, def = null) => { const i = args.indexOf(name); return i >= 0 && args[i + 1] ? args[i + 1] : def; };

// Dist yoksa üret
if (!process.env.APP_URL && !fs.existsSync(path.join(root, 'dist', 'index.html'))) {
  console.log('[qa] dist/ yok; vite build çalıştırılıyor…');
  const r = spawnSync(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'build'], { cwd: root, stdio: 'inherit' });
  if (r.status !== 0) process.exit(2);
}

let server = null;
let URL_ = process.env.APP_URL || null;
if (!URL_) {
  const port = await freePort();
  URL_ = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [
    path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort',
  ], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(URL_)); i++) await sleep(250);
  if (!(await reachable(URL_))) { console.error('Preview sunucusu başlatılamadı: ' + URL_); server.kill(); process.exit(2); }
  console.log(`[qa] preview: ${URL_}`);
}

const browser = await chromium.launch({
  executablePath: CHROME, headless: true,
  args: ['--autoplay-policy=no-user-gesture-required', '--disable-features=CalculateNativeWinOcclusion', '--hide-scrollbars', '--mute-audio'],
});
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

await page.goto(URL_, { waitUntil: 'networkidle' });
await page.waitForFunction(() => !!window.__app, null, { timeout: 25000 });
await page.evaluate(async () => {
  await document.fonts.ready;
  if (window.__app.imagesReady) await window.__app.imagesReady;
});
await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
await page.waitForTimeout(350);

async function ensureCinema() {
  const open = await page.evaluate(() => window.__app.state.coverOpen);
  if (open) {
    await page.evaluate(() => {
      window.__app.startJourney();
    });
    await page.waitForTimeout(450);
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
    if (A.state.drawer) A.closeDrawer();
    A.loadScene(ch, sc, { autoplay: false, announce: false });
    A.pause({ save: false, pulse: false });
    A.seek(A.state.duration * p, { noSave: true });
    A.state.forceRender = true; A.state.dirty = true;
  }, { ch, sc, p });
  await page.waitForTimeout(700);
}
async function captureChapters(list, p) {
  await ensureCinema();
  for (const ch of list) {
    const n = await page.evaluate((c) => window.__app.chapters[c].scenes.length, ch);
    for (let s = 0; s < n; s++) {
      await setScene(ch, s, p);
      await shotFrame(`ch${String(ch).padStart(2, '0')}-s${s + 1}.png`);
    }
    console.log(`✓ bölüm ${String(ch).padStart(2, '0')} (${n} sahne, p=${p})`);
  }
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

if (opt('--chapters')) {
  const list = opt('--chapters').split(',').map(Number);
  await captureChapters(list, Number(opt('--p', '0.62')));
}

if (flag('--ui')) {
  await ensureCinema();
  await setScene(0, 0, 0.62);
  await page.screenshot({ path: path.join(OUT, 'ui-cinema.png') });
  // Bölümler çekmecesi
  await page.evaluate(() => window.__app.openDrawer('sidebar'));
  await page.waitForTimeout(550);
  await page.screenshot({ path: path.join(OUT, 'ui-sidebar.png') });
  // Ansiklopedi sekmeleri (derinleşme KaTeX, quiz, sözlük, tarihçe, ayar kartı)
  await page.evaluate(() => { window.__app.closeDrawer(); window.__app.loadScene(5, 2, { autoplay: false, announce: false }); window.__app.pause({ save: false }); window.__app.seek(12); });
  await page.waitForTimeout(300);
  await page.evaluate(() => window.__app.openDrawer('ency', 'deep'));
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, 'ui-ency-deep.png') });
  await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="quiz"]').click(); });
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(OUT, 'ui-ency-quiz.png') });
  await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="glossary"]').click(); });
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(OUT, 'ui-ency-glossary.png') });
  await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="timeline"]').click(); });
  await page.waitForTimeout(1100);
  await page.screenshot({ path: path.join(OUT, 'ui-ency-timeline.png') });
  await page.evaluate(() => { document.querySelector('.ency-tab[data-tab="cheat"]').click(); });
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(OUT, 'ui-ency-cheat.png') });
  await page.evaluate(() => window.__app.closeDrawer());
  console.log('✓ ui-*.png');
}

if (flag('--labs') || flag('--all') || opt('--lab')) {
  await ensureCinema();
  const ids = opt('--lab') ? [opt('--lab')] : ['pid', 'rootlocus', 'bode', 'poleplace', 'observer', 'gimbal'];
  for (const id of ids) {
    await page.evaluate((lid) => window.__app.openLab(lid), id);
    await page.waitForTimeout(750);
    await page.screenshot({ path: path.join(OUT, `lab-${id}.png`) });
    console.log(`✓ lab-${id}.png`);
    await page.evaluate(() => window.__app.closeLab());
    await page.waitForTimeout(300);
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
  const metrics = {};
  const cases = [
    ['mobile', 390, 844], ['mobile-landscape', 844, 390], ['tablet', 768, 1024], ['desktop', 1440, 900],
  ];
  for (const [name, w, h] of cases) {
    await page.setViewportSize({ width: w, height: h });
    // kapağa dön
    await page.evaluate(() => window.__app.showCover());
    await page.waitForTimeout(650);
    await page.screenshot({ path: path.join(OUT, `dev-${name}-cover.png`) });
    const coverM = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, bodySw: document.body.scrollWidth }));
    // sinema: altyazılı sahne
    await page.evaluate(() => {
      const A = window.__app;
      A.startJourney(); A.pause({ save: false, pulse: false });
      A.loadScene(1, 2, { autoplay: false, announce: false });
      A.seek(A.state.duration * 0.42, { noSave: true });
      A.state.forceRender = true; A.state.dirty = true;
    });
    await page.waitForTimeout(650);
    await page.screenshot({ path: path.join(OUT, `dev-${name}-cinema.png`) });
    const cinemaM = await page.evaluate(() => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      return {
        sw: document.documentElement.scrollWidth, iw: window.innerWidth,
        frame: { top: Math.round(sf.top), bottom: Math.round(sf.bottom), left: Math.round(sf.left), right: Math.round(sf.right) },
        cap: { top: Math.round(cap.top), bottom: Math.round(cap.bottom), left: Math.round(cap.left), right: Math.round(cap.right) },
        overlap: Math.round(overlap * 10) / 10, vh: window.innerHeight,
        console: { sw: document.getElementById('console').scrollWidth, cw: document.getElementById('console').clientWidth },
      };
    });
    // çekmece
    await page.evaluate(() => window.__app.openDrawer('ency', 'deep'));
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT, `dev-${name}-ency.png`) });
    const encyM = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, bodySw: document.body.scrollWidth, body: document.getElementById('ency-body').scrollWidth, bodyC: document.getElementById('ency-body').clientWidth }));
    await page.evaluate(() => { window.__app.closeDrawer(); window.__app.openLab('pid'); });
    await page.waitForTimeout(650);
    await page.screenshot({ path: path.join(OUT, `dev-${name}-lab.png`) });
    const labM = await page.evaluate(() => { const m = document.getElementById('lab-main'); return { sw: document.documentElement.scrollWidth, iw: window.innerWidth, mainSw: m.scrollWidth, mainCw: m.clientWidth }; });
    metrics[name] = { viewport: [w, h], cover: coverM, cinema: cinemaM, ency: encyM, lab: labM };
    await page.evaluate(() => window.__app.closeLab());
    await page.waitForTimeout(200);
    console.log(`✓ cihaz ${name} ${w}×${h}: yatay taşma=${cinemaM.sw > cinemaM.iw + 1 || encyM.sw > encyM.iw + 1 || labM.sw > labM.iw + 1}, altyazı çakışması=${cinemaM.overlap}px`);
  }
  fs.writeFileSync(path.join(OUT, 'device-metrics.json'), JSON.stringify(metrics, null, 2), 'utf8');
  await page.setViewportSize({ width: 1600, height: 900 });
}

if (errors.length) {
  console.log('\n--- KONSOL HATALARI ---');
  const uniq = [...new Set(errors)];
  uniq.slice(0, 40).forEach((e) => console.log(e));
  fs.writeFileSync(path.join(OUT, 'console-errors.log'), uniq.join('\n'), 'utf8');
  console.log(`${uniq.length} benzersiz hata`);
  process.exitCode = 1;
} else {
  console.log('\nKonsol hatası yok.');
  try { fs.rmSync(path.join(OUT, 'console-errors.log'), { force: true }); } catch { /* */ }
}
await browser.close().catch(() => {});
if (server) {
  try { server.kill(); } catch { /* */ }
  if (process.platform === 'win32') {
    try { spawnSync('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' }); } catch { /* */ }
  }
}
