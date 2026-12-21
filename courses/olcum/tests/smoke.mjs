// Uçtan uca smoke testleri — Playwright (headless Chrome/Edge)
// Çalıştırma: npm test
// Sabit port kullanmaz: boş port bulur, dist önizlemesini geçici başlatır ve iş bitince kapatır.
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
function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.once('error', reject);
    s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
  });
}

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

if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); process.exit(2); }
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
      total: A.totalNarrationSeconds(), labs: A.chapters.filter((c) => c.lab).length,
      quizOk: A.chapters.every((c) => Array.isArray(c.quiz) && c.quiz.length >= 2),
      deepOk: A.chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 200),
      deepLen: A.chapters.reduce((a, c) => a + c.deep.length, 0),
      coverOpen: A.state.coverOpen,
      engine: A.manifest.engine || '', voice: A.manifest.voice || '',
      sceneCounts: A.chapters.map((c) => c.scenes.length).join(','),
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 54, '54 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 54, 'Ses manifesti 54 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total > 2550 && meta.total < 2900, 'Toplam anlatım ~45 dakika', `${meta.total.toFixed(1)} sn = ${(meta.total / 60).toFixed(1)} dk`);
  ok(meta.quizOk, 'Her bölümde en az 2 quiz sorusu var');
  ok(meta.deepOk && meta.deepLen > 62000, 'Her bölümde derinleşme içeriği var (toplam ≥ 62k)', `${meta.deepLen} karakter`);
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  ok(meta.engine === 'yazgi-tts-1' && /male-01/.test(meta.voice), 'Ses motoru yazgi-tts-1 male-01', `${meta.engine} · ${meta.voice}`);
  ok(meta.sceneCounts === '3,4,5,4,5,5,4,5,3,4,4,4,4', 'Bölüm sahne dağılımı brief ile uyumlu', meta.sceneCounts);

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(600);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing, title: window.__app.currentScene().title }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok(await page.locator('#cinema').getAttribute('aria-hidden') === 'false', 'Sinema sahnesi erişilebilir');

  await page.locator('#btn-play').click();
  await page.waitForTimeout(220);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await page.keyboard.press('Space');
  await page.waitForTimeout(260);
  ok((await app(page, () => window.__app.state.playing)) === true, 'Boşluk tuşu oynatmayı başlatır');
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await page.waitForTimeout(150);

  // ---------------------------------------------------------------- 3. Sahne gezinme
  console.log('\n3) Sahne gezinme (düğmeler ve klavye)');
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
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'N kısayolu sonraki sahneye geçer');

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
  await page.locator('#btn-speed').click(); await page.waitForTimeout(140);
  const sp2 = await app(page, () => window.__app.state.speed);
  ok(sp2 !== before.speed, 'Hız düğmesi oynatma hızını değiştirir', `${before.speed}× → ${sp2}×`);
  await page.locator('#btn-speed').focus();
  await page.keyboard.press('Space'); await page.waitForTimeout(200);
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
  for (let i = 0; i < 6; i++) { if ((await app(page, () => window.__app.state.speed)) === 1) break; await page.keyboard.press('KeyS'); await page.waitForTimeout(80); }
  ok((await app(page, () => window.__app.state.speed)) === 1, 'Hız 1×’e döndü');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.4, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(400);
  const cap = await app(page, () => ({ chunks: document.querySelectorAll('#captions .chunk').length, cur: document.querySelectorAll('#captions .w.cur, #captions .w.done').length, text: (document.querySelector('#captions')?.textContent || '').trim().slice(0, 60), visible: !document.querySelector('#captions')?.classList.contains('off'), live: document.getElementById('captions')?.getAttribute('aria-live') }));
  ok(cap.chunks > 0 && cap.cur > 0, 'Altyazı kelimeleri sahne metniyle dolu ve karaoke vurgusu var', cap.text);
  ok(cap.visible, 'Altyazı katmanı açık');
  ok(cap.live === 'off', 'Altyazı aria-live=off (ekran okuyucu gürültüsü engellendi)');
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

  // ---------------------------------------------------------------- 6. Çekmeceler + quiz + sözlük + tarihçe + kontrol
  console.log('\n6) Ansiklopedi: derinleşme, test, sözlük, tarihçe, kontrol listesi');
  await app(page, () => { const A = window.__app; A.loadScene(5, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click();
  await page.waitForTimeout(550);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .katex').count()) > 10, 'KaTeX formülleri derinleşme notlarında işlenir');
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir');
  ok((await page.locator('#ency-body .worked').count()) >= 3, 'Derinleşmede en az 3 çözümlü örnek var');

  await page.locator('.ency-tab[data-tab="quiz"]').click();
  await page.waitForTimeout(300);
  const quizInfo = await app(page, () => {
    const ch = window.__app.currentChapter();
    return { n: document.querySelectorAll('.quiz-q').length, answers: ch.quiz.map((q) => q.answer) };
  });
  ok(quizInfo.n === 2, 'Mini test 2 soru gösterir', `${quizInfo.n} soru`);
  if (await page.locator('.quiz-reset').count()) { await page.locator('.quiz-reset').click(); await page.waitForTimeout(250); }
  for (let qi = 0; qi < quizInfo.answers.length; qi++) {
    await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click();
    await page.waitForTimeout(250);
  }
  const quizAfter = await page.locator('.quiz-score').innerText().catch(() => '');
  ok(/2\s*\/\s*2/.test(quizAfter), 'Doğru cevaplar sonrası skor 2 / 2', quizAfter.replace(/\s+/g, ' '));
  ok((await page.locator('.quiz-exp').count()) === 2, 'Her soruda açıklama görünür');
  ok((await page.locator('.quiz-opt.correct').count()) === 2, 'Doğru seçenekler işaretlenir');
  const savedQuiz = await app(page, () => { const p = JSON.parse(localStorage.getItem('gorsel-dersler-olcum-v1') || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; });
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları localStorage’a kaydedilir (gorsel-dersler-olcum-v1)');

  await page.locator('.ency-tab[data-tab="glossary"]').click();
  await page.waitForTimeout(300);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll === 150, 'Sözlük 150 terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('Smith');
  await page.waitForTimeout(250);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması listeyi daraltır', `Smith → ${gSearch} sonuç`);
  await page.locator('#gloss-input').fill('osiloskop');
  await page.waitForTimeout(250);
  ok((await page.locator('#gloss-list .gloss-item').count()) > 0, 'Sözlük Türkçe terim araması çalışır');

  await page.locator('.ency-tab[data-tab="timeline"]').click();
  await page.waitForTimeout(700);
  const tlItems = await page.locator('#ency-body .tl-item').count();
  ok(tlItems === 16, 'Tarihçe zaman tüneli 16 durağı listeler', `${tlItems} durak`);
  ok((await page.locator('#ency-body .tl-item img').count()) >= 14, 'Tarihçe görselleri yüklenir');
  const tlLayout = await page.evaluate(() => {
    const item = document.querySelector('#ency-body .tl-item');
    if (!item) return null;
    const fig = item.querySelector('.tl-figure').getBoundingClientRect();
    const txt = item.querySelector(':scope > div:last-child').getBoundingClientRect();
    const body = document.getElementById('ency-body').getBoundingClientRect();
    return { overlap: fig.right - txt.left, inside: txt.right <= body.right + 1 && fig.left >= body.left - 1 };
  });
  ok(tlLayout && tlLayout.overlap <= 0 && tlLayout.inside, 'Tarihçe görseli metin sütununa taşmaz', JSON.stringify(tlLayout));

  await page.locator('.ency-tab[data-tab="checklist"]').click();
  await page.waitForTimeout(300);
  const checkCount = await page.locator('#ency-body .check-item').count();
  ok(checkCount >= 20, 'Kontrol listesi maddeleri gösterilir', `${checkCount} madde`);
  await page.locator('#ency-body input[data-check]').first().check();
  await page.waitForTimeout(150);
  const savedCheck = await app(page, () => { const p = JSON.parse(localStorage.getItem('gorsel-dersler-olcum-v1') || '{}'); return p.checklist && Object.values(p.checklist).some(Boolean); });
  ok(savedCheck === true, 'Kontrol listesi işaretleri kaydedilir');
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
  const labIds = ['scope', 'spectrum', 'vna', 'uncertainty', 'eye', 'scpi'];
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
      const seg = [...main.querySelectorAll('button')].find((b) => !b.classList.contains('active') && !b.disabled && !b.classList.contains('lab-reset'));
      if (seg) { seg.click(); n++; }
      return n;
    });
    await page.waitForTimeout(350);
    ok(interacted > 0, `Lab "${id}" kontrolleri etkileşime yanıt verir`, `${interacted} etkileşim`);
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(250);
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapanır`);
  }

  // --- Laba özel hesaplama kontrolleri
  await app(page, () => window.__app.openLab('scope'));
  await page.waitForTimeout(350);
  await page.evaluate(() => {
    const f = document.getElementById('r-freq'); f.value = '10'; f.dispatchEvent(new Event('input', { bubbles: true }));
    const fs = document.getElementById('r-fs'); fs.value = '12'; fs.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.waitForTimeout(300);
  const scopeAlias = await page.locator('[data-ro="ro-alias"]').innerText();
  ok(/ALIAS|VAR/.test(scopeAlias) && /2[,.]00/.test(scopeAlias), 'Osiloskop labı: 10 MHz @ 12 MS/s → 2,00 MHz alias', scopeAlias);
  await page.evaluate(() => { const fs = document.getElementById('r-fs'); fs.value = '25'; fs.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(250);
  ok(/YOK|NYQUIST/.test(await page.locator('[data-ro="ro-alias"]').innerText()), 'Osiloskop labı: yeterli örneklemede alias kaybolur');
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);

  await app(page, () => window.__app.openLab('spectrum'));
  await page.waitForTimeout(350);
  const specDefault = await page.locator('[data-ro="ro-danl"]').innerText();
  ok(/12[0-9][,.]\d/.test(specDefault) && /dBm/.test(specDefault), 'Spektrum labı: RBW 10 kHz’de DANL ≈ −12x dBm', specDefault);
  await page.locator('#seg-rbw button[data-v="1"]').click();
  await page.waitForTimeout(350);
  const spec1k = await page.locator('[data-ro="ro-danl"]').innerText();
  ok(/134/.test(spec1k), 'Spektrum labı: RBW 1 kHz → DANL −134,x dBm', spec1k);
  const specSweep = await page.locator('[data-ro="ro-sweep"]').innerText();
  ok(/25/.test(specSweep), 'Spektrum labı: RBW 1 kHz’de tarama süresi 25 s (span 10 MHz)', specSweep);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);

  await app(page, () => window.__app.openLab('vna'));
  await page.waitForTimeout(350);
  ok(/0\s*\/\s*4/.test(await page.locator('[data-ro="ro-cal"]').innerText()), 'VNA labı: başlangıçta kalibrasyon 0/4');
  for (const step of ['open', 'short', 'load', 'thru']) {
    await page.locator(`#seg-solt button[data-v="${step}"]`).click();
    await page.waitForTimeout(120);
  }
  const vnaAfter = await page.evaluate(() => ({ cal: document.querySelector('[data-ro="ro-cal"]')?.textContent, after: document.querySelector('[data-ro="ro-after"]')?.textContent, rl: document.querySelector('[data-ro="ro-rl"]')?.textContent }));
  ok(/TAMAM/.test(vnaAfter.cal) && /0[,.]200/.test(vnaAfter.after), 'VNA labı: SOLT sonrası |S11| 0,200’e oturur', JSON.stringify(vnaAfter));
  ok(/13[,.]98/.test(vnaAfter.rl), 'VNA labı: 75 Ω yük için RL 13,98 dB', vnaAfter.rl);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);

  await app(page, () => window.__app.openLab('uncertainty'));
  await page.waitForTimeout(350);
  const unc = await page.evaluate(() => ({ uc: document.querySelector('[data-ro="ro-uc"]')?.textContent, U: document.querySelector('[data-ro="ro-U"]')?.textContent, dom: document.querySelector('[data-ro="ro-dom"]')?.textContent }));
  ok(/31[,.]62/.test(unc.uc), 'Belirsizlik labı: varsayılan u_c ≈ 31,62 mV', unc.uc);
  ok(/63[,.]25/.test(unc.U), 'Belirsizlik labı: varsayılan U = k·u_c ≈ 63,25 mV', unc.U);
  ok(/Kazanç/.test(unc.dom), 'Belirsizlik labı: baskın katkı kazanç hatası', unc.dom);
  await page.locator('#t-gain').click();
  await page.waitForTimeout(300);
  ok(!/63[,.]25/.test(await page.locator('[data-ro="ro-U"]').innerText()), 'Belirsizlik labı: kazanç kapatılınca U değişir');
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);

  await app(page, () => window.__app.openLab('eye'));
  await page.waitForTimeout(350);
  const eye = await page.evaluate(() => ({ e: document.querySelector('[data-ro="ro-eye"]')?.textContent, w: document.querySelector('[data-ro="ro-width"]')?.textContent, tj: document.querySelector('[data-ro="ro-tj"]')?.textContent, mask: document.querySelector('[data-ro="ro-mask"]')?.textContent }));
  ok(/600/.test(eye.e) && /mV/.test(eye.e), 'Göz labı: varsayılan göz yüksekliği 600 mV', eye.e);
  ok(/790/.test(eye.w) && /ps/.test(eye.w), 'Göz labı: varsayılan göz genişliği 790 ps', eye.w);
  ok(/230/.test(eye.tj), 'Göz labı: TJ = 14·RJ + DJ = 230 ps', eye.tj);
  ok(/TEMİZ/.test(eye.mask), 'Göz labı: varsayılan ayarlarda maske temiz', eye.mask);
  await page.evaluate(() => { const n = document.getElementById('r-noise'); n.value = '120'; n.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(300);
  ok(/İHLAL/.test(await page.locator('[data-ro="ro-mask"]').innerText()), 'Göz labı: aşırı gürültüde maske ihlali');
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);

  await app(page, () => window.__app.openLab('scpi'));
  await page.waitForTimeout(350);
  await page.locator('#scpi-input').fill('*IDN?');
  await page.locator('#scpi-send').click();
  await page.waitForTimeout(250);
  const idn = await page.locator('[data-ro="ro-resp"]').innerText();
  ok(/ACME,DMM-6500/.test(idn), 'SCPI labı: *IDN? → ACME,DMM-6500 yanıtı', idn);
  await page.locator('#scpi-quick button[data-cmd=":MEAS:VOLT:DC?"]').click();
  await page.waitForTimeout(250);
  const meas = await page.locator('[data-ro="ro-resp"]').innerText();
  ok(/9\.99\d+/.test(meas), 'SCPI labı: :MEAS:VOLT:DC? gerilim okur', meas);
  await page.locator('#scpi-run').click();
  await page.waitForTimeout(400);
  const scpiAfter = await page.evaluate(() => ({ pass: document.querySelector('[data-ro="ro-pass"]')?.textContent, q: document.querySelector('[data-ro="ro-queries"]')?.textContent }));
  ok(/10|geçti/.test(scpiAfter.pass), 'SCPI labı: test dizisi 10 DUT çalıştırır', scpiAfter.pass);
  ok(Number(scpiAfter.q) >= 2, 'SCPI labı: sorgu sayacı artar', scpiAfter.q);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(250);

  // Laboratuvar gezinme çubuğu + ilgili bölüm
  await app(page, () => window.__app.openLab('scope'));
  await page.waitForTimeout(350);
  await page.locator('.lab-tab[data-lab="vna"]').click();
  await page.waitForTimeout(450);
  ok((await page.locator('.lab-tab.active').getAttribute('data-lab')) === 'vna', 'Lab gezinme çubuğuyla VNA laboratuvarına geçilir');
  await page.locator('#lab-open-chapter').click();
  await page.waitForTimeout(650);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 5 && st.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp VNA bölümünü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await app(page, () => window.__app.openLab('scope'));
  await page.waitForTimeout(300);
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

  // ---------------------------------------------------------------- 10. Final kartı
  console.log('\n10) Final kartı (Bölüm 12 sonu)');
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
  await page.waitForTimeout(250);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.waitForTimeout(400);
  const resumed = await app(page, () => ({ visible: !document.getElementById('cover-resume')?.hidden, text: document.getElementById('cover-resume-text')?.textContent || '' }));
  ok(resumed.visible, 'Yenileme sonrası "Kaldığınız yerden devam et" görünür', resumed.text);
  if (resumed.visible) {
    await page.locator('#cover-resume').click();
    await page.waitForTimeout(600);
    const r2 = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex }));
    ok(!r2.cover && r2.ch === 3 && r2.sc === 1, 'Devam et: kaldığı bölüm/sahneye döner', JSON.stringify(r2));
    await app(page, () => window.__app.pause({ save: false, pulse: false }));
  }

  // ---------------------------------------------------------------- 11. Mobil ve tablet
  console.log('\n11) Mobil ve tablet yerleşim / taşma / altyazı');
  for (const [label, w, h] of [['Mobil dikey (390×844)', 390, 844], ['Tablet dikey (768×1024)', 768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    await app(page, () => {
      const A = window.__app;
      A.loadScene(2, 1, { autoplay: false, announce: false });
      A.pause({ save: false, pulse: false });
      A.seek(A.state.duration * 0.55, { noSave: true });
    });
    await page.waitForTimeout(300);
    const geom = await app(page, () => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const bar = document.querySelector('.topbar').getBoundingClientRect();
      const con = document.getElementById('console').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      return {
        overlap, capTop: cap.top, sfBottom: sf.bottom, capBottom: cap.bottom, vh: window.innerHeight, vw: window.innerWidth,
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
        barOk: bar.left >= -1 && bar.right <= window.innerWidth + 1,
        conOk: con.left >= -1 && con.right <= window.innerWidth + 1 && con.bottom <= window.innerHeight + 1,
        frameOk: sf.left >= -1 && sf.right <= window.innerWidth + 1,
      };
    });
    ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1 && geom.capBottom <= geom.vh + 1, `${label}: altyazı videonun üstüne binmez`, JSON.stringify(geom));
    ok(geom.overflowX <= 1 && geom.barOk && geom.conOk && geom.frameOk, `${label}: yatay taşma yok, topbar/konsol/sahne ekrana sığar`, JSON.stringify(geom));
    // Çekmeceler
    await app(page, () => window.__app.openDrawer('ency', 'deep'));
    await page.waitForTimeout(650);
    const dr = await app(page, () => { const el = document.getElementById('encyclopedia').getBoundingClientRect(); return { left: el.left, right: el.right, vw: window.innerWidth, sw: document.getElementById('ency-body').scrollWidth, cw: document.getElementById('ency-body').clientWidth }; });
    ok(dr.left >= -1 && dr.right <= dr.vw + 1 && dr.sw <= dr.cw + 2, `${label}: ansiklopedi çekmecesi ekrana sığar, içerik taşmaz`, JSON.stringify(dr));
    await app(page, () => window.__app.closeDrawer());
    // Lab
    await app(page, () => window.__app.openLab('scope'));
    await page.waitForTimeout(450);
    const lab = await app(page, () => { const ov = document.getElementById('lab-overlay'); const main = document.getElementById('lab-main'); return { sw: ov.scrollWidth, vw: window.innerWidth, mainSw: main.scrollWidth, mainCw: main.clientWidth }; });
    ok(lab.sw <= lab.vw + 1 && lab.mainSw <= lab.mainCw + 2, `${label}: laboratuvar yatay taşmaz`, JSON.stringify(lab));
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(200);
  }
  // Kapak mobilde
  await page.setViewportSize({ width: 390, height: 844 });
  await app(page, () => window.__app.showCover());
  await page.waitForTimeout(450);
  const coverM = await app(page, () => { const t = document.querySelector('.cover-title').getBoundingClientRect(); return { left: t.left, right: t.right, vw: window.innerWidth, sw: document.documentElement.scrollWidth }; });
  ok(coverM.left >= -1 && coverM.right <= coverM.vw + 1 && coverM.sw <= coverM.vw + 1, 'Mobil kapak başlığı ekrana sığar, yatay taşma yok', JSON.stringify(coverM));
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
