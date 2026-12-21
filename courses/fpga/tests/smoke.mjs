// Uçtan uca smoke testleri — Playwright (headless Chrome/Edge)
// Çalıştırma: npm test  (önce üretim derlemesi alınır, boş bir portta preview başlatılır, iş bitince kapatılır)
// Not: Sabit port kullanılmaz; net.createServer(0) ile boş port bulunur. Sunucu her durumda finally/exit'te öldürülür.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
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
const freePort = () => new Promise((resolve, reject) => {
  const srv = net.createServer();
  srv.once('error', reject);
  srv.listen(0, '127.0.0.1', () => { const p = srv.address().port; srv.close(() => resolve(p)); });
});
const reachable = async (url) => { try { const r = await fetch(url, { signal: AbortSignal.timeout(1200) }); return r.ok; } catch { return false; } };

// 1) Güncel üretim derlemesi
if (!process.env.SMOKE_NO_BUILD) {
  console.log('[smoke] üretim derlemesi alınıyor…');
  execFileSync(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'build'], { cwd: root, stdio: 'ignore' });
}
if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) { console.error('dist/ yok ve derleme kapalı.'); process.exit(2); }

// 2) Boş portta preview
const port = await freePort();
const base = `http://127.0.0.1:${port}/`;
const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
const server = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
let serverExited = false;
server.on('exit', () => { serverExited = true; });
const stopServer = () => { try { if (server && !serverExited) server.kill(); } catch { /* */ } };
process.on('exit', stopServer);
process.on('SIGINT', () => { stopServer(); process.exit(130); });
for (let i = 0; i < 80 && !(await reachable(base)); i++) await sleep(200);
if (!(await reachable(base))) { stopServer(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
console.log(`[smoke] preview: ${base}`);

let passed = 0, failed = 0;
const failures = [];
const ok = (cond, msg, detail = '') => {
  if (cond) { passed++; console.log(`  ✓ ${msg}`); }
  else { failed++; failures.push(msg + (detail ? ` — ${detail}` : '')); console.log(`  ✗ ${msg}${detail ? ` — ${detail}` : ''}`); }
};
const app = (page, fn, arg) => page.evaluate(fn, arg);

let browser = null;
try {
  browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--disable-features=CalculateNativeWinOcclusion'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

  const blur = () => app(page, () => { try { document.activeElement && document.activeElement.blur && document.activeElement.blur(); } catch { /* */ } });
  const key = async (k) => { await blur(); await page.keyboard.press(k); };
  const labSnap = () => app(page, () => (window.__lab && window.__lab.snapshot ? window.__lab.snapshot() : null));
  const setRange = async (id, value) => {
    await app(page, ({ id, value }) => {
      const el = document.getElementById(id);
      if (!el) throw new Error('range yok: ' + id);
      el.value = String(value);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }, { id, value });
    await page.waitForTimeout(260);
  };
  const clickSeg = async (id, v) => {
    await page.locator(`#${id} button[data-v="${v}"]`).click();
    await page.waitForTimeout(220);
  };
  const openLab = async (id) => {
    await app(page, (id) => window.__app.openLab(id), id);
    await page.waitForTimeout(520);
  };
  const closeLab = async () => { await app(page, () => window.__app.closeLab()); await page.waitForTimeout(260); };
  const pauseAll = () => app(page, () => { try { window.__app.pause({ save: false, pulse: false }); } catch { /* */ } });

  await page.addInitScript(() => { try { if (!sessionStorage.getItem('__smoke_init')) { localStorage.clear(); sessionStorage.setItem('__smoke_init', '1'); } } catch { /* */ } });
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 25000 });
  await page.evaluate(async () => { await document.fonts.ready; try { if (window.__app.imagesReady) await window.__app.imagesReady; } catch { /* */ } });
  await page.waitForTimeout(300);

  // ---------------------------------------------------------------- 1. Veri & kapak
  console.log('\n1) Veri bütünlüğü ve kapak');
  const meta = await app(page, async () => {
    const A = window.__app;
    const scenes = A.chapters.flatMap((c) => c.scenes);
    const manifestScenes = Object.keys(A.manifest.scenes || {}).filter((k) => /^ch\d+-s\d+$/.test(k));
    const res = await fetch('./audio/manifest.json'); const mf = res.ok ? await res.json() : { scenes: {} };
    const wordsOK = scenes.every((s) => Array.isArray(mf.scenes[s.id]?.words) && mf.scenes[s.id].words.length > 0);
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: manifestScenes.length,
      total: A.totalNarrationSeconds(), wordsOK, engine: mf.engine || '', voice: mf.voice || '',
      quiz: scenes.length ? A.chapters.reduce((a, c) => a + c.quiz.length, 0) : 0,
      quizOk: A.chapters.every((c) => Array.isArray(c.quiz) && c.quiz.length === 2 && c.quiz.every((q) => Array.isArray(q.options) && q.options.length === 4 && q.answer >= 0 && q.answer < 4 && q.explain && q.explain.length > 30)),
      deepChars: A.chapters.reduce((a, c) => a + (c.deep || '').length, 0),
      labChapters: A.chapters.filter((c) => c.lab).length,
      coverOpen: A.state.coverOpen,
      coverMeta: {
        chapters: document.getElementById('meta-chapters')?.textContent, scenes: document.getElementById('meta-scenes')?.textContent,
        duration: document.getElementById('meta-duration')?.textContent,
      },
      status: A.manifest.status || '',
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 56, '56 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 56, 'Ses manifesti 56 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total >= 2640 && meta.total <= 2820, 'Toplam anlatım 44–47 dk aralığında', `${meta.total.toFixed(1)} sn = ${(meta.total / 60).toFixed(2)} dk`);
  ok(meta.wordsOK && /yazgi-tts-1/.test(meta.engine) && /male-01/.test(meta.voice), 'Her sahnede kelime zamanlaması var; motor yazgi-tts-1 / male-01', `${meta.engine} · ${meta.voice}`);
  ok(meta.quiz === 26 && meta.quizOk, '26 açıklamalı quiz sorusu (bölüm başına 2, 4 seçenek)', `${meta.quiz} soru`);
  ok(meta.deepChars >= 62000, 'KaTeX derinleşme notları ≥ 62.000 karakter', `${meta.deepChars} karakter`);
  ok(meta.labChapters === 8, 'Lab bağlantılı 8 bölüm (6 benzersiz lab)');
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  ok(await page.locator('#cover .cover-title').innerText().then((t) => /SIFIRDAN/.test(t) && /FPGA/.test(t)), 'Kapak başlığı "SIFIRDAN FPGA\'E"');
  ok(meta.coverMeta.chapters === '13' && meta.coverMeta.scenes === '56' && /44/.test(meta.coverMeta.duration || ''), 'Kapak meta: 13 bölüm · 56 sahne · ≈ 44 dk', JSON.stringify(meta.coverMeta));
  ok(await page.locator('#cover .cover-meta strong').nth(3).innerText().then((t) => t.trim() === '6'), 'Kapak meta: 6 laboratuvar');

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(700);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing, title: window.__app.currentScene().title }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok((await page.locator('#cinema').getAttribute('aria-hidden')) === 'false', 'Sinema sahnesi erişilebilir');
  ok((await app(page, () => window.__app.state.duration)) > 20, 'Sahne süresi manifestten gelir (> 20 sn)');
  ok((await page.locator('#stage-canvas').evaluate((c) => c.width)) >= 1600, 'Sahne canvas boyutu hazır');

  await page.locator('#btn-play').click();
  await page.waitForTimeout(280);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await key('Space');
  await page.waitForTimeout(320);
  ok((await app(page, () => window.__app.state.playing)) === true, 'Boşluk tuşu oynatmayı başlatır');
  await pauseAll();
  await page.waitForTimeout(180);
  ok((await app(page, () => window.__app.state.playing)) === false, 'pause(): oynatma durur');

  // ---------------------------------------------------------------- 3. Sahne gezinme
  console.log('\n3) Sahne gezinme (düğmeler ve klavye)');
  await page.locator('#btn-next').click();
  await page.waitForTimeout(420);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Sonraki sahne düğmesi: sahne 2');
  await page.locator('#btn-prev').click();
  await page.waitForTimeout(420);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Önceki sahne düğmesi: sahne 1');
  await key('Shift+ArrowRight');
  await page.waitForTimeout(420);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Shift+→ sonraki sahne');
  await key('Shift+ArrowLeft');
  await page.waitForTimeout(420);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Shift+← önceki sahne');
  await key('KeyN');
  await page.waitForTimeout(420);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'N kısayolu sonraki sahne');
  await pauseAll();
  // Bölüm sonu: son sahneden ileri → kapanış kartı; "Sonraki Bölüm" → sonraki bölüm
  await app(page, () => { const A = window.__app; A.loadScene(0, 2, { autoplay: false, announce: false }); A.nextScene(); });
  await page.waitForTimeout(600);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended }));
  ok(st.ch === 0 && st.sc === 2 && st.ended === true && (await page.locator('#end-card').evaluate((el) => el.classList.contains('show'))), 'Son sahnede ileri: bölüm kapanış kartı açılır', JSON.stringify(st));
  await page.locator('#end-card [data-end-action="next"]').click();
  await page.waitForTimeout(750);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended }));
  ok(st.ch === 1 && st.sc === 0 && !st.ended, 'Kapanış kartındaki "Sonraki Bölüm": 01. bölümün ilk sahnesi açılır', JSON.stringify(st));
  await pauseAll();
  // Shift+←: sahne içinde geri; ilk sahnenin başında 0’a sarar
  await app(page, () => { const A = window.__app; A.loadScene(1, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.waitForTimeout(300);
  await key('Shift+ArrowLeft');
  await page.waitForTimeout(550);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex }));
  ok(st.ch === 1 && st.sc === 1, 'Shift+← önceki sahneye döner (01 · sahne 3 → sahne 2)', JSON.stringify(st));
  await app(page, () => { const A = window.__app; A.loadScene(1, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.seek(5, { noSave: true }); });
  await page.waitForTimeout(220);
  await key('Shift+ArrowLeft');
  await page.waitForTimeout(450);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, t: window.__app.state.time }));
  ok(st.ch === 1 && st.sc === 0 && st.t < 0.5, 'İlk sahnede Shift+← sahneyi baştan başlatır (t=0)', JSON.stringify(st));

  // ---------------------------------------------------------------- 4. Zaman çizelgesi
  console.log('\n4) Zaman çizelgesi tıklama');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.waitForTimeout(350);
  ok((await page.locator('.tl-seg').count()) === 3, 'Zaman çizelgesi 00. bölümün 3 sahnesini gösterir');
  const seg = await page.locator('.tl-seg[data-scene="1"]').boundingBox();
  if (seg) {
    await page.mouse.click(seg.x + seg.width * 0.5, seg.y + seg.height / 2);
    await page.waitForTimeout(600);
    const tl = await app(page, () => ({ sc: window.__app.state.sceneIndex, time: window.__app.state.time, dur: window.__app.state.duration }));
    ok(tl.sc === 1, 'Zaman çizelgesinde 2. segmente tıklama sahne 2’ye atlar', JSON.stringify(tl));
    ok(tl.time > tl.dur * 0.3 && tl.time < tl.dur * 0.7, 'Tıklanan noktaya yakın zamana konumlanır', `${tl.time.toFixed(1)} / ${tl.dur.toFixed(1)}`);
  } else ok(false, 'Zaman çizelgesi segmenti bulunamadı');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(300);
  // ok tuşuyla ±5 sn
  await app(page, () => window.__app.seek(10, { noSave: true }));
  await key('ArrowRight');
  await page.waitForTimeout(220);
  const seekFwd = await app(page, () => window.__app.state.time);
  ok(seekFwd > 13.5 && seekFwd < 16.5, '→ oku ±5 saniye ileri sarar', `${seekFwd.toFixed(1)} sn`);
  await key('ArrowLeft');
  await page.waitForTimeout(220);
  const seekBack = await app(page, () => window.__app.state.time);
  ok(seekBack < seekFwd - 3.5, '← oku geri sarar', `${seekBack.toFixed(1)} sn`);

  // ---------------------------------------------------------------- 5. Konsol kontrolleri
  console.log('\n5) Hız, altyazı, ses ve klavye kısayolları');
  const before = await app(page, () => ({ speed: window.__app.state.speed, cc: window.__app.state.cc, muted: window.__app.state.muted }));
  await page.locator('#btn-speed').click(); await page.waitForTimeout(140);
  const sp2 = await app(page, () => window.__app.state.speed);
  ok(sp2 !== before.speed, 'Hız düğmesi oynatma hızını değiştirir', `${before.speed}× → ${sp2}×`);
  // Odaklı düğmede Space: global oynat/duraklat değil, düğmenin kendi işi çalışmalı
  await page.locator('#btn-speed').focus();
  await page.keyboard.press('Space'); await page.waitForTimeout(180);
  ok((await app(page, () => window.__app.state.speed)) !== sp2, 'Odaklı düğmede Space düğmeyi etkinleştirir (hız değişir)');
  ok((await app(page, () => window.__app.state.playing)) === false, 'Odaklı düğmede Space global oynatmayı tetiklemez');
  await page.locator('#btn-cc').click(); await page.waitForTimeout(140);
  ok((await app(page, () => window.__app.state.cc)) !== before.cc, 'CC düğmesi altyazıyı açar/kapatır');
  await key('KeyC'); await page.waitForTimeout(140);
  ok((await app(page, () => window.__app.state.cc)) === before.cc, 'C kısayolu altyazıyı geri açar');
  await key('KeyM'); await page.waitForTimeout(140);
  ok((await app(page, () => window.__app.state.muted)) !== before.muted, 'M kısayolu sesi kısar');
  await key('KeyM'); await page.waitForTimeout(140);
  ok((await app(page, () => window.__app.state.muted)) === before.muted, 'M kısayolu sesi geri açar');
  await key('KeyS'); await page.waitForTimeout(140);
  ok((await app(page, () => window.__app.state.speed)) !== sp2, 'S kısayolu hızı döndürür');
  for (let i = 0; i < 6; i++) { if ((await app(page, () => window.__app.state.speed)) === 1) break; await key('KeyS'); await page.waitForTimeout(90); }
  ok((await app(page, () => window.__app.state.speed)) === 1, 'Hız 1×’e döndürülebildi');
  // Altyazı doluluğu: %40 civarında kelime vurgusu
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.4, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(420);
  const cap = await app(page, () => ({
    words: document.querySelectorAll('#captions .chunk .w').length,
    cur: document.querySelectorAll('#captions .chunk .w.cur').length,
    done: document.querySelectorAll('#captions .chunk .w.done').length,
    chunks: document.querySelectorAll('#captions .chunk').length,
    active: document.querySelectorAll('#captions .chunk.active').length,
    text: (document.querySelector('#captions')?.textContent || '').trim(),
    off: document.querySelector('#captions')?.classList.contains('off') || false,
  }));
  ok(cap.words > 40 && cap.text.length > 60, 'Altyazı kelimeleri sahne metniyle dolu', `${cap.words} kelime, ${cap.chunks} parça`);
  ok(cap.cur === 1 && cap.done > 5 && cap.active === 1, 'Karaoke: aktif kelime (.cur) ve tamamlanan kelimeler (.done) işaretli', JSON.stringify({ cur: cap.cur, done: cap.done, active: cap.active }));
  ok(!cap.off, 'Altyazı katmanı açık');
  // Çekmece & laboratuvar kısayolları
  await key('KeyB'); await page.waitForTimeout(380);
  ok(await page.locator('#sidebar').evaluate((el) => el.classList.contains('open')), 'B kısayolu Bölümler çekmecesini açar');
  await key('Escape'); await page.waitForTimeout(260);
  ok(!(await page.locator('#sidebar').evaluate((el) => el.classList.contains('open'))), 'Escape Bölümler çekmecesini kapatır');
  await key('KeyD'); await page.waitForTimeout(480);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'D kısayolu Derinleşme çekmecesini açar');
  await key('Escape'); await page.waitForTimeout(260);
  await key('KeyL'); await page.waitForTimeout(650);
  ok(await app(page, () => document.body.classList.contains('lab-open')), 'L kısayolu laboratuvarı açar (son lab)');
  await key('Escape'); await page.waitForTimeout(320);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Esc laboratuvarı kapatır');

  // ---------------------------------------------------------------- 6. Ansiklopedi: derinleşme, föy, test, sözlük, tarihçe
  console.log('\n6) Ansiklopedi çekmecesi: derinleşme, föy, test, sözlük, tarihçe');
  await app(page, () => { const A = window.__app; A.loadScene(4, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.waitForTimeout(300);
  await page.locator('#btn-deep').click();
  await page.waitForTimeout(650);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .katex').count()) > 3, 'KaTeX formülleri derinleşme notlarında işlenir', `${await page.locator('#ency-body .katex').count()} formül`);
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir (bölüm 04)');
  ok((await page.locator('#ency-body .worked').count()) >= 3 && (await page.locator('#ency-body .callout.warn').count()) >= 1 && (await page.locator('#ency-body .callout.field').count()) >= 1, 'Bölüm 04: ≥3 çözümlü örnek + sık hata + sahadan not kutuları');
  const deepTabCount = await page.locator('.ency-tab').count();
  ok(deepTabCount === 5, 'Ansiklopedide 5 sekme (Derinleşme, Föy, Mini Test, Sözlük, Tarihçe)', `${deepTabCount} sekme`);

  // Föy (cheat) sekmesi
  await page.locator('.ency-tab[data-tab="cheat"]').click();
  await page.waitForTimeout(450);
  const cheat = await app(page, () => ({ text: (document.getElementById('ency-body')?.textContent || '').slice(0, 4000), katex: document.querySelectorAll('#ency-body .katex').length, tables: document.querySelectorAll('#ency-body table').length, code: document.querySelectorAll('#ency-body code, #ency-body pre').length }));
  ok(/RV32I/.test(cheat.text) && /Verilog/.test(cheat.text), 'Föy sekmesi Verilog & RV32I içeriğini gösterir');
  ok(cheat.katex > 0 && cheat.tables >= 2 && cheat.code > 10, 'Föy: KaTeX, tablo ve kod kalıpları işlenir', JSON.stringify({ katex: cheat.katex, tables: cheat.tables, code: cheat.code }));

  // Mini test
  await page.locator('.ency-tab[data-tab="quiz"]').click();
  await page.waitForTimeout(380);
  const quizInfo = await app(page, () => {
    const ch = window.__app.currentChapter();
    return { n: document.querySelectorAll('.quiz-q').length, answers: ch.quiz.map((q) => q.answer), chId: ch.id };
  });
  ok(quizInfo.n === 2, 'Mini test 2 soru gösterir', `${quizInfo.n} soru`);
  if (await page.locator('.quiz-reset').count()) { await page.locator('.quiz-reset').click(); await page.waitForTimeout(280); }
  for (let qi = 0; qi < quizInfo.answers.length; qi++) {
    await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click();
    await page.waitForTimeout(260);
  }
  const quizAfter = await page.locator('.quiz-score').innerText().catch(() => '');
  ok(/2\s*\/\s*2/.test(quizAfter), 'Doğru cevaplar sonrası skor 2 / 2', quizAfter.replace(/\s+/g, ' '));
  ok((await page.locator('.quiz-exp').count()) === 2, 'Her soruda açıklama görünür');
  ok((await page.locator('.quiz-opt.correct').count()) === 2, 'Doğru seçenekler işaretlenir');
  const savedQuiz = await app(page, () => { const p = JSON.parse(localStorage.getItem('gorsel-dersler-fpga-v1') || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; });
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2 && savedQuiz[0] === quizInfo.answers[0], 'Quiz cevapları gorsel-dersler-fpga-v1 localStorage’ına kaydedilir', JSON.stringify(savedQuiz));
  // Yanlış cevap davranışı: reset → yanlış seçenek → skor 0 / 2 ve doğru cevap gösterilir
  if (await page.locator('.quiz-reset').count()) {
    await page.locator('.quiz-reset').click(); await page.waitForTimeout(260);
    const wrong = quizInfo.answers[0] === 0 ? 1 : 0;
    await page.locator(`.quiz-opt[data-quiz-q="0"][data-quiz-opt="${wrong}"]`).click();
    await page.waitForTimeout(260);
    ok((await page.locator('.quiz-opt.wrong').count()) === 1 && (await page.locator('.quiz-opt.correct').count()) === 1, 'Yanlış cevap kırmızı, doğru seçenek işaretlenir');
    // kalan soruyu doğru cevapla, skoru 1/2 yap (sonraki tarihçe testini etkilemez)
    await page.locator(`.quiz-opt[data-quiz-q="1"][data-quiz-opt="${quizInfo.answers[1]}"]`).click();
    await page.waitForTimeout(260);
    const scoreTxt = (await page.locator('.quiz-score').innerText()).replace(/\s+/g, ' ');
    ok(/1\s*\/\s*2/.test(scoreTxt), 'Bir doğru + bir yanlış → skor 1 / 2', scoreTxt);
  } else ok(false, 'Quiz "Tekrar dene" düğmesi bulunamadı');

  // Sözlük
  await page.locator('.ency-tab[data-tab="glossary"]').click();
  await page.waitForTimeout(420);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 150, 'Sözlük ≥150 terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('karnaugh');
  await page.waitForTimeout(320);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch >= 1 && gSearch < gAll, 'Sözlük araması (Türkçe karakterden bağımsız, küçük harf) listeyi daraltır', `karnaugh → ${gSearch} sonuç`);
  await page.locator('#gloss-input').fill('zzzzqqq');
  await page.waitForTimeout(300);
  ok((await page.locator('#gloss-list .gloss-item').count()) === 0, 'Sözlükte bulunmayan terim boş liste döndürür');

  // Tarihçe
  await page.locator('.ency-tab[data-tab="timeline"]').click();
  await page.waitForTimeout(700);
  const tlInfo = await app(page, () => {
    const items = [...document.querySelectorAll('#ency-body .tl-item')];
    const imgs = [...document.querySelectorAll('#ency-body .tl-item img')];
    const loaded = imgs.filter((im) => im.complete && im.naturalWidth > 0).length;
    const item = items[0];
    let layout = null;
    if (item) {
      const fig = item.querySelector('.tl-figure').getBoundingClientRect();
      const txt = item.querySelector(':scope > div:last-child').getBoundingClientRect();
      const body = document.getElementById('ency-body').getBoundingClientRect();
      layout = { overlap: fig.right - txt.left, inside: txt.right <= body.right + 1 && fig.left >= body.left - 1, figW: fig.width, txtW: txt.width };
    }
    const lead = document.querySelector('#ency-body .deep-lead')?.textContent || '';
    return { items: items.length, imgs: imgs.length, loaded, layout, lead, credits: document.querySelectorAll('#ency-body .tl-credit').length };
  });
  ok(tlInfo.items === 16, 'Tarihçe zaman tüneli 16 durağı listeler', `${tlInfo.items} durak`);
  ok(tlInfo.imgs === 16 && tlInfo.loaded >= 14, 'Tarihçe görselleri (16 gerçek fotoğraf) yüklenir', `${tlInfo.loaded}/${tlInfo.imgs} yüklendi`);
  ok(tlInfo.credits === 16, 'Her tarihçe durağında atıf/lisans satırı var');
  ok(tlInfo.layout && tlInfo.layout.overlap <= 1 && tlInfo.layout.inside, 'Tarihçe görseli metin sütununa taşmaz', JSON.stringify(tlInfo.layout));
  ok(/RISC-V/.test(tlInfo.lead) && !/TELEKOM/i.test(tlInfo.lead), 'Tarihçe başlığı derse özgü (RISC-V)', tlInfo.lead);
  // Sayfada yatay taşma yok (çekmece açık)
  ok(await app(page, () => document.documentElement.scrollWidth <= window.innerWidth + 1), 'Çekmece açıkken yatay taşma yok');
  await key('Escape');
  await page.waitForTimeout(280);
  ok(!(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open'))), 'Escape ansiklopedi çekmecesini kapatır');

  // ---------------------------------------------------------------- 7. Bölümler çekmecesi
  console.log('\n7) Bölümler çekmecesi (13 bölüm)');
  await page.locator('#btn-chapters').click();
  await page.waitForTimeout(420);
  ok((await page.locator('#sidebar .ch-card').count()) === 13, 'Kenar çubuğu 13 bölüm kartı gösterir');
  const sidebarSummary = (await page.locator('#sidebar .sidebar-summary, #sidebar-summary').first().innerText().catch(() => '')).replace(/\s+/g, ' ');
  ok(sidebarSummary.length > 0, 'Bölümler çekmecesi ilerleme özeti gösterir', sidebarSummary.slice(0, 70));
  await page.locator('#sidebar .ch-card[data-chapter="4"]').click();
  await page.waitForTimeout(650);
  const ch4 = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer, playing: window.__app.state.playing }));
  ok(ch4.ch === 4 && ch4.sc === 0 && ch4.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch4));
  await pauseAll();
  st = await app(page, () => ({ number: window.__app.currentChapter().number, scene: window.__app.currentScene().title }));
  ok(st.number === '04', 'Aktif bölüm 04 oldu', st.number);
  const tlSegs = await page.locator('.tl-seg').count();
  ok(tlSegs === 5, 'Bölüm 04 zaman çizelgesi 5 sahne gösterir', `${tlSegs} segment`);

  // ---------------------------------------------------------------- 8. 6 laboratuvar
  console.log('\n8) Altı interaktif laboratuvar');
  const labIds = ['gates', 'fsm', 'timing', 'cpu', 'fifo', 'uart'];
  const labNames = [];
  for (const id of labIds) {
    await openLab(id);
    const info = await app(page, () => {
      const ov = document.getElementById('lab-overlay');
      const cv = document.getElementById('lab-canvas');
      const main = document.getElementById('lab-main');
      const lab = window.__lab || null;
      return {
        open: document.body.classList.contains('lab-open') && ov.getAttribute('aria-hidden') === 'false',
        canvas: !!cv && cv.width > 300, controls: main ? main.querySelectorAll('input, button, select').length : 0,
        title: document.getElementById('lab-top-title')?.textContent || '',
        navActive: document.querySelector('.lab-tab.active')?.dataset.lab || '',
        labId: lab?.id || '', hasSnap: !!(lab && typeof lab.snapshot === 'function'),
        data: cv ? cv.toDataURL('image/png').length : 0,
        overflow: main ? main.scrollWidth - main.clientWidth : 0,
        tabs: document.querySelectorAll('.lab-tab').length,
      };
    });
    labNames.push(info.title);
    ok(info.open && info.canvas && info.controls > 0 && info.labId === id && info.hasSnap, `Lab "${id}" açılır: canvas, kontroller ve window.__lab hazır`, `${info.controls} kontrol, ${info.data} bayt PNG`);
    ok(info.navActive === id && info.tabs === 6, `Lab "${id}" gezinme çubuğunda 6 sekmeden biri olarak aktif`, `${info.tabs} sekme`);
    ok(info.overflow <= 1, `Lab "${id}" yatay taşma yapmaz`, `taşma ${info.overflow}px`);

    if (id === 'gates') {
      let s = await labSnap();
      ok(s.sop === 'BC + AC + AB' && s.values.length === 8 && s.nand === false, 'Gates: varsayılan Çoğunluk → BC + AC + AB', s.sop);
      await page.locator('#tt-buttons button[data-minterm="0"]').click(); await page.waitForTimeout(200);
      s = await labSnap();
      const sop1 = await page.locator('[data-ro="ro-sop"]').innerText();
      ok(s.values[0] === 1 && sop1 !== 'BC + AC + AB' && /A'B'C'/.test(sop1), 'Gates: doğruluk tablosu hücresi değişince SOP yenilenir', sop1);
      await page.locator('#tt-buttons button[data-minterm="0"]').click(); await page.waitForTimeout(200);
      s = await labSnap();
      ok(s.values[0] === 0 && s.sop === 'BC + AC + AB', 'Gates: hücre geri alınınca SOP eski hâline döner');
      await clickSeg('seg-preset', 'parity');
      const par = await app(page, () => ({ sop: document.querySelector('[data-ro="ro-sop"]')?.textContent, terms: document.querySelector('[data-ro="ro-terms"]')?.textContent, lits: document.querySelector('[data-ro="ro-lits"]')?.textContent, gates: document.querySelector('[data-ro="ro-gates"]')?.textContent }));
      ok(par.terms === '4' && par.lits === '12' && par.gates === '4 AND + 1 OR', 'Gates: Tek eşlik → 4 terim, 12 literal, 4 AND + 1 OR', JSON.stringify(par));
      await page.locator('#seg-inputs button[data-bit="0"]').click(); await page.waitForTimeout(200);
      const inp = await app(page, () => ({ out: document.querySelector('[data-ro="ro-out"]')?.textContent, active: document.querySelector('[data-ro="ro-active"]')?.textContent, val: document.querySelector('[data-val="inp"]')?.textContent }));
      ok(inp.out === '1' && /m1/.test(inp.active || '') && inp.val === '0 0 1', 'Gates: C girişi 1 yapılınca F=1 (m1) okunur', JSON.stringify(inp));
      await page.locator('#t-nand').click(); await page.waitForTimeout(200);
      s = await labSnap();
      ok(s.nand === true && (await page.locator('#t-nand').getAttribute('aria-checked')) === 'true', 'Gates: Yalnızca NAND anahtarı devreyi NAND-only yapar');
    } else if (id === 'fsm') {
      let s = await labSnap();
      ok(s.machine === 'vend' && s.mode === 'moore' && s.state === 0 && s.states === 4, 'FSM: varsayılan Otomat · Moore (4 durum)', JSON.stringify(s));
      for (let i = 0; i < 3; i++) { await page.locator('#seg-inputs button[data-inp="5"]').click(); await page.waitForTimeout(160); }
      s = await labSnap();
      const outTxt = await page.locator('[data-ro="ro-out"]').innerText();
      ok(s.state === 3 && s.steps === 3 && /KAHVE/.test(outTxt), 'FSM: 5+5+5 → S3 (15 TL) ve KAHVE çıkışı', JSON.stringify({ state: s.state, steps: s.steps, out: outTxt }));
      await page.locator('#seg-inputs button[data-inp="5"]').click(); await page.waitForTimeout(180);
      s = await labSnap();
      ok(s.state === 0 && s.lastOut === 1 && s.steps === 4, 'FSM: 4. adımda S0’a dönülür ve Moore çıkışı 1 olur', JSON.stringify({ state: s.state, lastOut: s.lastOut }));
      await clickSeg('seg-mode', 'mealy');
      s = await labSnap();
      ok(s.mode === 'mealy' && s.states === 3 && s.state === 0, 'FSM: Mealy otomat 3 duruma iner', JSON.stringify({ mode: s.mode, states: s.states }));
      await page.locator('#btn-reset-fsm').click(); await page.waitForTimeout(160);
      for (let i = 0; i < 3; i++) { await page.locator('#seg-inputs button[data-inp="5"]').click(); await page.waitForTimeout(160); }
      s = await labSnap();
      ok(s.lastOut === 1 && s.state === 0, 'FSM: Mealy’de 10 TL anında (aynı çevrimde) KAHVE üretir', JSON.stringify({ state: s.state, lastOut: s.lastOut }));
      await clickSeg('seg-machine', 'seq');
      await page.locator('#btn-step').click(); await page.waitForTimeout(200);
      s = await labSnap();
      ok(s.machine === 'seq' && s.mode === 'mealy' && s.states === 4 && s.steps === 1 && s.state === 1, 'FSM: 1011 dedektörü (Mealy) 4 durum; Tek adım girişi uygular', JSON.stringify({ states: s.states, state: s.state }));
    } else if (id === 'timing') {
      let s = await labSnap();
      ok(Math.abs(s.slack - 1.1) < 0.002 && s.ok === true && Math.abs(s.fmax - 112.3596) < 0.01 && Math.abs(s.tmin - 8.9) < 0.001, 'Timing: varsayılan 100 MHz → T_min 8,9 ns, slack +1,1 ns, Fmax 112,4 MHz', JSON.stringify({ slack: s.slack, fmax: s.fmax, tmin: s.tmin }));
      ok((await page.locator('[data-ro="ro-status"]').innerText()) === 'ZAMANLAMA TAMAM' && /\+1,10/.test(await page.locator('[data-ro="ro-slack"]').innerText()), 'Timing: durum "ZAMANLAMA TAMAM", slack +1,10 ns');
      const mtbf2 = s.mtbf;
      await setRange('r-fclk', 130);
      s = await labSnap();
      const status130 = await page.locator('[data-ro="ro-status"]').innerText();
      ok(s.ok === false && s.slack < -1.1 && status130 === 'SETUP İHLALİ', 'Timing: 130 MHz’de setup ihlali (slack negatif, durum SETUP İHLALİ)', `slack ${s.slack.toFixed(2)} ns`);
      ok(/^−/.test(await page.locator('[data-ro="ro-slack"]').innerText()), 'Timing: negatif slack "−" işaretiyle gösterilir');
      await setRange('r-fclk', 100);
      s = await labSnap();
      ok(s.ok === true, 'Timing: 100 MHz’e dönünce zamanlama yeniden tamam');
      await page.locator('#seg-sync button[data-v="3"]').click(); await page.waitForTimeout(240);
      s = await labSnap();
      ok(s.sync === 3 && s.tr > 17 && s.mtbf > mtbf2 && Number.isFinite(s.mtbf), 'Timing: 3-FF senkronizatör çözülme süresini ve MTBF’i büyütür', `tr ${s.tr.toFixed(1)} ns`);
      await setRange('r-tcomb', 9.5);
      s = await labSnap();
      ok(s.ok === false && Math.abs(s.tmin - 11.9) < 0.001, 'Timing: t_comb 9,5 ns → T_min 11,9 ns, ihlal', `tmin ${s.tmin}`);
    } else if (id === 'cpu') {
      let s = await labSnap();
      ok(s.prog === 'sum10' && s.halted === false && s.cycle === 0, 'CPU: varsayılan program sum10, çevrim 0', JSON.stringify({ prog: s.prog, cycle: s.cycle }));
      await page.locator('#btn-step').click(); await page.waitForTimeout(220);
      s = await labSnap();
      ok(s.cycle === 1 && s.halted === false, 'CPU: Tek adım bir çevrim ilerletir', `çevrim ${s.cycle}`);
      await page.locator('#btn-run').click(); await page.waitForTimeout(320);
      s = await labSnap();
      ok(s.halted === true && s.regs[1] === 55 && s.mem100 === 55 && s.retired === 35 && s.cycle === 57, 'CPU: sum10 → x1=55, MEM[0x100]=55, 35 komut, 57 çevrim', JSON.stringify({ x1: s.regs[1], mem: s.mem100, retired: s.retired, cycle: s.cycle }));
      const rDom = await app(page, () => ({ mem: document.querySelector('[data-ro="ro-mem100"]')?.textContent, regs: document.querySelector('[data-ro="ro-regs"]')?.textContent, state: document.querySelector('[data-ro="ro-state"]')?.textContent, haz: document.querySelector('[data-val="runinfo"]')?.textContent }));
      ok(/55/.test(rDom.mem || '') && /x1=55/.test(rDom.regs || '') && rDom.state === 'DURDU', 'CPU: okuma kutuları MEM 55, x1=55, DURDU gösterir', JSON.stringify(rDom));
      await clickSeg('seg-prog', 'loaduse');
      s = await labSnap();
      ok(s.prog === 'loaduse' && s.halted === false && s.cycle === 0, 'CPU: program değişince sıfırlanır (loaduse)');
      await page.locator('#btn-run').click(); await page.waitForTimeout(300);
      s = await labSnap();
      ok(s.halted && s.regs[3] === 80 && s.regs[4] === 85 && s.stalls === 1 && s.mem100 === 85, 'CPU: loaduse → x3=80, x4=85, 1 load-use stall', JSON.stringify({ x3: s.regs[3], x4: s.regs[4], stalls: s.stalls }));
      await clickSeg('seg-prog', 'arraysum');
      await page.locator('#btn-run').click(); await page.waitForTimeout(300);
      s = await labSnap();
      ok(s.halted && s.regs[3] === 55 && s.stalls === 5 && s.mem100 === 55, 'CPU: arraysum → x3=55, 5 stall, MEM[0x100]=55', JSON.stringify({ x3: s.regs[3], stalls: s.stalls }));
      await clickSeg('seg-prog', 'fib');
      await page.locator('#btn-run').click(); await page.waitForTimeout(300);
      s = await labSnap();
      ok(s.halted && s.regs[5] === 89 && s.mem100 === 89 && s.regs[0] === 0, 'CPU: fib → x5=89 (F11), MEM[0x100]=89, x0=0', JSON.stringify({ x5: s.regs[5], x0: s.regs[0] }));
    } else if (id === 'fifo') {
      let s = await labSnap();
      ok(s.count === 0 && s.thr === 6, 'FIFO: başlangıç boş, eşik 6 / 8');
      for (let i = 0; i < 8; i++) { await page.locator('#btn-wr').click(); await page.waitForTimeout(70); }
      s = await labSnap();
      const fl = await app(page, () => ({ count: document.querySelector('[data-ro="ro-count"]')?.textContent, flags: document.querySelector('[data-ro="ro-flags"]')?.textContent }));
      ok(s.count === 8 && s.totalW === 8 && s.wptr === 8 && /8\s*\/\s*8/.test(fl.count || '') && /FULL/.test(fl.flags || ''), 'FIFO: 8 yazma → 8 / 8 dolu ve FULL bayrağı', JSON.stringify(fl));
      await page.locator('#btn-wr').click(); await page.waitForTimeout(140);
      s = await labSnap();
      ok(s.count === 8 && s.ovf === 1, 'FIFO: doluyken 9. yazma reddedilir (overflow = 1)', `ovf ${s.ovf}`);
      await page.locator('#btn-rd').click(); await page.waitForTimeout(160);
      s = await labSnap();
      const fl2 = await page.locator('[data-ro="ro-flags"]').innerText();
      ok(s.count === 7 && /ALMOST_FULL/.test(fl2) && !/FULL/.test(fl2.replace('ALMOST_FULL', '')), 'FIFO: bir okuma → 7 / 8, FULL düşer, ALMOST_FULL kalır', fl2);
      await setRange('r-thr', 3);
      s = await labSnap();
      ok(s.thr === 3, 'FIFO: almost_full eşiği kaydırıcıyla değişir (3)');
      await page.locator('#btn-reset-fifo').click(); await page.waitForTimeout(180);
      s = await labSnap();
      ok(s.count === 0 && (await page.locator('[data-ro="ro-flags"]').innerText()).includes('EMPTY'), 'FIFO: sıfırla → boş ve EMPTY');
      await page.locator('#btn-wr').click(); await page.locator('#btn-wr').click(); await page.waitForTimeout(200);
      await setRange('r-thr', 2);
      s = await labSnap();
      const fl3 = await page.locator('[data-ro="ro-flags"]').innerText();
      ok(s.count === 2 && s.thr === 2 && /ALMOST_FULL/.test(fl3), 'FIFO: eşik 2 iken 2 kayıt → ALMOST_FULL', fl3);
      const w0 = s.totalW, c0 = s.count;
      await page.locator('#btn-both').click(); await page.waitForTimeout(160);
      s = await labSnap();
      ok(s.count === c0 && s.totalW === w0 + 1 && s.totalR >= 1, 'FIFO: eşzamanlı yaz-oku doluluğu sabit tutar', JSON.stringify({ count: s.count, totalW: s.totalW, totalR: s.totalR }));
    } else if (id === 'uart') {
      let s = await labSnap();
      ok(s.fclk === 50 && s.div === 434 && Math.abs(s.actual - 115207.37) < 0.05 && Math.abs(s.err - 0.00638) < 0.0005 && Math.abs(s.ticks - 27.125) < 0.001, 'UART: 50 MHz / 115200 → bölücü 434, baud 115207,37 (%0,006 hata), 27,125 tik', JSON.stringify({ div: s.div, actual: s.actual, err: s.err }));
      const ro = await app(page, () => ({ div: document.querySelector('[data-ro="ro-div"]')?.textContent, actual: document.querySelector('[data-ro="ro-actual"]')?.textContent, err: document.querySelector('[data-ro="ro-err"]')?.textContent, lut: document.querySelector('[data-ro="ro-lut"]')?.textContent, fmax: document.querySelector('[data-ro="ro-fmax"]')?.textContent, slack: document.querySelector('[data-ro="ro-slack"]')?.textContent }));
      ok(ro.div === '434' && /115\.207/.test(ro.actual || '') && /0,006/.test(ro.err || ''), 'UART: okuma kutuları 434 · 115.207 baund · %0,006 gösterir', JSON.stringify(ro));
      ok(ro.lut === '3400 / 20800' && ro.fmax === '154 MHz' && /\+3,51/.test(ro.slack || ''), 'UART: dengeli sentez → 3400 LUT, 154 MHz, +3,51 ns slack', `${ro.lut} · ${ro.fmax} · ${ro.slack}`);
      await clickSeg('seg-opt', 'hiz');
      s = await labSnap();
      const fmaxHiz = await page.locator('[data-ro="ro-fmax"]').innerText();
      ok(s.lut === 5200 && s.ff === 2600 && s.fmax === 208 && fmaxHiz === '208 MHz', 'UART: Hız önceliği → 5200 LUT, 208 MHz (alan–frekans ödünleşimi)', `LUT ${s.lut}, Fmax ${s.fmax}`);
      await setRange('r-sysclk', 100);
      s = await labSnap();
      ok(s.fclk === 100 && s.div === 868 && Math.abs(s.actual - 115207.37) < 0.05, 'UART: 100 MHz / 115200 → bölücü 868 (aynı gerçek baud)', `div ${s.div}`);
      await clickSeg('seg-baud', '9600');
      s = await labSnap();
      ok(s.div === 10417, 'UART: 100 MHz / 9600 → bölücü 10417', `div ${s.div}`);
      await clickSeg('seg-byte', '55');
      s = await labSnap();
      const byteLbl = await page.locator('#seg-byte button[data-v="55"].active').count();
      ok(s.byte === '55' && byteLbl === 1, 'UART: veri baytı 0x55 seçilir (LSB-first bit sırası çizilir)', `bayt ${s.byte}`);
    }
    await closeLab();
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }
  ok(new Set(labNames).size === 6, 'Altı laboratuvarın başlıkları benzersiz', labNames.map((n) => n.slice(0, 22)).join(' | '));

  // Laboratuvar gezinme + ilgili bölüme dönüş
  await openLab('gates');
  await page.locator('.lab-tab[data-lab="uart"]').click();
  await page.waitForTimeout(520);
  const nav = await app(page, () => ({ active: document.querySelector('.lab-tab.active')?.dataset.lab, title: document.getElementById('lab-top-title')?.textContent || '', labId: window.__lab?.id }));
  ok(nav.active === 'uart' && nav.labId === 'uart' && nav.title.length > 3, 'Lab gezinme çubuğuyla UART laboratuvarına geçilir', JSON.stringify(nav));
  await page.locator('#lab-open-chapter').click();
  await page.waitForTimeout(750);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 12 && st.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp 12. bölümü açar', JSON.stringify(st));
  await pauseAll();
  await openLab('fifo');
  await page.locator('#lab-close').click();
  await page.waitForTimeout(320);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Kapat düğmesi laboratuvarı kapatır');

  // ---------------------------------------------------------------- 9. Bölüm sonu kartı
  console.log('\n9) Bölüm sonu kartı ve sonraki bölüm');
  await app(page, () => { const A = window.__app; A.goToChapter(0, { autoplay: false, announce: false }); A.loadScene(0, 2, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(550);
  ok(await page.locator('#end-card').evaluate((el) => el.classList.contains('show')), 'Bölüm bitince kapanış kartı açılır');
  const endTitle = (await page.locator('#end-card .end-title, #end-card h2, #end-card').first().innerText()).replace(/\s+/g, ' ');
  ok(/Sıradaki|Bölüm 01/.test(endTitle) || /Boolean/.test(endTitle), 'Kart sıradaki bölümü duyurur', endTitle.slice(0, 90));
  ok((await page.locator('#end-card [data-end-action="deep"]').count()) === 1 && (await page.locator('#end-card [data-end-action="quiz"]').count()) === 1, 'Kapanış kartında Derinleşme ve Mini Test kısayolları var');
  await page.locator('#end-card [data-end-action="next"]').click();
  await page.waitForTimeout(750);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended }));
  ok(st.ch === 1 && st.sc === 0 && !st.ended, '"Sonraki Bölüm" düğmesi 01. bölümü açar', JSON.stringify(st));
  await pauseAll();
  ok(!(await page.locator('#end-card').evaluate((el) => el.classList.contains('show'))), 'Bölüm geçişinde kapanış kartı gizlenir');

  // ---------------------------------------------------------------- 10. Final kartı + devam etme
  console.log('\n10) Final kartı, kapağa dönüş ve yenilemede devam');
  await app(page, () => { const A = window.__app; A.loadScene(12, 3, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(550);
  const endTxt = (await page.locator('#end-card').innerText()).replace(/\s+/g, ' ');
  ok(endTxt.includes('YOLCULUK TAMAMLANDI'), 'Son bölüm sonunda "Yolculuk Tamamlandı" kartı görünür');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1 && (await page.locator('#end-card [data-end-action="labs"]').count()) === 1, 'Final kartında yeniden başlat ve laboratuvar düğmeleri var');
  await page.locator('#end-card [data-end-action="cover"]').click();
  await page.waitForTimeout(650);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');
  ok(!(await page.locator('#cover-resume').isHidden()), 'Kapağa dönünce "Kaldığın yerden devam et" görünür');
  // Kaldığın yerden devam
  await page.locator('#cover-resume').click();
  await page.waitForTimeout(750);
  await pauseAll();
  st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex }));
  ok(!st.cover && st.ch === 12 && st.sc === 3, 'Devam et: kaldığı bölüm/sahneye döner', JSON.stringify(st));
  await app(page, () => { const A = window.__app; A.loadScene(3, 1, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.seek(7, {}); });
  await page.waitForTimeout(300);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 25000 });
  await page.evaluate(async () => { await document.fonts.ready; try { if (window.__app.imagesReady) await window.__app.imagesReady; } catch { /* */ } });
  await page.waitForTimeout(450);
  const resumed = await app(page, () => ({ visible: !document.getElementById('cover-resume')?.hidden, text: document.getElementById('cover-resume-text')?.textContent || '', stored: !!localStorage.getItem('gorsel-dersler-fpga-v1'), storedQuiz: Object.keys((JSON.parse(localStorage.getItem('gorsel-dersler-fpga-v1') || '{}').quiz) || {}).length }));
  ok(resumed.visible && /Bölüm 03/.test(resumed.text), 'Yenileme sonrası "Kaldığınız yerden devam et: Bölüm 03" görünür', resumed.text);
  ok(resumed.stored && resumed.storedQuiz >= 1, 'localStorage (gorsel-dersler-fpga-v1) yenileme sonrası korunur', `quiz kayıtlı bölüm: ${resumed.storedQuiz}`);
  await page.locator('#cover-resume').click();
  await page.waitForTimeout(750);
  await pauseAll();
  const r2 = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, t: window.__app.state.time, drawer: window.__app.state.drawer }));
  ok(!r2.cover && r2.ch === 3 && r2.sc === 1 && r2.t > 5, 'Devam et: Bölüm 03 · Sahne 2, ~7. saniyeden sürer', JSON.stringify(r2));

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
    await page.waitForTimeout(500);
    const geom = await app(page, () => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      const vw = window.innerWidth, vh = window.innerHeight;
      const cur = document.querySelectorAll('#captions .w.cur').length;
      return {
        overlap, capTop: cap.top, sfBottom: sf.bottom, capBottom: cap.bottom, capLeft: cap.left, capRight: cap.right, vw, vh,
        scrollW: document.documentElement.scrollWidth, scrollH: document.documentElement.scrollHeight, cur,
        capWords: document.querySelectorAll('#captions .w').length,
      };
    });
    ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1, `${label}: altyazı sahnenin üstüne binmez`, JSON.stringify({ overlap: +geom.overlap.toFixed(1), capTop: +geom.capTop.toFixed(1), sfBottom: +geom.sfBottom.toFixed(1) }));
    ok(geom.capBottom <= geom.vh + 1 && geom.capLeft >= -1 && geom.capRight <= geom.vw + 1, `${label}: altyazı ekranın dışına taşmaz`, `cap ${geom.capLeft.toFixed(0)}..${geom.capRight.toFixed(0)} / ${geom.vw}`);
    ok(geom.scrollW <= geom.vw + 1, `${label}: yatay sayfa taşması yok`, `scrollW ${geom.scrollW} > vw ${geom.vw}`);
    ok(geom.cur === 1 && geom.capWords > 5, `${label}: altyazı kelimeleri ve aktif vurgu görünür`, `${geom.capWords} kelime`);
  }
  // Mobilde çekmeceler ve lab taşma kontrolü (390×844)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  for (const tab of ['deep', 'cheat', 'quiz', 'glossary', 'timeline']) {
    await app(page, (tab) => { const A = window.__app; A.closeDrawer(); A.openDrawer('ency', tab); }, tab);
    await page.waitForTimeout(tab === 'timeline' ? 650 : 380);
    const g = await app(page, () => {
      const body = document.getElementById('ency-body');
      const r = body.getBoundingClientRect();
      return { page: document.documentElement.scrollWidth, vw: window.innerWidth, bodyOverflowX: body.scrollWidth - body.clientWidth, right: r.right, vw2: window.innerWidth, wide: [...body.querySelectorAll('pre, table, img, .katex-display')].filter((el) => el.getBoundingClientRect().right > window.innerWidth + 2).length };
    });
    ok(g.page <= g.vw + 1, `Mobil çekmece "${tab}": sayfa yatay taşmaz`, `scrollW ${g.page}/${g.vw}`);
  }
  await app(page, () => window.__app.openDrawer('sidebar'));
  await page.waitForTimeout(420);
  ok(await app(page, () => { document.getElementById('sidebar').scrollTop = 99999; return document.documentElement.scrollWidth <= window.innerWidth + 1 && document.getElementById('sidebar-list').children.length === 13; }), 'Mobil Bölümler çekmecesi: 13 kart, yatay taşma yok');
  await app(page, () => window.__app.closeDrawer());
  await page.waitForTimeout(300);
  await openLab('gates');
  const mobLab = await app(page, () => { const m = document.getElementById('lab-main').getBoundingClientRect(); const cv = document.getElementById('lab-canvas').getBoundingClientRect(); return { page: document.documentElement.scrollWidth, vw: window.innerWidth, mainOverflow: document.getElementById('lab-main').scrollWidth - document.getElementById('lab-main').clientWidth, cvW: cv.width, ctlW: document.querySelector('.lab-controls')?.getBoundingClientRect().width || 0 }; });
  ok(mobLab.page <= mobLab.vw + 1 && mobLab.mainOverflow <= 1 && mobLab.cvW > 100, 'Mobil lab (gates): sahne ve kontroller tek sütunda, taşma yok', JSON.stringify(mobLab));
  await closeLab();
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
  try { if (browser) await browser.close(); } catch { /* */ }
  stopServer();
  await sleep(200);
}

console.log(`\n${'─'.repeat(52)}`);
console.log(`Smoke testleri: ${passed} geçti, ${failed} başarısız (toplam ${passed + failed})`);
if (failed) {
  console.log('Başarısızlar:');
  failures.forEach((f) => console.log('  - ' + f));
  process.exit(1);
}
