// Uçtan uca smoke testleri — Playwright (headless Chrome/Edge)
// Çalıştırma: npm test  (önce `npm run build` gerekir; dist yoksa uyarır)
// Boş port bulur, vite preview başlatır, iş bitince süreci kapatır.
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
const reachable = async (url) => {
  try { const r = await fetch(url, { signal: AbortSignal.timeout(1500) }); return r.ok; } catch { return false; }
};
const freePort = () => new Promise((resolve, reject) => {
  const srv = net.createServer();
  srv.unref();
  srv.on('error', reject);
  srv.listen(0, '127.0.0.1', () => { const p = srv.address().port; srv.close(() => resolve(p)); });
});

let server = null;
let base = process.env.APP_URL || null;
if (!base) {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/index.html yok. Önce `npm run build` çalıştırın.');
    process.exit(2);
  }
  const port = await freePort();
  base = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(base)); i++) await sleep(250);
  if (!(await reachable(base))) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
  console.log(`(dist önizlemesi üzerinden test: ${base})`);
}
const cleanup = () => { try { if (server) server.kill(); } catch { /* */ } };
process.on('exit', cleanup);

if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); cleanup(); process.exit(2); }

let passed = 0;
let failed = 0;
const failures = [];
const ok = (cond, msg, detail = '') => {
  if (cond) { passed++; console.log(`  ✓ ${msg}`); }
  else { failed++; failures.push(msg + (detail ? ` — ${detail}` : '')); console.log(`  ✗ ${msg}${detail ? ` — ${detail}` : ''}`); }
};
const app = (page, fn, arg) => page.evaluate(fn, arg);
const ro = (page, id) => page.evaluate((rid) => {
  const el = document.querySelector(`[data-ro="${rid}"]`);
  return el ? el.textContent.trim() : '';
}, id);
const setRange = async (page, sel, value) => {
  await page.locator(sel).evaluate((el, v) => {
    el.value = String(v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
  await page.waitForTimeout(220);
};

const browser = await chromium.launch({
  executablePath: CHROME, headless: true,
  args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--disable-features=CalculateNativeWinOcclusion'],
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

try {
  await page.addInitScript(() => {
    try {
      if (!sessionStorage.getItem('__smoke_init')) {
        localStorage.clear();
        sessionStorage.setItem('__smoke_init', '1');
      }
    } catch { /* */ }
  });
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 25000 });
  await page.evaluate(() => document.fonts.ready);

  // ---------------------------------------------------------------- 1. Veri & kapak
  console.log('\n1) Veri bütünlüğü ve kapak');
  const meta = await app(page, () => {
    const A = window.__app;
    const scenes = A.chapters.flatMap((c) => c.scenes);
    const ms = Object.keys(A.manifest.scenes || {});
    const manifestScenes = ms.filter((k) => /^ch\d+-s\d+$/.test(k));
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: manifestScenes.length,
      manifestIds: manifestScenes,
      total: A.totalNarrationSeconds(),
      labs: A.chapters.filter((c) => c.lab).length,
      labIds: A.chapters.flatMap((c) => (c.lab ? [c.lab] : [])),
      quiz: A.chapters.reduce((a, c) => a + c.quiz.length, 0),
      quizOk: A.chapters.every((c) => Array.isArray(c.quiz) && c.quiz.length >= 2),
      deepOk: A.chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 2000),
      deepTotal: A.chapters.reduce((a, c) => a + c.deep.length, 0),
      coverOpen: A.state.coverOpen,
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 56, '56 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 56, 'Ses manifesti 56 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total > 2580 && meta.total < 3300, 'Toplam anlatım 43–55 dk aralığında', `${(meta.total / 60).toFixed(1)} dk (${meta.total.toFixed(0)} sn)`);
  ok(meta.quiz === 26 && meta.quizOk, '26 quiz sorusu (her bölümde 2)', `${meta.quiz}`);
  ok(meta.deepOk && meta.deepTotal >= 62000, 'Derinleşme notları her bölümde var, toplam ≥ 62 bin karakter', `${meta.deepTotal}`);
  ok(meta.labs >= 8 && meta.labIds.length >= 8, 'Lab bağlantıları bölümlerde tanımlı', `${meta.labIds.length} referans`);
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  const coverMeta = await app(page, () => ({ c: document.getElementById('meta-chapters')?.textContent, s: document.getElementById('meta-scenes')?.textContent }));
  ok(coverMeta.c === '13' && coverMeta.s === '56', 'Kapak sayaçları 13 bölüm / 56 sahne', JSON.stringify(coverMeta));
  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(700);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing, title: window.__app.currentScene().title }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok((await page.locator('#cinema').getAttribute('aria-hidden')) === 'false', 'Sinema sahnesi erişilebilir');
  await page.waitForTimeout(900);
  const t1 = await app(page, () => window.__app.state.time);
  ok(t1 > 0.15, 'Oynatma sırasında zaman ilerler', `t=${t1.toFixed(2)} sn`);

  await page.locator('#btn-play').click();
  await page.waitForTimeout(250);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await page.keyboard.press('Space');
  await page.waitForTimeout(350);
  ok((await app(page, () => window.__app.state.playing)) === true, 'Boşluk tuşu oynatmayı başlatır');
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await page.waitForTimeout(150);

  // ---------------------------------------------------------------- 3. Sahne gezinme
  console.log('\n3) Sahne gezinme (düğmeler ve klavye)');
  await page.locator('#btn-next').click();
  await page.waitForTimeout(400);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Sonraki sahne düğmesi: sahne 2');
  await page.locator('#btn-prev').click();
  await page.waitForTimeout(400);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Önceki sahne düğmesi: sahne 1');
  await page.keyboard.press('Shift+ArrowRight');
  await page.waitForTimeout(400);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Shift+→ sonraki sahne');
  await page.keyboard.press('Shift+ArrowLeft');
  await page.waitForTimeout(400);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Shift+← önceki sahne');
  await page.keyboard.press('KeyN');
  await page.waitForTimeout(400);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'N kısayolu sonraki sahne');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.waitForTimeout(300);

  // ---------------------------------------------------------------- 4. Zaman çizelgesi
  console.log('\n4) Zaman çizelgesi tıklama ve ok tuşları');
  await page.evaluate(() => window.scrollTo(0, 0));
  const seg = await page.locator('.tl-seg[data-scene="2"]').boundingBox();
  if (seg) {
    await page.mouse.click(seg.x + seg.width * 0.5, seg.y + seg.height / 2);
    await page.waitForTimeout(700);
    const tl = await app(page, () => ({ sc: window.__app.state.sceneIndex, time: window.__app.state.time, dur: window.__app.state.duration }));
    ok(tl.sc === 2, 'Zaman çizelgesinde 3. segmente tıklama sahne 3’e atlar', JSON.stringify(tl));
    ok(tl.time > tl.dur * 0.35 && tl.time < tl.dur * 0.7, 'Tıklanan noktaya yakın zamana konumlanır', `${tl.time.toFixed(1)} / ${tl.dur.toFixed(1)}`);
  } else ok(false, 'Zaman çizelgesi segmenti bulunamadı');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.seek(10, { noSave: true }); });
  await page.waitForTimeout(300);
  await app(page, () => { document.activeElement?.blur?.(); });
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(250);
  const tAfterRight = await app(page, () => window.__app.state.time);
  ok(tAfterRight > 13.5 && tAfterRight < 16.5, '→ tuşu zamanı ~5 sn ileri sarar', `t=${tAfterRight.toFixed(1)}`);
  await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(250);
  const tAfterLeft = await app(page, () => window.__app.state.time);
  ok(tAfterLeft < tAfterRight - 3, '← tuşu zamanı ~5 sn geri sarar', `t=${tAfterLeft.toFixed(1)}`);
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(300);

  // ---------------------------------------------------------------- 5. Konsol kontrolleri
  console.log('\n5) Hız, altyazı, ses ve klavye kısayolları');
  const before = await app(page, () => ({ speed: window.__app.state.speed, cc: window.__app.state.cc, muted: window.__app.state.muted }));
  await page.locator('#btn-speed').click(); await page.waitForTimeout(150);
  const sp2 = await app(page, () => window.__app.state.speed);
  ok(sp2 !== before.speed, 'Hız düğmesi oynatma hızını değiştirir', `${before.speed}× → ${sp2}×`);
  await page.locator('#btn-speed').focus();
  await page.keyboard.press('Space'); await page.waitForTimeout(220);
  ok((await app(page, () => window.__app.state.speed)) !== sp2, 'Odaklı düğmede Space düğmeyi etkinleştirir (hız değişir)');
  ok((await app(page, () => window.__app.state.playing)) === false, 'Odaklı düğmede Space global oynatmayı tetiklemez');
  await page.locator('#btn-cc').click(); await page.waitForTimeout(150);
  ok((await app(page, () => window.__app.state.cc)) !== before.cc, 'CC düğmesi altyazıyı açar/kapatır');
  await page.keyboard.press('KeyC'); await page.waitForTimeout(150);
  ok((await app(page, () => window.__app.state.cc)) === before.cc, 'C kısayolu altyazıyı geri açar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(150);
  ok((await app(page, () => window.__app.state.muted)) !== before.muted, 'M kısayolu sesi kısar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(150);
  await page.keyboard.press('KeyS'); await page.waitForTimeout(150);
  ok((await app(page, () => window.__app.state.speed)) !== sp2, 'S kısayolu hızı döndürür');
  for (let i = 0; i < 6; i++) { if ((await app(page, () => window.__app.state.speed)) === 1) break; await page.keyboard.press('KeyS'); await page.waitForTimeout(90); }
  ok((await app(page, () => window.__app.state.speed)) === 1, 'Hız 1×’e döndürüldü');

  // Altyazı karaoke ilerlemesi
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.seek(A.state.duration * 0.35, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(450);
  const cap1 = await app(page, () => ({
    words: document.querySelectorAll('#captions .w').length,
    done: document.querySelectorAll('#captions .w.done').length,
    cur: document.querySelectorAll('#captions .w.cur').length,
    text: (document.querySelector('#captions')?.textContent || '').trim().slice(0, 70),
    visible: !document.querySelector('#captions')?.classList.contains('off'),
    activeChunk: document.querySelectorAll('#captions .chunk.active').length,
  }));
  ok(cap1.words > 20 && cap1.text.length > 0, 'Altyazı kelimeleri sahne metniyle dolu', `${cap1.words} kelime: “${cap1.text}…”`);
  ok(cap1.visible && cap1.activeChunk >= 1, 'Altyazı katmanı açık ve etkin parça işaretli');
  ok(cap1.done > 0 && cap1.done < cap1.words, 'Karaoke: %35 anında bir kısım kelime tamamlanmış', `${cap1.done}/${cap1.words}`);
  await app(page, () => { const A = window.__app; A.seek(A.state.duration * 0.75, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(400);
  const cap2 = await app(page, () => ({ done: document.querySelectorAll('#captions .w.done').length, words: document.querySelectorAll('#captions .w').length }));
  ok(cap2.done > cap1.done, 'Karaoke: %75 anında tamamlanan kelime sayısı artmış', `${cap1.done} → ${cap2.done}`);

  // Çekmece ve lab kısayolları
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

  // ---------------------------------------------------------------- 6. Ansiklopedi
  console.log('\n6) Ansiklopedi çekmecesi: derinleşme, test, sözlük, tarihçe, karşılaştırma');
  await app(page, () => { const A = window.__app; A.loadScene(4, 1, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.waitForTimeout(250);
  await page.locator('#btn-deep').click();
  await page.waitForTimeout(550);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır (Bölüm 04)');
  ok((await page.locator('#ency-body .katex').count()) > 0, 'KaTeX formülleri derinleşme notlarında işlenir', `${await page.locator('#ency-body .katex').count()} formül`);
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir');
  ok((await page.locator('#ency-body .worked').count()) >= 3, 'Derinleşme notunda en az 3 çözümlü örnek kutusu', `${await page.locator('#ency-body .worked').count()}`);

  // Quiz
  await page.locator('.ency-tab[data-tab="quiz"]').click();
  await page.waitForTimeout(350);
  const quizInfo = await app(page, () => {
    const ch = window.__app.currentChapter();
    return { n: document.querySelectorAll('.quiz-q').length, answers: ch.quiz.map((q) => q.answer) };
  });
  ok(quizInfo.n === 2, 'Mini test 2 soru gösterir', `${quizInfo.n} soru`);
  if (await page.locator('.quiz-reset').count()) { await page.locator('.quiz-reset').click(); await page.waitForTimeout(300); }
  for (let qi = 0; qi < quizInfo.answers.length; qi++) {
    await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click();
    await page.waitForTimeout(300);
  }
  const quizAfter = await page.locator('.quiz-score').innerText().catch(() => '');
  ok(/2\s*\/\s*2/.test(quizAfter), 'Doğru cevaplar sonrası skor 2 / 2', quizAfter.replace(/\s+/g, ' '));
  ok((await page.locator('.quiz-exp').count()) === 2, 'Her soruda açıklama görünür');
  ok((await page.locator('.quiz-opt.correct').count()) === 2, 'Doğru seçenekler işaretlenir');
  const savedQuiz = await app(page, () => {
    const p = JSON.parse(localStorage.getItem('gorsel-dersler-kodlama-v1') || '{}');
    return p.quiz && p.quiz[window.__app.currentChapter().id];
  });
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları localStorage’a (gorsel-dersler-kodlama-v1) kaydedilir');

  // Sözlük
  await page.locator('.ency-tab[data-tab="glossary"]').click();
  await page.waitForTimeout(350);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 130, 'Sözlük 130’dan fazla terim listeler', `${gAll} terim`);
  const chips = await page.locator('#gloss-chips .g-chip').count();
  ok(chips >= 13, 'Sözlük bölüm filtresi çipleri var', `${chips} çip`);
  await page.locator('#gloss-input').fill('shannon');
  await page.waitForTimeout(300);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması (Türkçe karaktersiz “shannon”) listeyi daraltır', `shannon → ${gSearch} sonuç`);
  await page.locator('#gloss-input').fill('hatali');
  await page.waitForTimeout(300);
  const gFold = await page.locator('#gloss-list .gloss-item').count();
  ok(gFold > 0, 'Türkçe karakter içermeyen arama da sonuç bulur (katlama)', `hatalı → ${gFold} sonuç`);
  await page.locator('#gloss-input').fill('zzzzqqq');
  await page.waitForTimeout(300);
  ok((await page.locator('#gloss-list .gloss-item').count()) === 0 && (await page.locator('#gloss-list .gloss-empty').count()) === 1, 'Eşleşmeyen aramada boş durum mesajı gösterilir');
  await page.locator('#gloss-input').fill('');
  await page.waitForTimeout(250);
  await page.locator('#gloss-chips .g-chip[data-gch="4"]').click();
  await page.waitForTimeout(300);
  const gCh = await app(page, () => ({ n: document.querySelectorAll('#gloss-list .gloss-item').length, badges: [...document.querySelectorAll('#gloss-list .gloss-ch')].map((e) => e.textContent.trim()) }));
  ok(gCh.n >= 4 && gCh.n < gAll && gCh.badges.every((b) => b === 'B04'), 'Sözlük bölüm filtresi (B04) yalnız o bölümün terimlerini gösterir', `${gCh.n} terim`);
  await page.locator('#gloss-chips .g-chip[data-gch="all"]').click();
  await page.waitForTimeout(300);
  ok((await page.locator('#gloss-list .gloss-item').count()) === gAll, '“Tümü” çipi sözlüğün tamamına döner');

  // Tarihçe
  await page.locator('.ency-tab[data-tab="timeline"]').click();
  await page.waitForTimeout(700);
  const tlItems = page.locator('#ency-body .tl-item');
  const tlCount = await tlItems.count();
  ok(tlCount === 15, 'Tarihçe zaman tüneli 15 durağı listeler', `${tlCount} durak`);
  const tlImgs = await page.locator('#ency-body .tl-item img').count();
  ok(tlImgs >= 10, 'Tarihçede 10’dan fazla gerçek fotoğraf görüntülenir', `${tlImgs} fotoğraf`);
  const tlLead = await page.locator('#ency-body .deep-lead').first().innerText();
  ok(/1948/.test(tlLead) && !/TELEKOM/.test(tlLead), 'Tarihçe başlığı kodlama tarihine uygun', tlLead);
  await page.waitForTimeout(600);
  const tlImgState = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll('#ency-body .tl-item img')];
    return { total: imgs.length, loaded: imgs.filter((i) => i.complete && i.naturalWidth > 50).length };
  });
  ok(tlImgState.total >= 10 && tlImgState.loaded >= 6, 'Tarihçe fotoğrafları ağdan yüklenir (naturalWidth > 0)', `${tlImgState.loaded}/${tlImgState.total} yüklendi`);
  const tlLayout = await page.evaluate(() => {
    const item = document.querySelector('#ency-body .tl-item');
    if (!item) return null;
    const fig = item.querySelector('.tl-figure').getBoundingClientRect();
    const txt = item.querySelector(':scope > div:last-child').getBoundingClientRect();
    const body = document.getElementById('ency-body').getBoundingClientRect();
    return { overlap: fig.right - txt.left, inside: txt.right <= body.right + 1 && fig.left >= body.left - 1 };
  });
  ok(tlLayout && tlLayout.overlap <= 0 && tlLayout.inside, 'Tarihçe görseli metin sütununa taşmaz', JSON.stringify(tlLayout));

  // Karşılaştırma tablosu
  await page.locator('.ency-tab[data-tab="compare"]').click();
  await page.waitForTimeout(400);
  const cmpRows = await page.locator('#ency-body .cmp-table tbody tr').count();
  const cmpText = await page.locator('#ency-body').innerText();
  ok(cmpRows >= 6, 'Kod Karşılaştırma Tablosu en az 6 kod satırı içerir', `${cmpRows} satır`);
  ok(cmpText.includes('Wi-Fi') && cmpText.includes('5G') && cmpText.includes('DVB-S2'), 'Karşılaştırma tablosu Wi-Fi / 5G / DVB-S2 kullanımlarını anar');
  ok((await page.locator('#ency-body .cmp-notes p').count()) >= 2, 'Karşılaştırma tablosunun açıklama notları var');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  ok(!(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open'))), 'Escape çekmeceyi kapatır');

  // ---------------------------------------------------------------- 7. Bölümler çekmecesi
  console.log('\n7) Bölümler çekmecesi (13 bölüm)');
  await page.locator('#btn-chapters').click();
  await page.waitForTimeout(400);
  ok((await page.locator('#sidebar .ch-card').count()) === 13, 'Kenar çubuğu 13 bölüm kartı gösterir');
  await page.locator('#sidebar .ch-card[data-chapter="4"]').click();
  await page.waitForTimeout(600);
  const ch4 = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer, playing: window.__app.state.playing }));
  ok(ch4.ch === 4 && ch4.sc === 0 && ch4.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch4));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  st = await app(page, () => ({ number: window.__app.currentChapter().number, scene: window.__app.currentScene().title }));
  ok(st.number === '04', 'Aktif bölüm 04 oldu', st.number);

  // ---------------------------------------------------------------- 8. 6 laboratuvar
  console.log('\n8) Altı interaktif laboratuvar');
  const labIds = ['hamming', 'ber', 'conv', 'rs', 'ldpc', 'polar'];
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(550);
    const info = await app(page, () => {
      const cv = document.getElementById('lab-canvas');
      const main = document.getElementById('lab-main');
      return {
        open: document.body.classList.contains('lab-open') && document.getElementById('lab-overlay').getAttribute('aria-hidden') === 'false',
        canvas: !!cv && cv.width > 300 && cv.height > 100,
        controls: main ? main.querySelectorAll('input, button, select').length : 0,
        title: document.getElementById('lab-top-title')?.textContent || '',
        navActive: document.querySelector('.lab-tab.active')?.dataset.lab || '',
        labId: window.__app.getLabCtl()?.currentId?.() || '',
      };
    });
    ok(info.open && info.canvas && info.controls >= 3, `Lab "${id}" açılır; canvas ve kontroller hazır`, `${info.controls} kontrol`);
    ok(info.navActive === id && info.labId === id, `Lab "${id}" gezinmede aktif`, `${info.navActive}/${info.labId}`);
    ok(info.title.length > 4, `Lab "${id}" başlığı görünür`, info.title.slice(0, 44));
  }

  // 8a. Hamming labı: kodlama + sendrom + SECDED çift hata
  await app(page, () => window.__app.openLab('hamming'));
  await page.waitForTimeout(500);
  await page.locator('#seg-d2 button[data-v="0"]').click(); await page.waitForTimeout(150);
  await setRange(page, '#r-e1', 5);
  let v = await ro(page, 'ro-cw');
  ok(v === '0110011', 'Hamming labı: 1011 → kod kelimesi 0110011', v);
  ok((await ro(page, 'ro-syn')).includes('= 5'), 'Hamming labı: 5. bit hatası sendromu 101 = 5', await ro(page, 'ro-syn'));
  ok((await ro(page, 'ro-status')).includes('düzeltildi') && (await ro(page, 'ro-data')) === '1011', 'Hamming labı: tek hata düzeltildi, veri 1011', await ro(page, 'ro-status'));
  await page.locator('#seg-mode button[data-v="84"]').click(); await page.waitForTimeout(250);
  v = await ro(page, 'ro-cw');
  ok(v === '01100110', 'SECDED labı: (8,4) modunda kod kelimesi 01100110', v);
  await setRange(page, '#r-e1', 5); await setRange(page, '#r-e2', 6);
  ok((await ro(page, 'ro-status')).includes('Çift hata') && (await ro(page, 'ro-pos')).includes('sezildi'), 'SECDED labı: iki hata sezilir, düzeltilmeye kalkılmaz', await ro(page, 'ro-status'));
  await page.locator('.lab-reset').click(); await page.waitForTimeout(300);
  ok((await ro(page, 'ro-cw')) === '0110011', 'Lab “Sıfırla” düğmesi varsayılanlara döner');

  // 8b. BER labı: gerçek benzetim eğrisi
  await page.locator('.lab-tab[data-lab="ber"]').click();
  await page.waitForTimeout(450);
  await setRange(page, '#r-emax', 6);
  await setRange(page, '#r-bits', 10);
  await page.waitForFunction(() => document.getElementById('lab-main')?.dataset.berReady === '1', null, { timeout: 60000 }).catch(() => {});
  const berInfo = await app(page, () => ({ ready: document.getElementById('lab-main')?.dataset.berReady, iter: document.querySelector('[data-ro="ro-bits"]')?.textContent || '', limit: document.querySelector('[data-ro="ro-limit"]')?.textContent || '', gain: document.querySelector('[data-ro="ro-gain"]')?.textContent || '', unc: document.querySelector('[data-ro="ro-unc"]')?.textContent || '' }));
  ok(berInfo.ready === '1', 'BER labı: benzetim eğrisi tamamlandı (berReady=1)', berInfo.iter);
  ok(/7\s*\/\s*7/.test(berInfo.iter), 'BER labı: 0–6 dB arası 7 nokta hesaplandı', berInfo.iter);
  ok(berInfo.limit.includes('dB') && berInfo.unc.includes('9,59'), 'BER labı: Shannon sınırı ve kodlanmamış referans (9,59 dB) gösterilir', `${berInfo.limit} / ${berInfo.unc}`);
  await page.locator('#seg-rate button[data-v="0.6667"]').click();
  await page.waitForTimeout(450);
  const lim23 = await ro(page, 'ro-limit');
  ok(lim23.includes('dB') && lim23 !== berInfo.limit, 'BER labı: R = 2/3 seçilince Shannon sınırı güncellenir', `${berInfo.limit} → ${lim23}`);
  ok((await ro(page, 'ro-gain')).length > 2, 'BER labı: kod kazancı / eğri durumu okuması dolu', await ro(page, 'ro-gain'));
  const berCanvasNonBlank = await page.evaluate(() => {
    const cv = document.getElementById('lab-canvas');
    const c = document.createElement('canvas'); c.width = 80; c.height = 32;
    const g = c.getContext('2d'); g.drawImage(cv, 0, 0, 80, 32);
    const d = g.getImageData(0, 0, 80, 32).data; let s = 0;
    for (let i = 0; i < d.length; i += 4) s += d[i] + d[i + 1] + d[i + 2];
    return s;
  });
  ok(berCanvasNonBlank > 0, 'BER labı: tuval üzerinde eğri çizilmiş (boş değil)');

  // 8c. Evrişimli kod & Viterbi
  await page.locator('.lab-tab[data-lab="conv"]').click();
  await page.waitForTimeout(650);
  ok((await ro(page, 'ro-dfree')) === '5' && (await ro(page, 'ro-k')).includes('4 durum'), 'Viterbi labı: K=3 (7,5)₈ → d_free = 5, 4 durum', `${await ro(page, 'ro-dfree')} / ${await ro(page, 'ro-k')}`);
  await page.locator('#seg-k button[data-v="4"]').click(); await page.waitForTimeout(700);
  ok((await ro(page, 'ro-dfree')) === '6' && (await ro(page, 'ro-k')).includes('8 durum'), 'Viterbi labı: K=4 (15,17)₈ → d_free = 6, 8 durum', `${await ro(page, 'ro-dfree')} / ${await ro(page, 'ro-k')}`);
  await page.locator('#seg-k button[data-v="5"]').click(); await page.waitForTimeout(700);
  ok((await ro(page, 'ro-dfree')) === '7' && (await ro(page, 'ro-k')).includes('16 durum'), 'Viterbi labı: K=5 (23,35)₈ → d_free = 7, 16 durum', `${await ro(page, 'ro-dfree')} / ${await ro(page, 'ro-k')}`);
  await page.locator('#seg-k button[data-v="3"]').click(); await page.waitForTimeout(600);
  const convSoft = await ro(page, 'ro-status');
  await page.locator('#seg-dec button[data-v="hard"]').click(); await page.waitForTimeout(500);
  ok((await ro(page, 'ro-status')).length > 3 && (await ro(page, 'ro-chan')).includes('/'), 'Viterbi labı: sert/yumuşak karar geçişi okumaları günceller', `${convSoft} → ${await ro(page, 'ro-status')}`);
  await setRange(page, '#r-snr', 0.5);
  ok((await ro(page, 'ro-chan')).includes('/'), 'Viterbi labı: düşük SNR’de kanal hata sayısı okunur', await ro(page, 'ro-chan'));

  // 8d. Reed-Solomon & GF(256)
  await page.locator('.lab-tab[data-lab="rs"]').click();
  await page.waitForTimeout(650);
  ok((await ro(page, 'ro-op')).includes('0x31'), 'RS labı: GF(256) 0x57·0x83 = 0x31', await ro(page, 'ro-op'));
  ok((await ro(page, 'ro-extra')).includes('0x61') && (await ro(page, 'ro-status')).includes('0xD4'), 'RS labı: ters 0x61 ve XOR toplamı 0xD4', `${await ro(page, 'ro-extra')} / ${await ro(page, 'ro-status')}`);
  await page.locator('#seg-mode button[data-v="err"]').click(); await page.waitForTimeout(500);
  await setRange(page, '#r-cnt', 8); await page.waitForTimeout(450);
  ok((await ro(page, 'ro-status')).includes('onarıldı'), 'RS labı: 8 baytlık hata deseni onarılır', await ro(page, 'ro-status'));
  await setRange(page, '#r-cnt', 17); await page.waitForTimeout(450);
  ok(!(await ro(page, 'ro-status')).includes('onarıldı'), 'RS labı: 17 hata kapasite dışı — blok onarılamaz bildirilir', await ro(page, 'ro-status'));
  await page.locator('#seg-mode button[data-v="era"]').click(); await page.waitForTimeout(450);
  await setRange(page, '#r-cnt', 32); await page.waitForTimeout(450);
  ok((await ro(page, 'ro-status')).includes('onarıldı'), 'RS labı: 32 silinmeye kadar onarım yapılır', await ro(page, 'ro-status'));

  // 8e. LDPC inanç yayılımı
  await page.locator('.lab-tab[data-lab="ldpc"]').click();
  await page.waitForTimeout(650);
  const ld1 = { iter: await ro(page, 'ro-iter'), out: await ro(page, 'ro-out'), syn: await ro(page, 'ro-syn') };
  ok(ld1.out.includes('✓') && ld1.iter.includes('yakınsadı'), 'LDPC labı: varsayılan mesaj BP ile yakınsar', `${ld1.iter} · ${ld1.out}`);
  const ldTurns = Number((ld1.iter.match(/^(\d+) tur/) || [])[1] || 0);
  ok(ldTurns >= 1 && ldTurns <= 20, 'LDPC labı: yakınsama yineleme sayısı raporlanır', `${ldTurns} tur`);
  await setRange(page, '#r-iter', ldTurns); await page.waitForTimeout(450);
  ok((await ro(page, 'ro-syn')).includes('0 / 12'), 'LDPC labı: son yinelemede sendrom 12 denklemde sıfır', await ro(page, 'ro-syn'));
  await setRange(page, '#r-iter', 0); await page.waitForTimeout(250);
  await page.locator('#seg-mode button[data-v="min-sum"]').click(); await page.waitForTimeout(500);
  ok((await ro(page, 'ro-iter')).length > 3, 'LDPC labı: min-sum moduna geçiş okuması günceller', await ro(page, 'ro-iter'));
  await page.locator('#seg-mode button[data-v="sum-product"]').click(); await page.waitForTimeout(300);
  await page.locator('#seg-msg button[data-v="01101001"]').click(); await page.waitForTimeout(450);
  await setRange(page, '#r-snr', 2.5); await page.waitForTimeout(400);
  await setRange(page, '#r-iter', 1); await page.waitForTimeout(400);
  ok((await ro(page, 'ro-iter')).includes('görüntülenen: 1'), 'LDPC labı: yineleme kaydırıcısı 1. tur görüntüsünü seçer', await ro(page, 'ro-iter'));
  await setRange(page, '#r-iter', 0); await page.waitForTimeout(300);

  // 8f. Polar SC/SCL
  await page.locator('.lab-tab[data-lab="polar"]').click();
  await page.waitForTimeout(750);
  const pol1 = { sc: await ro(page, 'ro-sc'), scl: await ro(page, 'ro-scl'), casc: await ro(page, 'ro-casc'), cap: await ro(page, 'ro-cap'), chan: await ro(page, 'ro-chan') };
  ok(pol1.cap.includes('bilgi') && pol1.cap.includes('dondurulmuş'), 'Polar labı: bilgi/dondurulmuş bit dağılımı okunur', pol1.cap);
  ok(pol1.chan.includes('BSC'), 'Polar labı: varsayılan kanal BSC', pol1.chan);
  ok(pol1.sc.includes('%') && pol1.casc.includes('%'), 'Polar labı: SC ve CA-SCL hata oranları yüzde olarak raporlanır', `SC ${pol1.sc} · CA-SCL ${pol1.casc}`);
  await page.locator('#seg-ch button[data-v="bec"]').click(); await page.waitForTimeout(700);
  ok((await ro(page, 'ro-chan')).includes('BEC'), 'Polar labı: BEC kanalına geçiş', await ro(page, 'ro-chan'));
  await page.locator('#seg-n button[data-v="32"]').click(); await page.waitForTimeout(900);
  ok((await ro(page, 'ro-cap')).includes('/ 16'), 'Polar labı: N=32 → 16 bilgi / 16 dondurulmuş', await ro(page, 'ro-cap'));
  await setRange(page, '#r-p', 0.2); await page.waitForTimeout(800);
  ok((await ro(page, 'ro-chan')).includes('0,20'), 'Polar labı: kanal parametresi kaydırıcısı güncellenir', await ro(page, 'ro-chan'));
  await page.locator('#seg-crc button[data-v="0"]').click(); await page.waitForTimeout(700);
  ok((await ro(page, 'ro-casc')).includes('CRC kapalı'), 'Polar labı: CRC kapatılınca CA-SCL sütunu bilgilendirir', await ro(page, 'ro-casc'));

  // Kapatma, gezinme, ilgili bölüm
  await page.locator('#lab-close').click();
  await page.waitForTimeout(350);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Kapat düğmesi laboratuvarı kapatır');
  await app(page, () => window.__app.openLab('polar'));
  await page.waitForTimeout(550);
  await page.locator('#lab-open-chapter').click();
  await page.waitForTimeout(800);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 8 && st.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp Polar bölümünü (08) açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await page.waitForTimeout(200);

  // ---------------------------------------------------------------- 9. Bölüm sonu kartı
  console.log('\n9) Bölüm sonu kartı ve sonraki bölüm');
  await app(page, () => { const A = window.__app; A.goToChapter(0, { autoplay: false, announce: false }); A.loadScene(0, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.finishChapter(); });
  await page.waitForTimeout(500);
  ok(await page.locator('#end-card').evaluate((el) => el.classList.contains('show')), 'Bölüm bitince kapanış kartı açılır');
  ok((await page.locator('#end-card .end-title').innerText()).includes('Sıradaki durak'), 'Kart sıradaki bölümü duyurur');
  await page.locator('#end-card [data-end-action="next"]').click();
  await page.waitForTimeout(750);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended }));
  ok(st.ch === 1 && st.sc === 0 && !st.ended, '“Sonraki Bölüm” düğmesi 01. bölümü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  const endOpen = await page.locator('#end-card').evaluate((el) => el.classList.contains('show'));
  ok(!endOpen, 'Bölüm geçişinde kapanış kartı gizlenir');

  // ---------------------------------------------------------------- 10. Final kartı & devam
  console.log('\n10) Final kartı (Bölüm 12 sonu) ve kaldığın yerden devam');
  await app(page, () => { const A = window.__app; A.loadScene(12, 3, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.finishChapter(); });
  await page.waitForTimeout(500);
  const endTxt = (await page.locator('#end-card').innerText()).replace(/\s+/g, ' ');
  ok(endTxt.includes('YOLCULUK TAMAMLANDI'), 'Son bölüm sonunda “Yolculuk Tamamlandı” kartı görünür');
  ok(endTxt.includes('Polar') && endTxt.includes('LDPC'), 'Final kartı dersin kapsamını (LDPC, Polar) anar');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1, 'Final kartında yeniden başlat düğmesi var');
  await page.locator('#end-card [data-end-action="cover"]').click();
  await page.waitForTimeout(550);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');

  await app(page, () => window.__app.startJourney());
  await page.waitForTimeout(600);
  await app(page, () => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); });
  await page.waitForTimeout(350);
  await app(page, () => window.__app.seek(7, {}));
  await page.waitForTimeout(350);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 25000 });
  await page.waitForTimeout(500);
  const resumed = await app(page, () => ({ visible: !document.getElementById('cover-resume')?.hidden, text: document.getElementById('cover-resume-text')?.textContent || '' }));
  ok(resumed.visible, 'Yenileme sonrası “Kaldığınız yerden devam et” görünür', resumed.text.replace(/\s+/g, ' ').slice(0, 70));
  if (resumed.visible) {
    await page.locator('#cover-resume').click();
    await page.waitForTimeout(700);
    const r2 = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex }));
    ok(!r2.cover && r2.ch === 3 && r2.sc === 1, 'Devam et: kaldığı bölüm/sahneye (04-2) döner', JSON.stringify(r2));
    await app(page, () => window.__app.pause({ save: false, pulse: false }));
  }
  const resumeTime = await app(page, () => window.__app.state.time);
  ok(resumeTime > 5 && resumeTime < 10, 'Devam ederken kaldığı süreye yakın konumlanır', `t=${resumeTime.toFixed(1)} sn`);
  const completed = await app(page, () => { const p = JSON.parse(localStorage.getItem('gorsel-dersler-kodlama-v1') || '{}'); return { n: Object.keys(p.completed || {}).length, hasResume: !!p.resume, quiz: Object.keys(p.quiz || {}).length }; });
  ok(completed.n >= 1 && completed.hasResume && completed.quiz >= 1, 'İlerleme, tamamlanan sahneler ve quiz localStorage’da kalıcı', JSON.stringify(completed));

  // ---------------------------------------------------------------- 11. Mobil / tablet
  console.log('\n11) Mobil ve tablet: taşma ve altyazı yerleşimi');
  for (const [label, w, h] of [['Mobil dikey (390×844)', 390, 844], ['Tablet dikey (768×1024)', 768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    await app(page, () => {
      const A = window.__app;
      A.loadScene(2, 1, { autoplay: false, announce: false });
      A.pause({ save: false, pulse: false });
      A.seek(A.state.duration * 0.55, { noSave: true });
    });
    await page.waitForTimeout(500);
    const geom = await app(page, () => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      return {
        overlap, capTop: cap.top, sfBottom: sf.bottom, capBottom: cap.bottom, vh: window.innerHeight,
        docW: document.documentElement.scrollWidth, winW: window.innerWidth,
        capWords: document.querySelectorAll('#captions .w').length,
      };
    });
    ok(geom.docW <= geom.winW + 1, `${label}: sinema görünümünde yatay taşma yok`, `scrollWidth ${geom.docW} / ${geom.winW}`);
    ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1 && geom.capBottom <= geom.vh + 1, `${label}: altyazı videonun üstüne binmez`, JSON.stringify({ overlap: +geom.overlap.toFixed(1), capTop: Math.round(geom.capTop), sfBottom: Math.round(geom.sfBottom), capBottom: Math.round(geom.capBottom), vh: geom.vh }));
    ok(geom.capWords > 5, `${label}: altyazı kelimeleri mobilde de dolu`, `${geom.capWords} kelime`);

    // Bölümler çekmecesi
    await page.locator('#btn-chapters').click();
    await page.waitForTimeout(450);
    const sb = await app(page, () => {
      const el = document.getElementById('sidebar');
      const r = el.getBoundingClientRect();
      return { open: el.classList.contains('open'), left: r.left, right: r.right, docW: document.documentElement.scrollWidth, winW: window.innerWidth };
    });
    ok(sb.open && sb.left >= -1 && sb.right <= sb.winW + 1 && sb.docW <= sb.winW + 1, `${label}: Bölümler çekmecesi ekrana sığar, taşmaz`, JSON.stringify(sb));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);

    // Ansiklopedi (derinleşme + sözlük)
    await page.locator('#btn-deep').click();
    await page.waitForTimeout(600);
    const en = await app(page, () => {
      const el = document.getElementById('encyclopedia');
      const r = el.getBoundingClientRect();
      const body = document.getElementById('ency-body');
      return { open: el.classList.contains('open'), left: r.left, right: r.right, docW: document.documentElement.scrollWidth, winW: window.innerWidth, bodyOverflow: body.scrollWidth - body.clientWidth };
    });
    ok(en.open && en.left >= -1 && en.right <= en.winW + 1 && en.docW <= en.winW + 1, `${label}: Ansiklopedi çekmecesi ekrana sığar, taşmaz`, JSON.stringify(en));
    await page.locator('.ency-tab[data-tab="glossary"]').click();
    await page.waitForTimeout(450);
    const gl = await app(page, () => {
      const body = document.getElementById('ency-body');
      const item = body.querySelector('.gloss-item');
      return { overflow: body.scrollWidth - body.clientWidth, items: body.querySelectorAll('.gloss-item').length, itemW: item ? item.getBoundingClientRect().right : 0, winW: window.innerWidth };
    });
    ok(gl.items > 50 && gl.overflow <= 2 && gl.itemW <= gl.winW + 1, `${label}: Sözlük listesi yatay taşmaz`, `items ${gl.items}, taşma ${gl.overflow}px`);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);

    // Laboratuvar (Hamming)
    await app(page, () => window.__app.openLab('hamming'));
    await page.waitForTimeout(700);
    const lab = await app(page, () => {
      const ov = document.getElementById('lab-overlay');
      const r = ov.getBoundingClientRect();
      const main = document.getElementById('lab-main');
      const cv = document.getElementById('lab-canvas').getBoundingClientRect();
      return { open: ov.classList.contains('open'), left: r.left, right: r.right, docW: document.documentElement.scrollWidth, winW: window.innerWidth, mainOverflow: main.scrollWidth - main.clientWidth, canvasW: cv.width, canvasRight: cv.right };
    });
    ok(lab.open && lab.left >= -1 && lab.right <= lab.winW + 1 && lab.docW <= lab.winW + 1, `${label}: Laboratuvar katmanı ekrana sığar, taşmaz`, JSON.stringify({ docW: lab.docW, winW: lab.winW, mainOverflow: lab.mainOverflow }));
    ok(lab.canvasW > 200 && lab.canvasRight <= lab.winW + 1, `${label}: Lab tuvali görünür ve ekran dışına taşmaz`, `canvas ${Math.round(lab.canvasW)}px`);
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(300);
  }
  await page.setViewportSize({ width: 1440, height: 900 });

  // ---------------------------------------------------------------- 12. Konsol ve ağ
  console.log('\n12) Konsol hataları');
  const realErrors = errors.filter((e) => !/favicon|audio\/.*\.mp3.*(404|NotSupportedError|NotAllowedError)/i.test(e));
  ok(errors.length === 0, 'Test boyunca sıfır konsol / sayfa hatası', errors.slice(0, 4).join(' | '));
  if (errors.length && !realErrors.length) console.log('  (not: yukarıdaki hatalar ses dosyası yokluğuyla ilgili olabilir; finalde seslerle birlikte tekrar çalıştırın)');
} catch (err) {
  failed++;
  failures.push(`Beklenmeyen test hatası: ${err && err.stack || err}`);
  console.error('\nBeklenmeyen hata:', err);
} finally {
  await browser.close().catch(() => {});
  cleanup();
}

console.log(`\n${'─'.repeat(64)}\nsmoke: ${passed} kontrol geçti, ${failed} başarısız`);
if (failures.length) {
  console.log('BAŞARISIZLAR:');
  failures.forEach((f) => console.log('  ✗', f));
}
const totalChecks = passed + failed;
if (failed || totalChecks < 50) {
  if (totalChecks < 50) console.log(`HATA: en az 50 kontrol gerekli, ${totalChecks} çalıştı`);
  process.exit(1);
}
console.log(`Toplam ${totalChecks} kontrol, hepsi yeşil.`);
process.exit(0);