// Mobil (390×844) ve tablet (768×1024) görsel QA: kapak, sinema, çekmeceler ve 6 laboratuvar.
// Sabit port kullanmaz: boş port bulur, vite preview başlatır, iş bitince süreci kapatır.
// Kullanım: node scripts/qa-devices.mjs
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
const reachable = async (url) => {
  try { const r = await fetch(url, { signal: AbortSignal.timeout(1200) }); return r.ok; } catch { return false; }
};

let server = null;
let URL = process.env.APP_URL || null;
if (!URL) {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/index.html yok. Önce `npm run build` çalıştırın.');
    process.exit(2);
  }
  const port = await freePort();
  URL = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(URL)); i++) await sleep(250);
  if (!(await reachable(URL))) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
  console.log(`(QA cihaz: dist önizlemesi ${URL})`);
}
if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); if (server) server.kill(); process.exit(2); }

const DEVICES = [
  { key: 'mobil', w: 390, h: 844 },
  { key: 'tablet', w: 768, h: 1024 },
];
const LABS = ['stackup', 'impedance', 'returnpath', 'pdn', 'drc', 'bringup'];
let failures = 0;
const check = (ok, msg) => { console.log(`${ok ? '  ✓' : '  ✗'} ${msg}`); if (!ok) failures++; };

let browser;
try {
  browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--disable-features=CalculateNativeWinOcclusion', '--hide-scrollbars'] });
  for (const dev of DEVICES) {
    console.log(`\n${dev.key} ${dev.w}×${dev.h}`);
    const ctx = await browser.newContext({ viewport: { width: dev.w, height: dev.h }, deviceScaleFactor: 1, isMobile: dev.key === 'mobil', hasTouch: true });
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
    page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));
    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
    await page.evaluate(async () => { await document.fonts.ready; if (window.__app.imagesReady) await window.__app.imagesReady; });
    await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
    await page.waitForTimeout(500);

    // 1) Kapak
    const cov = await page.evaluate(() => {
      const t = document.querySelector('#cover .cover-title')?.getBoundingClientRect();
      const btn = [...document.querySelectorAll('#cover button')].map((b) => b.getBoundingClientRect());
      return {
        over: document.documentElement.scrollWidth - window.innerWidth,
        titleOk: !!t && t.left >= -1 && t.right <= window.innerWidth + 1,
        btnOk: btn.length > 0 && btn.every((r) => r.left >= -1 && r.right <= window.innerWidth + 1),
      };
    });
    check(cov.over <= 1, `${dev.key}: kapak yatay taşma yok (${cov.over}px)`);
    check(cov.titleOk, `${dev.key}: kapak başlığı görünüm içinde`);
    check(cov.btnOk, `${dev.key}: kapak düğmeleri görünüm içinde`);
    await page.screenshot({ path: path.join(OUT, `${dev.key}-cover.png`) });

    // 2) Sinema (bölüm 05, sahne 2, %62)
    await page.evaluate(() => {
      const A = window.__app;
      A.startJourney();
      setTimeout(() => {}, 0);
    });
    await page.waitForTimeout(500);
    await page.evaluate(() => {
      const A = window.__app;
      A.pause({ save: false, pulse: false });
      A.loadScene(5, 1, { autoplay: false, announce: false });
      A.pause({ save: false, pulse: false });
      A.seek(A.state.duration * 0.62, { noSave: true });
      A.state.forceRender = true; A.state.dirty = true;
    });
    await page.waitForTimeout(700);
    const cin = await page.evaluate(() => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = cap.top < sf.bottom - 2 && cap.bottom > sf.top + 2;
      const vc = [...document.querySelectorAll('.video-controls, #video-controls, .transport, .player-bar')].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0);
      return { over: document.documentElement.scrollWidth - window.innerWidth, overlap, capIn: cap.left >= -1 && cap.right <= window.innerWidth + 1, vcIn: vc.every((r) => r.left >= -1 && r.right <= window.innerWidth + 1) };
    });
    check(cin.over <= 1, `${dev.key}: sinema yatay taşma yok (${cin.over}px)`);
    check(!cin.overlap, `${dev.key}: altyazı sahne çerçevesine binmiyor`);
    check(cin.capIn, `${dev.key}: altyazı görünüm içinde`);
    await page.screenshot({ path: path.join(OUT, `${dev.key}-cinema.png`) });

    // 3) Bölümler çekmecesi
    await page.evaluate(() => window.__app.openDrawer('sidebar'));
    await page.waitForTimeout(600);
    const side = await page.evaluate(() => {
      const d = document.querySelector('.drawer.open, .drawer[data-open="true"], #drawer-sidebar, .sidebar-drawer, aside.drawer');
      const r = (d || document.querySelector('#app') || document.body).getBoundingClientRect();
      return { over: document.documentElement.scrollWidth - window.innerWidth, left: r.left, right: r.right, w: r.width };
    });
    check(side.over <= 1, `${dev.key}: bölümler çekmecesi taşmıyor`);
    await page.screenshot({ path: path.join(OUT, `${dev.key}-sidebar.png`) });
    await page.evaluate(() => window.__app.closeDrawer());
    await page.waitForTimeout(400);

    // 4) Ansiklopedi (derinleşme)
    await page.evaluate(() => window.__app.openDrawer('ency', 'deep'));
    await page.waitForTimeout(900);
    const ency = await page.evaluate(() => ({ over: document.documentElement.scrollWidth - window.innerWidth }));
    check(ency.over <= 1, `${dev.key}: ansiklopedi çekmecesi taşmıyor`);
    await page.screenshot({ path: path.join(OUT, `${dev.key}-ency.png`) });
    await page.evaluate(() => window.__app.closeDrawer());
    await page.waitForTimeout(400);

    // 5) Laboratuvarlar
    for (const id of LABS) {
      await page.evaluate((id) => window.__app.openLab(id), id);
      await page.waitForTimeout(850);
      const lab = await page.evaluate(() => {
        const c = document.querySelector('#lab-root canvas, .lab-stage canvas');
        const r = c ? c.getBoundingClientRect() : null;
        const stageEl = document.querySelector('.lab-stage');
        const stage = stageEl?.getBoundingClientRect();
        const hint = document.querySelector('.lab-swipe');
        return {
          over: document.documentElement.scrollWidth - window.innerWidth,
          stageOk: !!stage && stage.left >= -1 && stage.right <= window.innerWidth + 1,
          cw: r ? Math.round(r.width) : 0,
          ch: r ? Math.round(r.height) : 0,
          scrollable: !!stageEl && stageEl.scrollWidth > stageEl.clientWidth + 100,
          hint: !!hint && getComputedStyle(hint).display !== 'none',
        };
      });
      check(lab.over <= 1, `${dev.key}/${id}: yatay taşma yok (${lab.over}px)`);
      check(lab.stageOk, `${dev.key}/${id}: lab sahnesi görünüm içinde`);
      check(lab.cw >= 900 && lab.ch >= 350, `${dev.key}/${id}: tuval mobil/tablet için okunaklı boyutta (${lab.cw}×${lab.ch})`);
      check(lab.scrollable, `${dev.key}/${id}: lab tuvali yatay kaydırılabilir`);
      check(lab.hint, `${dev.key}/${id}: yatay kaydırma ipucu görünür`);
      const labOverAfter = await page.evaluate(() => {
        const s = document.querySelector('.lab-stage');
        s.scrollLeft = 99999;
        const o = document.documentElement.scrollWidth - window.innerWidth;
        s.scrollLeft = 0;
        return o;
      });
      check(labOverAfter <= 1, `${dev.key}/${id}: lab kaydırma sayfayı taşırmıyor`);
      await page.screenshot({ path: path.join(OUT, `${dev.key}-lab-${id}.png`) });
      await page.evaluate(() => window.__app.closeLab());
      await page.waitForTimeout(350);
    }

    check(errors.length === 0, `${dev.key}: konsol/sayfa hatası yok (${errors.length})`);
    if (errors.length) console.log(errors.slice(0, 5).join('\n'));
    await ctx.close();
  }
} finally {
  if (browser) await browser.close().catch(() => {});
  if (server) server.kill();
}
console.log(`\nCihaz QA: ${failures === 0 ? 'tüm kontroller geçti' : failures + ' başarısız'}`);
process.exitCode = failures ? 1 : 0;
