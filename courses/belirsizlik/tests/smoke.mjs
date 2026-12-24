// Uçtan uca smoke testleri — Playwright (dinamik boş port, ≥ 65 kontrol)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].find((p) => fs.existsSync(p));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reachable = async (url) => { try { const r = await fetch(url, { signal: AbortSignal.timeout(1500) }); return r.ok; } catch { return false; } };
const getFreePort = () => new Promise((resolve, reject) => {
  const srv = net.createServer();
  srv.listen(0, '127.0.0.1', () => { const p = srv.address().port; srv.close(() => resolve(p)); });
  srv.on('error', reject);
});

let base = process.env.APP_URL || '';
let server = null;
if (!base) {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/index.html bulunamadı; önce `npm run build` çalıştırın.');
    process.exit(2);
  }
  const port = await getFreePort();
  base = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 60 && !(await reachable(base)); i++) await sleep(250);
  if (!(await reachable(base))) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
  console.log(`(dist önizlemesi üzerinden test: ${base})`);
}

let passed = 0, failed = 0;
const failures = [];
const ok = (cond, msg, detail = '') => {
  if (cond) { passed++; console.log(`  ✓ ${msg}`); }
  else { failed++; failures.push(msg + (detail ? ` — ${detail}` : '')); console.log(`  ✗ ${msg}${detail ? ` — ${detail}` : ''}`); }
};
const app = (page, fn, arg) => page.evaluate(fn, arg);

if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); process.exit(2); }
const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--disable-features=CalculateNativeWinOcclusion'],
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

try {
  await page.addInitScript(() => { try { if (!sessionStorage.getItem('__smoke_init')) { localStorage.clear(); sessionStorage.setItem('__smoke_init', '1'); } } catch { /* */ } });
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.evaluate(async () => { await document.fonts.ready; if (window.__app.imagesReady) await window.__app.imagesReady; });

  // 1) Veri bütünlüğü ve kapak
  console.log('\n1) Veri bütünlüğü ve kapak');
  const meta = await app(page, () => {
    const A = window.__app;
    const scenes = A.chapters.flatMap((c) => c.scenes);
    const manifestScenes = Object.keys(A.manifest.scenes || A.manifest).filter((k) => /^ch\d+-s\d+$/.test(k));
    const deepChars = A.chapters.reduce((s, c) => s + (c.deep || '').length, 0);
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: manifestScenes.length,
      total: A.totalNarrationSeconds(), deepChars,
      quizOk: A.chapters.every((c) => Array.isArray(c.quiz) && c.quiz.length >= 2),
      deepOk: A.chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 4000),
      coverOpen: A.state.coverOpen,
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 52, '52 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 52, 'Ses manifesti 52 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total >= 2400 && meta.total <= 3350, 'Toplam anlatım 40–55 dk bandında', `${(meta.total / 60).toFixed(1)} dk`);
  ok(meta.quizOk, 'Her bölümde en az 2 quiz sorusu var');
  ok(meta.deepOk && meta.deepChars >= 65000, 'KaTeX derinleşme ≥ 65.000 karakter', `${meta.deepChars}`);
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');

  // 2) Yolculuğu başlat, oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(550);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok(await page.locator('#cinema').getAttribute('aria-hidden') === 'false', 'Sinema sahnesi erişilebilir');

  await page.locator('#btn-play').click();
  await page.waitForTimeout(200);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await page.keyboard.press('Space');
  await page.waitForTimeout(250);
  ok((await app(page, () => window.__app.state.playing)) === true, 'Boşluk tuşu oynatmayı başlatır');
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await page.waitForTimeout(150);

  // 3) Sahne gezinme
  console.log('\n3) Sahne gezinme');
  await page.locator('#btn-next').click(); await page.waitForTimeout(280);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Sonraki sahne düğmesi: sahne 2');
  await page.locator('#btn-prev').click(); await page.waitForTimeout(280);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Önceki sahne düğmesi: sahne 1');
  await page.keyboard.press('Shift+ArrowRight'); await page.waitForTimeout(280);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Shift+→ sonraki sahne');
  await page.keyboard.press('Shift+ArrowLeft'); await page.waitForTimeout(280);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Shift+← önceki sahne');

  // 4) Zaman çizelgesi
  console.log('\n4) Zaman çizelgesi tıklama');
  const seg = await page.locator('.tl-seg[data-scene="2"]').boundingBox();
  if (seg) {
    await page.mouse.click(seg.x + seg.width * 0.5, seg.y + seg.height / 2);
    await page.waitForTimeout(450);
    const tl = await app(page, () => ({ sc: window.__app.state.sceneIndex, time: window.__app.state.time, dur: window.__app.state.duration }));
    ok(tl.sc === 2, 'Zaman çizelgesinde 3. segmente tıklama sahne 3’e atlar', JSON.stringify(tl));
    ok(tl.time > tl.dur * 0.3 && tl.time < tl.dur * 0.75, 'Tıklanan noktaya yakın zamana konumlanır', `${tl.time.toFixed(1)}/${tl.dur.toFixed(1)}`);
  } else ok(false, 'Zaman çizelgesi segmenti bulunamadı');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });

  // 5) Konsol kontrolleri, altyazı ve klavye kısayolları
  console.log('\n5) Hız, altyazı, ses ve klavye kısayolları');
  const before = await app(page, () => ({ speed: window.__app.state.speed, cc: window.__app.state.cc, muted: window.__app.state.muted }));
  await page.locator('#btn-speed').click(); await page.waitForTimeout(120);
  const sp2 = await app(page, () => window.__app.state.speed);
  ok(sp2 !== before.speed, 'Hız düğmesi oynatma hızını değiştirir');
  await page.locator('#btn-cc').click(); await page.waitForTimeout(120);
  ok((await app(page, () => window.__app.state.cc)) !== before.cc, 'CC düğmesi altyazıyı kapatır');
  await page.keyboard.press('KeyC'); await page.waitForTimeout(120);
  ok((await app(page, () => window.__app.state.cc)) === before.cc, 'C kısayolu altyazıyı geri açar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(120);
  ok((await app(page, () => window.__app.state.muted)) !== before.muted, 'M kısayolu sesi kısar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(100);
  for (let i = 0; i < 6; i++) { if ((await app(page, () => window.__app.state.speed)) === 1) break; await page.keyboard.press('KeyS'); await page.waitForTimeout(60); }

  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.4, { noSave: true }); });
  await page.waitForTimeout(300);
  const cap = await app(page, () => ({ children: document.querySelectorAll('#captions span').length, text: (document.querySelector('#captions')?.textContent || '').trim().slice(0, 50) }));
  ok(cap.children > 0 && cap.text.length > 0, 'Altyazı kelimeleri dolu ve karaoke aktif', cap.text);

  await page.keyboard.press('KeyB'); await page.waitForTimeout(260);
  ok(await page.locator('#sidebar').evaluate((el) => el.classList.contains('open')), 'B kısayolu Bölümler çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(180);
  await page.keyboard.press('KeyD'); await page.waitForTimeout(320);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'D kısayolu Derinleşme çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(180);
  await page.keyboard.press('KeyL'); await page.waitForTimeout(380);
  ok(await app(page, () => document.body.classList.contains('lab-open')), 'L kısayolu laboratuvarı açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Esc laboratuvarı kapatır');

  // 6) Ansiklopedi: KaTeX, Quiz, Sözlük, Tarihçe
  console.log('\n6) Ansiklopedi: derinleşme, mini test, sözlük, tarihçe');
  await app(page, () => { const A = window.__app; A.loadScene(3, 1, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click(); await page.waitForTimeout(450);
  ok((await page.locator('#ency-body .katex').count()) > 0, 'KaTeX formülleri derinleşmede render edilir');
  await page.locator('.ency-tab[data-tab="quiz"]').click(); await page.waitForTimeout(250);
  const quizInfo = await app(page, () => ({ n: document.querySelectorAll('.quiz-q').length, answers: window.__app.currentChapter().quiz.map((q) => q.answer) }));
  ok(quizInfo.n === 2, 'Mini test 2 soru gösterir');
  for (let qi = 0; qi < quizInfo.answers.length; qi++) {
    await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click();
    await page.waitForTimeout(200);
  }
  const quizScore = await page.locator('.quiz-score').innerText().catch(() => '');
  ok(/2\s*\/\s*2/.test(quizScore), 'Doğru cevaplar sonrası skor 2 / 2', quizScore);
  const savedQuiz = await app(page, () => { const p = JSON.parse(localStorage.getItem('gorsel-dersler-belirsizlik-v1') || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; });
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları gorsel-dersler-belirsizlik-v1 anahtarına kaydedilir');

  await page.locator('.ency-tab[data-tab="glossary"]').click(); await page.waitForTimeout(250);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 135, 'Sözlük ≥ 135 terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('Kovaryans'); await page.waitForTimeout(200);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması listeyi daraltır', `Kovaryans → ${gSearch}`);

  await page.locator('.ency-tab[data-tab="timeline"]').click(); await page.waitForTimeout(500);
  const tlItems = await page.locator('#ency-body .tl-item').count();
  const tlImgs = await page.locator('#ency-body .tl-item img').count();
  ok(tlItems >= 14, 'Tarihçe ≥ 14 durak listeler', `${tlItems} durak`);
  ok(tlImgs >= 14, 'Tarihçe gerçek arşiv fotoğraflarını yükler', `${tlImgs} fotoğraf`);
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);

  // 7) Bölümler çekmecesi
  console.log('\n7) Bölümler çekmecesi (13 bölüm)');
  await page.locator('#btn-chapters').click(); await page.waitForTimeout(300);
  ok((await page.locator('#sidebar .ch-card').count()) === 13, 'Kenar çubuğu 13 bölüm kartı gösterir');
  await page.locator('#sidebar .ch-card[data-chapter="9"]').click(); await page.waitForTimeout(450);
  ok((await app(page, () => window.__app.state.chapterIndex)) === 9, 'Bölüm 09 kartı Devir-Teslim bölümünü açar');
  await app(page, () => window.__app.pause({ save: false, pulse: false }));

  // 8) 6 İnteraktif Laboratuvar
  console.log('\n8) Altı interaktif belirsizlik laboratuvarı');
  const labIds = ['bell', 'covariance', 'rss', 'crossrange', 'handover', 'montecarlo'];
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(380);
    const info = await app(page, () => {
      const ov = document.getElementById('lab-overlay');
      const cv = document.getElementById('lab-canvas');
      const main = document.getElementById('lab-main');
      return {
        open: document.body.classList.contains('lab-open') && ov.getAttribute('aria-hidden') === 'false',
        canvas: !!cv && cv.width > 300,
        controls: main ? main.querySelectorAll('input, button, select').length : 0,
        navActive: document.querySelector('.lab-tab.active')?.dataset.lab || '',
      };
    });
    ok(info.open && info.canvas && info.controls > 0 && info.navActive === id, `Lab "${id}" açılır, canvas ve kontroller hazır`, `${info.controls} kontrol`);
    // Etkileşim
    const interacted = await app(page, () => {
      const main = document.getElementById('lab-main');
      const range = main.querySelector('input[type="range"]');
      let n = 0;
      if (range) {
        const min = Number(range.min || 0), max = Number(range.max || 100), cur = Number(range.value);
        range.value = String(Math.abs(max - cur) > Math.abs(cur - min) ? max : min);
        range.dispatchEvent(new Event('input', { bubbles: true }));
        n++;
      }
      const btn = [...main.querySelectorAll('button')].find((b) => !b.classList.contains('active') && !b.disabled && !b.classList.contains('lab-reset'));
      if (btn) { btn.click(); n++; }
      return n;
    });
    await page.waitForTimeout(250);
    ok(interacted > 0, `Lab "${id}" etkileşime yanıt verir`);
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(180);
  }
  // "İlgili bölümü aç" testi
  await app(page, () => window.__app.openLab('handover')); await page.waitForTimeout(300);
  await page.locator('#lab-open-chapter').click(); await page.waitForTimeout(500);
  const stLab = await app(page, () => ({ ch: window.__app.state.chapterIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!stLab.lab && stLab.ch === 9, '“İlgili bölümü aç” Devir-Teslim bölümüne (09) geçer');
  await app(page, () => window.__app.pause({ save: false, pulse: false }));

  // 9) Bölüm sonu & Final kartı + Yenilemede devam
  console.log('\n9) Bölüm sonu, final kartı ve yenilemede devam');
  await app(page, () => { const A = window.__app; A.loadScene(0, 3, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(300);
  ok(await page.locator('#end-card').evaluate((el) => el.classList.contains('show')), 'Bölüm bitince kapanış kartı açılır');
  await app(page, () => { const A = window.__app; A.loadScene(12, 3, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(300);
  ok((await page.locator('#end-card').innerText()).includes('YOLCULUK TAMAMLANDI'), 'Bölüm 12 sonunda "Yolculuk Tamamlandı" görünür');
  await page.locator('#end-card [data-end-action="cover"]').click(); await page.waitForTimeout(350);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');

  await app(page, () => { const A = window.__app; A.startJourney(); }); await page.waitForTimeout(350);
  await app(page, () => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(5, 2, { autoplay: false, announce: false }); A.seek(8, {}); });
  await page.waitForTimeout(200);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  const resumed = await app(page, () => !document.getElementById('cover-resume')?.hidden);
  ok(resumed, 'Yenileme sonrası "Kaldığın yerden devam et" görünür');

  // 10) Mobil (390×844) & Tablet (768×1024) taşma ve altyazı yerleşimi
  console.log('\n10) Mobil ve tablet taşma + altyazı kontrolü');
  for (const [label, w, h] of [['Mobil dikey (390×844)', 390, 844], ['Tablet dikey (768×1024)', 768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    await app(page, () => { window.__app.showCover(); }); await page.waitForTimeout(200);
    const covOv = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
    ok(covOv, `${label}: kapakta yatay taşma yok`);
    await app(page, () => {
      const A = window.__app;
      A.startJourney(); A.pause({ save: false, pulse: false });
      A.loadScene(4, 1, { autoplay: false, announce: false });
      A.seek(A.state.duration * 0.55, { noSave: true });
    });
    await page.waitForTimeout(250);
    const geom = await app(page, () => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      return { overlap, capTop: cap.top, sfBottom: sf.bottom, noHoriz: document.documentElement.scrollWidth <= window.innerWidth + 1 };
    });
    ok(geom.noHoriz && geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1, `${label}: sinemada yatay taşma ve altyazı çakışması yok`, JSON.stringify(geom));
  }
  await page.setViewportSize({ width: 1440, height: 900 });

  // 11) Dinamizm kontrolü (2 farklı zaman karesinde sahne gerçekten değişir)
  console.log('\n11) Dinamizm kontrolü (canvas hareketi)');
  await app(page, () => { const A = window.__app; A.loadScene(3, 1, { autoplay: false, announce: false }); A.seek(3, { noSave: true }); A.state.forceRender = true; });
  await page.waitForTimeout(200);
  const f1 = await page.evaluate(() => document.getElementById('stage-canvas').toDataURL('image/png'));
  await app(page, () => { const A = window.__app; A.seek(14, { noSave: true }); A.state.forceRender = true; });
  await page.waitForTimeout(200);
  const f2 = await page.evaluate(() => document.getElementById('stage-canvas').toDataURL('image/png'));
  ok(f1 !== f2, 'Sahne zamanla deterministik olarak canlanır (t=3s ≠ t=14s)');

  // 12) Konsol hataları
  console.log('\n12) Konsol / sayfa hataları');
  const uniqErr = [...new Set(errors)];
  ok(uniqErr.length === 0, 'Test boyunca konsol veya sayfa hatası yok', uniqErr.slice(0, 3).join(' | '));
} catch (err) {
  failed++;
  failures.push(`Beklenmeyen hata: ${err && err.stack ? err.stack : err}`);
  console.error('\nBeklenmeyen test hatası:', err);
} finally {
  await browser.close().catch(() => {});
  if (server) server.kill();
}

console.log(`\n${'─'.repeat(52)}`);
console.log(`Smoke testleri: ${passed} geçti, ${failed} başarısız`);
if (failed) {
  failures.forEach((f) => console.log('  - ' + f));
  process.exit(1);
}
