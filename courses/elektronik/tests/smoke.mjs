// Uçtan uca smoke testleri — Playwright (headless Chrome/Edge), boş portta vite preview
// Çalıştırma: npm test   (önce dist/ için `npm run build` gerekir; yoksa betik derler)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn, execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].find((p) => fs.existsSync(p));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reachable = async (url) => { try { const r = await fetch(url, { signal: AbortSignal.timeout(1200) }); return r.ok; } catch { return false; } };
const freePort = () => new Promise((resolve, reject) => {
  const srv = net.createServer();
  srv.unref();
  srv.on('error', reject);
  srv.listen(0, '127.0.0.1', () => { const { port } = srv.address(); srv.close(() => resolve(port)); });
});

const STORAGE_KEY = 'sifirdan-elektronik-v1';
let server = null;
let base = process.env.APP_URL || '';
if (!base) {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.log('dist/ yok; önce derleniyor…');
    execSync('npm run build', { cwd: root, stdio: 'ignore' });
  }
  const port = await freePort();
  base = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(base)); i++) await sleep(250);
  if (!(await reachable(base))) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
}

if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); if (server) server.kill(); process.exit(2); }
let passed = 0, failed = 0;
const failures = [];
const ok = (cond, msg, detail = '') => {
  if (cond) { passed++; console.log(`  ✓ ${msg}`); }
  else { failed++; failures.push(msg + (detail ? ` — ${detail}` : '')); console.log(`  ✗ ${msg}${detail ? ` — ${detail}` : ''}`); }
};
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--disable-features=CalculateNativeWinOcclusion'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));
const app = (fn, arg) => page.evaluate(fn, arg);
const txt = async (sel) => (await page.locator(sel).innerText().catch(() => '')).replace(/\s+/g, ' ').trim();

try {
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.evaluate(async () => { await document.fonts.ready; try { if (window.__app.imagesReady) await window.__app.imagesReady; } catch { /* */ } });

  // ============================================================ 1. Veri & kapak
  console.log('\n1) Veri bütünlüğü ve kapak');
  const meta = await app(() => {
    const A = window.__app;
    const scenes = A.chapters.flatMap((c) => c.scenes);
    const manifestIds = Object.keys(A.manifest.scenes || {});
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: manifestIds.length,
      total: A.totalNarrationSeconds(), labs: new Set(A.chapters.map((c) => c.lab).filter(Boolean)).size,
      quizTotal: A.chapters.reduce((s, c) => s + c.quiz.length, 0),
      quizOk: A.chapters.every((c) => Array.isArray(c.quiz) && c.quiz.length === 2),
      deepOk: A.chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 3000),
      deepChars: A.chapters.reduce((s, c) => s + (c.deep || '').length, 0),
      wordsOk: scenes.every((s) => s.narration.split(/\s+/).length >= 60),
      coverOpen: A.state.coverOpen, chapterIndex: A.state.chapterIndex, sceneIndex: A.state.sceneIndex,
      resumeHidden: document.getElementById('cover-resume').hidden,
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 54, '54 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 54, 'Ses manifesti 54 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total >= 2400 && meta.total <= 3300, 'Toplam anlatım 40–55 dk aralığında', `${Math.round(meta.total)} sn`);
  ok(meta.labs === 6, '6 benzersiz laboratuvar bölümlere bağlı', `bulunan ${meta.labs}`);
  ok(meta.quizTotal === 26 && meta.quizOk, '26 quiz sorusu (bölüm başına 2)', `${meta.quizTotal}`);
  ok(meta.deepOk, 'Her bölümde derinleşme içeriği var');
  ok(meta.deepChars >= 65000, 'Derinleşme toplamı ≥ 65.000 karakter', `${meta.deepChars}`);
  ok(meta.wordsOk, 'Tüm sahne anlatımları yeterli uzunlukta');
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(meta.resumeHidden, 'Temiz başlangıçta "devam et" düğmesi gizli');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  ok((await txt('#cover .cover-title')).includes('ELEKTRONİĞE'), 'Kapakta ELEKTRONİĞE başlığı yazıyor', await txt('#cover .cover-title'));
  const subInfo = await app(() => ({ metaCh: document.getElementById('meta-chapters').textContent, metaSc: document.getElementById('meta-scenes').textContent }));
  ok(subInfo.metaCh === '13' && subInfo.metaSc === '54', 'Kapak meta şeridi 13 bölüm / 54 sahne gösterir');

  // ============================================================ 2. Başlat & oynat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(600);
  let st = await app(() => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing, title: window.__app.currentScene().title }));
  ok(!st.cover && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 / Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok((await page.locator('#cinema').getAttribute('aria-hidden')) === 'false', 'Sinema erişilebilir işaretli');
  await page.locator('#btn-play').click(); await page.waitForTimeout(220);
  ok((await app(() => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await page.keyboard.press('Space'); await page.waitForTimeout(260);
  ok((await app(() => window.__app.state.playing)) === true, 'Boşluk tuşu oynatmayı başlatır');
  await app(() => window.__app.pause({ save: false, pulse: false }));
  await page.waitForTimeout(150);

  // ============================================================ 3. Gezinme
  console.log('\n3) Sahne gezinme');
  await page.locator('#btn-next').click(); await page.waitForTimeout(320);
  ok((await app(() => window.__app.state.sceneIndex)) === 1, 'Sonraki sahne düğmesi: sahne 2');
  await page.locator('#btn-prev').click(); await page.waitForTimeout(320);
  ok((await app(() => window.__app.state.sceneIndex)) === 0, 'Önceki sahne düğmesi: sahne 1');
  await page.keyboard.press('Shift+ArrowRight'); await page.waitForTimeout(320);
  ok((await app(() => window.__app.state.sceneIndex)) === 1, 'Shift+→ sonraki sahne');
  await page.keyboard.press('Shift+ArrowLeft'); await page.waitForTimeout(320);
  ok((await app(() => window.__app.state.sceneIndex)) === 0, 'Shift+← önceki sahne');
  await page.keyboard.press('KeyN'); await page.waitForTimeout(320);
  ok((await app(() => window.__app.state.sceneIndex)) === 1, 'N kısayolu sonraki sahne');
  await app(() => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.waitForTimeout(300);

  // ============================================================ 4. Zaman çizelgesi
  console.log('\n4) Zaman çizelgesi');
  const seg = await page.locator('.tl-seg[data-scene="2"]').boundingBox();
  if (seg) {
    await page.mouse.click(seg.x + seg.width * 0.5, seg.y + seg.height / 2);
    await page.waitForTimeout(600);
    const tl = await app(() => ({ sc: window.__app.state.sceneIndex, time: window.__app.state.time, dur: window.__app.state.duration }));
    ok(tl.sc === 2, 'Zaman çizelgesinde 3. segment sahne 3’e atlar', JSON.stringify(tl));
    ok(tl.time > tl.dur * 0.35 && tl.time < tl.dur * 0.7, 'Tıklanan noktaya yakın zamana konumlanır', `${tl.time.toFixed(1)} / ${tl.dur.toFixed(1)}`);
  } else ok(false, 'Zaman çizelgesi segmenti bulunamadı');
  await page.locator('#btn-prev').click(); await page.waitForTimeout(280);

  // ============================================================ 5. Konsol & kısayollar
  console.log('\n5) Hız, altyazı, ses ve klavye kısayolları');
  const before = await app(() => ({ speed: window.__app.state.speed, cc: window.__app.state.cc, muted: window.__app.state.muted }));
  await page.locator('#btn-speed').click(); await page.waitForTimeout(140);
  const sp2 = await app(() => window.__app.state.speed);
  ok(sp2 !== before.speed, 'Hız düğmesi hızı değiştirir', `${before.speed}× → ${sp2}×`);
  await page.locator('#btn-speed').focus();
  await page.keyboard.press('Space'); await page.waitForTimeout(200);
  ok((await app(() => window.__app.state.speed)) !== sp2, 'Odaklı düğmede Space düğmeyi etkinleştirir (hız değişir)');
  ok((await app(() => window.__app.state.playing)) === false, 'Odaklı düğmede Space global oynatmayı tetiklemez');
  await page.locator('#btn-cc').click(); await page.waitForTimeout(140);
  ok((await app(() => window.__app.state.cc)) !== before.cc, 'CC düğmesi altyazıyı açar/kapatır');
  await page.keyboard.press('KeyC'); await page.waitForTimeout(140);
  ok((await app(() => window.__app.state.cc)) === before.cc, 'C kısayolu altyazıyı geri açar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(140);
  ok((await app(() => window.__app.state.muted)) !== before.muted, 'M kısayolu sesi kısar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(140);
  await page.keyboard.press('KeyS'); await page.waitForTimeout(140);
  ok((await app(() => window.__app.state.speed)) !== sp2, 'S kısayolu hızı döndürür');
  for (let i = 0; i < 7; i++) { if ((await app(() => window.__app.state.speed)) === 1) break; await page.keyboard.press('KeyS'); await page.waitForTimeout(80); }
  ok((await app(() => window.__app.state.speed)) === 1, 'Hız 1×’e geri döndürüldü');
  // altyazı
  await app(() => { const A = window.__app; A.loadScene(1, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.seek(A.state.duration * 0.42, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(450);
  const cap = await app(() => {
    const root = document.querySelector('#captions');
    return {
      chunks: root.querySelectorAll('.chunk').length, words: root.querySelectorAll('.chunk .w').length,
      active: root.querySelectorAll('.chunk.active').length, done: root.querySelectorAll('.w.done, .w.cur').length,
      text: (root.querySelector('.chunk.active')?.textContent || '').trim(),
      visible: !root.classList.contains('off'), live: root.getAttribute('aria-live'),
    };
  });
  ok(cap.chunks > 2 && cap.words > 30, 'Altyazı parçaları ve kelimeleri oluşturulur', `${cap.chunks} parça, ${cap.words} kelime`);
  ok(cap.active === 1 && cap.text.length > 8, 'O an yalnızca bir altyazı parçası aktiftir', cap.text.slice(0, 48));
  ok(cap.done > 0, 'Karaoke vurgusu ilerlemiştir (okunan kelimeler işaretli)', `${cap.done} kelime`);
  ok(cap.visible && cap.live === 'off', 'Altyazı katmanı açık ve ekran okuyucuya uygun');
  // kısayollar
  await page.keyboard.press('KeyB'); await page.waitForTimeout(350);
  ok(await page.locator('#sidebar').evaluate((el) => el.classList.contains('open')), 'B kısayolu Bölümler çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(250);
  await page.keyboard.press('KeyD'); await page.waitForTimeout(420);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'D kısayolu Derinleşme çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(250);
  await page.keyboard.press('KeyL'); await page.waitForTimeout(500);
  ok(await app(() => document.body.classList.contains('lab-open')), 'L kısayolu laboratuvarı açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(320);
  ok(!(await app(() => document.body.classList.contains('lab-open'))), 'Esc laboratuvarı kapatır');

  // ============================================================ 6. Ansiklopedi
  console.log('\n6) Ansiklopedi çekmecesi: derinleşme, test, sözlük, tarihçe, formül föyü');
  await app(() => { const A = window.__app; A.loadScene(5, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click(); await page.waitForTimeout(550);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir');
  ok((await page.locator('#ency-body .katex').count()) >= 3, 'KaTeX formülleri derinleşme notlarında işlenir', `${await page.locator('#ency-body .katex').count()} formül`);
  ok((await page.locator('#ency-body .worked').count()) >= 3, 'Derinleşme en az 3 çözümlü örnek içerir');
  ok((await page.locator('#ency-body .callout.warn').count()) >= 1 && (await page.locator('#ency-body .callout.field').count()) >= 1, 'Sık hata ve sahadan not kutuları var');

  await page.locator('.ency-tab[data-tab="quiz"]').click(); await page.waitForTimeout(350);
  const quizInfo = await app(() => ({ n: document.querySelectorAll('.quiz-q').length, answers: window.__app.currentChapter().quiz.map((q) => q.answer) }));
  ok(quizInfo.n === 2, 'Mini test 2 soru gösterir', `${quizInfo.n} soru`);
  for (let qi = 0; qi < quizInfo.answers.length; qi++) {
    await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click();
    await page.waitForTimeout(220);
  }
  ok(/2\s*\/\s*2/.test(await txt('.quiz-score')), 'Doğru cevaplar sonrası skor 2 / 2', await txt('.quiz-score'));
  ok((await page.locator('.quiz-exp').count()) === 2, 'Her soruda açıklama görünür');
  ok((await page.locator('.quiz-opt.correct').count()) === 2, 'Doğru seçenekler işaretlenir');
  const savedQuiz = await app((k) => { const p = JSON.parse(localStorage.getItem(k) || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; }, STORAGE_KEY);
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları localStorage’a kaydedilir');

  await page.locator('.ency-tab[data-tab="glossary"]').click(); await page.waitForTimeout(320);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 140, 'Sözlük 140+ terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('Thevenin'); await page.waitForTimeout(280);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması listeyi daraltır', `Thevenin → ${gSearch}`);
  await page.locator('#gloss-input').fill('zzzz'); await page.waitForTimeout(250);
  ok((await page.locator('.gloss-empty').count()) === 1, 'Eşleşmeyen aramada boş durum mesajı görünür');

  await page.locator('.ency-tab[data-tab="timeline"]').click(); await page.waitForTimeout(650);
  const tlCount = await page.locator('#ency-body .tl-item').count();
  ok(tlCount === 16, 'Tarihçe 16 durak listeler', `${tlCount} durak`);
  const tlImgs = await page.locator('#ency-body .tl-item img').count();
  ok(tlImgs >= 12, 'Tarihçe duraklarında gerçek fotoğraflar yüklenir', `${tlImgs} fotoğraf`);
  const tlLayout = await page.evaluate(() => {
    const item = document.querySelector('#ency-body .tl-item');
    if (!item) return null;
    const fig = item.querySelector('.tl-figure').getBoundingClientRect();
    const txt = item.querySelector(':scope > div:last-child').getBoundingClientRect();
    const body = document.getElementById('ency-body').getBoundingClientRect();
    return { overlap: fig.right - txt.left, inside: txt.right <= body.right + 2 && fig.left >= body.left - 2 };
  });
  ok(tlLayout && tlLayout.overlap <= 0 && tlLayout.inside, 'Tarihçe görseli metin sütununa taşmaz', JSON.stringify(tlLayout));

  await page.locator('.ency-tab[data-tab="formulas"]').click(); await page.waitForTimeout(450);
  ok((await page.locator('#ency-body .formula-card').count()) >= 12, 'Formül föyü 12+ formül kartı gösterir');
  ok((await page.locator('#ency-body .katex').count()) >= 10, 'Formül föyü KaTeX ile işlenir');
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  ok(!(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open'))), 'Escape çekmeceyi kapatır');

  // ============================================================ 7. Bölümler çekmecesi
  console.log('\n7) Bölümler çekmecesi');
  await page.locator('#btn-chapters').click(); await page.waitForTimeout(350);
  ok((await page.locator('#sidebar .ch-card').count()) === 13, 'Kenar çubuğu 13 bölüm kartı gösterir');
  ok((await txt('#sidebar-summary')).includes('/ 54 sahne'), 'Kenar çubuğu 54 sahnelik ilerleme özeti gösterir');
  await page.locator('#sidebar .ch-card[data-chapter="4"]').click(); await page.waitForTimeout(550);
  const ch4 = await app(() => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer, playing: window.__app.state.playing }));
  ok(ch4.ch === 4 && ch4.sc === 0 && ch4.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch4));
  await app(() => window.__app.pause({ save: false, pulse: false }));
  ok((await app(() => window.__app.currentChapter().number)) === '04', 'Aktif bölüm 04 oldu');

  // ============================================================ 8. Laboratuvarlar
  console.log('\n8) Altı interaktif laboratuvar');
  const labIds = ['circuit', 'rc', 'diode', 'transistor', 'opamp', 'filter'];
  for (const id of labIds) {
    await app((labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(500);
    const info = await app(() => {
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
    ok(info.open && info.canvas && info.controls > 0 && info.data > 5000, `Lab "${id}" açılır, canvas ve kontroller hazır`, `${info.controls} kontrol, ${info.title}`);
    ok(info.navActive === id, `Lab "${id}" gezinmede aktif`);
    // etkileşim: ilk range'i değiştir + ilk pasif seg düğmesine bas
    await app(() => {
      const main = document.getElementById('lab-main');
      const range = main.querySelector('input[type="range"]');
      if (range) {
        const min = Number(range.min || 0), max = Number(range.max || 100), cur = Number(range.value);
        range.value = String(Math.abs(max - cur) > Math.abs(cur - min) ? max : min);
        range.dispatchEvent(new Event('input', { bubbles: true }));
        range.dispatchEvent(new Event('change', { bubbles: true }));
      }
      const seg = [...main.querySelectorAll('.seg button')].find((b) => !b.classList.contains('active') && !b.disabled);
      if (seg) seg.click();
    });
    await page.waitForTimeout(360);
    const data2 = await app(() => document.getElementById('lab-canvas').toDataURL('image/png').length);
    ok(data2 > 5000, `Lab "${id}" kontrolleri sonrası yeniden çizer`, `${data2} bayt PNG`);
    await app(() => window.__app.closeLab()); await page.waitForTimeout(260);
    ok(!(await app(() => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }

  // --- Lab'a özgü hesaplamalar
  console.log('\n8b) Laboratuvar hesaplama doğrulamaları');
  const setRange = async (id, value) => app(({ id, value }) => { const el = document.getElementById(id); el.value = String(value); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }, { id, value });
  const clickSeg = async (id, v) => app(({ id, v }) => { const w = document.getElementById(id); const b = [...w.querySelectorAll('button')].find((x) => x.dataset.v === String(v)); if (b) b.click(); }, { id, v });
  const read = async (id) => txt(`[data-ro="${id}"]`);

  // Lab 1 — circuit
  await app(() => window.__app.openLab('circuit')); await page.waitForTimeout(500);
  ok((await read('ro-vth')).includes('6,00 V') && (await read('ro-rth')).includes('5,0 kΩ'), 'Devre Çözücü: Vth 6,00 V, Rth 5,0 kΩ', `${await read('ro-vth')} | ${await read('ro-rth')}`);
  ok((await read('ro-il')).includes('0,667 mA') && (await read('ro-pmax')).includes('1,800 mW'), 'Devre Çözücü: IL 0,667 mA, Pmax 1,800 mW', `${await read('ro-il')} | ${await read('ro-pmax')}`);
  await setRange('r-rl', 5); await page.waitForTimeout(320);
  ok((await read('ro-il')).includes('0,600 mA'), 'Devre Çözücü: RL=5 kΩ iken IL 0,600 mA (maksimum güç noktası)', await read('ro-il'));
  await app(() => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 2 — rc
  await app(() => window.__app.openLab('rc')); await page.waitForTimeout(500);
  ok((await read('ro-tau')).includes('1,00 s') && (await read('ro-v63')).includes('7,58 V'), 'RC Lab: τ 1,00 s, %63,2 → 7,58 V', `${await read('ro-tau')} | ${await read('ro-v63')}`);
  ok((await read('ro-t99')).includes('5,00 s') && (await read('ro-e')).includes('7,2 mJ'), 'RC Lab: 5τ 5,00 s, enerji 7,2 mJ', `${await read('ro-t99')} | ${await read('ro-e')}`);
  await setRange('r-r', 20); await page.waitForTimeout(320);
  ok((await read('ro-tau')).includes('2,00 s'), 'RC Lab: R=20 kΩ → τ 2,00 s', await read('ro-tau'));
  await clickSeg('seg-mode', 'discharge'); await page.waitForTimeout(300);
  ok((await read('ro-v63')).includes('36,8'), 'RC Lab: deşarj modunda %36,8 işaretçisi', await read('ro-v63'));
  await app(() => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 3 — diode
  await app(() => window.__app.openLab('diode')); await page.waitForTimeout(500);
  ok((await read('ro-vdc')).includes('15,49 V') && (await read('ro-vr')).includes('0,155 V'), 'Diyot Lab: köprü Vdc 15,49 V, Vr 0,155 V', `${await read('ro-vdc')} | ${await read('ro-vr')}`);
  ok((await read('ro-fr')).includes('100 Hz') && (await read('ro-id')).includes('7,75 mA'), 'Diyot Lab: köprü fr 100 Hz, diyot ort. 7,75 mA', `${await read('ro-fr')} | ${await read('ro-id')}`);
  await clickSeg('seg-topo', 'half'); await page.waitForTimeout(320);
  ok((await read('ro-vdc')).includes('16,11 V') && (await read('ro-fr')).includes('50 Hz'), 'Diyot Lab: yarım dalga Vdc 16,11 V, fr 50 Hz', `${await read('ro-vdc')} | ${await read('ro-fr')}`);
  await clickSeg('seg-mode', 'zener'); await page.waitForTimeout(320);
  ok((await read('ro-vdc')).includes('5,10 V') && (await read('ro-vr')).includes('26,26 mA'), 'Diyot Lab: zener modu Vout 5,10 V, Iz 26,26 mA', `${await read('ro-vdc')} | ${await read('ro-vr')}`);
  await app(() => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 4 — transistor
  await app(() => window.__app.openLab('transistor')); await page.waitForTimeout(500);
  ok((await read('ro-region')) === 'AKTİF' && (await read('ro-ic')).includes('1,324 mA'), 'Transistör Lab: BJT Q noktası AKTİF, Ic 1,324 mA', `${await read('ro-region')} | ${await read('ro-ic')}`);
  ok((await read('ro-vce')).includes('7,76 V') && (await read('ro-gm')).includes('51,20 mS'), 'Transistör Lab: Vce 7,76 V, gm 51,20 mS', `${await read('ro-vce')} | ${await read('ro-gm')}`);
  await setRange('r-temp', 100); await page.waitForTimeout(320);
  ok((await read('ro-ic')).includes('1,492 mA'), 'Transistör Lab: 100 °C’de Ic 1,492 mA’e kayar', await read('ro-ic'));
  await setRange('r-temp', 25); await page.waitForTimeout(250);
  await clickSeg('seg-dev', 'mos'); await page.waitForTimeout(350);
  ok((await read('ro-region')) === 'DOYUM' && (await read('ro-ic')).includes('1,000 mA'), 'Transistör Lab: MOSFET doyumda Id 1,000 mA', `${await read('ro-region')} | ${await read('ro-ic')}`);
  ok((await read('ro-vce')).includes('9,80 V') && (await read('ro-av')).includes('-4,40'), 'Transistör Lab: MOSFET Vds 9,80 V, Av −4,40', `${await read('ro-vce')} | ${await read('ro-av')}`);
  await setRange('r-vgs', 1); await page.waitForTimeout(300);
  ok((await read('ro-region')) === 'KESİM', 'Transistör Lab: Vgs eşik altında KESİM', await read('ro-region'));
  await app(() => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 5 — opamp
  await app(() => window.__app.openLab('opamp')); await page.waitForTimeout(500);
  ok((await read('ro-av')).includes('-10,00') && (await read('ro-bw')).includes('100,00 kHz'), 'Op-Amp Lab: eviren kazanç −10,00, BW 100,00 kHz', `${await read('ro-av')} | ${await read('ro-bw')}`);
  ok((await read('ro-vout')).includes('-5,000 V') && (await read('ro-clip')) === 'Lineer', 'Op-Amp Lab: 0,5 V girişte −5,000 V lineer çıkış', await read('ro-vout'));
  await setRange('r-v1', 1.5); await page.waitForTimeout(300);
  ok((await read('ro-clip')).includes('DOYUM') && (await read('ro-vout')).includes('-10,50 V'), 'Op-Amp Lab: 1,5 V girişte ±10,5 V doyumda kırpılır', `${await read('ro-clip')} | ${await read('ro-vout')}`);
  await setRange('r-v1', 0.5); await clickSeg('seg-topo', 'noninv'); await page.waitForTimeout(320);
  ok((await read('ro-av')).includes('11,00'), 'Op-Amp Lab: evirmeyen kazanç 11,00 (1 + 22k/2,2k)', await read('ro-av'));
  await clickSeg('seg-topo', 'sum'); await page.waitForTimeout(320);
  ok((await read('ro-vout')).includes('-16,50') || (await read('ro-clip')).includes('DOYUM'), 'Op-Amp Lab: toplayıcı V1+V2 toplamını yükseltir', await read('ro-vout'));
  await clickSeg('seg-topo', 'integ'); await page.waitForTimeout(320);
  ok((await read('ro-gbw')).includes('V/ms'), 'Op-Amp Lab: integral modu eğimi V/ms gösterir', await read('ro-gbw'));
  await app(() => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 6 — filter
  await app(() => window.__app.openLab('filter')); await page.waitForTimeout(500);
  ok((await read('ro-fc')).includes('1,592 kHz') && (await read('ro-k')).includes('1,5858'), 'Filtre Lab: fc 1,592 kHz, Butterworth K 1,5858', `${await read('ro-fc')} | ${await read('ro-k')}`);
  ok((await read('ro-rf')).includes('5,858 kΩ') && (await read('ro-peak')).includes('0,00 dB'), 'Filtre Lab: Rf 5,858 kΩ, Butterworth düz tepe', `${await read('ro-rf')} | ${await read('ro-peak')}`);
  await clickSeg('seg-family', 'cheb'); await page.waitForTimeout(320);
  ok((await read('ro-q')).includes('0,8637') && (await read('ro-peak')).includes('+0,50 dB'), 'Filtre Lab: Chebyshev Q 0,8637, tepe +0,50 dB', `${await read('ro-q')} | ${await read('ro-peak')}`);
  await setRange('r-r', 20); await page.waitForTimeout(300);
  ok((await read('ro-fc')).includes('0,796 kHz'), 'Filtre Lab: R iki katına çıkınca fc 0,796 kHz’e iner', await read('ro-fc'));
  await clickSeg('seg-type', 'hp'); await page.waitForTimeout(300);
  ok((await read('ro-f3')).includes('kHz'), 'Filtre Lab: yüksek geçiren −3 dB frekansı hesaplanır', await read('ro-f3'));
  // lab gezinme çubuğu ile başka laba geç ve "İlgili bölümü aç"
  await page.locator('.lab-tab[data-lab="circuit"]').click(); await page.waitForTimeout(450);
  ok((await page.locator('.lab-tab.active').getAttribute('data-lab')) === 'circuit', 'Lab gezinme çubuğuyla Devre Çözücü’ye geçilir');
  ok((await txt('#lab-top-title')).includes('Devre Çözücü'), 'Lab başlığı güncellenir');
  await page.locator('.lab-tab[data-lab="filter"]').click(); await page.waitForTimeout(450);
  await page.locator('#lab-open-chapter').click(); await page.waitForTimeout(650);
  st = await app(() => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 9 && st.sc === 0, '“İlgili bölümü aç” labı kapatıp Filtreler bölümünü açar', JSON.stringify(st));
  await app(() => window.__app.pause({ save: false, pulse: false }));

  // ============================================================ 9. Bölüm sonu
  console.log('\n9) Bölüm sonu kartı ve sonraki bölüm');
  await app(() => { const A = window.__app; A.loadScene(0, 3, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(450);
  ok(await page.locator('#end-card').evaluate((el) => el.classList.contains('show')), 'Bölüm bitince kapanış kartı açılır');
  ok((await txt('#end-card .end-title')).includes('Sıradaki durak'), 'Kart sıradaki bölümü duyurur');
  await page.locator('#end-card [data-end-action="next"]').click(); await page.waitForTimeout(650);
  st = await app(() => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended, playing: window.__app.state.playing }));
  ok(st.ch === 1 && st.sc === 0 && !st.ended, '"Sonraki Bölüm" 01. bölümü açar', JSON.stringify(st));
  await app(() => window.__app.pause({ save: false, pulse: false }));
  ok(!(await page.locator('#end-card').evaluate((el) => el.classList.contains('show'))), 'Bölüm geçişinde kapanış kartı gizlenir');

  // ============================================================ 10. Final & devam
  console.log('\n10) Final kartı, kapağa dönüş, yenilemede devam');
  await app(() => { const A = window.__app; A.loadScene(12, 4, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(450);
  const endTxt = await txt('#end-card');
  ok(endTxt.includes('YOLCULUK TAMAMLANDI'), 'Son bölüm sonunda "Yolculuk Tamamlandı" kartı görünür');
  ok(endTxt.includes('Sıfırdan Elektroniğe'), 'Final kartı dersin adını anar');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1, 'Final kartında yeniden başlat düğmesi var');
  await page.locator('#end-card [data-end-action="cover"]').click(); await page.waitForTimeout(500);
  ok(await app(() => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');
  await app(() => { window.__app.startJourney(); }); await page.waitForTimeout(500);
  await app(() => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.seek(7); });
  await page.waitForTimeout(280);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.waitForTimeout(450);
  const resumed = await app(() => ({ visible: !document.getElementById('cover-resume')?.hidden, text: document.getElementById('cover-resume-text')?.textContent || '' }));
  ok(resumed.visible, 'Yenileme sonrası "Kaldığın yerden devam et" görünür', resumed.text);
  if (resumed.visible) {
    await page.locator('#cover-resume').click(); await page.waitForTimeout(650);
    const r2 = await app(() => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex }));
    ok(!r2.cover && r2.ch === 3 && r2.sc === 1, 'Devam et: kaldığı bölüm/sahneye döner', JSON.stringify(r2));
    await app(() => window.__app.pause({ save: false, pulse: false }));
  }

  // ============================================================ 11. Mobil & tablet
  console.log('\n11) Mobil ve tablet yerleşim');
  for (const [label, w, h] of [['Mobil dikey (390×844)', 390, 844], ['Mobil yatay (844×390)', 844, 390], ['Tablet dikey (768×1024)', 768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    await app(() => {
      const A = window.__app;
      A.loadScene(2, 1, { autoplay: false, announce: false });
      A.pause({ save: false, pulse: false });
      A.seek(A.state.duration * 0.55, { noSave: true });
      A.state.forceRender = true; A.state.dirty = true;
    });
    await page.waitForTimeout(320);
    const geom = await app(() => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      return { overlap, capTop: cap.top, sfBottom: sf.bottom, capBottom: cap.bottom, vh: window.innerHeight, overflow: document.documentElement.scrollWidth - window.innerWidth };
    });
    ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1 && geom.capBottom <= geom.vh + 1, `${label}: altyazı sahnenin üstüne binmez`, JSON.stringify(geom));
    ok(geom.overflow <= 1, `${label}: yatay taşma yok`, `overflow ${geom.overflow}px`);
  }
  // mobil kapak
  await page.setViewportSize({ width: 390, height: 844 });
  await app(() => window.__app.showCover()); await page.waitForTimeout(400);
  const coverM = await app(() => { const t = document.querySelector('#cover .cover-title').getBoundingClientRect(); const c = document.getElementById('btn-start').getBoundingClientRect(); return { tw: t.width, vw: window.innerWidth, btnVisible: c.width > 0 && c.left >= 0 && c.right <= window.innerWidth, overflow: document.documentElement.scrollWidth - window.innerWidth }; });
  ok(coverM.tvVisible !== false && coverM.tw <= coverM.vw && coverM.overflow <= 1, 'Mobil kapakta başlık ve başlat düğmesi görünüm içinde', JSON.stringify(coverM));
  await page.screenshot({ path: path.join(root, 'docs', 'qa', 'ui-mobile-cover.png') }).catch(() => {});
  await page.setViewportSize({ width: 1440, height: 900 });

  // ============================================================ 12. Konsol
  console.log('\n12) Konsol ve sayfa hataları');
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
  console.log('Başarısızlar:');
  failures.forEach((f) => console.log('  - ' + f));
  process.exit(1);
}
