// Uçtan uca smoke testleri — Playwright (headless Chrome/Edge)
// Çalıştırma: npm test  (dist/ yoksa önce `npm run build`; sunucu serbest portta başlatılır)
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
const freePort = () => new Promise((resolve, reject) => {
  const s = net.createServer();
  s.once('error', reject);
  s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
});

let server = null;
let base = process.env.APP_URL || '';
if (!process.env.APP_URL) {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/ yok. Önce `npm run build` çalıştırın.');
    process.exit(2);
  }
  const port = await freePort();
  base = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(base)); i++) await sleep(200);
  if (!(await reachable(base))) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
  console.log(`(dist önizlemesi üzerinden test: ${base})`);
}
const cleanup = () => { try { if (server) server.kill(); } catch { /* */ } };
process.on('exit', cleanup);

let passed = 0, failed = 0;
const failures = [];
const ok = (cond, msg, detail = '') => {
  if (cond) { passed++; console.log(`  ✓ ${msg}`); }
  else { failed++; failures.push(msg + (detail ? ` — ${detail}` : '')); console.log(`  ✗ ${msg}${detail ? ` — ${detail}` : ''}`); }
};
const app = (page, fn, arg) => page.evaluate(fn, arg);

if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); cleanup(); process.exit(2); }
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
  await page.evaluate(async () => { if (window.__app.imagesReady) await window.__app.imagesReady; });
  await page.waitForTimeout(400);

  console.log('\n1) Veri bütünlüğü, kapak ve içerik hedefleri');
  const meta = await app(page, () => {
    const A = window.__app;
    const scenes = A.chapters.flatMap((c) => c.scenes);
    const manifestScenes = Object.keys(A.manifest.scenes || {});
    const quiz = A.chapters.flatMap((c) => c.quiz);
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: manifestScenes.length,
      total: A.totalNarrationSeconds(), labs: A.chapters.filter((c) => c.lab).length,
      quiz: quiz.length, quizOk: A.chapters.every((c) => c.quiz.length === 2 && c.quiz.every((q) => q.options.length === 4 && q.explain)),
      deepChars: A.chapters.reduce((s, c) => s + (c.deep || '').length, 0),
      deepOk: A.chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 1500),
      coverOpen: A.state.coverOpen, title: document.title,
      metaChapters: document.getElementById('meta-chapters')?.textContent,
      metaScenes: document.getElementById('meta-scenes')?.textContent,
      manifestVoice: A.manifest.voice || '',
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `${meta.chapters}`);
  ok(meta.scenes === 54, '54 sahne yüklü', `${meta.scenes}`);
  ok(meta.manifest === 54, 'Ses manifesti 54 sahneyi kapsıyor', `${meta.manifest}`);
  ok(meta.total > 2400 && meta.total < 3300, 'Toplam anlatım 40–55 dk aralığında', `${(meta.total / 60).toFixed(1)} dk`);
  ok(/yazgi/.test(meta.manifestVoice), 'Manifest sesi yazgi nöral anlatım', meta.manifestVoice);
  ok(meta.labs === 8, '8 bölüm laboratuvara bağlı (6 lab; 01–02 ve 06–08 paylaşımlı)', `${meta.labs}`);
  ok(meta.quiz === 26 && meta.quizOk, '26 açıklamalı quiz sorusu (bölüm başına 2×4 seçenek)', `${meta.quiz}`);
  ok(meta.deepOk && meta.deepChars >= 60000, 'KaTeX derinleşme notları ≥ 60.000 karakter', `${meta.deepChars}`);
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  ok((await page.locator('.cover-topline').innerText()).includes('54 SAHNE'), 'Kapak üst çizgisi 54 sahne yazar');

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat, ses ve altyazı');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(700);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing, title: window.__app.currentScene().title, time: window.__app.state.time }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify({ ch: st.ch, sc: st.sc }));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok(await page.locator('#cinema').getAttribute('aria-hidden') === 'false', 'Sinema sahnesi erişilebilir');
  // Ses hattı ilk anda kısa süre tampon bekleyebilir; zamanın ilerlediğini makul bir pencere içinde doğrula
  let advanced = true;
  try { await page.waitForFunction((t0) => window.__app.state.time > t0 + 0.2, st.time, { timeout: 6000 }); } catch { advanced = false; }
  const tAdv = await app(page, () => window.__app.state.time);
  ok(advanced && tAdv > st.time + 0.2, 'Oynatma sırasında zaman ilerler', `${st.time.toFixed(2)} → ${tAdv.toFixed(2)}`);
  await page.locator('#btn-play').click();
  await page.waitForTimeout(200);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await page.keyboard.press('Space');
  await page.waitForTimeout(280);
  ok((await app(page, () => window.__app.state.playing)) === true, 'Boşluk tuşu oynatmayı başlatır');
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await page.waitForTimeout(150);

  // ---------------------------------------------------------------- 3. Sahne gezinme
  console.log('\n3) Sahne gezinme (düğmeler ve klavye)');
  await page.locator('#btn-next').click(); await page.waitForTimeout(380);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Sonraki sahne düğmesi: sahne 2');
  await page.locator('#btn-prev').click(); await page.waitForTimeout(380);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Önceki sahne düğmesi: sahne 1');
  await page.keyboard.press('Shift+ArrowRight'); await page.waitForTimeout(380);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Shift+→ sonraki sahne');
  await page.keyboard.press('Shift+ArrowLeft'); await page.waitForTimeout(380);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Shift+← önceki sahne');
  await page.keyboard.press('KeyN'); await page.waitForTimeout(380);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'N kısayolu sonraki sahne');
  await page.keyboard.press('Shift+ArrowLeft'); await page.waitForTimeout(380);

  // ---------------------------------------------------------------- 4. Zaman çizelgesi
  console.log('\n4) Zaman çizelgesi tıklama ve sürükleme');
  const seg = await page.locator('.tl-seg[data-scene="2"]').boundingBox();
  if (seg) {
    await page.mouse.click(seg.x + seg.width * 0.5, seg.y + seg.height / 2);
    await page.waitForTimeout(650);
    const tl = await app(page, () => ({ sc: window.__app.state.sceneIndex, time: window.__app.state.time, dur: window.__app.state.duration }));
    ok(tl.sc === 2, 'Zaman çizelgesinde 3. segmente tıklama sahne 3’e atlar', JSON.stringify({ sc: tl.sc }));
    ok(tl.time > tl.dur * 0.35 && tl.time < tl.dur * 0.7, 'Tıklanan noktaya yakın zamana konumlanır', `${tl.time.toFixed(1)} / ${tl.dur.toFixed(1)}`);
  } else ok(false, 'Zaman çizelgesi segmenti bulunamadı');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(300);

  // ---------------------------------------------------------------- 5. Konsol kontrolleri & kısayollar
  console.log('\n5) Hız, altyazı, ses ve klavye kısayolları');
  const before = await app(page, () => ({ speed: window.__app.state.speed, cc: window.__app.state.cc, muted: window.__app.state.muted }));
  await page.locator('#btn-speed').click(); await page.waitForTimeout(140);
  const sp2 = await app(page, () => window.__app.state.speed);
  ok(sp2 !== before.speed, 'Hız düğmesi oynatma hızını değiştirir', `${before.speed}× → ${sp2}×`);
  await page.locator('#btn-speed').focus();
  await page.keyboard.press('Space'); await page.waitForTimeout(180);
  ok((await app(page, () => window.__app.state.speed)) !== sp2, 'Odaklı düğmede Space düğmeyi etkinleştirir (hız değişir)');
  ok((await app(page, () => window.__app.state.playing)) === false, 'Odaklı düğmede Space global oynatmayı tetiklemez');
  await page.locator('#btn-cc').click(); await page.waitForTimeout(140);
  ok((await app(page, () => window.__app.state.cc)) !== before.cc, 'CC düğmesi altyazıyı açar/kapatır');
  await page.keyboard.press('KeyC'); await page.waitForTimeout(140);
  ok((await app(page, () => window.__app.state.cc)) === before.cc, 'C kısayolu altyazıyı geri açar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(140);
  ok((await app(page, () => window.__app.state.muted)) !== before.muted, 'M kısayolu sesi kısar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(140);
  await page.keyboard.press('KeyS'); await page.waitForTimeout(140);
  ok((await app(page, () => window.__app.state.speed)) !== sp2, 'S kısayolu hızı döndürür');
  for (let i = 0; i < 6; i++) { if ((await app(page, () => window.__app.state.speed)) === 1) break; await page.keyboard.press('KeyS'); await page.waitForTimeout(90); }
  // altyazı karaoke denetimi (p=0.4 civarı)
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.4, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(420);
  const cap = await app(page, () => ({
    spans: document.querySelectorAll('#captions .w').length,
    active: document.querySelectorAll('#captions .chunk.active').length,
    done: document.querySelectorAll('#captions .w.done, #captions .w.cur').length,
    text: (document.querySelector('#captions .chunk.active')?.textContent || '').slice(0, 40),
    visible: !document.querySelector('#captions')?.classList.contains('off'),
  }));
  ok(cap.spans > 50 && cap.text.length > 0, 'Altyazı sahne metnini kelimelere böler', `${cap.spans} kelime`);
  ok(cap.active === 1 && cap.done > 0, 'Aktif altyazı parçası ve kelime vurgusu çalışır', `${cap.done} vurgulu`);
  ok(cap.visible, 'Altyazı katmanı açık');
  await page.keyboard.press('KeyB'); await page.waitForTimeout(380);
  ok(await page.locator('#sidebar').evaluate((el) => el.classList.contains('open')), 'B kısayolu Bölümler çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(260);
  await page.keyboard.press('KeyD'); await page.waitForTimeout(420);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'D kısayolu Derinleşme çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(260);
  await page.keyboard.press('KeyL'); await page.waitForTimeout(520);
  ok(await app(page, () => document.body.classList.contains('lab-open')), 'L kısayolu laboratuvarı açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(320);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Esc laboratuvarı kapatır');

  // ---------------------------------------------------------------- 6. Ansiklopedi
  console.log('\n6) Ansiklopedi: derinleşme (KaTeX), quiz, sözlük, tarihçe, föy');
  await app(page, () => { const A = window.__app; A.loadScene(4, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click(); await page.waitForTimeout(650);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .katex').count()) > 10, 'KaTeX formülleri derinleşme notlarında işlenir', `${await page.locator('#ency-body .katex').count()} formül`);
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir');
  ok((await page.locator('#ency-body .worked').count()) >= 2, 'Çözümlü örnek kutuları görünür');
  await page.locator('.ency-tab[data-tab="quiz"]').click(); await page.waitForTimeout(320);
  const quizInfo = await app(page, () => { const ch = window.__app.currentChapter(); return { n: document.querySelectorAll('.quiz-q').length, answers: ch.quiz.map((q) => q.answer) }; });
  ok(quizInfo.n === 2, 'Mini test 2 soru gösterir', `${quizInfo.n} soru`);
  if (await page.locator('.quiz-reset').count()) { await page.locator('.quiz-reset').click(); await page.waitForTimeout(250); }
  for (let qi = 0; qi < quizInfo.answers.length; qi++) {
    await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click();
    await page.waitForTimeout(280);
  }
  const quizAfter = (await page.locator('.quiz-score').innerText().catch(() => '')).replace(/\s+/g, ' ');
  ok(/2\s*\/\s*2/.test(quizAfter), 'Doğru cevaplar sonrası skor 2 / 2', quizAfter);
  ok((await page.locator('.quiz-exp').count()) === 2, 'Her soruda açıklama görünür');
  ok((await page.locator('.quiz-opt.correct').count()) === 2, 'Doğru seçenekler işaretlenir');
  const savedQuiz = await app(page, () => { const p = JSON.parse(localStorage.getItem('gorsel-dersler-goruntu-v1') || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; });
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları gorsel-dersler-goruntu-v1 anahtarına kaydedilir');

  await page.locator('.ency-tab[data-tab="glossary"]').click(); await page.waitForTimeout(340);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 150, 'Sözlük 150+ terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('goruntu');
  await page.waitForTimeout(300);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Türkçe karaktersiz arama (“goruntu”) eşleşir', `goruntu → ${gSearch} sonuç`);
  await page.locator('#gloss-input').fill('');
  await page.waitForTimeout(200);
  await page.locator('#gloss-cats .g-chip[data-gcat="SAR & Radar"]').click();
  await page.waitForTimeout(280);
  const gCat = await page.locator('#gloss-list .gloss-item').count();
  ok(gCat > 10 && gCat < gAll, 'Sözlük kategori filtresi çalışır (SAR & Radar)', `${gCat} terim`);

  await page.locator('.ency-tab[data-tab="timeline"]').click(); await page.waitForTimeout(700);
  const tlItems = await page.locator('#ency-body .tl-item').count();
  ok(tlItems >= 15 && tlItems <= 16, 'Tarihçe 15–16 duraklı zaman tüneli', `${tlItems} durak`);
  const tlImgs = await page.locator('#ency-body .tl-item img').count();
  ok(tlImgs >= 14, 'Tarihçe gerçek fotoğraflarını yükler', `${tlImgs} fotoğraf`);
  const imgsLoaded = await page.evaluate(() => [...document.querySelectorAll('#ency-body .tl-item img')].every((im) => im.complete && im.naturalWidth > 0));
  ok(imgsLoaded, 'Tarihçe görselleri gerçekten yüklendi');
  const tlLayout = await page.evaluate(() => {
    const item = document.querySelector('#ency-body .tl-item'); if (!item) return null;
    const fig = item.querySelector('.tl-figure').getBoundingClientRect(), txt = item.querySelector(':scope > div:last-child').getBoundingClientRect(), body = document.getElementById('ency-body').getBoundingClientRect();
    return { overlap: fig.right - txt.left, inside: txt.right <= body.right + 1 && fig.left >= body.left - 1 };
  });
  ok(tlLayout && tlLayout.overlap <= 0 && tlLayout.inside, 'Tarihçe görseli metin sütununa taşmaz', JSON.stringify(tlLayout));
  await page.locator('.ency-tab[data-tab="cheatsheet"]').click(); await page.waitForTimeout(700);
  ok((await page.locator('#ency-body .katex').count()) > 10 && (await page.locator('#ency-body').innerText()).includes('Uzamsal çekirdekler'), 'Föy sekmesi kernel/Formül föyünü KaTeX ile gösterir');
  await page.keyboard.press('Escape'); await page.waitForTimeout(260);
  ok(!(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open'))), 'Escape çekmeceyi kapatır');

  // ---------------------------------------------------------------- 7. Bölümler çekmecesi
  console.log('\n7) Bölümler çekmecesi (13 bölüm)');
  await page.locator('#btn-chapters').click(); await page.waitForTimeout(380);
  ok((await page.locator('#sidebar .ch-card').count()) === 13, 'Kenar çubuğu 13 bölüm kartı gösterir');
  await page.locator('#sidebar .ch-card[data-chapter="2"]').click(); await page.waitForTimeout(520);
  const ch2 = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer }));
  ok(ch2.ch === 2 && ch2.sc === 0 && ch2.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch2));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));

  // ---------------------------------------------------------------- 8. 6 laboratuvar
  console.log('\n8) Altı interaktif laboratuvar (gerçek hesaplama)');
  const labIds = ['piksel', 'konvolusyon', 'fft', 'kenar', 'morfo', 'sar'];
  const labInfo = {};
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(1100);
    const info = await app(page, () => {
      const ov = document.getElementById('lab-overlay'), cv = document.getElementById('lab-canvas'), main = document.getElementById('lab-main');
      return {
        open: document.body.classList.contains('lab-open') && ov.getAttribute('aria-hidden') === 'false',
        canvas: !!cv && cv.width > 1000, controls: main ? main.querySelectorAll('input, button, select').length : 0,
        title: document.getElementById('lab-top-title')?.textContent || '', navActive: document.querySelector('.lab-tab.active')?.dataset.lab || '',
        data: cv ? cv.toDataURL('image/png').length : 0,
        ro: main ? main.querySelector('.lab-readouts')?.innerText || '' : '',
      };
    });
    labInfo[id] = info;
    ok(info.open && info.canvas && info.controls > 2, `Lab "${id}" açılır, canvas ve kontroller hazır`, `${info.controls} kontrol, ${info.data} B PNG`);
    ok(info.navActive === id && info.ro.length > 5, `Lab "${id}" gezinmede aktif ve canlı okumalar dolu`, info.title);
    // ilk slider'ı uç değere götür, görüntü ve okuma değişiyor mu?
    const delta = await page.evaluate(() => {
      const main = document.getElementById('lab-main'), cv = document.getElementById('lab-canvas');
      const before = cv.toDataURL('image/png').length + '|' + (main.querySelector('.lab-readouts')?.innerText || '');
      const range = main.querySelector('input[type="range"]');
      if (range) { const min = Number(range.min || 0), max = Number(range.max || 100), cur = Number(range.value); range.value = String(Math.abs(max - cur) > Math.abs(cur - min) ? max : min); range.dispatchEvent(new Event('input', { bubbles: true })); range.dispatchEvent(new Event('change', { bubbles: true })); }
      return { before };
    });
    await page.waitForTimeout(700);
    const after = await page.evaluate(() => { const main = document.getElementById('lab-main'), cv = document.getElementById('lab-canvas'); return cv.toDataURL('image/png').length + '|' + (main.querySelector('.lab-readouts')?.innerText || ''); });
    ok(after !== delta.before, `Lab "${id}" kontrolleri gerçek zamanlı çıktıyı değiştirir`);
    await app(page, () => window.__app.closeLab()); await page.waitForTimeout(280);
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }

  // Lab 1: gama + eşitleme + yükleme
  await app(page, () => window.__app.openLab('piksel')); await page.waitForTimeout(1000);
  const pBefore = await page.locator('[data-ro="ro-mean"]').innerText();
  await page.evaluate(() => { const el = document.getElementById('r-gamma'); el.value = '0.45'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(360);
  const pAfter = await page.locator('[data-ro="ro-mean"]').innerText();
  ok(pBefore !== pAfter && /0,45/.test(await page.locator('[data-ro="ro-gain"]').innerText()), 'Piksel labı: γ=0,45 koyu bölgeleri açar ve ortalamayı değiştirir', `${pBefore} → ${pAfter}`);
  await page.locator('#seg-sample button[data-v="hubble"]').click(); await page.waitForTimeout(650);
  ok(/Hubble/.test(await page.locator('#g-src-note').innerText()), 'Piksel labı: örnek görsel değiştirilebilir (Hubble)', await page.locator('#g-src-note').innerText());
  await page.locator('#seg-eq button[data-v="1"]').click(); await page.waitForTimeout(420);
  ok(/eşit/.test(await page.locator('[data-ro="ro-gain"]').innerText()), 'Piksel labı: histogram eşitleme devreye girer');
  await page.locator('#g-upload').setInputFiles(path.join(root, 'public', 'img', 'samples', 'delta.webp'));
  await page.waitForTimeout(700);
  ok(/Yüklenen/.test(await page.locator('#g-src-note').innerText()), 'Piksel labı: kullanıcı fotoğrafı yüklenip işlenir');
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(250);

  // Lab 2: çekirdek düzenleme + preset + normalize
  await app(page, () => window.__app.openLab('konvolusyon')); await page.waitForTimeout(1000);
  await page.locator('#g-presets button[data-preset="gauss"]').click(); await page.waitForTimeout(500);
  const kSum = await page.locator('[data-ro="ro-sum"]').innerText();
  ok(/16/.test(kSum), 'Konvolüsyon labı: Gauss 3×3 çekirdek toplamı 16', kSum);
  ok(/1,00/.test(await page.locator('[data-ro="ro-eff"]').innerText()), 'Konvolüsyon labı: normalize açıkken etkin toplam 1');
  await page.locator('#seg-pad button[data-v="zero"]').click(); await page.waitForTimeout(400);
  await page.locator('#g-kgrid input').first().fill('2'); await page.waitForTimeout(450);
  ok(/17/.test(await page.locator('[data-ro="ro-sum"]').innerText()), 'Konvolüsyon labı: çekirdek hücresi düzenlenince toplam güncellenir (Gauss 16 → 17)');
  await page.locator('#seg-size button[data-v="5"]').click(); await page.waitForTimeout(550);
  const k5 = await page.locator('#g-kgrid input').count();
  await page.locator('#g-presets button[data-preset="gauss"]').click(); await page.waitForTimeout(550);
  ok(k5 === 25 && /256/.test(await page.locator('[data-ro="ro-sum"]').innerText()), 'Konvolüsyon labı: 5×5 Gauss çekirdeği 25 hücre ve toplam 256', `${k5} hücre · ${await page.locator('[data-ro="ro-sum"]').innerText()}`);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(250);

  // Lab 3: modlar + çentik + homomorfik
  await app(page, () => window.__app.openLab('fft')); await page.waitForTimeout(1100);
  await page.locator('#seg-mode button[data-v="notch"]').click(); await page.waitForTimeout(850);
  ok(/Çentik/.test(await page.locator('[data-ro="ro-mode"]').innerText()), 'FFT labı: çentik filtresi modu etkin');
  await page.locator('#seg-mode button[data-v="homo"]').click(); await page.waitForTimeout(950);
  ok(/Homomorfik/.test(await page.locator('[data-ro="ro-mode"]').innerText()) && (await page.locator('#seg-shadow button.active').getAttribute('data-v')) === '1', 'FFT labı: homomorfik mod gölgeyi otomatik açar');
  ok(/→/.test(await page.locator('[data-ro="ro-std"]').innerText()), 'FFT labı: çıkış standart sapması gerçek hesaplanır');
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(250);

  // Lab 4: Canny/Hough
  await app(page, () => window.__app.openLab('kenar')); await page.waitForTimeout(1100);
  const eCanny = await page.locator('[data-ro="ro-edge"]').innerText();
  await page.locator('#seg-method button[data-v="hough"]').click(); await page.waitForTimeout(750);
  const eHough = await page.locator('[data-ro="ro-lines"]').innerText();
  ok(/%/.test(eCanny) && Number(eHough) >= 1, 'Kenar labı: Canny kenar oranı ve Hough çizgileri hesaplanır', `${eCanny} · ${eHough} çizgi`);
  await page.evaluate(() => { const el = document.getElementById('r-hthr'); el.value = '10'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(600);
  const eHough2 = await page.locator('[data-ro="ro-lines"]').innerText();
  ok(Number(eHough2) >= Number(eHough), 'Kenar labı: Hough eşiği düşünce aday çizgi sayısı artar', `${eHough} → ${eHough2}`);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(250);

  // Lab 5: Otsu + Watershed
  await app(page, () => window.__app.openLab('morfo')); await page.waitForTimeout(1100);
  const tOtsu = await page.locator('[data-ro="ro-otsu"]').innerText();
  ok(Number(tOtsu) > 40 && Number(tOtsu) < 180, 'Morfoloji labı: Otsu eşiği sentetik hücrelerde hesaplanır', `T=${tOtsu}`);
  await page.locator('#seg-mode button[data-v="wavet"]').click(); await page.waitForTimeout(1000);
  const wOn = await page.locator('[data-ro="ro-comp"]').innerText();
  await page.locator('#seg-marker button[data-v="off"]').click(); await page.waitForTimeout(1000);
  const wOff = await page.locator('[data-ro="ro-comp"]').innerText();
  const nOn = Number((wOn.match(/→\s*(\d+)/) || [])[1] || 99), nOff = Number((wOff.match(/→\s*(\d+)/) || [])[1] || 0);
  ok(nOn >= 3 && nOff > nOn, 'Morfoloji labı: işaretçisiz watershed aşırı bölütler', `${wOn} vs ${wOff}`);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(250);

  // Lab 6: SAR odaklama & speckle
  await app(page, () => window.__app.openLab('sar')); await page.waitForTimeout(1200);
  const sarTh = await page.locator('[data-ro="ro-th"]').innerText();
  ok(/2,50/.test(sarTh) && /4,0/.test(sarTh), 'SAR labı: teorik çözünürlükler (δr=2,50 m, δa=4,0 m)', sarTh.replace(/\s+/g, ' '));
  ok(/dB/.test(await page.locator('[data-ro="ro-pslr"]').innerText()), 'SAR labı: odaklanmış kesitten PSLR ölçülür', await page.locator('[data-ro="ro-pslr"]').innerText());
  await page.locator('#seg-focus button[data-v="0"]').click(); await page.waitForTimeout(650);
  ok(/odaklanmadı/.test(await page.locator('[data-ro="ro-gain"]').innerText()), 'SAR labı: ham veri görünümüne geçilebilir');
  await page.locator('#seg-tab button[data-v="speckle"]').click(); await page.waitForTimeout(1000);
  const enl1 = await page.locator('[data-ro="ro-enlout"]').innerText();
  await page.evaluate(() => { const el = document.getElementById('r-looks'); el.value = '16'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(950);
  const enl16 = await page.locator('[data-ro="ro-enlout"]').innerText();
  ok(/ENL|[\d]/.test(enl1) && enl1 !== enl16, 'SAR labı: çoklu bakış sayısı ENL’yi değiştirir', `${enl1} → ${enl16}`);
  // lab gezinme + ilgili bölümü aç
  await page.locator('.lab-tab[data-lab="fft"]').click(); await page.waitForTimeout(900);
  ok((await page.locator('#lab-top-title').innerText()).includes('FFT'), 'Lab gezinme çubuğuyla başka laba geçilir');
  await page.locator('#lab-open-chapter').click(); await page.waitForTimeout(800);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 4 && st.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp FFT bölümünü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await app(page, () => window.__app.openLab('sar')); await page.waitForTimeout(500);
  await page.locator('#lab-close').click(); await page.waitForTimeout(300);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Kapat düğmesi laboratuvarı kapatır');

  // ---------------------------------------------------------------- 9. Bölüm sonu kartı
  console.log('\n9) Bölüm sonu kartı ve sonraki bölüm');
  await app(page, () => { const A = window.__app; A.goToChapter(0, { autoplay: false, announce: false }); A.loadScene(0, 2, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(480);
  ok(await page.locator('#end-card').evaluate((el) => el.classList.contains('show')), 'Bölüm bitince kapanış kartı açılır');
  ok((await page.locator('#end-card .end-title').innerText()).includes('Sıradaki durak'), 'Kart sıradaki bölümü duyurur');
  await page.locator('#end-card [data-end-action="next"]').click(); await page.waitForTimeout(700);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended }));
  ok(st.ch === 1 && st.sc === 0 && !st.ended, '"Sonraki Bölüm" düğmesi 01. bölümü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  ok(!(await page.locator('#end-card').evaluate((el) => el.classList.contains('show'))), 'Bölüm geçişinde kapanış kartı gizlenir');

  // ---------------------------------------------------------------- 10. Final kartı & devam
  console.log('\n10) Final kartı (Bölüm 12 sonu) ve yenilemede devam');
  await app(page, () => { const A = window.__app; A.loadScene(12, 3, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(480);
  const endTxt = (await page.locator('#end-card').innerText()).replace(/\s+/g, ' ');
  ok(endTxt.includes('YOLCULUK TAMAMLANDI'), 'Son bölüm sonunda "Yolculuk Tamamlandı" kartı görünür');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1, 'Final kartında yeniden başlat düğmesi var');
  await page.locator('#end-card [data-end-action="cover"]').click(); await page.waitForTimeout(560);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');
  await app(page, () => { window.__app.startJourney(); }); await page.waitForTimeout(560);
  await app(page, () => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); A.seek(7, {}); });
  await page.waitForTimeout(320);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.waitForTimeout(520);
  const resumed = await app(page, () => ({ visible: !document.getElementById('cover-resume')?.hidden, text: document.getElementById('cover-resume-text')?.textContent || '' }));
  ok(resumed.visible, 'Yenileme sonrası "Kaldığınız yerden devam et" görünür', resumed.text);
  if (resumed.visible) {
    await page.locator('#cover-resume').click(); await page.waitForTimeout(700);
    const r2 = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex }));
    ok(!r2.cover && r2.ch === 3 && r2.sc === 1, 'Devam et: kaldığı bölüm/sahneye döner', JSON.stringify(r2));
    await app(page, () => window.__app.pause({ save: false, pulse: false }));
  }

  // ---------------------------------------------------------------- 11. Mobil / tablet
  console.log('\n11) Mobil ve tablet: taşma ve altyazı yerleşimi');
  for (const [label, w, h] of [['Mobil dikey (390×844)', 390, 844], ['Mobil yatay (844×390)', 844, 390], ['Tablet dikey (768×1024)', 768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    await app(page, () => {
      const A = window.__app;
      A.loadScene(2, 1, { autoplay: false, announce: false });
      A.pause({ save: false, pulse: false });
      A.seek(A.state.duration * 0.55, { noSave: true });
      A.state.forceRender = true; A.state.dirty = true;
    });
    await page.waitForTimeout(380);
    const geom = await app(page, () => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      return { overlap, capBottom: cap.bottom, vh: window.innerHeight, sw: document.documentElement.scrollWidth, iw: window.innerWidth, topH: document.querySelector('.topbar').getBoundingClientRect().height };
    });
    ok(geom.overlap <= 0.5 && geom.capBottom <= geom.vh + 1, `${label}: altyazı videonun üstüne binmez`, JSON.stringify(geom));
    ok(geom.sw <= geom.iw + 1, `${label}: yatay taşma yok`, `scrollWidth ${geom.sw} / ${geom.iw}`);
  }
  // mobil lab taşması
  await page.setViewportSize({ width: 390, height: 844 });
  await app(page, () => window.__app.openLab('piksel')); await page.waitForTimeout(1000);
  const labMob = await app(page, () => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, mainOverflow: document.getElementById('lab-main').scrollWidth - document.getElementById('lab-main').clientWidth }));
  ok(labMob.sw <= labMob.iw + 1 && labMob.mainOverflow <= 2, 'Mobil lab: yatay taşma yok', JSON.stringify(labMob));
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
  cleanup();
}

console.log(`\n${'─'.repeat(52)}`);
console.log(`Smoke testleri: ${passed} geçti, ${failed} başarısız`);
if (failed) {
  console.log('Başarısızlar:');
  failures.forEach((f) => console.log('  - ' + f));
  process.exit(1);
}
