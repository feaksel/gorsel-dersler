// Uçtan uca smoke testleri — Playwright (headless Chrome/Edge)
// Çalıştırma: npm test   (dist/ önizlemesi boş portta başlatılır, iş bitince kapatılır)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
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
const freePort = () => new Promise((resolve, reject) => {
  const s = net.createServer();
  s.unref();
  s.on('error', reject);
  s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
});

let base = process.env.APP_URL || '';
let server = null;
if (!base) {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/ yok. Önce `npm run build` çalıştırın.');
    process.exit(2);
  }
  const port = await freePort();
  base = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(base)); i++) await sleep(200);
  if (!(await reachable(base))) { try { server.kill(); } catch { /* */ } console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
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
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--disable-features=CalculateNativeWinOcclusion'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));
const setRange = async (id, value, rootSel = '#lab-main') => page.evaluate(({ id, value, rootSel }) => {
  const el = document.querySelector(`${rootSel} #${id}`) || document.getElementById(id);
  el.value = String(value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}, { id, value, rootSel });
const readText = (ro) => page.evaluate((ro) => document.querySelector(`[data-ro="${ro}"]`)?.textContent || '', ro);

try {
  await page.addInitScript(() => { try { if (!sessionStorage.getItem('__smoke_init')) { localStorage.clear(); sessionStorage.setItem('__smoke_init', '1'); } } catch { /* */ } });
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 25000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => { if (window.__app.imagesReady) await window.__app.imagesReady; });

  // ---------------------------------------------------------------- 1. Veri & kapak
  console.log('\n1) Veri bütünlüğü ve kapak');
  const meta = await app(page, () => {
    const A = window.__app;
    const scenes = A.chapters.flatMap((c) => c.scenes);
    const manifestScenes = Object.keys(A.manifest.scenes || {}).filter((k) => /^ch\d+-s\d+$/.test(k));
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: manifestScenes.length,
      total: A.totalNarrationSeconds(), quizTotal: A.chapters.reduce((a, c) => a + (c.quiz?.length || 0), 0),
      deepOk: A.chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 1500),
      deepLen: A.chapters.reduce((a, c) => a + c.deep.length, 0),
      coverOpen: A.state.coverOpen, metaText: document.querySelector('.cover-meta')?.innerText || '',
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 53, '53 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 53, 'Ses manifesti 53 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total > 2400 && meta.total < 3300, 'Toplam anlatım 40–55 dk aralığında', `${(meta.total / 60).toFixed(1)} dk / ${meta.total.toFixed(0)} sn`);
  ok(meta.quizTotal === 26, '26 quiz sorusu var', `${meta.quizTotal}`);
  ok(meta.deepOk && meta.deepLen >= 65000, 'Derinleşme içerikleri dolu (≥65k)', `${meta.deepLen} kar`);
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  ok(/13/.test(meta.metaText) && /53/.test(meta.metaText), 'Kapak meta 13 bölüm / 53 sahne gösterir');
  const coverDraw = await app(page, () => { const c = document.getElementById('cover-canvas'); const d = c.getContext('2d').getImageData(1000, 400, 4, 4).data; return d[3] > 0; });
  ok(coverDraw, 'Kapak canvas animasyonu çiziliyor');

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(700);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing, title: window.__app.currentScene().title }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok(await page.locator('#cinema').getAttribute('aria-hidden') === 'false', 'Sinema sahnesi erişilebilir');
  ok((await page.locator('#now-title').innerText()).length > 2, 'Konsol sahne başlığını gösterir');

  await page.locator('#btn-play').click();
  await page.waitForTimeout(250);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await page.keyboard.press('Space');
  await page.waitForTimeout(300);
  ok((await app(page, () => window.__app.state.playing)) === true, 'Boşluk tuşu oynatmayı başlatır');
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await page.waitForTimeout(150);

  // ---------------------------------------------------------------- 3. Sahne gezinme
  console.log('\n3) Sahne gezinme (düğmeler ve klavye)');
  await page.locator('#btn-next').click(); await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Sonraki sahne düğmesi: sahne 2');
  await page.locator('#btn-prev').click(); await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Önceki sahne düğmesi: sahne 1');
  await page.keyboard.press('Shift+ArrowRight'); await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Shift+→ sonraki sahne');
  await page.keyboard.press('Shift+ArrowLeft'); await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Shift+← önceki sahne');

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

  // ---------------------------------------------------------------- 5. Konsol kontrolleri
  console.log('\n5) Hız, altyazı, ses ve klavye kısayolları');
  const before = await app(page, () => ({ speed: window.__app.state.speed, cc: window.__app.state.cc, muted: window.__app.state.muted }));
  await page.locator('#btn-speed').click(); await page.waitForTimeout(120);
  const sp2 = await app(page, () => window.__app.state.speed);
  ok(sp2 !== before.speed, 'Hız düğmesi oynatma hızını değiştirir', `${before.speed}× → ${sp2}×`);
  await page.locator('#btn-speed').focus();
  await page.keyboard.press('Space'); await page.waitForTimeout(180);
  ok((await app(page, () => window.__app.state.speed)) !== sp2, 'Odaklı düğmede Space düğmeyi etkinleştirir (hız değişir)');
  ok((await app(page, () => window.__app.state.playing)) === false, 'Odaklı düğmede Space global oynatmayı tetiklemez');
  await page.locator('#btn-cc').click(); await page.waitForTimeout(120);
  ok((await app(page, () => window.__app.state.cc)) !== before.cc, 'CC düğmesi altyazıyı açar/kapatır');
  await page.keyboard.press('KeyC'); await page.waitForTimeout(120);
  ok((await app(page, () => window.__app.state.cc)) === before.cc, 'C kısayolu altyazıyı geri açar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(120);
  ok((await app(page, () => window.__app.state.muted)) !== before.muted, 'M kısayolu sesi kısar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(120);
  await page.keyboard.press('KeyS'); await page.waitForTimeout(120);
  ok((await app(page, () => window.__app.state.speed)) !== sp2, 'S kısayolu hızı döndürür');
  for (let i = 0; i < 6; i++) { if ((await app(page, () => window.__app.state.speed)) === 1) break; await page.keyboard.press('KeyS'); await page.waitForTimeout(80); }
  // altyazı kelime vurgusu
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.4, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(400);
  const cap = await app(page, () => ({ words: document.querySelectorAll('#captions .w').length, done: document.querySelectorAll('#captions .w.done, #captions .w.cur').length, chunks: document.querySelectorAll('#captions .chunk').length, visible: !document.querySelector('#captions')?.classList.contains('off') }));
  ok(cap.words > 20 && cap.chunks > 1, 'Altyazı kelimeleri sahne metniyle dolu', `${cap.words} kelime / ${cap.chunks} parça`);
  ok(cap.done > 0, 'Oynatılan anda kelime vurgusu (done/cur) ilerler', `${cap.done} vurgulu`);
  ok(cap.visible, 'Altyazı katmanı açık');
  // kısayollar: B, D, L, Esc
  await page.keyboard.press('KeyB'); await page.waitForTimeout(320);
  ok(await page.locator('#sidebar').evaluate((el) => el.classList.contains('open')), 'B kısayolu Bölümler çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(220);
  await page.keyboard.press('KeyD'); await page.waitForTimeout(380);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'D kısayolu Derinleşme çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(220);
  await page.keyboard.press('KeyL'); await page.waitForTimeout(450);
  ok(await app(page, () => document.body.classList.contains('lab-open')), 'L kısayolu laboratuvarı açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(260);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Esc laboratuvarı kapatır');

  // ---------------------------------------------------------------- 6. Ansiklopedi
  console.log('\n6) Ansiklopedi: derinleşme, formül föyü, test, sözlük, tarihçe');
  await app(page, () => { const A = window.__app; A.loadScene(5, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click(); await page.waitForTimeout(600);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .katex').count()) > 0, 'KaTeX formülleri derinleşme notlarında işlenir');
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir');
  ok((await page.locator('#ency-body .worked').count()) >= 3, 'Derinleşmede en az 3 çözümlü örnek görünür');

  await page.locator('.ency-tab[data-tab="formulas"]').click(); await page.waitForTimeout(500);
  ok((await page.locator('#ency-body .fcard').count()) >= 8 && (await page.locator('#ency-body .katex').count()) > 0, 'Formül föyü sekmesi KaTeX kartlarını gösterir');

  await page.locator('.ency-tab[data-tab="quiz"]').click(); await page.waitForTimeout(350);
  const quizInfo = await app(page, () => { const ch = window.__app.currentChapter(); return { n: document.querySelectorAll('.quiz-q').length, answers: ch.quiz.map((q) => q.answer) }; });
  ok(quizInfo.n === 2, 'Mini test 2 soru gösterir', `${quizInfo.n} soru`);
  if (await page.locator('.quiz-reset').count()) { await page.locator('.quiz-reset').click(); await page.waitForTimeout(250); }
  // önce yanlış cevap seç → açıklama görünür
  for (let qi = 0; qi < quizInfo.answers.length; qi++) {
    const wrong = (quizInfo.answers[qi] + 1) % 4;
    await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${wrong}"]`).click();
    await page.waitForTimeout(200);
  }
  const wrongScore = await page.locator('.quiz-score').innerText().catch(() => '');
  ok(/0\s*\/\s*2/.test(wrongScore) && (await page.locator('.quiz-exp').count()) === 2, 'Yanlış cevaplarda skor 0/2 ve açıklamalar görünür', wrongScore.replace(/\s+/g, ' '));
  if (await page.locator('.quiz-reset').count()) { await page.locator('.quiz-reset').click(); await page.waitForTimeout(250); }
  for (let qi = 0; qi < quizInfo.answers.length; qi++) {
    await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click();
    await page.waitForTimeout(220);
  }
  const quizAfter = await page.locator('.quiz-score').innerText().catch(() => '');
  ok(/2\s*\/\s*2/.test(quizAfter), 'Doğru cevaplar sonrası skor 2 / 2', quizAfter.replace(/\s+/g, ' '));
  ok((await page.locator('.quiz-opt.correct').count()) === 2, 'Doğru seçenekler işaretlenir');
  const savedQuiz = await app(page, () => { const p = JSON.parse(localStorage.getItem('gorsel-dersler-dsp-v1') || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; });
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları localStorage’a kaydedilir');

  await page.locator('.ency-tab[data-tab="glossary"]').click(); await page.waitForTimeout(350);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 150, 'Sözlük 150+ terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('Nyquist'); await page.waitForTimeout(250);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması listeyi daraltır', `Nyquist → ${gSearch} sonuç`);
  await page.locator('#gloss-input').fill(''); await page.waitForTimeout(150);
  await page.locator('.g-chip[data-gch="1"]').click(); await page.waitForTimeout(200);
  const gCh = await page.locator('#gloss-list .gloss-item').count();
  ok(gCh > 5 && gCh < gAll, 'Sözlük bölüm filtresi çalışır', `B01 → ${gCh} terim`);

  await page.locator('.ency-tab[data-tab="timeline"]').click(); await page.waitForTimeout(700);
  const tlItems = await page.locator('#ency-body .tl-item').count();
  ok(tlItems === 16, 'Tarihçe 16 duraklı zaman tüneli', `${tlItems} durak`);
  const tlImgs = await page.evaluate(() => [...document.querySelectorAll('#ency-body .tl-item img')].filter((im) => im.complete && im.naturalWidth > 0).length);
  ok(tlImgs >= 16, 'Tarihçe fotoğraflarının tamamı yüklenir', `${tlImgs} görsel`);
  const tlLayout = await page.evaluate(() => {
    const item = document.querySelector('#ency-body .tl-item'); if (!item) return null;
    const fig = item.querySelector('.tl-figure').getBoundingClientRect();
    const txt = item.querySelector(':scope > div:last-child').getBoundingClientRect();
    const body = document.getElementById('ency-body').getBoundingClientRect();
    return { overlap: fig.right - txt.left, inside: txt.right <= body.right + 1 && fig.left >= body.left - 1 };
  });
  ok(tlLayout && tlLayout.overlap <= 0 && tlLayout.inside, 'Tarihçe görseli metin sütununa taşmaz', JSON.stringify(tlLayout));
  await page.keyboard.press('Escape'); await page.waitForTimeout(250);
  ok(!(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open'))), 'Escape çekmeceyi kapatır');

  // ---------------------------------------------------------------- 7. Bölümler çekmecesi
  console.log('\n7) Bölümler çekmecesi (13 bölüm)');
  await page.locator('#btn-chapters').click(); await page.waitForTimeout(350);
  ok((await page.locator('#sidebar .ch-card').count()) === 13, 'Kenar çubuğu 13 bölüm kartı gösterir');
  await page.locator('#sidebar .ch-card[data-chapter="4"]').click(); await page.waitForTimeout(550);
  const ch4 = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer, playing: window.__app.state.playing }));
  ok(ch4.ch === 4 && ch4.sc === 0 && ch4.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch4));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  st = await app(page, () => ({ number: window.__app.currentChapter().number, scene: window.__app.currentScene().title }));
  ok(st.number === '04', 'Aktif bölüm 04 oldu', st.number);

  // ---------------------------------------------------------------- 8. 6 laboratuvar
  console.log('\n8) Altı interaktif laboratuvar');
  const labIds = ['sampling', 'spectrum', 'fir', 'biquad', 'lms', 'iq'];
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(520);
    const info = await app(page, () => {
      const cv = document.getElementById('lab-canvas'); const main = document.getElementById('lab-main'); const ov = document.getElementById('lab-overlay');
      return {
        open: document.body.classList.contains('lab-open') && ov.getAttribute('aria-hidden') === 'false',
        canvas: !!cv && cv.width > 300, controls: main ? main.querySelectorAll('input, button, select').length : 0,
        title: document.getElementById('lab-top-title')?.textContent || '', navActive: document.querySelector('.lab-tab.active')?.dataset.lab || '',
        data: cv ? cv.toDataURL('image/png').length : 0,
      };
    });
    ok(info.open && info.canvas && info.controls > 0, `Lab "${id}" açılır, canvas ve kontroller hazır`, `${info.controls} kontrol, ${info.data} bayt PNG`);
    ok(info.navActive === id, `Lab "${id}" gezinmede aktif`, info.navActive);
    // ilk slider'ı değiştir + ikinci segmente bas
    const interacted = await app(page, () => {
      const main = document.getElementById('lab-main'); let n = 0;
      const range = main.querySelector('input[type="range"]');
      if (range) { const min = Number(range.min || 0), max = Number(range.max || 100); const cur = Number(range.value); range.value = String(Math.abs(max - cur) > Math.abs(cur - min) ? max : min); range.dispatchEvent(new Event('input', { bubbles: true })); range.dispatchEvent(new Event('change', { bubbles: true })); n++; }
      const seg = [...main.querySelectorAll('button[data-v]')].find((b) => !b.classList.contains('active') && !b.disabled);
      if (seg) { seg.click(); n++; }
      return n;
    });
    await page.waitForTimeout(320);
    ok(interacted > 0, `Lab "${id}" kontrolleri etkileşime yanıt verir`, `${interacted} etkileşim`);
    await app(page, () => window.__app.closeLab()); await page.waitForTimeout(230);
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }

  // Lab 01: alias formülü ve anti-alias
  await app(page, () => window.__app.openLab('sampling')); await page.waitForTimeout(450);
  await setRange('r-f1', 700); await setRange('r-f2', 1200); await setRange('r-fs', 1000); await page.waitForTimeout(350);
  let aliasTxt = await readText('ro-alias');
  ok(/200/.test(aliasTxt) && /ALIASING/.test(await readText('ro-state')), 'Örnekleme labı: 1,2 kHz @ 1 kHz → 200 Hz alias', aliasTxt);
  await page.locator('#lab-main #t-aa').click(); await page.waitForTimeout(350);
  ok(/Filtre bastırdı/.test(await readText('ro-state')), 'Örnekleme labı: anti-alias filtresi aliasing’i bastırır', await readText('ro-state'));
  ok((await readText('ro-aa')) === 'açık', 'Örnekleme labı: anti-alias durumu güncellenir');
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 02: pencere değişimi ölçülen yan lobu değiştirir
  await app(page, () => window.__app.openLab('spectrum')); await page.waitForTimeout(500);
  const sideHann = await readText('ro-side');
  await page.locator('#lab-main #s-win button[data-v="rect"]').click(); await page.waitForTimeout(400);
  const sideRect = await readText('ro-side');
  const leakRect = await readText('ro-leak');
  await page.locator('#lab-main #s-win button[data-v="blackman"]').click(); await page.waitForTimeout(400);
  const sideBlack = await readText('ro-side');
  ok(sideHann !== sideRect && sideHann !== sideBlack, 'Spektrum labı: pencere türü ölçülen yan lobu değiştirir', `${sideHann} / ${sideRect} / ${sideBlack}`);
  await page.locator('#lab-main #s-win button[data-v="hann"]').click(); await page.waitForTimeout(350);
  ok(parseFloat(leakRect) > 10 && parseFloat(await readText('ro-leak')) < 5, 'Spektrum labı: dikdörtgen sızıntısı Hann’dan yüksek', `${leakRect} → ${await readText('ro-leak')}`);
  await page.locator('#lab-main #s-n button[data-v="256"]').click(); await page.waitForTimeout(350);
  ok(/31,25/.test(await readText('ro-bin')), 'Spektrum labı: N=256 → Δf = 8000/256 = 31,25 Hz', await readText('ro-bin'));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 03: FIR tasarımcısı
  await app(page, () => window.__app.openLab('fir')); await page.waitForTimeout(500);
  const firGain = await readText('ro-gain'), firAtt = await readText('ro-att');
  ok(/dB/.test(firGain) && parseFloat(firAtt) < -50, 'FIR labı: 800 Hz geçer, 4,5 kHz > 50 dB bastırılır', `${firGain} / ${firAtt}`);
  await page.locator('#lab-main #s-n button[data-v="129"]').click(); await page.waitForTimeout(400);
  ok(/129 katsayı/.test(await readText('ro-n')) && /64 örnek/.test(await readText('ro-delay')), 'FIR labı: N=129 → gecikme 64 örnek', `${await readText('ro-n')} · ${await readText('ro-delay')}`);
  await setRange('r-fc', 1000); await page.waitForTimeout(350);
  ok(/1\.000 Hz|1000 Hz/.test(await readText('ro-fc')), 'FIR labı: kesim frekansı kaydırıcısı güncellenir', await readText('ro-fc'));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 04: biquad kararlılık
  await app(page, () => window.__app.openLab('biquad')); await page.waitForTimeout(500);
  ok(/KARARLI/.test(await readText('ro-stab')), 'Biquad labı: varsayılan kutuplar kararlı', await readText('ro-stab'));
  const a1First = await readText('ro-a1');
  await setRange('r-r', 1.15); await page.waitForTimeout(400);
  ok(/KARARSIZ/.test(await readText('ro-stab')), 'Biquad labı: r=1,15 → kararsız', await readText('ro-stab'));
  ok((await readText('ro-a1')) !== a1First, 'Biquad labı: r değişince a₁ katsayısı değişir', `${a1First} → ${await readText('ro-a1')}`);
  await setRange('r-r', 0.92); await setRange('r-th', 1.2); await page.waitForTimeout(350);
  ok(/KARARLI/.test(await readText('ro-stab')), 'Biquad labı: r=0,92 tekrar kararlı', await readText('ro-stab'));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 05: LMS
  await app(page, () => window.__app.openLab('lms')); await page.waitForTimeout(500);
  const lmsMse1 = await readText('ro-mse'), lmsW = await readText('ro-w');
  ok(/YAKINSADI/.test(await readText('ro-stab')) && Math.abs(parseFloat(lmsW.replace(',', '.')) - 1.5) < 0.2, 'LMS labı: w₀=1,5’e yakınsar', `${lmsW} · ${lmsMse1}`);
  await setRange('r-mu', 0.08); await page.waitForTimeout(400);
  const lmsMse2 = await readText('ro-mse');
  ok(lmsMse1 !== lmsMse2, 'LMS labı: μ değişince MSE tabanı değişir', `${lmsMse1} → ${lmsMse2}`);
  await page.locator('#lab-main #s-mode button[data-v="nlms"]').click(); await setRange('r-mu', 0.02); await page.waitForTimeout(500);
  ok((await readText('ro-mode')) === 'NLMS' && /YAKINSADI/.test(await readText('ro-stab')), 'LMS labı: NLMS moduna geçince yakınsar', await readText('ro-mode'));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 06: IQ & DDC
  await app(page, () => window.__app.openLab('iq')); await page.waitForTimeout(500);
  ok(/250/.test(await readText('ro-beat')), 'IQ labı: f₀=1250, f_lo=1000 → fark 250 Hz', await readText('ro-beat'));
  ok(/yok/.test(await readText('ro-image')), 'IQ labı: karma karıştırmada ayna kopya yok', await readText('ro-image'));
  await page.locator('#lab-main #s-mode button[data-v="gerçek"]').click(); await page.waitForTimeout(400);
  ok(/2\.?250/.test(await readText('ro-image')), 'IQ labı: gerçek cos karıştırmada 2250 Hz ayna oluşur', await readText('ro-image'));
  await setRange('r-f0', 3000); await setRange('r-flo', 500); await page.waitForTimeout(350);
  ok(/LPF dışı/.test(await readText('ro-state')), 'IQ labı: |fark| > 600 Hz olunca LPF dışında kalır', await readText('ro-state'));
  await page.locator('#lab-main #s-mode button[data-v="karma"]').click();
  await page.locator('#lab-main #s-dec button[data-v="4"]').click(); await page.waitForTimeout(350);
  ok(/2\.?000 Hz/.test(await readText('ro-outfs')), 'IQ labı: M=4 → çıkış hızı 2000 Hz', await readText('ro-outfs'));

  // Lab gezinme + ilgili bölümü aç
  await page.locator('.lab-tab[data-lab="fir"]').click(); await page.waitForTimeout(450);
  ok((await page.locator('.lab-tab.active').getAttribute('data-lab')) === 'fir', 'Lab gezinme çubuğuyla FIR laboratuvarına geçilir');
  await page.locator('#lab-open-chapter').click(); await page.waitForTimeout(650);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 5 && st.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp Bölüm 05’i açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await app(page, () => window.__app.openLab('sampling')); await page.waitForTimeout(350);
  await page.locator('#lab-close').click(); await page.waitForTimeout(250);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Kapat düğmesi laboratuvarı kapatır');

  // ---------------------------------------------------------------- 9. Bölüm sonu kartı
  console.log('\n9) Bölüm sonu kartı ve sonraki bölüm');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.loadScene(0, 2, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(450);
  ok(await page.locator('#end-card').evaluate((el) => el.classList.contains('show')), 'Bölüm bitince kapanış kartı açılır');
  ok((await page.locator('#end-card .end-title').innerText()).includes('Sıradaki durak'), 'Kart sıradaki bölümü duyurur');
  await page.locator('#end-card [data-end-action="next"]').click(); await page.waitForTimeout(650);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended, playing: window.__app.state.playing }));
  ok(st.ch === 1 && st.sc === 0 && !st.ended, '"Sonraki Bölüm" düğmesi 01. bölümü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  ok(!(await page.locator('#end-card').evaluate((el) => el.classList.contains('show'))), 'Bölüm geçişinde kapanış kartı gizlenir');

  // ---------------------------------------------------------------- 10. Final kartı
  console.log('\n10) Final kartı (Bölüm 12 sonu)');
  await app(page, () => { const A = window.__app; A.loadScene(12, 3, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(450);
  const endTxt = (await page.locator('#end-card').innerText()).replace(/\s+/g, ' ');
  ok(endTxt.includes('YOLCULUK TAMAMLANDI'), 'Son bölüm sonunda "Yolculuk Tamamlandı" kartı görünür');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1, 'Final kartında yeniden başlat düğmesi var');
  await page.locator('#end-card [data-end-action="cover"]').click(); await page.waitForTimeout(500);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');
  // kaldığın yerden devam
  await app(page, () => { const A = window.__app; A.startJourney(); });
  await page.waitForTimeout(500);
  await app(page, () => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); A.seek(7, {}); });
  await page.waitForTimeout(300);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.waitForTimeout(500);
  const resumed = await app(page, () => ({ visible: !document.getElementById('cover-resume')?.hidden, text: document.getElementById('cover-resume-text')?.textContent || '' }));
  ok(resumed.visible, 'Yenileme sonrası "Kaldığınız yerden devam et" görünür', resumed.text);
  if (resumed.visible) {
    await page.locator('#cover-resume').click(); await page.waitForTimeout(650);
    const r2 = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex }));
    ok(!r2.cover && r2.ch === 3 && r2.sc === 1, 'Devam et: kaldığı bölüm/sahneye döner', JSON.stringify(r2));
    await app(page, () => window.__app.pause({ save: false, pulse: false }));
  }

  // ---------------------------------------------------------------- 11. Mobil / tablet
  console.log('\n11) Mobil ve tablet yerleşimi (yatay taşma + altyazı)');
  for (const [label, w, h] of [['Mobil dikey (390×844)', 390, 844], ['Mobil yatay (844×390)', 844, 390], ['Tablet dikey (768×1024)', 768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    await app(page, () => {
      const A = window.__app;
      A.loadScene(1, 1, { autoplay: false, announce: false });
      A.pause({ save: false, pulse: false });
      A.seek(A.state.duration * 0.55, { noSave: true });
    });
    await page.waitForTimeout(300);
    const geom = await app(page, () => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      return {
        overlap, capTop: cap.top, sfBottom: sf.bottom, capBottom: cap.bottom, vh: window.innerHeight,
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
        capOverflow: cap.right - window.innerWidth,
      };
    });
    ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1 && geom.capBottom <= geom.vh + 1, `${label}: altyazı videonun altında ve ekranda`, JSON.stringify(geom));
    ok(geom.overflowX <= 1, `${label}: yatay taşma yok`, `${geom.overflowX}px`);
    await app(page, () => { const A = window.__app; A.openDrawer('ency', 'deep'); });
    await page.waitForTimeout(650);
    const drawerOverflow = await app(page, () => { const d = document.getElementById('encyclopedia').getBoundingClientRect(); return d.right - window.innerWidth; });
    ok(drawerOverflow <= 1, `${label}: ansiklopedi çekmecesi ekrana sığar`, `${drawerOverflow}px`);
    await app(page, () => window.__app.closeDrawer());
    await app(page, () => window.__app.openLab('spectrum')); await page.waitForTimeout(350);
    const labOverflow = await app(page, () => document.getElementById('lab-main').scrollWidth - document.getElementById('lab-main').clientWidth);
    ok(labOverflow <= 2, `${label}: laboratuvar içeriği yatay taşmaz`, `${labOverflow}px`);
    await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);
  }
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
  if (server) { try { server.kill(); } catch { /* */ } }
}

console.log(`\n${'─'.repeat(52)}`);
console.log(`Smoke testleri: ${passed} geçti, ${failed} başarısız`);
if (failed) {
  console.log('Başarısızlar:');
  failures.forEach((f) => console.log('  - ' + f));
  process.exit(1);
}
