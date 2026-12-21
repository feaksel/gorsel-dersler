// Uçtan uca smoke testleri — Sıfırdan Uyduya
// Çalıştırma: npm test   (üretim derlemesini alır, boş portta preview başlatır, iş bitince kapatır)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STORAGE_KEY = 'gorsel-dersler-uydu-v1';
const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].find((p) => fs.existsSync(p));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function freePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => { const port = srv.address().port; srv.close(() => resolve(port)); });
  });
}
const reachable = async (url) => { try { const r = await fetch(url, { signal: AbortSignal.timeout(1200) }); return r.ok; } catch { return false; } };

if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); process.exit(2); }
const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
console.log('Üretim derlemesi alınıyor…');
const build = spawnSync(process.execPath, [viteBin, 'build'], { cwd: root, stdio: 'ignore' });
if (build.status !== 0) { console.error('Derleme başarısız (npm run build).'); process.exit(2); }

const port = await freePort();
const base = `http://127.0.0.1:${port}/`;
const server = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
let serverKilled = false;
const killServer = () => {
  if (serverKilled) return; serverKilled = true;
  try { server.kill(); } catch { /* */ }
  if (process.platform === 'win32' && server.pid) { try { spawnSync('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' }); } catch { /* */ } }
};
process.on('exit', killServer);
for (let i = 0; i < 80 && !(await reachable(base)); i++) await sleep(200);
if (!(await reachable(base))) { killServer(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
console.log(`(dist önizlemesi: ${base})`);

let passed = 0, failed = 0;
const failures = [];
const ok = (cond, msg, detail = '') => {
  if (cond) { passed++; console.log(`  ✓ ${msg}`); }
  else { failed++; failures.push(msg + (detail ? ` — ${detail}` : '')); console.log(`  ✗ ${msg}${detail ? ` — ${detail}` : ''}`); }
};
const app = (page, fn, arg) => page.evaluate(fn, arg);

const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--disable-features=CalculateNativeWinOcclusion'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

try {
  await page.addInitScript(() => { try { if (!sessionStorage.getItem('__smoke_init')) { localStorage.clear(); sessionStorage.setItem('__smoke_init', '1'); } } catch { /* */ } });
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 25000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);

  // ---------------------------------------------------------------- 1. Veri & kapak
  console.log('\n1) Veri bütünlüğü ve kapak');
  const meta = await app(page, () => {
    const A = window.__app;
    const scenes = A.chapters.flatMap((c) => c.scenes);
    const manifestScenes = Object.keys(A.manifest.scenes || {}).filter((k) => /^ch\d+-s\d+$/.test(k));
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: manifestScenes.length,
      total: A.totalNarrationSeconds(), labsWithChapter: A.chapters.filter((c) => c.lab).length,
      quizEach: A.chapters.every((c) => Array.isArray(c.quiz) && c.quiz.length === 2),
      quizTotal: A.chapters.reduce((s, c) => s + c.quiz.length, 0),
      deepOk: A.chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 2000),
      coverOpen: A.state.coverOpen,
      encyTabs: document.querySelectorAll('.ency-tab').length,
      sheetTab: !!document.querySelector('.ency-tab[data-tab="sheet"]'),
      title: document.querySelector('.cover-title')?.innerText.replace(/\s+/g, ' ').trim(),
      metaChapters: document.getElementById('meta-chapters')?.textContent,
      metaScenes: document.getElementById('meta-scenes')?.textContent,
      storage: Object.keys(localStorage),
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 55, '55 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 55, 'Ses manifesti 55 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total > 2400 && meta.total < 3300, 'Toplam anlatım 40–55 dk aralığında (~46 dk)', `${meta.total.toFixed(1)} sn = ${(meta.total / 60).toFixed(1)} dk`);
  ok(meta.quizEach && meta.quizTotal === 26, '26 açıklamalı quiz sorusu (bölüm başına 2)', `${meta.quizTotal}`);
  ok(meta.deepOk, 'Her bölümde derinleşme içeriği var');
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  ok(/SIFIRDAN\s+UYDUYA/i.test(meta.title || ''), 'Kapak başlığı “SIFIRDAN UYDUYA”', meta.title);
  ok(meta.metaChapters === '13' && meta.metaScenes === '55', 'Kapak meta sayaçları 13 bölüm / 55 sahne');
  ok(meta.encyTabs === 5 && meta.sheetTab, 'Ansiklopedide 5 sekme (Föy dahil) var');

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(650);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing, title: window.__app.currentScene().title, aria: document.getElementById('cinema').getAttribute('aria-hidden') }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok(st.aria === 'false', 'Sinema sahnesi erişilebilir');
  ok(await page.locator('#stage-canvas').isVisible(), 'Sahne canvas’ı görünür');
  await page.locator('#btn-play').click();
  await page.waitForTimeout(220);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await page.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
  await page.keyboard.press('Space');
  await page.waitForTimeout(300);
  ok((await app(page, () => window.__app.state.playing)) === true, 'Boşluk tuşu oynatmayı başlatır');
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await page.waitForTimeout(150);

  // ---------------------------------------------------------------- 3. Sahne gezinme
  console.log('\n3) Sahne gezinme (düğmeler ve klavye)');
  await page.locator('#btn-next').click(); await page.waitForTimeout(320);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Sonraki sahne düğmesi: sahne 2');
  await page.locator('#btn-prev').click(); await page.waitForTimeout(320);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Önceki sahne düğmesi: sahne 1');
  await page.keyboard.press('Shift+ArrowRight'); await page.waitForTimeout(320);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Shift+→ sonraki sahne');
  await page.keyboard.press('Shift+ArrowLeft'); await page.waitForTimeout(320);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Shift+← önceki sahne');
  await page.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
  await page.keyboard.press('KeyN'); await page.waitForTimeout(320);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'N kısayolu sonraki sahneye geçer');
  await page.keyboard.press('Shift+ArrowLeft'); await page.waitForTimeout(300);

  // ---------------------------------------------------------------- 4. Zaman çizelgesi
  console.log('\n4) Zaman çizelgesi tıklama');
  const seg = await page.locator('.tl-seg[data-scene="2"]').boundingBox();
  if (seg) {
    await page.mouse.click(seg.x + seg.width * 0.5, seg.y + seg.height / 2);
    await page.waitForTimeout(600);
    const tl = await app(page, () => ({ sc: window.__app.state.sceneIndex, time: window.__app.state.time, dur: window.__app.state.duration }));
    ok(tl.sc === 2, 'Zaman çizelgesinde 3. segmente tıklama sahne 3’e atlar', JSON.stringify(tl));
    ok(tl.time > tl.dur * 0.35 && tl.time < tl.dur * 0.7, 'Tıklanan noktaya yakın zamana konumlanır', `${tl.time.toFixed(1)} / ${tl.dur.toFixed(1)}`);
  } else ok(false, 'Zaman çizelgesi segmenti bulunamadı');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(300);

  // ---------------------------------------------------------------- 5. Konsol & kısayollar
  console.log('\n5) Hız, altyazı, ses ve klavye kısayolları');
  const before = await app(page, () => ({ speed: window.__app.state.speed, cc: window.__app.state.cc, muted: window.__app.state.muted }));
  await page.locator('#btn-speed').click(); await page.waitForTimeout(130);
  const sp2 = await app(page, () => window.__app.state.speed);
  ok(sp2 !== before.speed, 'Hız düğmesi oynatma hızını değiştirir', `${before.speed}× → ${sp2}×`);
  await page.locator('#btn-speed').focus();
  await page.keyboard.press('Space'); await page.waitForTimeout(180);
  ok((await app(page, () => window.__app.state.speed)) !== sp2, 'Odaklı düğmede Space düğmeyi etkinleştirir (hız değişir)');
  ok((await app(page, () => window.__app.state.playing)) === false, 'Odaklı düğmede Space global oynatmayı tetiklemez');
  await page.locator('#btn-cc').click(); await page.waitForTimeout(120);
  ok((await app(page, () => window.__app.state.cc)) !== before.cc, 'CC düğmesi altyazıyı açar/kapatır');
  await page.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
  await page.keyboard.press('KeyC'); await page.waitForTimeout(120);
  ok((await app(page, () => window.__app.state.cc)) === before.cc, 'C kısayolu altyazıyı geri açar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(120);
  ok((await app(page, () => window.__app.state.muted)) !== before.muted, 'M kısayolu sesi kısar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(120);
  ok((await app(page, () => window.__app.state.muted)) === before.muted, 'M kısayolu sesi geri açar');
  await page.keyboard.press('KeyS'); await page.waitForTimeout(120);
  ok((await app(page, () => window.__app.state.speed)) !== sp2, 'S kısayolu hızı döndürür');
  for (let i = 0; i < 6; i++) { if ((await app(page, () => window.__app.state.speed)) === 1) break; await page.keyboard.press('KeyS'); await page.waitForTimeout(80); }
  // Altyazı kelime vurgusu (40% ve 55%)
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.4, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(400);
  const cap1 = await app(page, () => ({ children: document.querySelectorAll('#captions span').length, text: (document.querySelector('#captions')?.textContent || '').trim().slice(0, 60), visible: !document.querySelector('#captions')?.classList.contains('off'), cur: document.querySelectorAll('#captions .w.cur').length, done: document.querySelectorAll('#captions .w.done').length }));
  ok(cap1.children > 0 && cap1.text.length > 0, 'Altyazı kelimeleri sahne metniyle dolu', cap1.text);
  ok(cap1.visible, 'Altyazı katmanı açık');
  ok(cap1.cur >= 1, 'Altyazıda o an okunan kelime vurgulanır (karaoke .cur)');
  await app(page, () => { const A = window.__app; A.seek(A.state.duration * 0.62, { noSave: true }); });
  await page.waitForTimeout(300);
  const cap2 = await app(page, () => ({ done: document.querySelectorAll('#captions .w.done').length, cur: document.querySelectorAll('#captions .w.cur').length }));
  ok(cap2.done >= cap1.done && cap2.done + cap2.cur > 0, 'Altyazı ilerledikçe kelimeler .done olarak işaretlenir', `${cap1.done} → ${cap2.done}`);
  // Çekmece & lab kısayolları
  await page.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
  await page.keyboard.press('KeyB'); await page.waitForTimeout(350);
  ok(await page.locator('#sidebar').evaluate((el) => el.classList.contains('open')), 'B kısayolu Bölümler çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(230);
  await page.keyboard.press('KeyD'); await page.waitForTimeout(420);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'D kısayolu Derinleşme çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(230);
  await page.keyboard.press('KeyL'); await page.waitForTimeout(500);
  ok(await app(page, () => document.body.classList.contains('lab-open')), 'L kısayolu laboratuvarı açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(280);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Esc laboratuvarı kapatır');

  // ---------------------------------------------------------------- 6. Ansiklopedi
  console.log('\n6) Ansiklopedi: derinleşme, test, sözlük, föy, tarihçe');
  await app(page, () => { const A = window.__app; A.loadScene(5, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click(); await page.waitForTimeout(550);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .katex').count()) > 0, 'KaTeX formülleri derinleşme notlarında işlenir');
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir');
  await page.locator('.ency-tab[data-tab="quiz"]').click(); await page.waitForTimeout(320);
  const quizInfo = await app(page, () => { const ch = window.__app.currentChapter(); return { n: document.querySelectorAll('.quiz-q').length, answers: ch.quiz.map((q) => q.answer) }; });
  ok(quizInfo.n === 2, 'Mini test 2 soru gösterir', `${quizInfo.n} soru`);
  if (await page.locator('.quiz-reset').count()) { await page.locator('.quiz-reset').click(); await page.waitForTimeout(250); }
  for (let qi = 0; qi < quizInfo.answers.length; qi++) { await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click(); await page.waitForTimeout(250); }
  const quizAfter = await page.locator('.quiz-score').innerText().catch(() => '');
  ok(/2\s*\/\s*2/.test(quizAfter), 'Doğru cevaplar sonrası skor 2 / 2', quizAfter.replace(/\s+/g, ' '));
  ok((await page.locator('.quiz-exp').count()) === 2, 'Her soruda açıklama görünür');
  ok((await page.locator('.quiz-opt.correct').count()) === 2, 'Doğru seçenekler işaretlenir');
  const savedQuiz = await app(page, (key) => { const p = JSON.parse(localStorage.getItem(key) || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; }, STORAGE_KEY);
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları gorsel-dersler-uydu-v1 anahtarına kaydedilir');
  await page.locator('.ency-tab[data-tab="glossary"]').click(); await page.waitForTimeout(320);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 150, 'Sözlük 150+ terim listeler', `${gAll} terim`);
  ok((await page.locator('#gloss-list .gloss-cat').count()) > 0, 'Sözlük terimlerinde kategori etiketi görünür');
  await page.locator('#gloss-input').fill('Kepler'); await page.waitForTimeout(250);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması listeyi daraltır', `Kepler → ${gSearch} sonuç`);
  await page.locator('.ency-tab[data-tab="sheet"]').click(); await page.waitForTimeout(450);
  const sheet = await app(page, () => ({ title: document.getElementById('ency-title')?.textContent || '', tables: document.querySelectorAll('#ency-body table').length, katex: document.querySelectorAll('#ency-body .katex').length, rows: document.querySelectorAll('#ency-body table tr').length }));
  ok(sheet.title.includes('Föy') && sheet.tables >= 3, 'Föy sekmesi yörünge/bant/modülasyon tablolarını gösterir', JSON.stringify(sheet));
  ok(sheet.katex > 0 && sheet.rows > 20, 'Föy formülleri KaTeX ile işlenir');
  await page.locator('.ency-tab[data-tab="timeline"]').click(); await page.waitForTimeout(550);
  const tlItems = await page.locator('#ency-body .tl-item').count();
  ok(tlItems === 16, 'Tarihçe 16 duraklı zaman tünelini listeler', `${tlItems} durak`);
  ok((await page.locator('#ency-body .tl-item img').count()) >= 10, 'Tarihçe gerçek fotoğrafları yüklenir');
  const tlLayout = await page.evaluate(() => {
    const item = document.querySelector('#ency-body .tl-item');
    if (!item) return null;
    const fig = item.querySelector('.tl-figure').getBoundingClientRect();
    const txt = item.querySelector(':scope > div:last-child').getBoundingClientRect();
    const body = document.getElementById('ency-body').getBoundingClientRect();
    return { overlap: fig.right - txt.left, inside: txt.right <= body.right + 1 && fig.left >= body.left - 1 };
  });
  ok(tlLayout && tlLayout.overlap <= 0 && tlLayout.inside, 'Tarihçe görseli metin sütununa taşmaz', JSON.stringify(tlLayout));
  await page.keyboard.press('Escape'); await page.waitForTimeout(250);
  ok(!(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open'))), 'Escape çekmeceyi kapatır');

  // ---------------------------------------------------------------- 7. Bölümler
  console.log('\n7) Bölümler çekmecesi (13 bölüm)');
  await page.locator('#btn-chapters').click(); await page.waitForTimeout(350);
  ok((await page.locator('#sidebar .ch-card').count()) === 13, 'Kenar çubuğu 13 bölüm kartı gösterir');
  await page.locator('#sidebar .ch-card[data-chapter="4"]').click(); await page.waitForTimeout(500);
  const ch4 = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer, playing: window.__app.state.playing }));
  ok(ch4.ch === 4 && ch4.sc === 0 && ch4.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch4));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  ok((await app(page, () => window.__app.currentChapter().number)) === '04', 'Aktif bölüm 04 oldu');

  // ---------------------------------------------------------------- 8. 6 Laboratuvar
  console.log('\n8) Altı interaktif laboratuvar');
  const labIds = ['orbit', 'pass', 'linkbudget', 'doppler', 'cubesat', 'gnss'];
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(500);
    const info = await app(page, () => {
      const ov = document.getElementById('lab-overlay');
      const cv = document.getElementById('lab-canvas');
      const main = document.getElementById('lab-main');
      return {
        open: document.body.classList.contains('lab-open') && ov.getAttribute('aria-hidden') === 'false',
        canvas: !!cv && cv.width > 300, controls: main ? main.querySelectorAll('input, button, select').length : 0,
        title: document.getElementById('lab-top-title')?.textContent || '',
        navActive: document.querySelector('.lab-tab.active')?.dataset.lab || '',
        data: cv ? cv.toDataURL('image/png').length : 0,
      };
    });
    ok(info.open && info.canvas && info.controls > 2, `Lab "${id}" açılır, canvas ve kontroller hazır`, `${info.controls} kontrol, ${info.data} bayt PNG`);
    ok(info.navActive === id, `Lab "${id}" gezinmede aktif`, info.navActive);
    const interacted = await app(page, () => {
      const main = document.getElementById('lab-main');
      let n = 0;
      const ranges = [...main.querySelectorAll('input[type="range"]')];
      for (const range of ranges.slice(0, 2)) {
        const min = Number(range.min || 0), max = Number(range.max || 100), cur = Number(range.value);
        range.value = String(Math.abs(max - cur) > Math.abs(cur - min) ? max : min);
        range.dispatchEvent(new Event('input', { bubbles: true }));
        range.dispatchEvent(new Event('change', { bubbles: true })); n++;
      }
      const seg = [...main.querySelectorAll('.seg button, main .btn')].find((b) => !b.classList.contains('active') && !b.disabled && !b.classList.contains('lab-reset'));
      if (seg) { seg.click(); n++; }
      return n;
    });
    await page.waitForTimeout(380);
    ok(interacted >= 2, `Lab "${id}" kontrolleri etkileşime yanıt verir`, `${interacted} etkileşim`);
    await app(page, () => window.__app.closeLab()); await page.waitForTimeout(220);
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }
  // Lab'a özgü doğrulamalar
  await app(page, () => window.__app.openLab('orbit')); await page.waitForTimeout(450);
  const orbDef = await app(page, () => ({ p: document.querySelector('[data-ro="ro-period"]')?.textContent || '', v: document.querySelector('[data-ro="ro-vp"]')?.textContent || '' }));
  ok(/92,4/.test(orbDef.p) && /7,67/.test(orbDef.v), 'Yörünge labı: 400 km’de T=92,4 dk ve v_p=7,67 km/s', JSON.stringify(orbDef));
  await page.evaluate(() => { document.querySelector('#seg-preset button[data-v="geo"]').click(); });
  await page.waitForTimeout(350);
  const orbGeo = await app(page, () => ({ c: document.querySelector('[data-ro="ro-class"]')?.textContent || '', p: document.querySelector('[data-ro="ro-period"]')?.textContent || '', v: document.querySelector('[data-ro="ro-vp"]')?.textContent || '' }));
  ok(/GEO/.test(orbGeo.c) && /23 sa 56/.test(orbGeo.p) && /3,07/.test(orbGeo.v), 'Yörünge labı GEO ön ayarı: 23 sa 56 dk, 3,07 km/s', JSON.stringify(orbGeo));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  await app(page, () => window.__app.openLab('linkbudget')); await page.waitForTimeout(450);
  const lbDef = await app(page, () => ({ fspl: document.querySelector('[data-ro="ro-fspl"]')?.textContent || '', cn0: document.querySelector('[data-ro="ro-cn0c"]')?.textContent || '', rb: document.querySelector('[data-ro="ro-rb"]')?.textContent || '' }));
  ok(/170,9/.test(lbDef.fspl) && /75,7/.test(lbDef.cn0) && /15,00 Mbit/.test(lbDef.rb), 'Link bütçesi labı: FSPL 170,9 dB, C/N₀ 75,7 dB-Hz, R_b 15 Mbit/s', JSON.stringify(lbDef));
  await page.evaluate(() => { const el = document.getElementById('r-rain'); el.value = '25'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(350);
  const lbRain = await app(page, () => ({ rain: document.querySelector('[data-ro="ro-rain"]')?.textContent || '', margin: document.querySelector('[data-ro="ro-margin"]')?.textContent || '' }));
  ok(/5,0/.test(lbRain.rain) && /−|[-−]/.test(lbRain.margin), 'Link labı: 25 mm/sa yağmurda ~5 dB kayıp ve negatif marj', JSON.stringify(lbRain));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  await app(page, () => window.__app.openLab('doppler')); await page.waitForTimeout(450);
  const dopDef = await app(page, () => ({ max: document.querySelector('[data-ro="ro-max"]')?.textContent || '', corr: document.getElementById('t-corr')?.getAttribute('aria-checked') }));
  ok(/kHz/.test(dopDef.max) && dopDef.corr === 'true', 'Doppler labı: UHF tepe kayma kHz ve ön-düzeltme açık', JSON.stringify(dopDef));
  await page.locator('#t-corr').click(); await page.waitForTimeout(220);
  ok((await page.locator('#t-corr').getAttribute('aria-checked')) === 'false', 'Doppler labı: CFO ön-düzeltmesi kapatılabilir');
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  await app(page, () => window.__app.openLab('cubesat')); await page.waitForTimeout(450);
  const csDef = await app(page, () => ({ status: document.querySelector('[data-ro="ro-status"]')?.textContent || '', psa: document.querySelector('[data-ro="ro-psa"]')?.textContent || '' }));
  ok(/YEŞİL/.test(csDef.status) && /17,9/.test(csDef.psa), 'CubeSat güç labı: 3U varsayılanı yeşil denge ve ~17,96 W', JSON.stringify(csDef));
  await page.evaluate(() => { const b = document.getElementById('r-bat'); b.value = '2'; b.dispatchEvent(new Event('input', { bubbles: true })); const d = document.getElementById('r-dod'); d.value = '20'; d.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(350);
  const csLow = await app(page, () => document.querySelector('[data-ro="ro-status"]')?.textContent || '');
  ok(/TURUNCU|KIRMIZI/.test(csLow), 'CubeSat labı: küçük batarya/DoD ile denge uyarısı verir', csLow);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  await app(page, () => window.__app.openLab('gnss')); await page.waitForTimeout(450);
  const gnDef = await app(page, () => ({ gdop: document.querySelector('[data-ro="ro-gdop"]')?.textContent || '', hdop: document.querySelector('[data-ro="ro-hdop"]')?.textContent || '' }));
  ok(/2,6/.test(gnDef.gdop), 'GNSS labı: iyi geometri GDOP ≈ 2,62', JSON.stringify(gnDef));
  await page.evaluate(() => { document.querySelector('#seg-geom button[data-v="bad"]').click(); });
  await page.waitForTimeout(380);
  const gnBad = await app(page, () => document.querySelector('[data-ro="ro-gdop"]')?.textContent || '');
  const badVal = parseFloat(badNum(gnBad));
  function badNum(s) { return s.replace('.', '').replace(',', '.'); }
  ok(badVal > 20, 'GNSS labı: kötü geometride GDOP 20’nin üzerine çıkar', gnBad);
  await page.evaluate(() => { window.__app.closeLab(); });
  await page.waitForTimeout(200);
  // Laboratuvar gezinme ve "İlgili bölümü aç"
  await app(page, () => window.__app.openLab('orbit')); await page.waitForTimeout(400);
  await page.locator('.lab-tab[data-lab="gnss"]').click(); await page.waitForTimeout(450);
  ok((await page.locator('.lab-tab.active').getAttribute('data-lab')) === 'gnss', 'Lab gezinme çubuğuyla GNSS laboratuvarına geçilir');
  ok((await page.locator('.lab-tab').count()) === 6, 'Laboratuvar gezinmesinde 6 lab listelenir');
  ok((await page.locator('#lab-top-title').innerText()).includes('GNSS'), 'Lab başlığı güncellenir');
  await page.locator('#lab-open-chapter').click(); await page.waitForTimeout(650);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 10 && st.sc === 0, '“İlgili bölümü aç” GNSS labından Bölüm 10’u açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await app(page, () => window.__app.openLab('orbit')); await page.waitForTimeout(350);
  await page.locator('#lab-close').click(); await page.waitForTimeout(250);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Kapat düğmesi laboratuvarı kapatır');

  // ---------------------------------------------------------------- 9. Bölüm sonu kartı
  console.log('\n9) Bölüm sonu kartı ve sonraki bölüm');
  await app(page, () => { const A = window.__app; A.goToChapter(0, { autoplay: false, announce: false }); A.loadScene(0, 2, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(450);
  ok(await page.locator('#end-card').evaluate((el) => el.classList.contains('show')), 'Bölüm bitince kapanış kartı açılır');
  ok((await page.locator('#end-card .end-title').innerText()).includes('Sıradaki durak'), 'Kart sıradaki bölümü duyurur');
  await page.locator('#end-card [data-end-action="next"]').click(); await page.waitForTimeout(650);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended, playing: window.__app.state.playing }));
  ok(st.ch === 1 && st.sc === 0 && !st.ended, '"Sonraki Bölüm" düğmesi 01. bölümü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  ok(!(await page.locator('#end-card').evaluate((el) => el.classList.contains('show'))), 'Bölüm geçişinde kapanış kartı gizlenir');

  // ---------------------------------------------------------------- 10. Final kartı & devam
  console.log('\n10) Final kartı ve yenilemede devam');
  await app(page, () => { const A = window.__app; A.loadScene(12, 3, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(450);
  const endTxt = (await page.locator('#end-card').innerText()).replace(/\s+/g, ' ');
  ok(endTxt.includes('YOLCULUK TAMAMLANDI'), 'Son bölüm sonunda "Yolculuk Tamamlandı" kartı görünür');
  ok(endTxt.includes('Sıfırdan Uyduya'), 'Final kartı dersin kapanış başlığını taşır');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1, 'Final kartında yeniden başlat düğmesi var');
  await page.locator('#end-card [data-end-action="cover"]').click(); await page.waitForTimeout(500);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');
  await app(page, () => window.__app.startJourney()); await page.waitForTimeout(500);
  await app(page, () => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); A.seek(7, {}); });
  await page.waitForTimeout(300);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.waitForTimeout(400);
  const resumed = await app(page, () => ({ visible: !document.getElementById('cover-resume')?.hidden, text: document.getElementById('cover-resume-text')?.textContent || '' }));
  ok(resumed.visible, 'Yenileme sonrası "Kaldığın yerden devam et" görünür', resumed.text);
  if (resumed.visible) {
    await page.locator('#cover-resume').click(); await page.waitForTimeout(600);
    const r2 = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex }));
    ok(!r2.cover && r2.ch === 3 && r2.sc === 1, 'Devam et: kaldığı bölüm/sahneye döner', JSON.stringify(r2));
    await app(page, () => window.__app.pause({ save: false, pulse: false }));
  }

  // ---------------------------------------------------------------- 11. Mobil / tablet
  console.log('\n11) Mobil ve tablet taşma + altyazı yerleşimi');
  for (const [label, w, h] of [['Mobil dikey (390×844)', 390, 844], ['Mobil yatay (844×390)', 844, 390], ['Tablet dikey (768×1024)', 768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    await app(page, () => {
      const A = window.__app;
      A.loadScene(2, 1, { autoplay: false, announce: false });
      A.pause({ save: false, pulse: false });
      A.seek(A.state.duration * 0.55, { noSave: true });
      A.state.forceRender = true; A.state.dirty = true;
    });
    await page.waitForTimeout(320);
    const geom = await app(page, () => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      const overflow = document.documentElement.scrollWidth - window.innerWidth;
      return { overlap, overflow, capTop: cap.top, sfBottom: sf.bottom, capBottom: cap.bottom, vh: window.innerHeight, captionVisible: !!document.querySelector('#captions .chunk.active') };
    });
    ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1 && geom.capBottom <= geom.vh + 1, `${label}: altyazı videonun üstüne binmez`, JSON.stringify(geom));
    ok(geom.overflow <= 1, `${label}: yatay taşma yok`, `overflow=${geom.overflow}`);
    ok(geom.captionVisible, `${label}: aktif altyazı parçası görünür`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await app(page, () => window.__app.openLab('gnss')); await page.waitForTimeout(550);
  const mobLab = await app(page, () => {
    const main = document.getElementById('lab-main');
    return { open: document.body.classList.contains('lab-open'), hOverflow: main.scrollWidth - main.clientWidth, docOverflow: document.documentElement.scrollWidth - window.innerWidth, controls: main.querySelectorAll('input, button').length };
  });
  ok(mobLab.open && mobLab.hOverflow <= 2 && mobLab.docOverflow <= 1, 'Mobil lab düzeni tek sütuna iner, yatay taşma yok', JSON.stringify(mobLab));
  await app(page, () => window.__app.closeLab());
  await page.setViewportSize({ width: 1440, height: 900 });

  // ---------------------------------------------------------------- 12. Konsol hataları
  console.log('\n12) Konsol / sayfa hataları');
  const uniqErr = [...new Set(errors)];
  ok(uniqErr.length === 0, 'Test boyunca konsol veya sayfa hatası yok', uniqErr.slice(0, 3).join(' | '));
} catch (err) {
  failed++;
  failures.push(`Beklenmeyen hata: ${err && err.stack ? err.stack : err}`);
  console.error('\nBeklenmeyen test hatası:', err);
} finally {
  await browser.close().catch(() => {});
  killServer();
}

console.log(`\n${'─'.repeat(52)}`);
console.log(`Smoke testleri: ${passed} geçti, ${failed} başarısız`);
if (failed) {
  console.log('Başarısızlar:');
  failures.forEach((f) => console.log('  - ' + f));
  process.exit(1);
}
process.exit(0);
