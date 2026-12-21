// Uçtan uca smoke testleri — Playwright (headless Chrome/Edge)
// Sabit port kullanmaz: boş port bulur, dist yoksa derler, vite preview başlatır, iş bitince kapatır.
// Çalıştırma: npm test  (APP_URL verilirse mevcut sunucu kullanılır)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].find((p) => fs.existsSync(p));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reachable = async (url) => {
  try { const r = await fetch(url, { signal: AbortSignal.timeout(1500) }); return r.ok; } catch { return false; }
};
const freePort = () => new Promise((res, rej) => {
  const s = net.createServer();
  s.on('error', rej);
  s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); });
});

let base = process.env.APP_URL || '';
let server = null;
if (!base) {
  const distIndex = path.join(root, 'dist', 'index.html');
  if (!fs.existsSync(distIndex)) {
    console.log('(dist/ yok — önce derleniyor: npm run build)');
    const r = spawnSync(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'build'], { cwd: root, stdio: 'ignore' });
    if (r.status !== 0 || !fs.existsSync(distIndex)) { console.error('Derleme başarısız.'); process.exit(2); }
  }
  const port = await freePort();
  base = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(base)); i++) await sleep(250);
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
const readRO = (page, id) => page.locator(`#lab-main [data-ro="${id}"]`).innerText().catch(() => '');
const setRange = async (page, id, value) => page.evaluate(({ id, value }) => {
  const el = document.getElementById(id);
  el.value = String(value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}, { id, value });
const setSeg = async (page, wrapId, value) => page.locator(`#${wrapId} button[data-v="${value}"]`).click();

if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); process.exit(2); }
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--disable-features=CalculateNativeWinOcclusion'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

const KEY = 'gorsel-dersler-guc-v1';
try {
  await page.addInitScript(() => { try { if (!sessionStorage.getItem('__smoke_init')) { localStorage.clear(); sessionStorage.setItem('__smoke_init', '1'); } } catch { /* */ } });
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 25000 });
  await page.evaluate(() => document.fonts.ready);

  // ---------------------------------------------------------------- 1. Veri & kapak
  console.log('\n1) Veri bütünlüğü ve kapak');
  const meta = await app(page, () => {
    const A = window.__app;
    const scenes = A.chapters.flatMap((c) => c.scenes);
    const manifestScenes = Object.keys(A.manifest.scenes || {});
    const totalDur = manifestScenes.reduce((a, k) => a + (A.manifest.scenes[k].duration || 0), 0);
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: manifestScenes.length,
      duration: totalDur, total: A.totalNarrationSeconds(),
      quiz: A.chapters.reduce((a, c) => a + c.quiz.length, 0),
      deepMin: Math.min(...A.chapters.map((c) => c.deep.length)),
      deepTotal: A.chapters.reduce((a, c) => a + c.deep.length, 0),
      labs: new Set(A.chapters.map((c) => c.lab).filter(Boolean)).size,
      labChapters: A.chapters.filter((c) => c.lab).length,
      coverOpen: A.state.coverOpen,
      audioFiles: manifestScenes.filter((k) => A.manifest.scenes[k].file).length,
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 54, '54 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 54, 'Ses manifesti 54 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.duration > 2600 && meta.duration < 3100, 'Ses toplamı 43–52 dk aralığında', `${(meta.duration / 60).toFixed(1)} dk (${meta.duration.toFixed(1)} sn)`);
  ok(Math.abs(meta.total - meta.duration) < 60, 'Uygulama süreleri manifest ile uyumlu', `${meta.total.toFixed(1)} / ${meta.duration.toFixed(1)} sn`);
  ok(meta.quiz === 26, '26 açıklamalı quiz sorusu var', `${meta.quiz}`);
  ok(meta.deepTotal >= 65000 && meta.deepMin > 3000, 'Derinleşme notları ≥ 65 bin karakter', `${meta.deepTotal} karakter, en kısa ${meta.deepMin}`);
  ok(meta.labs === 6 && meta.labChapters >= 6, '6 laboratuvar ve en az 6 bölüm bağlantısı', `${meta.labs} lab · ${meta.labChapters} bölüm`);
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  ok((await page.locator('#cover-meta strong').allInnerTexts()).join('|').includes('54'), 'Kapak metası 54 sahne gösteriyor');
  const manifestFilesOk = await app(page, async () => {
    const A = window.__app; const keys = Object.keys(A.manifest.scenes);
    let okc = 0;
    for (const k of keys) { try { const r = await fetch(new URL(A.manifest.scenes[k].file, location.href)); if (r.ok) okc++; } catch { /* */ } }
    return okc;
  });
  ok(manifestFilesOk === 54, 'Tüm MP3 dosyaları erişilebilir', `${manifestFilesOk}/54`);

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(700);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing, audioReady: window.__app.state.audioReady, timer: window.__app.state.timerMode, title: window.__app.currentScene().title }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok(st.audioReady && !st.timer, 'Ses dosyası yüklendi (zamanlayıcı yedeğine düşülmedi)');
  ok(await page.locator('#cinema').getAttribute('aria-hidden') === 'false', 'Sinema sahnesi erişilebilir');
  await page.locator('#btn-play').click();
  await page.waitForTimeout(250);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await page.locator('#stage-frame').click({ position: { x: 600, y: 120 } });
  await page.keyboard.press('Space');
  await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.playing)) === true, 'Boşluk tuşu oynatmayı başlatır');
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await page.waitForTimeout(200);

  // ---------------------------------------------------------------- 3. Sahne gezinme
  console.log('\n3) Sahne gezinme (düğmeler ve klavye)');
  await page.locator('#btn-next').click();
  await page.waitForTimeout(450);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Sonraki sahne düğmesi: sahne 2');
  await page.locator('#btn-prev').click();
  await page.waitForTimeout(450);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Önceki sahne düğmesi: sahne 1');
  await page.keyboard.press('Shift+ArrowRight');
  await page.waitForTimeout(450);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Shift+→ sonraki sahne');
  await page.keyboard.press('Shift+ArrowLeft');
  await page.waitForTimeout(450);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Shift+← önceki sahne');
  await page.keyboard.press('KeyN');
  await page.waitForTimeout(450);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'N kısayolu sonraki sahne');
  await app(page, () => window.__app.loadScene(0, 0, { autoplay: false, announce: false }));
  await page.waitForTimeout(250);
  const tBefore = await app(page, () => window.__app.state.time);
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(250);
  const tAfter = await app(page, () => window.__app.state.time);
  ok(tAfter > tBefore + 3, '→ oku sahneyi ~5 sn ileri sarar', `${tBefore.toFixed(1)} → ${tAfter.toFixed(1)}`);

  // ---------------------------------------------------------------- 4. Zaman çizelgesi
  console.log('\n4) Zaman çizelgesi tıklama');
  const seg = await page.locator('.tl-seg[data-scene="2"]').boundingBox();
  if (seg) {
    await page.mouse.click(seg.x + seg.width * 0.5, seg.y + seg.height / 2);
    await page.waitForTimeout(650);
    const tl = await app(page, () => ({ sc: window.__app.state.sceneIndex, time: window.__app.state.time, dur: window.__app.state.duration }));
    ok(tl.sc === 2, 'Zaman çizelgesinde 3. segmente tıklama sahne 3’e atlar', JSON.stringify(tl));
    ok(tl.time > tl.dur * 0.35 && tl.time < tl.dur * 0.65, 'Tıklanan noktaya yakın zamana konumlanır', `${tl.time.toFixed(1)} / ${tl.dur.toFixed(1)}`);
  } else ok(false, 'Zaman çizelgesi segmenti bulunamadı');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(300);

  // ---------------------------------------------------------------- 5. Konsol kontrolleri
  console.log('\n5) Hız, altyazı, ses ve klavye kısayolları');
  const before = await app(page, () => ({ speed: window.__app.state.speed, cc: window.__app.state.cc, muted: window.__app.state.muted }));
  await page.locator('#btn-speed').click(); await page.waitForTimeout(150);
  const sp2 = await app(page, () => window.__app.state.speed);
  ok(sp2 !== before.speed, 'Hız düğmesi oynatma hızını değiştirir', `${before.speed}× → ${sp2}×`);
  await page.locator('#btn-speed').focus();
  await page.keyboard.press('Space'); await page.waitForTimeout(200);
  ok((await app(page, () => window.__app.state.speed)) !== sp2, 'Odaklı düğmede Space düğmeyi etkinleştirir (hız değişir)');
  ok((await app(page, () => window.__app.state.playing)) === false, 'Odaklı düğmede Space global oynatmayı tetiklemez');
  for (let i = 0; i < 6 && (await app(page, () => window.__app.state.speed)) !== 1; i++) { await page.locator('#btn-speed').click(); await page.waitForTimeout(80); }
  await page.locator('#btn-cc').click(); await page.waitForTimeout(150);
  ok((await app(page, () => window.__app.state.cc)) !== before.cc, 'CC düğmesi altyazıyı açar/kapatır');
  await page.keyboard.press('KeyC'); await page.waitForTimeout(150);
  ok((await app(page, () => window.__app.state.cc)) === before.cc, 'C kısayolu altyazıyı geri açar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(150);
  ok((await app(page, () => window.__app.state.muted)) !== before.muted, 'M kısayolu sesi kısar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(150);
  const sp3 = await app(page, () => window.__app.state.speed);
  await page.keyboard.press('KeyS'); await page.waitForTimeout(150);
  ok((await app(page, () => window.__app.state.speed)) !== sp3, 'S kısayolu hızı döndürür');
  for (let i = 0; i < 6 && (await app(page, () => window.__app.state.speed)) !== 1; i++) { await page.keyboard.press('KeyS'); await page.waitForTimeout(80); }
  // altyazı karaoke kontrolü
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.45, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(500);
  const cap = await app(page, () => {
    const el = document.querySelector('#captions');
    return { words: el.querySelectorAll('.w').length, done: el.querySelectorAll('.w.done').length, cur: el.querySelectorAll('.w.cur').length, active: el.querySelectorAll('.chunk.active').length, text: (el.textContent || '').trim().slice(0, 50), visible: !el.classList.contains('off') };
  });
  ok(cap.words > 50 && cap.active === 1, 'Altyazı kelimeleri sahne metniyle dolu', `${cap.words} kelime`);
  ok(cap.done > 0 && cap.cur === 1, 'Karaoke: geçmiş kelimeler işaretli, güncel kelime vurgulu', `done=${cap.done} cur=${cap.cur}`);
  ok(cap.visible, 'Altyazı katmanı açık');
  // kısayollar: B, Esc, D, Esc, L, Esc
  await page.keyboard.press('KeyB'); await page.waitForTimeout(400);
  ok(await page.locator('#sidebar').evaluate((el) => el.classList.contains('open')), 'B kısayolu Bölümler çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  await page.keyboard.press('KeyD'); await page.waitForTimeout(450);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'D kısayolu Derinleşme çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  await page.keyboard.press('KeyL'); await page.waitForTimeout(550);
  ok(await app(page, () => document.body.classList.contains('lab-open')), 'L kısayolu laboratuvarı açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(320);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Esc laboratuvarı kapatır');

  // ---------------------------------------------------------------- 6. Ansiklopedi
  console.log('\n6) Ansiklopedi çekmecesi: derinleşme, test, sözlük, tarihçe, topolojiler');
  await app(page, () => { const A = window.__app; A.loadScene(8, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click();
  await page.waitForTimeout(650);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .katex').count()) > 8, 'KaTeX formülleri derinleşme notlarında işlenir', `${await page.locator('#ency-body .katex').count()} formül`);
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir');
  ok((await page.locator('#ency-body .katex-error').count()) === 0, 'KaTeX hatası yok');
  await page.locator('.ency-tab[data-tab="quiz"]').click();
  await page.waitForTimeout(350);
  const quizInfo = await app(page, () => { const ch = window.__app.currentChapter(); return { n: document.querySelectorAll('.quiz-q').length, answers: ch.quiz.map((q) => q.answer) }; });
  ok(quizInfo.n === 2, 'Mini test 2 soru gösterir', `${quizInfo.n} soru`);
  if (await page.locator('.quiz-reset').count()) { await page.locator('.quiz-reset').click(); await page.waitForTimeout(250); }
  // önce yanlış cevap seçip sonra sıfırla → doğruları seç
  for (let qi = 0; qi < quizInfo.answers.length; qi++) {
    await page.locator(`.quiz-opt[data-quiz-q="${qi}"]`).nth((quizInfo.answers[qi] + 1) % 4).click();
    await page.waitForTimeout(250);
  }
  const wrongScore = (await page.locator('.quiz-score').innerText().catch(() => '')).replace(/\s+/g, ' ');
  ok(/0\s*\/\s*2/.test(wrongScore) && (await page.locator('.quiz-opt.wrong').count()) === 2 && (await page.locator('.quiz-opt.correct').count()) === 2, 'Yanlış cevapta doğru cevap işaretlenir ve skor 0/2 olur', wrongScore);
  await page.locator('.quiz-reset').click(); await page.waitForTimeout(300);
  for (let qi = 0; qi < quizInfo.answers.length; qi++) { await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click(); await page.waitForTimeout(250); }
  const quizAfter = (await page.locator('.quiz-score').innerText().catch(() => '')).replace(/\s+/g, ' ');
  ok(/2\s*\/\s*2/.test(quizAfter), 'Doğru cevaplar sonrası skor 2 / 2', quizAfter);
  ok((await page.locator('.quiz-exp').count()) === 2, 'Her soruda açıklama görünür');
  ok((await page.locator('.quiz-opt.correct').count()) === 2, 'Doğru seçenekler işaretlenir');
  const savedQuiz = await app(page, (KEY) => { const p = JSON.parse(localStorage.getItem(KEY) || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; }, KEY);
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları localStorage’a kaydedilir', JSON.stringify(savedQuiz));

  await page.locator('.ency-tab[data-tab="glossary"]').click();
  await page.waitForTimeout(350);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 130, 'Sözlük 130+ terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('mosfet');
  await page.waitForTimeout(300);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması listeyi daraltır', `mosfet → ${gSearch} sonuç`);
  await page.locator('#gloss-input').fill('kristal');
  await page.waitForTimeout(300);
  ok((await page.locator('#gloss-empty, .gloss-empty').count()) > 0 || (await page.locator('#gloss-list .gloss-item').count()) === 0, 'Bulunamayan aramada boş durum mesajı çıkar');
  await page.locator('#gloss-input').fill('');
  await page.locator('.g-chip[data-gch="7"]').click();
  await page.waitForTimeout(300);
  const gCh = await page.locator('#gloss-list .gloss-item').count();
  ok(gCh > 5 && gCh < gAll, 'Sözlük bölüm filtresi çalışır (Bölüm 07)', `${gCh} terim`);

  await page.locator('.ency-tab[data-tab="timeline"]').click();
  await page.waitForTimeout(650);
  const tlItems = await page.locator('#ency-body .tl-item').count();
  ok(tlItems === 16, 'Tarihçe 16 duraklı zaman tüneli listeler', `${tlItems} durak`);
  const tlImgs = await page.evaluate(() => [...document.querySelectorAll('#ency-body .tl-item img')].filter((i) => i.complete && i.naturalWidth > 100).length);
  ok(tlImgs >= 14, 'Tarihçe arşiv fotoğrafları yüklenir', `${tlImgs} görsel`);
  const tlLayout = await page.evaluate(() => {
    const item = document.querySelector('#ency-body .tl-item'); if (!item) return null;
    const fig = item.querySelector('.tl-figure').getBoundingClientRect();
    const txt = item.querySelector(':scope > div:last-child').getBoundingClientRect();
    const body = document.getElementById('ency-body').getBoundingClientRect();
    return { overlap: fig.right - txt.left, inside: txt.right <= body.right + 1 && fig.left >= body.left - 1 };
  });
  ok(tlLayout && tlLayout.overlap <= 0 && tlLayout.inside, 'Tarihçe görseli metin sütununa taşmaz', JSON.stringify(tlLayout));

  await page.locator('.ency-tab[data-tab="table"]').click();
  await page.waitForTimeout(400);
  const topoRows = await page.locator('#ency-body .topo-table tbody tr').count();
  ok(topoRows >= 12, 'Topolojiler sekmesi dönüştürücü seçim tablosunu gösterir', `${topoRows} satır`);
  ok((await page.locator('#ency-body .topo-table').innerText()).includes('Flyback'), 'Seçim tablosunda Flyback satırı var');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  ok(!(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open'))), 'Escape çekmeceyi kapatır');

  // hover tooltip / başlık güncellemesi
  await app(page, () => window.__app.loadScene(3, 0, { autoplay: false, announce: false }));
  await page.waitForTimeout(250);
  ok((await page.locator('#now-scene').innerText()).includes('BÖLÜM 03'), 'Konsol bölüm etiketi güncellenir', await page.locator('#now-scene').innerText());
  ok((await page.locator('#now-title').innerText()).length > 5, 'Konsol sahne başlığı görünür');

  // ---------------------------------------------------------------- 7. Bölümler çekmecesi
  console.log('\n7) Bölümler çekmecesi (13 bölüm)');
  await page.locator('#btn-chapters').click();
  await page.waitForTimeout(400);
  ok((await page.locator('#sidebar .ch-card').count()) === 13, 'Kenar çubuğu 13 bölüm kartı gösterir');
  await page.locator('#sidebar .ch-card[data-chapter="4"]').click();
  await page.waitForTimeout(650);
  const ch4 = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer, playing: window.__app.state.playing }));
  ok(ch4.ch === 4 && ch4.sc === 0 && ch4.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch4));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  ok((await app(page, () => window.__app.currentChapter().number)) === '04', 'Aktif bölüm 04 oldu');

  // ---------------------------------------------------------------- 8. 6 laboratuvar
  console.log('\n8) Altı interaktif laboratuvar');
  const labIds = ['buckboost', 'pwm', 'chb', 'loss', 'foc', 'grid'];
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(800);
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
    ok(info.open && info.canvas && info.controls > 0, `Lab "${id}" açılır, canvas ve kontroller hazır`, `${info.controls} kontrol, ${info.data} bayt PNG`);
    ok(info.navActive === id, `Lab "${id}" gezinmede aktif`, info.navActive);
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(250);
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }
  // Lab 01: buck → boost dönüşümü + slider
  await app(page, () => window.__app.openLab('buckboost'));
  await page.waitForTimeout(700);
  ok((await readRO(page, 'ro-vout')).includes('12,00'), 'Buck/Boost lab: varsayılan buck 12,00 V', await readRO(page, 'ro-vout'));
  await setSeg(page, 'r-topo', 'boost'); await page.waitForTimeout(300);
  ok((await readRO(page, 'ro-vout')).includes('48,00'), 'Buck/Boost lab: boost topolojisinde 48,00 V', await readRO(page, 'ro-vout'));
  ok((await readRO(page, 'ro-mode')).includes('CCM'), 'Buck/Boost lab: varsayılan CCM');
  await setSeg(page, 'r-topo', 'buckboost'); await setRange(page, 'r-r', 30); await setRange(page, 'r-l', 0); await setSeg(page, 'r-f', '500');
  await page.waitForTimeout(400);
  ok((await readRO(page, 'ro-mode')).includes('DCM'), 'Buck/Boost lab: hafif yükte DCM’ye geçer', await readRO(page, 'ro-mode'));
  const bbData = await app(page, () => document.getElementById('lab-canvas').toDataURL('image/png').length);
  await setRange(page, 'r-vin', 48); await page.waitForTimeout(300);
  const bbData2 = await app(page, () => document.getElementById('lab-canvas').toDataURL('image/png').length);
  ok(bbData2 !== bbData, 'Buck/Boost lab: parametre değişince çizim güncellenir');
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 02: PWM THD & cihaz değişimi
  await app(page, () => window.__app.openLab('pwm')); await page.waitForTimeout(700);
  ok((await readRO(page, 'ro-thd')).includes('%55'), 'PWM lab: D=%40 için THD ≈ %55,6', await readRO(page, 'ro-thd'));
  ok(/\d/.test(await readRO(page, 'ro-eff')) && (await readRO(page, 'ro-eff')).includes('%'), 'PWM lab: verim hesaplanır', await readRO(page, 'ro-eff'));
  const pwmEffSi = await readRO(page, 'ro-eff');
  await setSeg(page, 'r-dev', 'sic'); await page.waitForTimeout(400);
  ok((await readRO(page, 'ro-eff')) !== pwmEffSi, 'PWM lab: SiC MOSFET seçimi kayıp/verimi değiştirir', await readRO(page, 'ro-eff'));
  await setRange(page, 'r-f', 400); await page.waitForTimeout(350);
  ok((await readRO(page, 'ro-total')) !== '' && (await readRO(page, 'ro-tj')).includes('°C'), 'PWM lab: frekans 400 kHz’de sıcaklık/kayıp güncellenir', await readRO(page, 'ro-total'));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 03: CHB seviye/THD
  await app(page, () => window.__app.openLab('chb')); await page.waitForTimeout(700);
  ok((await readRO(page, 'ro-levels')).includes('5 seviye'), 'CHB lab: varsayılan 5 seviye', await readRO(page, 'ro-levels'));
  ok((await readRO(page, 'ro-thd')).includes('%17'), 'CHB lab: 5 seviyede THD ≈ %17', await readRO(page, 'ro-thd'));
  await setSeg(page, 'r-lev', '9'); await page.waitForTimeout(350);
  ok((await readRO(page, 'ro-levels')).includes('9 seviye') && (await readRO(page, 'ro-swtot')).includes('48'), 'CHB lab: 9 seviyede 48 anahtar', `${await readRO(page, 'ro-levels')} · ${await readRO(page, 'ro-swtot')}`);
  const thd9 = await readRO(page, 'ro-thd');
  ok(thd9.includes('%9') || thd9.includes('%8'), 'CHB lab: 9 seviyede THD ≈ %9', thd9);
  await setSeg(page, 'r-lev', '2'); await page.waitForTimeout(350);
  ok((await readRO(page, 'ro-thd')).includes('%48'), 'CHB lab: 2 seviye kare THD %48,3', await readRO(page, 'ro-thd'));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 04: kayıp / verim bütçesi + sıcaklık
  await app(page, () => window.__app.openLab('loss')); await page.waitForTimeout(700);
  const lossEff = await readRO(page, 'ro-eff');
  ok(lossEff.includes('%') && (await readRO(page, 'ro-tj')).includes('°C'), 'Kayıp lab: verim ve T_j hesaplanır', `${lossEff} · ${await readRO(page, 'ro-tj')}`);
  await setSeg(page, 'r-dev', 'igbt'); await page.waitForTimeout(400);
  ok((await readRO(page, 'ro-total')) !== '' && (await readRO(page, 'ro-eff')) !== lossEff, 'Kayıp lab: IGBT seçimi bütçeyi değiştirir', await readRO(page, 'ro-eff'));
  const trNum = (s) => { const m = String(s).match(/-?[\d.]+(?:,\d+)?/); return m ? parseFloat(m[0].replace(/\./g, '').replace(',', '.')) : NaN; };
  await setRange(page, 'r-rth', 6); await setRange(page, 'r-iout', 60); await page.waitForTimeout(500);
  ok(trNum(await readRO(page, 'ro-tj')) > 150, 'Kayıp lab: yüksek güç + zayıf soğutucuda T_j sınırı aşar', await readRO(page, 'ro-tj'));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 05: FOC simülasyonu
  await app(page, () => window.__app.openLab('foc')); await page.waitForTimeout(2200);
  const foc1 = { speed: await readRO(page, 'ro-speed'), torque: await readRO(page, 'ro-torque'), mode: await readRO(page, 'ro-mode'), mag: await readRO(page, 'ro-vmag') };
  ok(parseFloat(foc1.speed.replace(/\./g, '').replace(',', '.')) > 2500, 'FOC lab: motor 3000 d/d referansına yaklaşır', foc1.speed);
  ok(parseFloat(foc1.torque.replace(',', '.')) > 5, 'FOC lab: yük torku kadar tork üretir', foc1.torque);
  ok(foc1.mag.includes('/'), 'FOC lab: gerilim sınırı izlenir', foc1.mag);
  await setRange(page, 'r-speed', 9000); await setRange(page, 'r-load', 2); await page.waitForTimeout(2600);
  const foc2 = { speed: await readRO(page, 'ro-speed'), mode: await readRO(page, 'ro-mode') };
  ok(foc2.speed !== foc1.speed && foc2.mode.length > 2, 'FOC lab: hız referansı değişince simülasyon yanıt verir', `${foc2.speed} · ${foc2.mode}`);
  await setRange(page, 'r-id', -70); await page.waitForTimeout(3000);
  const foc3 = { speed: await readRO(page, 'ro-speed'), id: await readRO(page, 'ro-id'), mode: await readRO(page, 'ro-mode') };
  ok(parseFloat(foc3.speed.replace(/\./g, '').replace(',', '.')) > 5000 && foc3.mode.toLowerCase().includes('alan') && parseFloat(foc3.id.replace(',', '.')) < -10, 'FOC lab: negatif i_d ile alan zayıflatma devreye girer', `${foc3.speed} · ${foc3.id} · ${foc3.mode}`);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 06: Şebeke & PLL
  await app(page, () => window.__app.openLab('grid')); await page.waitForTimeout(1500);
  const grid1 = { pll: await readRO(page, 'ro-pll'), freq: await readRO(page, 'ro-freq'), p: await readRO(page, 'ro-p'), thd: await readRO(page, 'ro-thd') };
  ok(grid1.pll.includes('KİLİTLİ'), 'Şebeke lab: PLL 50 Hz’e kilitlenir', grid1.pll);
  ok(grid1.p.includes('8,0') || grid1.p.includes('8,00'), 'Şebeke lab: 8 kW aktif güç komutu', grid1.p);
  ok(grid1.thd.includes('%'), 'Şebeke lab: LCL THD kestirimi hesaplanır', grid1.thd);
  await setRange(page, 'r-f', 51.5); await page.waitForTimeout(1600);
  ok((await readRO(page, 'ro-freq')).includes('51,5') || (await readRO(page, 'ro-freq')).includes('51,4') || (await readRO(page, 'ro-freq')).includes('51,6'), 'Şebeke lab: PLL 51,5 Hz’e yeniden kilitlenir', await readRO(page, 'ro-freq'));
  await setRange(page, 'r-p', 14); await setRange(page, 'r-q', 3); await page.waitForTimeout(600);
  ok((await readRO(page, 'ro-p')).includes('14'), 'Şebeke lab: 14 kW aktif güç takibi', await readRO(page, 'ro-p'));
  await setRange(page, 'r-q', -4); await page.waitForTimeout(500);
  ok(trNum(await readRO(page, 'ro-q')) < -3.5, 'Şebeke lab: reaktif güç yön değiştirir', await readRO(page, 'ro-q'));
  // lab gezinme + ilgili bölümü aç
  await page.locator('.lab-tab[data-lab="qam"], .lab-tab[data-lab="loss"]').first().click();
  await page.waitForTimeout(600);
  ok((await page.locator('.lab-tab.active').getAttribute('data-lab')) === 'loss', 'Lab gezinme çubuğuyla başka laboratuvara geçilir');
  ok((await page.locator('#lab-top-title').innerText()).length > 3, 'Lab başlığı güncellenir');
  await app(page, () => window.__app.openLab('grid')); await page.waitForTimeout(500);
  await page.locator('#lab-open-chapter').click();
  await page.waitForTimeout(900);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 9 && st.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp Bölüm 09’u açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await app(page, () => window.__app.openLab('grid')); await page.waitForTimeout(400);
  await page.locator('#lab-close').click(); await page.waitForTimeout(300);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Kapat düğmesi laboratuvarı kapatır');

  // ---------------------------------------------------------------- 9. Bölüm sonu & final kartı
  console.log('\n9) Bölüm sonu kartı, final kartı ve devam etme');
  await app(page, () => { const A = window.__app; A.goToChapter(0, { autoplay: false, announce: false }); A.loadScene(0, 2, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(550);
  ok(await page.locator('#end-card').evaluate((el) => el.classList.contains('show')), 'Bölüm bitince kapanış kartı açılır');
  ok((await page.locator('#end-card .end-title').innerText()).includes('Sıradaki durak'), 'Kart sıradaki bölümü duyurur');
  const completed = await app(page, (KEY) => { const p = JSON.parse(localStorage.getItem(KEY) || '{}'); return Object.keys(p.completed || {}).length; }, KEY);
  ok(completed >= 1, 'Tamamlanan sahne localStorage’a yazılır', `${completed} sahne`);
  await page.locator('#end-card [data-end-action="next"]').click();
  await page.waitForTimeout(800);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended, playing: window.__app.state.playing }));
  ok(st.ch === 1 && st.sc === 0 && !st.ended, '“Sonraki Bölüm” düğmesi 01. bölümü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  ok(!(await page.locator('#end-card').evaluate((el) => el.classList.contains('show'))), 'Bölüm geçişinde kapanış kartı gizlenir');
  // final kartı
  await app(page, () => { const A = window.__app; A.loadScene(12, 3, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(550);
  const endTxt = (await page.locator('#end-card').innerText()).replace(/\s+/g, ' ');
  ok(endTxt.includes('YOLCULUK TAMAMLANDI'), 'Son bölüm sonunda “Yolculuk Tamamlandı” kartı görünür');
  ok(endTxt.includes('Sıfırdan Güce'), 'Final kartı dersin adını taşır');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1, 'Final kartında yeniden başlat düğmesi var');
  await page.locator('#end-card [data-end-action="cover"]').click();
  await page.waitForTimeout(650);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');
  // kaldığın yerden devam
  await app(page, () => window.__app.startJourney());
  await page.waitForTimeout(600);
  await app(page, () => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); A.seek(7, {}); });
  await page.waitForTimeout(350);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 25000 });
  await page.waitForTimeout(550);
  const resumed = await app(page, () => ({ visible: !document.getElementById('cover-resume')?.hidden, text: document.getElementById('cover-resume-text')?.textContent || '' }));
  ok(resumed.visible, 'Yenileme sonrası “Kaldığın yerden devam et” görünür', resumed.text);
  if (resumed.visible) {
    await page.locator('#cover-resume').click();
    await page.waitForTimeout(750);
    const r2 = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex }));
    ok(!r2.cover && r2.ch === 3 && r2.sc === 1, 'Devam et: kaldığı bölüm/sahneye döner', JSON.stringify(r2));
    await app(page, () => window.__app.pause({ save: false, pulse: false }));
  }

  // ---------------------------------------------------------------- 10. Mobil / tablet
  console.log('\n10) Mobil ve tablet yerleşimi');
  for (const [label, w, h] of [['Mobil dikey (390×844)', 390, 844], ['Mobil yatay (844×390)', 844, 390], ['Tablet dikey (768×1024)', 768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    await app(page, () => { const A = window.__app; A.loadScene(3, 1, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.seek(A.state.duration * 0.55, { noSave: true }); });
    await page.waitForTimeout(400);
    const geom = await app(page, () => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      return { overlap, capTop: cap.top, sfBottom: sf.bottom, capBottom: cap.bottom, vh: window.innerHeight, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, active: document.querySelectorAll('#captions .chunk.active').length };
    });
    ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1 && geom.capBottom <= geom.vh + 1, `${label}: altyazı videonun üstüne binmez`, JSON.stringify(geom));
    ok(geom.sw <= geom.cw + 1, `${label}: yatay taşma yok`, `${geom.sw} > ${geom.cw}`);
    ok(geom.active === 1, `${label}: aktif altyazı parçası görünür`);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await app(page, () => window.__app.showCover());
  await page.waitForTimeout(500);
  const coverMobile = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, titleVisible: !!document.querySelector('.cover-title')?.offsetParent }));
  ok(coverMobile.sw <= coverMobile.cw + 1 && coverMobile.titleVisible, 'Kapak yatay taşmaz, başlık görünür', JSON.stringify(coverMobile));

  // ---------------------------------------------------------------- 11. Konsol hataları
  console.log('\n11) Konsol / sayfa hataları');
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
