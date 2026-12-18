// Görsel QA: masaüstü, mobil ve tablet ekran görüntüleri + konsol hatası raporu
// Kullanım: npm run qa:shots   (APP_URL verilebilir; yoksa dist/ üzerinden preview başlatılır)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'docs', 'qa');
fs.mkdirSync(outDir, { recursive: true });
const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].find((p) => fs.existsSync(p));
if (!CHROME) {
  console.error('Chrome/Edge bulunamadı.');
  process.exit(2);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reachable = async (url) => {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(1200) });
    return r.ok;
  } catch {
    return false;
  }
};
let base = process.env.APP_URL || 'http://127.0.0.1:4173/';
let server = null;
if (!(await reachable(base))) {
  const port = 4189;
  const url = `http://127.0.0.1:${port}/`;
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/ yok. Önce `npm run build` çalıştırın.');
    process.exit(2);
  }
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort', '--bypass-lock'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 60 && !(await reachable(url)); i += 1) await sleep(250);
  if (!(await reachable(url))) {
    server.kill();
    console.error('Preview sunucusu başlatılamadı.');
    process.exit(2);
  }
  base = url;
  console.log(`(dist önizlemesi: ${base})`);
}

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const errors = [];
const shots = [];

async function makePage(viewport) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.evaluate(() => { try { localStorage.clear(); } catch {} });
  await page.evaluate(() => document.fonts.ready);
  return { ctx, page };
}
async function snap(page, name, opts = {}) {
  await page.waitForTimeout(opts.wait ?? 260);
  const file = path.join(outDir, `${name}.png`);
  await page.screenshot({ path: file, fullPage: Boolean(opts.fullPage) });
  shots.push(name);
  console.log('  ✓', `${name}.png`);
}
async function nav(page, hash, wait = 320) {
  await page.evaluate((h) => window.__app.navigate(h), hash);
  await page.waitForTimeout(wait);
}

// ---------------------------------------------------------------- masaüstü
{
  const { ctx, page } = await makePage({ width: 1440, height: 900 });
  await snap(page, 'cover', { wait: 600 });
  await snap(page, 'home-full', { fullPage: true, wait: 200 });

  for (const [idx, name] of [[0, 'ch00'], [1, 'ch01'], [3, 'ch03'], [5, 'ch05'], [6, 'ch06'], [7, 'ch07'], [8, 'ch08'], [9, 'ch09'], [10, 'ch10'], [11, 'ch11'], [12, 'ch12']]) {
    await nav(page, `#/bolum/${idx}`, 380);
    await snap(page, `chapter-${name}`);
    if (name === 'ch03') await snap(page, `chapter-${name}-full`, { fullPage: true, wait: 120 });
  }

  await nav(page, '#/lab');
  await snap(page, 'labs-hub');
  const labs = ['paket-yolculugu', 'kablo-secici', 'ikili-ip', 'switch-vlan', 'yol-bulucu', 'tcp-port', 'dhcp-dns', 'wifi-plan', 'acl-atolye', 'noc-panosu', 'terminal', 'vaka-dosyalari'];
  for (const id of labs) {
    await nav(page, `#/lab/${id}`, 380);
    await snap(page, `lab-${id}`);
  }

  await nav(page, '#/sozluk');
  await snap(page, 'glossary');
  await nav(page, '#/komutlar');
  await snap(page, 'commands');
  await nav(page, '#/kaynakca');
  await snap(page, 'sources');
  await nav(page, '#/sinav');
  await snap(page, 'exam-intro');
  await page.locator('[data-start]').click();
  await page.waitForTimeout(350);
  await snap(page, 'exam-run');
  await page.locator('[data-pick]').first().click();
  await page.waitForTimeout(120);
  await page.locator('[data-finish]').click();
  await page.waitForSelector('.modal-card');
  await page.locator('[data-modal-confirm]').click();
  await page.waitForTimeout(300);
  await page.locator('[data-review-toggle]').click();
  await page.waitForTimeout(150);
  await snap(page, 'exam-result');
  await ctx.close();
}

// ---------------------------------------------------------------- mobil
{
  const { ctx, page } = await makePage({ width: 390, height: 844 });
  await snap(page, 'mobile-home', { wait: 500 });
  await page.locator('[data-menu-btn]').click();
  await snap(page, 'mobile-menu', { wait: 380 });
  await page.locator('#side-close').click();
  await nav(page, '#/bolum/3');
  await snap(page, 'mobile-ch03');
  await page.evaluate(() => window.scrollTo({ top: 1150, behavior: 'auto' }));
  await snap(page, 'mobile-ch03-content', { wait: 150 });
  await nav(page, '#/lab/ikili-ip');
  await snap(page, 'mobile-lab-ip');
  await nav(page, '#/lab/paket-yolculugu');
  await snap(page, 'mobile-lab-paket');
  await nav(page, '#/lab/acl-atolye');
  await snap(page, 'mobile-lab-acl');
  await nav(page, '#/lab/terminal');
  await snap(page, 'mobile-lab-terminal');
  await nav(page, '#/sozluk');
  await snap(page, 'mobile-glossary');
  await nav(page, '#/sinav');
  await snap(page, 'mobile-exam');
  await page.locator('[data-start]').click();
  await page.waitForTimeout(300);
  await snap(page, 'mobile-exam-run');
  await ctx.close();
}

// ---------------------------------------------------------------- tablet
{
  const { ctx, page } = await makePage({ width: 768, height: 1024 });
  await snap(page, 'tablet-home', { wait: 450 });
  await nav(page, '#/bolum/3');
  await snap(page, 'tablet-ch03');
  await ctx.close();
}

await browser.close();
if (server) server.kill();
const errFile = path.join(outDir, 'console-errors.log');
if (errors.length) {
  fs.writeFileSync(errFile, errors.join('\n'), 'utf8');
  console.log(`\n⚠ ${errors.length} konsol hatası ${path.relative(root, errFile)} dosyasına yazıldı.`);
} else {
  try { fs.unlinkSync(errFile); } catch {}
  console.log('\n✓ Konsol hatası yok.');
}
console.log(`Toplam ${shots.length} ekran görüntüsü: docs/qa/`);
