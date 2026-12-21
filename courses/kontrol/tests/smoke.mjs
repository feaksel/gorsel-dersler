// Uçtan uca smoke testleri — Playwright (headless Chrome/Edge)
// Akış: vite build → boş portta vite preview → testler → sunucuyu öldür.
// Çalıştırma: npm test   (APP_URL verilirse var olan sunucu kullanılır; SMOKE_SKIP_BUILD=1 derlemeyi atlar)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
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

if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); process.exit(2); }

// 1) Derleme (taze dist)
if (!process.env.APP_URL && process.env.SMOKE_SKIP_BUILD !== '1') {
  console.log('▸ vite build…');
  const b = spawnSync(process.execPath, [viteBin, 'build'], { cwd: root, encoding: 'utf8' });
  if (b.status !== 0) {
    console.error('Derleme başarısız:\n' + (b.stderr || b.stdout || '').slice(-1500));
    process.exit(1);
  }
}

// 2) Sunucu: APP_URL yoksa boş portta vite preview
let base = process.env.APP_URL || '';
let server = null;
if (!base || !(await reachable(base))) {
  const port = await freePort();
  base = `http://127.0.0.1:${port}/`;
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/ yok ve derleme atlandı. Önce `npm run build` alın.');
    process.exit(2);
  }
  server = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  let up = false;
  for (let i = 0; i < 80 && !up; i++) { up = await reachable(base); if (!up) await sleep(250); }
  if (!up) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
  console.log(`(dist önizlemesi üzerinden test: ${base})`);
}

let passed = 0, failed = 0;
const failures = [];
const ok = (cond, msg, detail = '') => {
  if (cond) { passed++; console.log(`  ✓ ${msg}`); }
  else { failed++; failures.push(msg + (detail ? ` — ${detail}` : '')); console.log(`  ✗ ${msg}${detail ? ` — ${detail}` : ''}`); }
};
const app = (page, fn, arg) => page.evaluate(fn, arg);
const num = (s) => Number(String(s).replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.'));
const setRange = async (page, id, value) => {
  await page.locator(`#${id}`).evaluate((el, v) => {
    el.value = String(v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
};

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

  // ---------------------------------------------------------------- 1. Veri & kapak
  console.log('\n1) Veri bütünlüğü ve kapak');
  const meta = await app(page, () => {
    const A = window.__app;
    const scenes = A.chapters.flatMap((c) => c.scenes);
    const manifestScenes = Object.keys(A.manifest.scenes || A.manifest).filter((k) => /^ch\d+-s\d+$/.test(k));
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: manifestScenes.length,
      total: A.totalNarrationSeconds(), labs: A.labList.length,
      quizTotal: A.chapters.reduce((s, c) => s + (c.quiz || []).length, 0),
      quizOk: A.chapters.every((c) => Array.isArray(c.quiz) && c.quiz.length >= 2),
      deepOk: A.chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 200),
      deepTotal: A.chapters.reduce((s, c) => s + String(c.deep || '').length, 0),
      glossary: A.glossary.length, timeline: A.timeline.length,
      tlPhotos: A.timeline.filter((t) => !!t.img).length,
      engine: A.manifest.engine, voice: A.manifest.voice,
      coverOpen: A.state.coverOpen,
      chaptersWithLab: A.chapters.filter((c) => c.lab).length,
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 55, '55 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 55, 'Ses manifesti 55 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total > 2600 && meta.total < 2900, 'Toplam anlatım ~46 dk (45–48 dk)', `${meta.total.toFixed(1)} sn`);
  ok(meta.engine === 'yazgi-tts-1' && /male-01/.test(meta.voice), 'Ses manifesti yazgi-tts-1 · male-01', `${meta.engine}/${meta.voice}`);
  ok(meta.labs === 6, '6 laboratuvar tanımlı', `${meta.labs}`);
  ok(meta.chaptersWithLab >= 6, 'En az 6 bölüm bir laboratuvara bağlı', `${meta.chaptersWithLab} bölüm → ${meta.labs} lab`);
  ok(meta.quizTotal === 26 && meta.quizOk, 'Mini test 26 soru (her bölümde en az 2)', `${meta.quizTotal}`);
  ok(meta.deepOk && meta.deepTotal >= 60000, 'Derinleşme notları ≥ 60 bin karakter', `${meta.deepTotal} karakter`);
  ok(meta.glossary >= 150, 'Sözlük ≥ 150 terim', `${meta.glossary} terim`);
  ok(meta.timeline === 15, 'Tarihçe 15 durak', `${meta.timeline} durak`);
  ok(meta.tlPhotos >= 10, 'Tarihçede en az 10 gerçek fotoğraf', `${meta.tlPhotos} fotoğraf`);
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  ok((await page.locator('#meta-chapters').innerText()).trim() === '13' && (await page.locator('#meta-scenes').innerText()).trim() === '55', 'Kapak sayaçları 13 bölüm / 55 sahne');

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(650);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing, audioReady: window.__app.state.audioReady }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok(await page.locator('#cinema').getAttribute('aria-hidden') === 'false', 'Sinema sahnesi erişilebilir');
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
  await page.locator('#btn-next').click();
  await page.waitForTimeout(380);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Sonraki sahne düğmesi: sahne 2');
  await page.locator('#btn-prev').click();
  await page.waitForTimeout(380);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Önceki sahne düğmesi: sahne 1');
  await page.keyboard.press('Shift+ArrowRight');
  await page.waitForTimeout(380);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Shift+→ sonraki sahne');
  await page.keyboard.press('Shift+ArrowLeft');
  await page.waitForTimeout(380);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Shift+← önceki sahne');
  await page.keyboard.press('KeyN');
  await page.waitForTimeout(380);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'N kısayolu sonraki sahneye geçer');
  // ileri/geri sarma
  const t0 = await app(page, () => window.__app.state.time);
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(150);
  const t1 = await app(page, () => window.__app.state.time);
  ok(t1 > t0 + 3, '→ kısayolu ~5 sn ileri sarar', `${t0.toFixed(1)} → ${t1.toFixed(1)}`);
  await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(150);
  const t2 = await app(page, () => window.__app.state.time);
  ok(t2 < t1 - 3, '← kısayolu ~5 sn geri sarar', `${t1.toFixed(1)} → ${t2.toFixed(1)}`);

  // ---------------------------------------------------------------- 4. Zaman çizelgesi
  console.log('\n4) Zaman çizelgesi tıklama');
  const segCount = await page.locator('.tl-seg').count();
  ok(segCount === 3, 'Bölüm 00 zaman çizelgesi 3 sahne dilimi gösterir', `${segCount} dilim`);
  const seg = await page.locator('.tl-seg[data-scene="2"]').boundingBox();
  if (seg) {
    await page.mouse.click(seg.x + seg.width * 0.5, seg.y + seg.height / 2);
    await page.waitForTimeout(650);
    const tl = await app(page, () => ({ sc: window.__app.state.sceneIndex, time: window.__app.state.time, dur: window.__app.state.duration }));
    ok(tl.sc === 2, 'Zaman çizelgesinde 3. segmente tıklama sahne 3’e atlar', JSON.stringify(tl));
    ok(tl.time > tl.dur * 0.3 && tl.time < tl.dur * 0.72, 'Tıklanan noktaya yakın zamana konumlanır', `${tl.time.toFixed(1)} / ${tl.dur.toFixed(1)}`);
  } else ok(false, 'Zaman çizelgesi segmenti bulunamadı');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(320);

  // ---------------------------------------------------------------- 5. Konsol kontrolleri & kısayollar
  console.log('\n5) Hız, altyazı, ses ve klavye kısayolları');
  const before = await app(page, () => ({ speed: window.__app.state.speed, cc: window.__app.state.cc, muted: window.__app.state.muted }));
  await page.locator('#btn-speed').click(); await page.waitForTimeout(160);
  const sp2 = await app(page, () => window.__app.state.speed);
  ok(sp2 !== before.speed, 'Hız düğmesi oynatma hızını değiştirir', `${before.speed}× → ${sp2}×`);
  await page.locator('#btn-speed').focus();
  await page.keyboard.press('Space'); await page.waitForTimeout(220);
  const sp3 = await app(page, () => window.__app.state.speed);
  ok(sp3 !== sp2, 'Odaklı düğmede Space düğmeyi etkinleştirir (hız değişir)', `${sp2}× → ${sp3}×`);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Odaklı düğmede Space global oynatmayı tetiklemez');
  await page.locator('#btn-cc').click(); await page.waitForTimeout(160);
  ok((await app(page, () => window.__app.state.cc)) !== before.cc, 'CC düğmesi altyazıyı açar/kapatır');
  await page.keyboard.press('KeyC'); await page.waitForTimeout(160);
  ok((await app(page, () => window.__app.state.cc)) === before.cc, 'C kısayolu altyazıyı geri açar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(160);
  ok((await app(page, () => window.__app.state.muted)) !== before.muted, 'M kısayolu sesi kısar');
  await page.keyboard.press('KeyM'); await page.waitForTimeout(160);
  await page.keyboard.press('KeyS'); await page.waitForTimeout(160);
  ok((await app(page, () => window.__app.state.speed)) !== sp3, 'S kısayolu hızı döndürür');
  for (let i = 0; i < 8; i++) {
    if ((await app(page, () => window.__app.state.speed)) === 1) break;
    await page.keyboard.press('KeyS'); await page.waitForTimeout(90);
  }
  ok((await app(page, () => window.__app.state.speed)) === 1, 'Hız döngüsü 1×’e geri döner');
  // Altyazı öğesi render kontrolü
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.4, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(450);
  const cap = await app(page, () => ({
    words: document.querySelectorAll('#captions .w').length,
    chunks: document.querySelectorAll('#captions .chunk').length,
    active: document.querySelectorAll('#captions .chunk.active').length,
    cur: document.querySelectorAll('#captions .w.cur').length,
    text: (document.querySelector('#captions')?.textContent || '').trim().slice(0, 60),
    visible: !document.querySelector('#captions')?.classList.contains('off'),
  }));
  ok(cap.words > 20 && cap.text.length > 0, 'Altyazı kelimeleri sahne metniyle dolu', `${cap.words} kelime · ${cap.text}`);
  ok(cap.chunks > 0 && cap.active === 1 && cap.cur === 1, 'Karaoke: aktif parça ve güncel kelime vurgulanır', JSON.stringify(cap));
  ok(cap.visible, 'Altyazı katmanı açık');
  // Çekmeceler & lab kısayolları
  await page.keyboard.press('KeyB'); await page.waitForTimeout(380);
  ok(await page.locator('#sidebar').evaluate((el) => el.classList.contains('open')), 'B kısayolu Bölümler çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(260);
  await page.keyboard.press('KeyD'); await page.waitForTimeout(420);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'D kısayolu Ansiklopedi çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(260);
  await page.keyboard.press('KeyL'); await page.waitForTimeout(500);
  ok(await app(page, () => document.body.classList.contains('lab-open')), 'L kısayolu laboratuvarı açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Esc laboratuvarı kapatır');

  // ---------------------------------------------------------------- 6. Ansiklopedi: derinleşme, quiz, sözlük, tarihçe, ayar kartı
  console.log('\n6) Ansiklopedi çekmecesi: derinleşme, test, sözlük, tarihçe, ayar kartı');
  await app(page, () => { const A = window.__app; A.loadScene(5, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click();
  await page.waitForTimeout(550);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .katex').count()) > 0, 'KaTeX formülleri derinleşme notlarında işlenir', `${await page.locator('#ency-body .katex').count()} formül`);
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir');
  const deepH = await page.locator('#ency-body .deep').innerText();
  ok(/sık yapılan hata/i.test(deepH) && /örnek/i.test(deepH), 'Derinleşmede çözümlü örnek ve hata kutusu var');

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
  const savedQuiz = await app(page, () => { const p = JSON.parse(localStorage.getItem('gorsel-dersler-kontrol-v1') || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; });
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları localStorage’a (gorsel-dersler-kontrol-v1) kaydedilir');

  await page.locator('.ency-tab[data-tab="glossary"]').click();
  await page.waitForTimeout(350);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 150, 'Sözlük 150+ terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('Kalman');
  await page.waitForTimeout(300);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması listeyi daraltır', `Kalman → ${gSearch} sonuç`);
  await page.locator('#gloss-input').fill('');

  await page.locator('.ency-tab[data-tab="timeline"]').click();
  await page.waitForTimeout(650);
  const tlItems = await page.locator('#ency-body .tl-item').count();
  ok(tlItems === 15, 'Tarihçe zaman tüneli 15 durağı listeler', `${tlItems} durak`);
  const tlImgs = await page.locator('#ency-body .tl-item img').count();
  ok(tlImgs >= 10, 'Tarihçe görselleri yüklenir', `${tlImgs} görsel`);
  const firstImgOk = await page.locator('#ency-body .tl-item img').first().evaluate((im) => im.complete && im.naturalWidth > 0).catch(() => false);
  ok(firstImgOk, 'Tarihçe ilk fotoğrafı gerçekten yüklendi (naturalWidth > 0)');
  const tlLayout = await page.evaluate(() => {
    const item = document.querySelector('#ency-body .tl-item');
    if (!item) return null;
    const fig = item.querySelector('.tl-figure').getBoundingClientRect();
    const txt = item.querySelector(':scope > div:last-child').getBoundingClientRect();
    const body = document.getElementById('ency-body').getBoundingClientRect();
    return { overlap: fig.right - txt.left, inside: txt.right <= body.right + 1 && fig.left >= body.left - 1 };
  });
  ok(tlLayout && tlLayout.overlap <= 0 && tlLayout.inside, 'Tarihçe görseli metin sütununa taşmaz', JSON.stringify(tlLayout));

  await page.locator('.ency-tab[data-tab="cheat"]').click();
  await page.waitForTimeout(450);
  const cheat = await app(page, () => ({
    has: !!document.querySelector('#ency-body .deep.cheat'),
    katex: document.querySelectorAll('#ency-body .katex').length,
    text: (document.querySelector('#ency-body .cheat')?.innerText || '').replace(/\s+/g, ' '),
    title: document.getElementById('ency-title')?.textContent || '',
  }));
  ok(cheat.has && /PID AYAR KARTI/i.test(cheat.text) && /Ziegler/i.test(cheat.text), 'Ayar Kartı sekmesi PID saha föyünü gösterir', cheat.title);
  ok(cheat.katex > 0, 'Ayar Kartı’ndaki formüller KaTeX ile dizilir', `${cheat.katex} formül`);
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
  const ch4 = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer }));
  ok(ch4.ch === 4 && ch4.sc === 0 && ch4.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch4));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  st = await app(page, () => ({ number: window.__app.currentChapter().number, title: window.__app.currentChapter().title }));
  ok(st.number === '04' && /Kök Yer/i.test(st.title), 'Aktif bölüm 04 (Kök Yer Eğrisi) oldu', `${st.number} · ${st.title}`);

  // ---------------------------------------------------------------- 8. 6 laboratuvar
  console.log('\n8) Altı interaktif laboratuvar');
  const labIds = ['pid', 'rootlocus', 'bode', 'poleplace', 'observer', 'gimbal'];
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(550);
    const info = await app(page, () => {
      const ov = document.getElementById('lab-overlay');
      const cv = document.getElementById('lab-canvas');
      const main = document.getElementById('lab-main');
      return {
        open: document.body.classList.contains('lab-open') && ov.getAttribute('aria-hidden') === 'false',
        canvas: !!cv && cv.width > 300,
        controls: main ? main.querySelectorAll('input, button, select').length : 0,
        title: document.getElementById('lab-top-title')?.textContent || '',
        navActive: document.querySelector('.lab-tab.active')?.dataset.lab || '',
        data: cv ? cv.toDataURL('image/png').length : 0,
      };
    });
    ok(info.open && info.canvas && info.controls > 0, `Lab "${id}" açılır, canvas ve kontroller hazır`, `${info.controls} kontrol, ${info.data} bayt PNG`);
    ok(info.navActive === id, `Lab "${id}" gezinmede aktif`, info.navActive);
    // Etkileşim: ilk slider değerini değiştir + varsa pasif bir hazır ayar düğmesine bas
    const interacted = await app(page, () => {
      const main = document.getElementById('lab-main');
      let n = 0;
      const range = main.querySelector('input[type="range"]');
      if (range) {
        const min = Number(range.min || 0), max = Number(range.max || 100), cur = Number(range.value);
        range.value = String(Math.abs(max - cur) > Math.abs(cur - min) ? max : min);
        range.dispatchEvent(new Event('input', { bubbles: true }));
        range.dispatchEvent(new Event('change', { bubbles: true }));
        n++;
      }
      const preset = [...main.querySelectorAll('.seg [data-preset], .seg [data-pid]')].find((b) => !b.classList.contains('active'));
      if (preset) { preset.click(); n++; }
      return n;
    });
    await page.waitForTimeout(380);
    ok(interacted > 0, `Lab "${id}" kontrolleri etkileşime yanıt verir`, `${interacted} etkileşim`);
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(280);
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }

  console.log('\n8b) Laboratuvar hesap kontrolleri (özel senaryolar)');
  const ro = (id) => page.locator(`#lab-main [data-ro="${id}"]`).innerText().then((t) => t.trim());

  // PID Tezgâhı: Z-N PID düğmesi katsayıları öneriye taşır
  await app(page, () => window.__app.openLab('pid'));
  await page.waitForTimeout(500);
  await page.locator('#lab-main [data-pid="zn"]').click();
  await page.waitForTimeout(450);
  const pidKp = Number(await page.locator('#r-kp').inputValue());
  const znTxt = await ro('ro-zn');
  ok(pidKp > 1.85 && pidKp < 1.95 && /1,91/.test(znTxt), 'PID labı: Z-N PID düğmesi Kp≈1,91 yükler', `Kp=${pidKp} · ${znTxt}`);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(250);

  // Kök Yer Eğrisi: varsayılan K_kritik=48; s(s+2) ön ayarında sonsuz; K sürgüsü K'yı değiştirir
  await app(page, () => window.__app.openLab('rootlocus'));
  await page.waitForTimeout(500);
  const kcBase = await ro('ro-kcrit');
  await page.locator('#lab-main [data-preset="two"]').click();
  await page.waitForTimeout(450);
  const kcTwo = await ro('ro-kcrit');
  await page.locator('#lab-main [data-preset="base"]').click();
  await page.waitForTimeout(450);
  await setRange(page, 'r-k', 95);
  await page.waitForTimeout(450);
  const kAfter = await ro('ro-k');
  ok(kcBase === '48,00', 'Kök yer labı: s(s+2)(s+4) için K_kritik = 48,00', kcBase);
  ok(kcTwo === '∞', 'Kök yer labı: s(s+2) sisteminde K_kritik = ∞ (sanal eksen geçişi yok)', kcTwo);
  ok(num(kAfter) > 70, 'Kök yer labı: K sürgüsü %95 → K ≈ 76', kAfter);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(250);

  // Bode: ön ayar ve kazanç değişince marjlar değişir
  await app(page, () => window.__app.openLab('bode'));
  await page.waitForTimeout(500);
  const pm0 = await ro('ro-pm');
  const gm0 = await ro('ro-gm');
  await page.locator('#lab-main [data-preset="p4"]').click();
  await page.waitForTimeout(450);
  const pm1 = await ro('ro-pm');
  await page.locator('#lab-main [data-preset="p3"]').click();
  await page.waitForTimeout(400);
  await setRange(page, 'r-k', 140);
  await page.waitForTimeout(450);
  const pm2 = await ro('ro-pm');
  ok(/°/.test(pm0) && /dB/.test(gm0), 'Bode labı: faz ve kazanç marjı okumaları üretilir', `${pm0} · ${gm0}`);
  ok(pm1 !== pm0, 'Bode labı: 4 kutuplu ön ayar faz marjını değiştirir', `${pm0} → ${pm1}`);
  ok(pm2 !== pm0, 'Bode labı: kazanç artışı faz marjını değiştirir', `${pm0} → ${pm2}`);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(250);

  // Kutup atama: ζ değişince K ve yerleşme değişir
  await app(page, () => window.__app.openLab('poleplace'));
  await page.waitForTimeout(500);
  const pp0 = await ro('ro-k');
  const set0 = await ro('ro-settle');
  await setRange(page, 'r-zeta', 0.3);
  await page.waitForTimeout(450);
  const pp1 = await ro('ro-k');
  const set1 = await ro('ro-settle');
  ok(pp1 !== pp0 && set1 !== set0, 'Kutup atama labı: ζ değişimi K ve yerleşme süresini değiştirir', `${pp0} → ${pp1} · ${set0} → ${set1}`);
  ok((await ro('ro-det')) === '-1,00', 'Kutup atama labı: kontrol edilebilirlik det Wc = −1,00 korunur', await ro('ro-det'));
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(250);

  // Gözlemci & Kalman: R artınca Kalman kazancı küçülür, gözlemci kutbu hata RMSE'sini değiştirir
  await app(page, () => window.__app.openLab('observer'));
  await page.waitForTimeout(500);
  const k1a = num(await ro('ro-k1'));
  await setRange(page, 'r-r', 1.0);
  await page.waitForTimeout(450);
  const k1b = num(await ro('ro-k1'));
  const rmseL0 = await ro('ro-rmse-l');
  await setRange(page, 'r-pobs', 25);
  await page.waitForTimeout(450);
  const rmseL1 = await ro('ro-rmse-l');
  ok(k1b < k1a, 'Gözlemci labı: ölçüm gürültüsü R artınca Kalman kazancı K₁ küçülür', `${k1a} → ${k1b}`);
  ok(rmseL1 !== rmseL0, 'Gözlemci labı: Luenberger kutbu p hata RMSE’sini değiştirir', `${rmseL0} → ${rmseL1}`);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(250);

  // Gimbal: ileri besleme 0 → 1.0 hüzme hatasını belirgin küçültür
  await app(page, () => window.__app.openLab('gimbal'));
  await page.waitForTimeout(500);
  await setRange(page, 'r-ff', 0);
  await page.waitForTimeout(550);
  const rms0 = num(await ro('ro-rms'));
  await setRange(page, 'r-ff', 1);
  await page.waitForTimeout(550);
  const rms1 = num(await ro('ro-rms'));
  const ffTxt = await ro('ro-ff');
  ok(rms0 > 0 && rms1 > 0 && rms1 < rms0 * 0.75, 'Gimbal labı: ileri besleme 0 → 1 RMS hatasını belirgin azaltır', `${rms0} → ${rms1} mrad`);
  ok(/1,00/.test(ffTxt), 'Gimbal labı: ileri besleme okuması 1,00×', ffTxt);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(250);

  // Lab gezinme çubuğu, başlık, “İlgili bölümü aç”
  await app(page, () => window.__app.openLab('pid'));
  await page.waitForTimeout(420);
  await page.locator('.lab-tab[data-lab="bode"]').click();
  await page.waitForTimeout(520);
  ok((await page.locator('.lab-tab.active').getAttribute('data-lab')) === 'bode', 'Lab gezinme çubuğuyla Bode laboratuvarına geçilir');
  ok((await page.locator('#lab-top-title').innerText()).includes('Bode'), 'Lab başlığı güncellenir', await page.locator('#lab-top-title').innerText());
  await page.locator('.lab-tab[data-lab="rootlocus"]').click();
  await page.waitForTimeout(500);
  await page.locator('#lab-open-chapter').click();
  await page.waitForTimeout(700);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 4 && st.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp Bölüm 04’ü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await app(page, () => window.__app.openLab('pid'));
  await page.waitForTimeout(400);
  await page.locator('#lab-close').click();
  await page.waitForTimeout(280);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Kapat düğmesi laboratuvarı kapatır');

  // ---------------------------------------------------------------- 9. Bölüm sonu kartı
  console.log('\n9) Bölüm sonu kartı ve sonraki bölüm');
  await app(page, () => { const A = window.__app; A.goToChapter(0, { autoplay: false, announce: false }); A.loadScene(0, 2, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(500);
  ok(await page.locator('#end-card').evaluate((el) => el.classList.contains('show')), 'Bölüm bitince kapanış kartı açılır');
  ok((await page.locator('#end-card .end-title').innerText()).includes('Sıradaki durak'), 'Kart sıradaki bölümü duyurur');
  await page.locator('#end-card [data-end-action="next"]').click();
  await page.waitForTimeout(700);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended, playing: window.__app.state.playing }));
  ok(st.ch === 1 && st.sc === 0 && !st.ended, '"Sonraki Bölüm" düğmesi 01. bölümü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  ok(!(await page.locator('#end-card').evaluate((el) => el.classList.contains('show'))), 'Bölüm geçişinde kapanış kartı gizlenir');

  // ---------------------------------------------------------------- 10. Final kartı & yenilemede devam
  console.log('\n10) Final kartı (Bölüm 12 sonu) ve kaldığın yerden devam');
  await app(page, () => { const A = window.__app; A.loadScene(12, 3, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(550);
  const endTxt = (await page.locator('#end-card').innerText()).replace(/\s+/g, ' ');
  ok(endTxt.includes('YOLCULUK TAMAMLANDI'), 'Son bölüm sonunda "Yolculuk Tamamlandı" kartı görünür');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1, 'Final kartında yeniden başlat düğmesi var');
  await page.locator('#end-card [data-end-action="cover"]').click();
  await page.waitForTimeout(600);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');
  // Kaldığın yerden devam
  await page.locator('#btn-start').click();
  await page.waitForTimeout(600);
  await app(page, () => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); A.seek(7, {}); });
  await page.waitForTimeout(350);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.waitForTimeout(550);
  const resumed = await app(page, () => ({ visible: !document.getElementById('cover-resume')?.hidden, text: document.getElementById('cover-resume-text')?.textContent || '' }));
  ok(resumed.visible, 'Yenileme sonrası "Kaldığınız yerden devam et" görünür', resumed.text);
  if (resumed.visible) {
    await page.locator('#cover-resume').click();
    await page.waitForTimeout(750);
    const r2 = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex }));
    ok(!r2.cover && r2.ch === 3 && r2.sc === 1, 'Devam et: kaldığı bölüm/sahneye (03/2) döner', JSON.stringify(r2));
    await app(page, () => window.__app.pause({ save: false, pulse: false }));
  }

  // ---------------------------------------------------------------- 11. Cihazlar: mobil / tablet / yatay
  console.log('\n11) Mobil ve tablet yerleşimi (taşma, altyazı, çekmece, lab)');
  for (const [label, w, h] of [['Mobil dikey (390×844)', 390, 844], ['Mobil yatay (844×390)', 844, 390], ['Tablet dikey (768×1024)', 768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    // Kapak
    await app(page, () => { window.__app.showCover(); });
    await page.waitForTimeout(450);
    const coverFit = await app(page, () => {
      const sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
      const t = document.querySelector('#cover .cover-title')?.getBoundingClientRect();
      return { ok: sw <= window.innerWidth + 1 && !!t && t.left >= -1 && t.right <= window.innerWidth + 1, sw, iw: window.innerWidth };
    });
    ok(coverFit.ok, `${label}: kapak yatay taşmaz`, JSON.stringify(coverFit));
    // İki sahne: çerçeve + altyazı
    for (const [ci, si, tag] of [[0, 1, 'ch00-s2'], [12, 3, 'ch12-s4']]) {
      await app(page, ({ ci, si }) => {
        const A = window.__app;
        if (A.state.coverOpen) A.startJourney();
        A.pause({ save: false, pulse: false });
        A.loadScene(ci, si, { autoplay: false, announce: false });
        A.seek(A.state.duration * 0.55, { noSave: true });
        A.pause({ save: false, pulse: false });
      }, { ci, si });
      await page.waitForTimeout(350);
      const geom = await app(page, () => {
        const sf = document.getElementById('stage-frame').getBoundingClientRect();
        const cap = document.getElementById('captions').getBoundingClientRect();
        const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
        const sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
        return { overlap, capTop: cap.top, capBottom: cap.bottom, sfBottom: sf.bottom, vh: window.innerHeight, sw, iw: window.innerWidth };
      });
      ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1 && geom.capBottom <= geom.vh + 1, `${label} ${tag}: altyazı sahne çerçevesine taşmaz`, JSON.stringify(geom));
      ok(geom.sw <= geom.iw + 1, `${label} ${tag}: yatay taşma yok`, `scrollWidth ${geom.sw} / ${geom.iw}`);
    }
    // Çekmece (Ansiklopedi)
    await app(page, () => window.__app.openDrawer('ency', 'deep'));
    await page.waitForTimeout(450);
    const encyFit = await app(page, () => {
      const r = document.getElementById('encyclopedia').getBoundingClientRect();
      const b = document.getElementById('ency-body');
      const sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
      return { ok: r.right <= window.innerWidth + 2 && r.left >= -2 && sw <= window.innerWidth + 1 && b.scrollWidth <= b.clientWidth + 2, r: [Math.round(r.left), Math.round(r.right)], sw, iw: window.innerWidth };
    });
    ok(encyFit.ok, `${label}: Ansiklopedi çekmecesi ekrana sığar, iç taşma yok`, JSON.stringify(encyFit));
    await app(page, () => window.__app.closeDrawer());
    await page.waitForTimeout(280);
    // Lab (PID) sığar
    await app(page, () => window.__app.openLab('pid'));
    await page.waitForTimeout(500);
    const labFit = await app(page, () => {
      const sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
      const main = document.getElementById('lab-main').getBoundingClientRect();
      return { ok: sw <= window.innerWidth + 1 && main.right <= window.innerWidth + 2 && main.left >= -2, sw, iw: window.innerWidth, main: [Math.round(main.left), Math.round(main.right)] };
    });
    ok(labFit.ok, `${label}: laboratuvar yatay taşmaz`, JSON.stringify(labFit));
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(280);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  // Tüm 6 lab mobil genişlikte taşma kontrolü
  await page.setViewportSize({ width: 390, height: 844 });
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(480);
    const fit = await app(page, () => {
      const sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
      const m = document.getElementById('lab-main');
      return sw <= window.innerWidth + 1 && m.scrollWidth <= m.clientWidth + 2;
    });
    ok(fit, `Mobil (390×844): "${id}" laboratuvarı yatay taşmaz`);
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(240);
  }
  await page.setViewportSize({ width: 1440, height: 900 });

  // ---------------------------------------------------------------- 12. Konsol / sayfa hataları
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
