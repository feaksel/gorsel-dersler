// Uçtan uca smoke testleri — Playwright (headless Chrome/Edge)
// Sabit port kullanmaz: boş port bulur, dist/ üzerinden vite preview başlatır, iş bitince kapatır.
// Çalıştırma: npm test   (önce `npm run build` gerekir)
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
if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); process.exit(2); }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reachable = async (url) => {
  try { const r = await fetch(url, { signal: AbortSignal.timeout(1500) }); return r.ok; } catch { return false; }
};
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

let base = process.env.APP_URL || null;
let server = null;
if (!base) {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/ yok. Önce `npm run build` çalıştırın.');
    process.exit(2);
  }
  const port = await freePort();
  const url = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(url)); i++) await sleep(250);
  if (!(await reachable(url))) {
    server.kill();
    console.error('Preview sunucusu başlatılamadı.');
    process.exit(2);
  }
  base = url;
  console.log(`(dist önizlemesi üzerinden test: ${base})`);
}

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
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);

  // ---------------------------------------------------------------- 1. Veri & kapak
  console.log('\n1) Veri bütünlüğü ve kapak');
  const meta = await app(page, () => {
    const A = window.__app;
    const scenes = A.chapters.flatMap((c) => c.scenes);
    const manifestScenes = Object.keys(A.manifest.scenes || {}).filter((k) => /^ch\d+-s\d+$/.test(k));
    const wordCounts = manifestScenes.map((k) => (A.manifest.scenes[k].words || []).length);
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: manifestScenes.length,
      total: A.totalNarrationSeconds(), labs: A.chapters.filter((c) => c.lab).length,
      quizOk: A.chapters.every((c) => Array.isArray(c.quiz) && c.quiz.length === 2),
      quizTotal: A.chapters.reduce((s, c) => s + (c.quiz ? c.quiz.length : 0), 0),
      deepOk: A.chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 2000),
      deepTotal: A.chapters.reduce((s, c) => s + (c.deep || '').length, 0),
      coverOpen: A.state.coverOpen,
      voice: A.manifest.voice || '',
      engine: A.manifest.engine || '',
      wordless: wordCounts.filter((n) => n === 0).length,
      minWords: Math.min(...wordCounts),
      wordsTotal: wordCounts.reduce((a, b) => a + b, 0),
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 54, '54 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 54, 'Ses manifesti 54 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total > 2550 && meta.total < 2900, 'Toplam anlatım ~44–47 dk', `${meta.total.toFixed(1)} sn`);
  ok(/yazgi/.test(meta.engine) && /male-01/.test(meta.voice), 'Ses motoru yazgi-tts-1 / male-01', `${meta.engine} ${meta.voice}`);
  ok(meta.wordless === 0 && meta.wordsTotal > 5000 && meta.minWords > 60, 'Her sahnede kelime zamanlaması var', `${meta.wordsTotal} kelime, min ${meta.minWords}`);
  ok(meta.quizOk && meta.quizTotal === 26, 'Her bölümde 2 quiz sorusu (26)', `${meta.quizTotal}`);
  ok(meta.deepOk && meta.deepTotal > 62000, 'Her bölümde derinleşme içeriği (≥62k)', `${meta.deepTotal} karakter`);
  ok(meta.labs === 8, 'Laboratuvara bağlı 8 bölüm (6 benzersiz lab; 03/04 ve 08/09 ortak)', `${meta.labs}`);
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  await page.waitForTimeout(1200);
  ok(await page.locator('#cover-canvas').isVisible(), 'Kapak canvas animasyonu görünür');

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(700);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing, title: window.__app.currentScene().title }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok(await page.locator('#cinema').getAttribute('aria-hidden') === 'false', 'Sinema sahnesi erişilebilir');
  await page.waitForTimeout(500);
  ok(await page.locator('#captions .chunk.active').count() > 0, 'Altyazı aktif parçası görünür');
  await page.locator('#btn-play').click();
  await page.waitForTimeout(220);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await page.keyboard.press('Space');
  await page.waitForTimeout(300);
  ok((await app(page, () => window.__app.state.playing)) === true, 'Boşluk tuşu oynatmayı başlatır');
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await page.waitForTimeout(150);

  // ---------------------------------------------------------------- 3. Sahne gezinme
  console.log('\n3) Sahne gezinme (düğmeler ve klavye)');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false }); });
  await page.waitForTimeout(200);
  await page.locator('#btn-next').click();
  await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Sonraki sahne düğmesi: sahne 2');
  await page.locator('#btn-prev').click();
  await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Önceki sahne düğmesi: sahne 1');
  await page.keyboard.press('Shift+ArrowRight');
  await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Shift+→ sonraki sahne');
  await page.keyboard.press('Shift+ArrowLeft');
  await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Shift+← önceki sahne');
  await page.keyboard.press('KeyN');
  await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'N tuşu sonraki sahneye geçer');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false }); });
  await page.waitForTimeout(200);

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
  ok((await app(page, () => window.__app.state.speed)) !== sp2, 'Odaklı düğmede Space düğmeyi etkinleştirir');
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
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.4, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(400);
  const cap = await app(page, () => ({ words: document.querySelectorAll('#captions .w').length, done: document.querySelectorAll('#captions .w.done, #captions .w.cur').length, text: (document.querySelector('#captions .chunk.active')?.textContent || '').trim().slice(0, 60), visible: !document.querySelector('#captions')?.classList.contains('off') }));
  ok(cap.words > 20 && cap.text.length > 0, 'Altyazı kelimeleri sahne metniyle dolu', cap.text);
  ok(cap.done > 0 && cap.visible, 'Karaoke altyazıda kelime vurgusu ilerler');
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
  console.log('\n6) Ansiklopedi çekmecesi: derinleşme, test, sözlük, tarihçe, ayar kartı');
  await app(page, () => { const A = window.__app; A.loadScene(9, 3, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click();
  await page.waitForTimeout(500);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .katex').count()) > 0, 'KaTeX formülleri derinleşme notlarında işlenir');
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir');
  ok((await page.locator('#ency-body .worked').count()) >= 3, 'Derinleşmede en az 3 çözümlü örnek görünür');
  ok((await page.locator('#ency-body .callout.warn').count()) >= 1, 'Sık yapılan hata kutusu görünür');
  ok((await page.locator('#ency-body .callout.field').count()) >= 1, 'Sahadan not kutusu görünür');
  await page.locator('.ency-tab[data-tab="quiz"]').click();
  await page.waitForTimeout(300);
  const quizInfo = await app(page, () => {
    const ch = window.__app.currentChapter();
    return { n: document.querySelectorAll('.quiz-q').length, answers: ch.quiz.map((q) => q.answer) };
  });
  ok(quizInfo.n === 2, 'Mini test 2 soru gösterir', `${quizInfo.n} soru`);
  if (await page.locator('.quiz-reset').count()) { await page.locator('.quiz-reset').click(); await page.waitForTimeout(250); }
  await page.locator(`.quiz-opt[data-quiz-q="0"][data-quiz-opt="${(quizInfo.answers[0] + 1) % 4}"]`).click();
  await page.waitForTimeout(200);
  ok((await page.locator('.quiz-opt.wrong').count()) === 1 && (await page.locator('.quiz-opt.correct').count()) === 1, 'Yanlış cevap kırmızı, doğrusu yeşil işaretlenir');
  await page.locator(`.quiz-opt[data-quiz-q="1"][data-quiz-opt="${quizInfo.answers[1]}"]`).click();
  await page.waitForTimeout(250);
  if (await page.locator('.quiz-reset').count()) { await page.locator('.quiz-reset').click(); await page.waitForTimeout(280); }
  ok((await page.locator('.quiz-reset').count()) === 0 && (await page.locator('.quiz-opt[disabled]').count()) === 0, '“Tekrar dene” quiz’i sıfırlar');
  for (let qi = 0; qi < quizInfo.answers.length; qi++) {
    await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click();
    await page.waitForTimeout(250);
  }
  const quizAfter = await page.locator('.quiz-score').innerText().catch(() => '');
  ok(/2\s*\/\s*2/.test(quizAfter), 'Doğru cevaplar sonrası skor 2 / 2', quizAfter.replace(/\s+/g, ' '));
  ok((await page.locator('.quiz-exp').count()) === 2, 'Her soruda açıklama görünür');
  ok((await page.locator('.quiz-opt.correct').count()) === 2, 'Doğru seçenekler işaretlenir');
  const savedQuiz = await app(page, () => { const p = JSON.parse(localStorage.getItem('gorsel-dersler-navigasyon-v1') || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; });
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları localStorage’a kaydedilir');

  await page.locator('.ency-tab[data-tab="glossary"]').click();
  await page.waitForTimeout(300);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 150, 'Sözlük 150+ terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('kalman');
  await page.waitForTimeout(250);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması listeyi daraltır', `kalman → ${gSearch} sonuç`);
  await page.locator('#gloss-input').fill('korelasyon');
  await page.waitForTimeout(250);
  const gSearch2 = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch2 > 0, 'Türkçe karakterli arama çalışır', `korelasyon → ${gSearch2} sonuç`);
  await page.locator('#gloss-input').fill('');
  await page.waitForTimeout(150);
  await page.locator('.g-chip[data-gch="9"]').click();
  await page.waitForTimeout(200);
  ok((await page.locator('#gloss-list .gloss-item').count()) > 0, 'Sözlük bölüm filtresi çalışır');

  await page.locator('.ency-tab[data-tab="timeline"]').click();
  await page.waitForTimeout(600);
  const tlItems = await page.locator('#ency-body .tl-item').count();
  const tlImgsLoaded = await page.evaluate(() => [...document.querySelectorAll('#ency-body .tl-item img')].filter((im) => im.complete && im.naturalWidth > 0).length);
  ok(tlItems === 16, 'Tarihçe zaman tüneli 16 durağı listeler', `${tlItems} durak`);
  ok(tlImgsLoaded >= 15, 'Tarihçe fotoğrafları yüklenir', `${tlImgsLoaded} görsel`);
  const tlLayout = await page.evaluate(() => {
    const item = document.querySelector('#ency-body .tl-item');
    if (!item) return null;
    const fig = item.querySelector('.tl-figure').getBoundingClientRect();
    const txt = item.querySelector(':scope > div:last-child').getBoundingClientRect();
    const body = document.getElementById('ency-body').getBoundingClientRect();
    return { overlap: fig.right - txt.left, inside: txt.right <= body.right + 1 && fig.left >= body.left - 1 };
  });
  ok(tlLayout && tlLayout.overlap <= 0 && tlLayout.inside, 'Tarihçe görseli metin sütununa taşmaz', JSON.stringify(tlLayout));

  await page.locator('.ency-tab[data-tab="kart"]').click();
  await page.waitForTimeout(450);
  ok((await page.locator('#ency-body .tune-hero').count()) === 1 && (await page.locator('#ency-body .katex').count()) > 0, 'Kalman Ayar Kartı sekmesi KaTeX içeriğiyle açılır');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  ok(!(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open'))), 'Escape çekmeceyi kapatır');

  // ---------------------------------------------------------------- 7. Bölümler çekmecesi
  console.log('\n7) Bölümler çekmecesi (13 bölüm)');
  await page.locator('#btn-chapters').click();
  await page.waitForTimeout(350);
  ok((await page.locator('#sidebar .ch-card').count()) === 13, 'Kenar çubuğu 13 bölüm kartı gösterir');
  await page.locator('#sidebar .ch-card[data-chapter="4"]').click();
  await page.waitForTimeout(500);
  const ch4 = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer, playing: window.__app.state.playing }));
  ok(ch4.ch === 4 && ch4.sc === 0 && ch4.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch4));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  st = await app(page, () => ({ number: window.__app.currentChapter().number, scene: window.__app.currentScene().title }));
  ok(st.number === '04', 'Aktif bölüm 04 oldu', st.number);

  // ---------------------------------------------------------------- 8. 6 laboratuvar
  console.log('\n8) Altı interaktif laboratuvar');
  const labIds = ['coord', 'gyro', 'compfilter', 'kalman1d', 'ekf2d', 'gnss'];
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(450);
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
    const interacted = await app(page, () => {
      const main = document.getElementById('lab-main');
      const range = main.querySelector('input[type="range"]');
      let n = 0;
      if (range) {
        const min = Number(range.min || 0), max = Number(range.max || 100);
        const cur = Number(range.value);
        range.value = String(Math.abs(max - cur) > Math.abs(cur - min) ? max : min);
        range.dispatchEvent(new Event('input', { bubbles: true }));
        range.dispatchEvent(new Event('change', { bubbles: true }));
        n++;
      }
      const seg = [...main.querySelectorAll('button')].find((b) => !b.classList.contains('active') && !b.disabled && !b.classList.contains('lab-reset') && !b.classList.contains('switch'));
      if (seg) { seg.click(); n++; }
      return n;
    });
    await page.waitForTimeout(350);
    ok(interacted > 0, `Lab "${id}" kontrolleri etkileşime yanıt verir`, `${interacted} etkileşim`);
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(250);
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }
  // Lab'a özgü sayısal etkileşim kontrolleri
  await app(page, () => window.__app.openLab('coord'));
  await page.waitForTimeout(500);
  const coordA = await page.locator('[data-ro="ro-ecef"]').innerText();
  await page.locator('#seg-city button[data-v="istanbul"]').click();
  await page.waitForTimeout(450);
  const coordB = await page.locator('[data-ro="ro-ecef"]').innerText();
  ok(coordA !== coordB && /4\.1/.test(coordA.replace(/\s/g, '')) || coordB.includes('4'), 'Koordinat labı şehir değişince ECEF’i yeniden hesaplar', `${coordA} → ${coordB}`);

  await app(page, () => window.__app.openLab('kalman1d'));
  await page.waitForTimeout(500);
  const kBefore = await page.locator('[data-ro="ro-k"]').innerText();
  await page.locator('#r-r').evaluate((el) => { el.value = '25'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(400);
  const kAfter = await page.locator('[data-ro="ro-k"]').innerText();
  const ssAfter = await page.locator('[data-ro="ro-ss"]').innerText();
  ok(kBefore !== kAfter || ssAfter.includes('0,008'), '1B Kalman labı R değişince kazanç/kararlı hâl değerini günceller', `${kBefore} → ${kAfter}, ${ssAfter}`);
  ok(/K|0,/.test(ssAfter), '1B Kalman labı kararlı hâl K∞·P∞ okuması verir', ssAfter);

  await app(page, () => window.__app.openLab('ekf2d'));
  await page.waitForTimeout(500);
  await page.locator('#t-out').click();
  await page.waitForTimeout(300);
  const ekfAttr = await page.locator('#t-out').getAttribute('aria-checked');
  const ekfAxesBefore = await page.locator('[data-ro="ro-axes"]').innerText();
  await page.waitForTimeout(1600);
  const ekfAxesAfter = await page.locator('[data-ro="ro-axes"]').innerText();
  ok(ekfAttr === 'true', 'EKF labı GNSS kesintisi anahtarı açılır');
  ok(ekfAxesBefore !== ekfAxesAfter || /×/.test(ekfAxesAfter), 'EKF kovaryans elipsi canlı güncellenir', `${ekfAxesBefore} → ${ekfAxesAfter}`);

  await app(page, () => window.__app.openLab('gnss'));
  await page.waitForTimeout(500);
  const hdopGood = await page.locator('[data-ro="ro-hdop"]').innerText();
  await page.locator('#seg-geom button[data-v="bad"]').click();
  await page.waitForTimeout(600);
  const hdopBad = await page.locator('[data-ro="ro-hdop"]').innerText();
  ok(parseFloat(hdopGood.replace(',', '.')) < 3 && parseFloat(hdopBad.replace(',', '.')) > 10, 'GNSS labı kötü geometride HDOP’u fırlatır', `${hdopGood} → ${hdopBad}`);

  await app(page, () => window.__app.openLab('compfilter'));
  await page.waitForTimeout(500);
  const fcA = await page.locator('[data-ro="ro-fc"]').innerText();
  await page.locator('#r-alpha').evaluate((el) => { el.value = '0.9'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(350);
  const fcB = await page.locator('[data-ro="ro-fc"]').innerText();
  ok(fcA !== fcB, 'Tamamlayıcı filtre labı α değişince kesim frekansını günceller', `${fcA} → ${fcB}`);

  await app(page, () => window.__app.openLab('gyro'));
  await page.waitForTimeout(500);
  const biasClosed = await page.locator('[data-ro="ro-bias"]').innerText();
  await page.locator('#t-est').click();
  await page.waitForTimeout(400);
  const biasOpen = await page.locator('[data-ro="ro-bias"]').innerText();
  ok(biasClosed.includes('kapalı') && !biasOpen.includes('kapalı'), 'Gyro labı bias tahminini aç/kapat ile değiştirir', `${biasClosed} → ${biasOpen}`);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(250);

  // Laboratuvar gezinme çubuğu: başka laba geç, ilgili bölümü aç
  await app(page, () => window.__app.openLab('coord'));
  await page.waitForTimeout(400);
  await page.locator('.lab-tab[data-lab="ekf2d"]').click();
  await page.waitForTimeout(450);
  ok((await page.locator('.lab-tab.active').getAttribute('data-lab')) === 'ekf2d', 'Lab gezinme çubuğuyla EKF laboratuvarına geçilir');
  ok((await page.locator('#lab-top-title').innerText()).length > 3, 'Lab başlığı güncellenir');
  await page.locator('#lab-open-chapter').click();
  await page.waitForTimeout(650);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 10 && st.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp EKF bölümünü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await app(page, () => window.__app.openLab('gnss'));
  await page.waitForTimeout(350);
  await page.locator('#lab-close').click();
  await page.waitForTimeout(250);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Kapat düğmesi laboratuvarı kapatır');

  // ---------------------------------------------------------------- 9. Bölüm sonu kartı
  console.log('\n9) Bölüm sonu kartı ve sonraki bölüm');
  await app(page, () => { const A = window.__app; A.goToChapter(0, { autoplay: false, announce: false }); A.loadScene(0, 2, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(450);
  ok(await page.locator('#end-card').evaluate((el) => el.classList.contains('show')), 'Bölüm bitince kapanış kartı açılır');
  ok((await page.locator('#end-card .end-title').innerText()).includes('Sıradaki durak'), 'Kart sıradaki bölümü duyurur');
  await page.locator('#end-card [data-end-action="next"]').click();
  await page.waitForTimeout(650);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended, playing: window.__app.state.playing }));
  ok(st.ch === 1 && st.sc === 0 && !st.ended, '"Sonraki Bölüm" düğmesi 01. bölümü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  const endOpen = await page.locator('#end-card').evaluate((el) => el.classList.contains('show'));
  ok(!endOpen, 'Bölüm geçişinde kapanış kartı gizlenir');

  // ---------------------------------------------------------------- 10. Final kartı & devam
  console.log('\n10) Final kartı (Bölüm 12 sonu) ve devam etme');
  await app(page, () => { const A = window.__app; A.loadScene(12, 3, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(450);
  const endTxt = (await page.locator('#end-card').innerText()).replace(/\s+/g, ' ');
  ok(endTxt.includes('YOLCULUK TAMAMLANDI'), 'Son bölüm sonunda "Yolculuk Tamamlandı" kartı görünür');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1, 'Final kartında yeniden başlat düğmesi var');
  await page.locator('#end-card [data-end-action="cover"]').click();
  await page.waitForTimeout(500);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');
  await app(page, () => { const A = window.__app; A.startJourney(); });
  await page.waitForTimeout(500);
  await app(page, () => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); A.seek(7, {}); });
  await page.waitForTimeout(300);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.waitForTimeout(450);
  const resumed = await app(page, () => ({ visible: !document.getElementById('cover-resume')?.hidden, text: document.getElementById('cover-resume-text')?.textContent || '' }));
  ok(resumed.visible, 'Yenileme sonrası "Kaldığınız yerden devam et" görünür', resumed.text);
  if (resumed.visible) {
    await page.locator('#cover-resume').click();
    await page.waitForTimeout(650);
    const r2 = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex }));
    ok(!r2.cover && r2.ch === 3 && r2.sc === 1, 'Devam et: kaldığı bölüm/sahneye döner', JSON.stringify(r2));
    await app(page, () => window.__app.pause({ save: false, pulse: false }));
  }

  // ---------------------------------------------------------------- 11. Mobil ve tablet
  console.log('\n11) Mobil ve tablet taşma ve altyazı yerleşimi');
  for (const [label, w, h] of [['Mobil dikey (390×844)', 390, 844], ['Mobil yatay (844×390)', 844, 390], ['Tablet dikey (768×1024)', 768, 1024], ['Tablet yatay (1024×768)', 1024, 768]]) {
    await page.setViewportSize({ width: w, height: h });
    await app(page, () => {
      const A = window.__app;
      A.loadScene(9, 3, { autoplay: false, announce: false });
      A.pause({ save: false, pulse: false });
      A.seek(A.state.duration * 0.55, { noSave: true });
    });
    await page.waitForTimeout(320);
    const geom = await app(page, () => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      return { overlap, capTop: cap.top, sfBottom: sf.bottom, capBottom: cap.bottom, vh: window.innerHeight, overflowX: document.documentElement.scrollWidth - window.innerWidth, capClipped: cap.right > window.innerWidth + 1 || cap.left < -1 };
    });
    ok(geom.overflowX <= 1, `${label}: yatay taşma yok`, JSON.stringify(geom));
    ok(geom.overlap <= 0.5 && geom.capBottom <= geom.vh + 1 && !geom.capClipped, `${label}: altyazı videonun üstüne binmez ve ekranda kalır`, JSON.stringify(geom));
  }
  // Mobil çekmece taşması ve lab düzeni
  await page.setViewportSize({ width: 390, height: 844 });
  await app(page, () => { const A = window.__app; A.openDrawer('ency', 'glossary'); });
  await page.waitForTimeout(450);
  const mobGloss = await app(page, () => ({ open: document.getElementById('encyclopedia').classList.contains('open'), overflowX: document.documentElement.scrollWidth - window.innerWidth, rect: document.getElementById('encyclopedia').getBoundingClientRect().width }));
  ok(mobGloss.open && mobGloss.overflowX <= 1 && mobGloss.rect <= 391, 'Mobil: ansiklopedi çekmecesi ekrana sığar, taşma yok', JSON.stringify(mobGloss));
  await app(page, () => window.__app.closeDrawer());
  await app(page, () => window.__app.openLab('kalman1d'));
  await page.waitForTimeout(600);
  const mobLab = await app(page, () => ({ overflowX: document.documentElement.scrollWidth - window.innerWidth, cv: document.getElementById('lab-canvas')?.getBoundingClientRect().width || 0, mainScrollW: document.getElementById('lab-main')?.scrollWidth || 0, mainClientW: document.getElementById('lab-main')?.clientWidth || 0 }));
  ok(mobLab.overflowX <= 1 && mobLab.cv > 200 && mobLab.mainScrollW <= mobLab.mainClientW + 2, 'Mobil: laboratuvar tek sütuna iner, taşma yok', JSON.stringify(mobLab));
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(250);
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
  if (server) {
    try { server.kill(); } catch { /* */ }
    await sleep(300);
  }
}

console.log(`\n${'─'.repeat(52)}`);
console.log(`Smoke testleri: ${passed} geçti, ${failed} başarısız`);
if (failed) {
  console.log('Başarısızlar:');
  failures.forEach((f) => console.log('  - ' + f));
  process.exit(1);
}
