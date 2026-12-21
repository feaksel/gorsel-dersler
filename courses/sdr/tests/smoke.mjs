// Uçtan uca smoke testleri — Playwright (headless Chrome/Edge)
// Çalıştırma: npm test  (dist/ gerekir: npm run build). Boş port bulunur, preview süreci kapatılır.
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
const KEY = 'gorsel-dersler-sdr-v1';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reachable = async (url) => {
  try { const r = await fetch(url, { signal: AbortSignal.timeout(1200) }); return r.ok; } catch { return false; }
};
function freePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => { const { port } = srv.address(); srv.close(() => resolve(port)); });
  });
}

if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); process.exit(2); }
if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
  console.error('dist/ yok. Önce `npm run build` çalıştırın.'); process.exit(2);
}
const port = await freePort();
const base = process.env.APP_URL || `http://127.0.0.1:${port}/`;
let server = null;
if (!process.env.APP_URL) {
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(base)); i++) await sleep(200);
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
const setRange = async (page, sel, value) => {
  await page.evaluate(({ sel, value }) => {
    const el = document.querySelector(sel);
    if (!el) throw new Error(`range yok: ${sel}`);
    el.value = String(value);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }, { sel, value });
  await sleep(160);
};
const text = async (page, sel) => (await page.locator(sel).innerText().catch(() => '')) || '';
const ro = (page, id) => text(page, `[data-ro="${id}"]`);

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

  // ---------------------------------------------------------------- 1. Veri, kapak
  console.log('\n1) Veri bütünlüğü ve kapak');
  const meta = await app(page, () => {
    const A = window.__app;
    const scenes = A.chapters.flatMap((c) => c.scenes);
    const mf = A.manifest.scenes || {};
    const mKeys = Object.keys(mf).filter((k) => /^ch\d+-s\d+$/.test(k));
    const deepTotal = A.chapters.reduce((a, c) => a + (c.deep || '').length, 0);
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: mKeys.length,
      total: A.totalNarrationSeconds(), quizzes: A.chapters.reduce((a, c) => a + c.quiz.length, 0),
      deepTotal, coverOpen: A.state.coverOpen,
      metaChapters: document.getElementById('meta-chapters')?.textContent,
      metaScenes: document.getElementById('meta-scenes')?.textContent,
      metaDuration: document.getElementById('meta-duration')?.textContent,
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 57, '57 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 57, 'Ses manifesti 57 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total >= 2640 && meta.total <= 2830, 'Toplam anlatım 44–47 dk', `${(meta.total / 60).toFixed(1)} dk (${meta.total.toFixed(0)} sn)`);
  ok(meta.quizzes === 26, '26 quiz sorusu (13 bölüm × 2)', `${meta.quizzes}`);
  ok(meta.deepTotal >= 62000, 'Derinleşme notları ≥ 62 bin karakter', `${meta.deepTotal}`);
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  ok(meta.metaChapters === '13' && meta.metaScenes === '57', 'Kapak meta: 13 bölüm · 57 sahne', `${meta.metaChapters}/${meta.metaScenes}`);
  ok(/dk/.test(meta.metaDuration), 'Kapakta sesli anlatım süresi gösterilir', meta.metaDuration);
  ok((await text(page, '.cover-kicker')).includes('ANTENDEN DEMODÜLASYONA'), 'Kapak kicker derse özgü');
  ok(await page.locator('#cover-canvas').isVisible(), 'Kapak canvas animasyonu görünür');

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(650);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing, title: window.__app.currentScene().title }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok((await page.locator('#cinema').getAttribute('aria-hidden')) === 'false', 'Sinema sahnesi erişilebilir');
  await page.locator('#btn-play').click();
  await page.waitForTimeout(250);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await page.keyboard.press('Space');
  await page.waitForTimeout(300);
  ok((await app(page, () => window.__app.state.playing)) === true, 'Boşluk tuşu oynatmayı başlatır');
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await page.waitForTimeout(150);

  // ---------------------------------------------------------------- 3. Sahne gezinme + dinamizm
  console.log('\n3) Sahne gezinme ve sahne dinamizmi');
  await page.locator('#btn-next').click(); await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Sonraki sahne düğmesi: sahne 2');
  await page.locator('#btn-prev').click(); await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Önceki sahne düğmesi: sahne 1');
  await page.keyboard.press('Shift+ArrowRight'); await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Shift+→ sonraki sahne');
  await page.keyboard.press('Shift+ArrowLeft'); await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Shift+← önceki sahne');
  await page.keyboard.press('KeyN'); await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'N kısayolu sonraki sahne');
  await app(page, () => window.__app.loadScene(0, 0, { autoplay: false, announce: false }));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await app(page, () => { const A = window.__app; A.seek(A.state.duration * 0.25, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(350);
  const frameA = await page.locator('#stage-canvas').evaluate((c) => c.toDataURL('image/png'));
  await app(page, () => { const A = window.__app; A.seek(A.state.duration * 0.62, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(350);
  const frameB = await page.locator('#stage-canvas').evaluate((c) => c.toDataURL('image/png'));
  ok(frameA !== frameB && frameA.length > 20000, 'Sahne canvas’ı zamanla değişir (canlı animasyon)', `A=${Math.round(frameA.length / 1024)}KB B=${Math.round(frameB.length / 1024)}KB`);

  // ---------------------------------------------------------------- 4. Zaman çizelgesi
  console.log('\n4) Zaman çizelgesi tıklama');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(350);
  const seg = await page.locator('.tl-seg[data-scene="2"]').boundingBox();
  if (seg) {
    await page.mouse.click(seg.x + seg.width * 0.5, seg.y + seg.height / 2);
    await page.waitForTimeout(650);
    const tl = await app(page, () => ({ sc: window.__app.state.sceneIndex, time: window.__app.state.time, dur: window.__app.state.duration }));
    ok(tl.sc === 2, 'Zaman çizelgesinde 3. segmente tıklama sahne 3’e atlar', JSON.stringify(tl));
    ok(tl.time > tl.dur * 0.35 && tl.time < tl.dur * 0.7, 'Tıklanan noktaya yakın zamana konumlanır', `${tl.time.toFixed(1)} / ${tl.dur.toFixed(1)}`);
  } else ok(false, 'Zaman çizelgesi segmenti bulunamadı');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(300);

  // ---------------------------------------------------------------- 5. Konsol kontrolleri + altyazı
  console.log('\n5) Hız, altyazı, ses ve klavye kısayolları');
  const before = await app(page, () => ({ speed: window.__app.state.speed, cc: window.__app.state.cc, muted: window.__app.state.muted }));
  await page.locator('#btn-speed').click(); await page.waitForTimeout(160);
  const sp2 = await app(page, () => window.__app.state.speed);
  ok(sp2 !== before.speed, 'Hız düğmesi oynatma hızını değiştirir', `${before.speed}× → ${sp2}×`);
  await page.locator('#btn-speed').focus();
  await page.keyboard.press('Space'); await page.waitForTimeout(220);
  ok((await app(page, () => window.__app.state.speed)) !== sp2, 'Odaklı düğmede Space düğmeyi etkinleştirir (hız değişir)');
  ok((await app(page, () => window.__app.state.playing)) === false, 'Odaklı düğmede Space global oynatmayı tetiklemez');
  await page.locator('#btn-cc').click(); await page.waitForTimeout(160);
  ok((await app(page, () => window.__app.state.cc)) !== before.cc, 'CC düğmesi altyazıyı açar/kapatır');
  await page.keyboard.press('KeyC'); await page.waitForTimeout(160);
  ok((await app(page, () => window.__app.state.cc)) === before.cc, 'C kısayolu altyazıyı geri açar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(160);
  ok((await app(page, () => window.__app.state.muted)) !== before.muted, 'M kısayolu sesi kısar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(160);
  await page.keyboard.press('KeyS'); await page.waitForTimeout(160);
  ok((await app(page, () => window.__app.state.speed)) !== sp2, 'S kısayolu hızı döndürür');
  for (let i = 0; i < 6; i++) { if ((await app(page, () => window.__app.state.speed)) === 1) break; await page.keyboard.press('KeyS'); await page.waitForTimeout(90); }
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.42, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(450);
  const cap = await app(page, () => ({ words: document.querySelectorAll('#captions .w').length, chunks: document.querySelectorAll('#captions .chunk').length, activeChunk: document.querySelectorAll('#captions .chunk.active').length, cur: document.querySelectorAll('#captions .w.cur').length, done: document.querySelectorAll('#captions .w.done').length, text: (document.querySelector('#captions')?.textContent || '').trim().slice(0, 60), visible: !document.querySelector('#captions')?.classList.contains('off'), aria: document.getElementById('captions')?.getAttribute('aria-live') }));
  ok(cap.words > 40 && cap.text.length > 0, 'Altyazı kelimeleri sahne metniyle dolu', `${cap.words} kelime`);
  ok(cap.visible, 'Altyazı katmanı açık');
  ok(cap.activeChunk >= 1 && cap.cur >= 1 && cap.done >= 5, 'Karaoke: aktif parça ve kelime vurgusu ilerliyor', JSON.stringify({ chunk: cap.activeChunk, cur: cap.cur, done: cap.done }));
  ok(cap.aria === 'off', 'Altyazı canlı bölgesi sr-status ile yönetiliyor (çift okuma yok)');
  await app(page, () => window.__app.seek(window.__app.state.duration * 0.2, { noSave: true }));
  await page.waitForTimeout(200);
  const curEarly = await app(page, () => document.querySelectorAll('#captions .w.done').length);
  await app(page, () => window.__app.seek(window.__app.state.duration * 0.8, { noSave: true }));
  await page.waitForTimeout(200);
  const curLate = await app(page, () => document.querySelectorAll('#captions .w.done').length);
  ok(curLate > curEarly, 'Altyazı sahne boyunca senkron ilerler', `done ${curEarly} → ${curLate}`);
  await page.keyboard.press('KeyB'); await page.waitForTimeout(350);
  ok(await page.locator('#sidebar').evaluate((el) => el.classList.contains('open')), 'B kısayolu Bölümler çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(250);
  await page.keyboard.press('KeyD'); await page.waitForTimeout(420);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'D kısayolu Derinleşme çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(250);
  await page.keyboard.press('KeyL'); await page.waitForTimeout(500);
  ok(await app(page, () => document.body.classList.contains('lab-open')), 'L kısayolu laboratuvarı açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Esc laboratuvarı kapatır');

  // ---------------------------------------------------------------- 6. Ansiklopedi: derinleşme, föy, quiz, sözlük, tarihçe
  console.log('\n6) Ansiklopedi: derinleşme, föy, test, sözlük, tarihçe');
  await app(page, () => { const A = window.__app; A.loadScene(5, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click(); await page.waitForTimeout(550);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .katex').count()) > 3, 'KaTeX formülleri derinleşme notlarında işlenir', `${await page.locator('#ency-body .katex').count()} formül`);
  ok((await page.locator('#ency-body .deep').count()) === 1 && (await page.locator('#ency-body .worked').count()) >= 3, 'Derinleşme içeriği ve çözümlü örnekler yüklenir');
  ok((await page.locator('#ency-body .callout.field').count()) >= 1 && (await page.locator('#ency-body .callout.warn').count()) >= 1, 'Sahadan not ve sık yapılan hata kutuları görünür');
  await page.locator('.ency-tab[data-tab="fieldguide"]').click(); await page.waitForTimeout(450);
  ok((await page.locator('#ency-body .fg-table').count()) >= 2 && (await page.locator('#ency-body .katex').count()) > 0, 'Föy sekmesi tabloları ve KaTeX formülleriyle açılır');
  ok((await text(page, '#ency-title')).includes('Föy'), 'Föy başlığı gösterilir', await text(page, '#ency-title'));
  const fgOverflow = await app(page, () => { const b = document.getElementById('ency-body'); return { sw: b.scrollWidth, cw: b.clientWidth }; });
  ok(fgOverflow.sw <= fgOverflow.cw + 2, 'Föy tabloları yatay taşma yapmaz', JSON.stringify(fgOverflow));

  await page.locator('.ency-tab[data-tab="quiz"]').click(); await page.waitForTimeout(350);
  const quizInfo = await app(page, () => { const ch = window.__app.currentChapter(); return { n: document.querySelectorAll('.quiz-q').length, answers: ch.quiz.map((q) => q.answer) }; });
  ok(quizInfo.n === 2, 'Mini test 2 soru gösterir', `${quizInfo.n} soru`);
  if (await page.locator('.quiz-reset').count()) { await page.locator('.quiz-reset').click(); await page.waitForTimeout(250); }
  for (let qi = 0; qi < quizInfo.answers.length; qi++) {
    await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click();
    await page.waitForTimeout(250);
  }
  const quizAfter = await text(page, '.quiz-score');
  ok(/2\s*\/\s*2/.test(quizAfter), 'Doğru cevaplar sonrası skor 2 / 2', quizAfter.replace(/\s+/g, ' '));
  ok((await page.locator('.quiz-exp').count()) === 2, 'Her soruda açıklama görünür');
  ok((await page.locator('.quiz-opt.correct').count()) === 2, 'Doğru seçenekler işaretlenir');
  const savedQuiz = await app(page, (key) => { const p = JSON.parse(localStorage.getItem(key) || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; }, KEY);
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları localStorage’a kaydedilir', KEY);
  await page.locator('.quiz-reset').click(); await page.waitForTimeout(250);
  ok((await page.locator('.quiz-exp').count()) === 0, '“Tekrar dene” quiz cevaplarını sıfırlar');

  await page.locator('.ency-tab[data-tab="glossary"]').click(); await page.waitForTimeout(350);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 150, 'Sözlük 150+ terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('Shannon');
  await page.waitForTimeout(300);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması listeyi daraltır', `Shannon → ${gSearch} sonuç`);
  await page.locator('#gloss-input').fill('ornekleme');
  await page.waitForTimeout(300);
  const gFold = await page.locator('#gloss-list .gloss-item').count();
  ok(gFold > 0 && (await text(page, '#gloss-list')).toLocaleLowerCase('tr-TR').includes('örnekleme'), 'Türkçe karaktersiz arama çalışır (ornekleme → Örnekleme)', `ornekleme → ${gFold} sonuç`);
  await page.locator('#gloss-input').fill('zzzzqqq');
  await page.waitForTimeout(250);
  ok((await page.locator('#gloss-list .gloss-empty').count()) === 1, 'Eşleşmeyen aramada boş durum mesajı gösterilir');
  await page.locator('#gloss-input').fill('');
  await page.waitForTimeout(200);

  await page.locator('.ency-tab[data-tab="timeline"]').click(); await page.waitForTimeout(900);
  const tlCount = await page.locator('#ency-body .tl-item').count();
  ok(tlCount === 15, 'Tarihçe zaman tüneli 15 durağı listeler', `${tlCount} durak`);
  const tlImgs = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll('#ency-body .tl-item img')];
    return { count: imgs.length, loaded: imgs.filter((i) => i.complete && i.naturalWidth > 0).length, credits: document.querySelectorAll('#ency-body .tl-credit').length };
  });
  ok(tlImgs.count >= 12 && tlImgs.loaded >= 10, 'Tarihçe gerçek fotoğrafları yüklenir', `${tlImgs.loaded}/${tlImgs.count} görsel`);
  ok(tlImgs.credits === 15, 'Her tarihçe durağında kaynak/atıf satırı var', `${tlImgs.credits}`);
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

  // ---------------------------------------------------------------- 7. Bölümler çekmecesi
  console.log('\n7) Bölümler çekmecesi (13 bölüm)');
  await page.locator('#btn-chapters').click(); await page.waitForTimeout(400);
  ok((await page.locator('#sidebar .ch-card').count()) === 13, 'Kenar çubuğu 13 bölüm kartı gösterir');
  await page.locator('#sidebar .ch-card[data-chapter="4"]').click(); await page.waitForTimeout(600);
  const ch4 = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer, playing: window.__app.state.playing }));
  ok(ch4.ch === 4 && ch4.sc === 0 && ch4.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch4));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  ok((await text(page, '#now-scene')).includes('BÖLÜM 04'), 'Aktif bölüm 04 oldu', await text(page, '#now-scene'));

  // ---------------------------------------------------------------- 8. 6 laboratuvar
  console.log('\n8) Altı interaktif laboratuvar');
  const labIds = ['iq', 'ddc', 'demod', 'constellation', 'adsb', 'spectrum'];
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(id === 'adsb' ? 1500 : 600);
    const info = await app(page, () => {
      const ov = document.getElementById('lab-overlay');
      const cv = document.getElementById('lab-canvas');
      const main = document.getElementById('lab-main');
      return { open: document.body.classList.contains('lab-open') && ov.getAttribute('aria-hidden') === 'false', canvas: !!cv && cv.width > 300, controls: main ? main.querySelectorAll('input, button, select').length : 0, title: document.getElementById('lab-top-title')?.textContent || '', navActive: document.querySelector('.lab-tab.active')?.dataset.lab || '', data: cv ? cv.toDataURL('image/png').length : 0 };
    });
    ok(info.open && info.canvas && info.controls > 0, `Lab "${id}" açılır, canvas ve kontroller hazır`, `${info.controls} kontrol, ${info.data} bayt PNG`);
    ok(info.navActive === id, `Lab "${id}" gezinmede aktif`, info.navActive);
    const beforeShot = await page.locator('#lab-canvas').evaluate((c) => c.toDataURL('image/png'));
    const interacted = await app(page, () => {
      const main = document.getElementById('lab-main');
      let n = 0;
      const range = main.querySelector('input[type="range"]');
      if (range) { const min = Number(range.min || 0), max = Number(range.max || 100), cur = Number(range.value); range.value = String(Math.abs(max - cur) > Math.abs(cur - min) ? max : min); range.dispatchEvent(new Event('input', { bubbles: true })); range.dispatchEvent(new Event('change', { bubbles: true })); n++; }
      const seg = [...main.querySelectorAll('button')].find((b) => !b.classList.contains('active') && !b.disabled && !b.classList.contains('lab-reset') && b.dataset.v);
      if (seg) { seg.click(); n++; }
      return n;
    });
    await page.waitForTimeout(380);
    ok(interacted >= 1, `Lab "${id}" kontrolleri etkileşime yanıt verir`, `${interacted} etkileşim`);
    const afterShot = await page.locator('#lab-canvas').evaluate((c) => c.toDataURL('image/png'));
    ok(beforeShot !== afterShot, `Lab "${id}" canvas çıktısı girdiyle yeniden hesaplanır`);
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(250);
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }

  // Lab 1: IQ negatif frekans + dengesizlik
  await app(page, () => window.__app.openLab('iq')); await page.waitForTimeout(450);
  await page.locator('#seg-dir button[data-v="neg"]').click(); await page.waitForTimeout(250);
  ok((await ro(page, 'ro-dir')).includes('saat yönü') && !(await ro(page, 'ro-dir')).includes('tersi'), 'IQ labı: eşlenik sinyalde dönüş yönü tersine döner', await ro(page, 'ro-dir'));
  await page.locator('#t-imbalance').click(); await page.waitForTimeout(300);
  ok(!(await ro(page, 'ro-irr')).includes('∞') && /dB/.test(await ro(page, 'ro-irr')), 'IQ labı: dengesizlikte görüntü bastırma oranı hesaplanır', await ro(page, 'ro-irr'));
  const fOutBefore = await ro(page, 'ro-fout');
  await setRange(page, '#r-fmix', 10);
  const fOutAfter = await ro(page, 'ro-fout');
  ok(fOutBefore !== fOutAfter && /kHz/.test(fOutAfter), 'IQ labı: karıştırıcı frekansı çıkış frekansını kaydırır', `${fOutBefore} → ${fOutAfter}`);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 2: DDC M=8 → 30 kS/s; filtresiz → 0 dB bastırma; CIC seçimi
  await app(page, () => window.__app.openLab('ddc')); await page.waitForTimeout(450);
  await page.locator('#seg-m button[data-v="8"]').click(); await page.waitForTimeout(250);
  ok((await ro(page, 'ro-fs')).includes('30 kS/s'), 'DDC labı: M=8 çıkış hızını 30 kS/s yapar', await ro(page, 'ro-fs'));
  await page.locator('#seg-filt button[data-v="none"]').click(); await page.waitForTimeout(250);
  ok((await ro(page, 'ro-att')).includes('0 dB'), 'DDC labı: filtresiz kipte bastırma 0 dB', await ro(page, 'ro-att'));
  await page.locator('#seg-filt button[data-v="cic"]').click(); await page.waitForTimeout(250);
  ok((await ro(page, 'ro-filt')).includes('CIC'), 'DDC labı: CIC filtresi seçilebilir', await ro(page, 'ro-filt'));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 3: AM aşırı modülasyon ve FM Carson
  await app(page, () => window.__app.openLab('demod')); await page.waitForTimeout(450);
  await setRange(page, '#r-m', 1.5);
  ok((await ro(page, 'ro-status')).includes('AŞIRI'), 'Demod labı: m=1,5’te aşırı modülasyon uyarısı verir', await ro(page, 'ro-status'));
  await page.locator('#seg-mode button[data-v="fm"]').click(); await page.waitForTimeout(300);
  const bwText = await ro(page, 'ro-bw');
  ok(/Carson/.test(bwText) && /84/.test(bwText), 'Demod labı: FM kipinde Carson bant genişliği (84 kHz) hesaplanır', bwText);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 4: Costas aç/kapa, 16-QAM, CFO
  await app(page, () => window.__app.openLab('constellation')); await page.waitForTimeout(500);
  ok((await ro(page, 'ro-lock')) === 'KİLİTLİ', 'Takımyıldız labı: Costas döngüsü kilitlenir', await ro(page, 'ro-lock'));
  await page.locator('#t-costas').click(); await page.waitForTimeout(350);
  ok((await ro(page, 'ro-lock')) === 'KAPALI', 'Takımyıldız labı: Costas kapatılınca kilit durumu KAPALI olur', await ro(page, 'ro-lock'));
  await page.locator('#t-costas').click(); await page.locator('#seg-mod button[data-v="16"]').click(); await page.waitForTimeout(450);
  ok((await ro(page, 'ro-mod')) === '16-QAM', 'Takımyıldız labı: 16-QAM kademesine geçilir', await ro(page, 'ro-mod'));
  await setRange(page, '#r-cfo', -4);
  ok((await ro(page, 'ro-cfo')).includes('-4') || (await ro(page, 'ro-cfo')).includes('−4'), 'Takımyıldız labı: CFO kaydırıcısı okumayı günceller', await ro(page, 'ro-cfo'));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 5: ADS-B klm1023, hız, bozuk CRC, APT sync
  await app(page, () => window.__app.openLab('adsb')); await page.waitForTimeout(1500);
  ok((await ro(page, 'ro-extra')).includes('KLM1023') && (await ro(page, 'ro-crc')).includes('✓'), 'ADS-B labı: kayıttan ICAO 4840D6 / KLM1023 ve geçerli CRC-24 çözer', `${await ro(page, 'ro-extra')} · ${await ro(page, 'ro-crc')}`);
  ok((await text(page, '.lab-tip')).includes('yalnızca') || (await text(page, '.lab-tip')).toLowerCase().includes('yasal'), 'ADS-B labı: açık ve yasal yayın uyarısı içerir');
  await page.locator('#seg-frame button[data-v="3"]').click(); await page.waitForTimeout(500);
  ok((await ro(page, 'ro-type')).includes('Hız') && (await ro(page, 'ro-extra')).includes('kn'), 'ADS-B labı: hız çerçevesini çözer (159 kn)', await ro(page, 'ro-extra'));
  await page.locator('#seg-frame button[data-v="4"]').click(); await page.waitForTimeout(500);
  ok((await ro(page, 'ro-crc')).includes('✗'), 'ADS-B labı: bozuk çerçevede CRC hatası raporlar', await ro(page, 'ro-crc'));
  await page.locator('#seg-sig button[data-v="apt"]').click(); await page.waitForTimeout(900);
  ok((await ro(page, 'ro-type')).includes('Sync A') && (await ro(page, 'ro-frame')).includes('2 satır'), 'APT labı: kayıttan Sync A satır senkronu ve 2 satır çözer', `${await ro(page, 'ro-type')} · ${await ro(page, 'ro-frame')}`);
  await setRange(page, '#r-thr', 0.85);
  ok((await ro(page, 'ro-type')).length > 2, 'APT labı: korelasyon eşiği değişince sonuç güncellenir', await ro(page, 'ro-type'));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(200);

  // Lab 6: spektrum penceresi/ortalama/tespit
  await app(page, () => window.__app.openLab('spectrum')); await page.waitForTimeout(600);
  const detBefore = await ro(page, 'ro-det');
  await setRange(page, '#r-thr', 16);
  await page.waitForTimeout(450);
  const detAfter = await ro(page, 'ro-det');
  ok(detBefore !== detAfter || /tepe/.test(detAfter), 'Spektrum labı: eşik payı değişince tespit sayısı güncellenir', `${detBefore} → ${detAfter}`);
  await setRange(page, '#r-avg', 1);
  ok((await ro(page, 'ro-avg')).includes('1 kare'), 'Spektrum labı: ortalama sayısı K=1 yapılabilir', await ro(page, 'ro-avg'));
  await page.locator('#seg-win button[data-v="blackmanHarris"]').click(); await page.waitForTimeout(300);
  ok((await ro(page, 'ro-win')).includes('Blackman-Harris'), 'Spektrum labı: pencere fonksiyonu değiştirilebilir', await ro(page, 'ro-win'));
  ok((await ro(page, 'ro-rbw')).includes('9,375') || (await ro(page, 'ro-rbw')).includes('9.375'), 'Spektrum labı: RBW = fs/N = 9,375 kHz', await ro(page, 'ro-rbw'));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(250);

  // Lab gezinme + İlgili bölümü aç
  await app(page, () => window.__app.openLab('iq')); await page.waitForTimeout(450);
  await page.locator('.lab-tab[data-lab="constellation"]').click(); await page.waitForTimeout(500);
  ok((await page.locator('.lab-tab.active').getAttribute('data-lab')) === 'constellation', 'Lab gezinme çubuğuyla Takımyıldız laboratuvarına geçilir');
  ok((await text(page, '#lab-top-title')).length > 3, 'Lab başlığı güncellenir', await text(page, '#lab-top-title'));
  await page.locator('#lab-open-chapter').click(); await page.waitForTimeout(700);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 6 && st.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp ilgili bölümü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await app(page, () => window.__app.openLab('iq')); await page.waitForTimeout(400);
  await page.locator('#lab-close').click(); await page.waitForTimeout(300);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Kapat düğmesi laboratuvarı kapatır');

  // ---------------------------------------------------------------- 9. Bölüm sonu kartı
  console.log('\n9) Bölüm sonu kartı ve sonraki bölüm');
  await app(page, () => { const A = window.__app; A.goToChapter(0, { autoplay: false, announce: false }); A.loadScene(0, 2, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(500);
  ok(await page.locator('#end-card').evaluate((el) => el.classList.contains('show')), 'Bölüm bitince kapanış kartı açılır');
  ok((await text(page, '#end-card .end-title')).includes('Sıradaki durak'), 'Kart sıradaki bölümü duyurur');
  await page.locator('#end-card [data-end-action="next"]').click(); await page.waitForTimeout(700);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended, playing: window.__app.state.playing }));
  ok(st.ch === 1 && st.sc === 0 && !st.ended, '“Sonraki Bölüm” düğmesi 01. bölümü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  ok(!(await page.locator('#end-card').evaluate((el) => el.classList.contains('show'))), 'Bölüm geçişinde kapanış kartı gizlenir');

  // ---------------------------------------------------------------- 10. Final kartı + devam
  console.log('\n10) Final kartı ve yenilemede devam');
  await app(page, () => { const A = window.__app; A.loadScene(12, 3, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(500);
  const endTxt = (await text(page, '#end-card')).replace(/\s+/g, ' ');
  ok(endTxt.includes('YOLCULUK TAMAMLANDI'), 'Son bölüm sonunda “Yolculuk Tamamlandı” kartı görünür');
  ok(endTxt.includes("Sıfırdan SDR'a") && endTxt.includes('APT'), 'Final kartı derse özgü kapanış metni içerir');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1, 'Final kartında yeniden başlat düğmesi var');
  await page.locator('#end-card [data-end-action="cover"]').click(); await page.waitForTimeout(600);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');
  await app(page, () => window.__app.startJourney()); await page.waitForTimeout(600);
  await app(page, () => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); A.seek(7, {}); });
  await page.waitForTimeout(300);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 25000 });
  await page.waitForTimeout(500);
  const resumed = await app(page, () => ({ visible: !document.getElementById('cover-resume')?.hidden, text: document.getElementById('cover-resume-text')?.textContent || '' }));
  ok(resumed.visible && resumed.text.includes('Bölüm 03'), 'Yenileme sonrası “Kaldığın yerden devam et” görünür', resumed.text);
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
    await app(page, () => { const A = window.__app; A.showCover(); });
    await page.waitForTimeout(350);
    const coverOverflow = await app(page, () => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    ok(coverOverflow.sw <= coverOverflow.iw + 1, `${label}: kapakta yatay taşma yok`, JSON.stringify(coverOverflow));
    await app(page, () => { const A = window.__app; A.startJourney(); A.pause({ save: false, pulse: false }); A.loadScene(2, 1, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.55, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
    await page.waitForTimeout(380);
    const geom = await app(page, () => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const con = document.getElementById('console').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      return { overlap: +overlap.toFixed(1), capTop: Math.round(cap.top), sfBottom: Math.round(sf.bottom), capBottom: Math.round(cap.bottom), conTop: Math.round(con.top), vh: window.innerHeight, sw: document.documentElement.scrollWidth, iw: window.innerWidth, overConsole: +Math.max(0, cap.bottom - con.top).toFixed(1) };
    });
    ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1.5, `${label}: altyazı sahnenin üstüne binmez`, JSON.stringify(geom));
    ok(geom.sw <= geom.iw + 1, `${label}: sinema görünümünde yatay taşma yok`, `${geom.sw}/${geom.iw}`);
    ok(geom.overConsole <= 1, `${label}: altyazı kontrol çubuğuna taşmaz`, JSON.stringify({ capBottom: geom.capBottom, conTop: geom.conTop, vh: geom.vh }));
    await app(page, () => { const A = window.__app; A.openDrawer('sidebar'); });
    await page.waitForTimeout(320);
    const drawerOverflow = await app(page, () => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, w: document.getElementById('sidebar').getBoundingClientRect().right }));
    ok(drawerOverflow.sw <= drawerOverflow.iw + 1 && drawerOverflow.w <= drawerOverflow.iw + 1, `${label}: bölümler çekmecesi ekranı aşmaz`, JSON.stringify(drawerOverflow));
    await app(page, () => { window.__app.closeDrawer(); window.__app.openLab('spectrum'); });
    await page.waitForTimeout(480);
    const labOver = await app(page, () => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, main: document.getElementById('lab-main').scrollWidth, cw: document.getElementById('lab-main').clientWidth }));
    ok(labOver.sw <= labOver.iw + 1, `${label}: laboratuvar yatay taşma yapmaz`, JSON.stringify(labOver));
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(200);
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
  if (server) server.kill();
}

console.log(`\n${'─'.repeat(52)}`);
console.log(`Smoke testleri: ${passed} geçti, ${failed} başarısız`);
if (failed) {
  console.log('Başarısızlar:');
  failures.forEach((f) => console.log('  - ' + f));
  process.exit(1);
}
