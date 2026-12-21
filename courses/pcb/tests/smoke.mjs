// Uçtan uca smoke testleri — Playwright (headless Chrome/Edge)
// Çalıştırma: npm test  (önce üretim derlemesi alınır, boş portta vite preview başlatılır, iş bitince kapatılır)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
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
function freePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => { const { port } = srv.address(); srv.close(() => resolve(port)); });
  });
}

let server = null;
let base = process.env.APP_URL || null;
if (!base) {
  // 1) üretim derlemesi
  if (!process.env.SKIP_BUILD) {
    console.log('(üretim derlemesi alınıyor…)');
    const b = spawnSync(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'build'], { cwd: root, stdio: 'ignore' });
    if (b.status !== 0) { console.error('Derleme başarısız. Önce `npm run build` çalıştırın.'); process.exit(2); }
  }
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) { console.error('dist/ yok.'); process.exit(2); }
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
const RO = (page, id) => page.locator(`[data-ro="${id}"]`).innerText();
const setRange = (page, id, value) => page.evaluate(({ id, value }) => {
  const el = document.querySelector(`#${id}`);
  el.value = String(value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}, { id, value });

if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); if (server) server.kill(); process.exit(2); }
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
    const manifestScenes = Object.keys(A.manifest.scenes || {}).filter((k) => /^ch\d+-s\d+$/.test(k));
    const deep = A.chapters.reduce((n, c) => n + (c.deep || '').length, 0);
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: manifestScenes.length,
      total: A.totalNarrationSeconds(), labs: A.chapters.filter((c) => c.lab).length,
      quizOk: A.chapters.every((c) => Array.isArray(c.quiz) && c.quiz.length >= 2),
      quizTotal: A.chapters.reduce((n, c) => n + c.quiz.length, 0),
      deepOk: A.chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 1000), deep,
      checklist: Array.isArray(A.checklist) ? A.checklist.length : 0,
      coverOpen: A.state.coverOpen,
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 54, '54 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 54, 'Ses manifesti 54 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total > 2640 && meta.total < 2820, 'Toplam anlatım 44–47 dk', `${meta.total.toFixed(1)} sn`);
  ok(meta.quizOk && meta.quizTotal === 26, '26 quiz sorusu (bölüm başına 2) var', `${meta.quizTotal}`);
  ok(meta.deepOk && meta.deep >= 62000, 'Her bölümde derinleşme var; toplam ≥ 62 bin karakter', `${meta.deep}`);
  ok(meta.labs === 6, '6 bölüm bir laboratuvara bağlı', `${meta.labs}`);
  ok(meta.checklist === 4, 'Kontrol listesi 4 bölümden oluşuyor', `${meta.checklist}`);
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(700);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing, title: window.__app.currentScene().title }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok((await page.locator('#cinema').getAttribute('aria-hidden')) === 'false', 'Sinema sahnesi erişilebilir');
  await page.locator('#btn-play').click();
  await page.waitForTimeout(220);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await page.keyboard.press('Space');
  await page.waitForTimeout(280);
  ok((await app(page, () => window.__app.state.playing)) === true, 'Boşluk tuşu oynatmayı başlatır');
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await page.waitForTimeout(160);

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

  // ---------------------------------------------------------------- 4. Zaman çizelgesi
  console.log('\n4) Zaman çizelgesi tıklama');
  const seg = await page.locator('.tl-seg[data-scene="2"]').boundingBox();
  if (seg) {
    await page.mouse.click(seg.x + seg.width * 0.5, seg.y + seg.height / 2);
    await page.waitForTimeout(650);
    const tl = await app(page, () => ({ sc: window.__app.state.sceneIndex, time: window.__app.state.time, dur: window.__app.state.duration }));
    ok(tl.sc === 2, 'Zaman çizelgesinde 3. segmente tıklama sahne 3’e atlar', JSON.stringify(tl));
    ok(tl.time > tl.dur * 0.35 && tl.time < tl.dur * 0.7, 'Tıklanan noktaya yakın zamana konumlanır', `${tl.time.toFixed(1)} / ${tl.dur.toFixed(1)}`);
  } else ok(false, 'Zaman çizelgesi segmenti bulunamadı');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(320);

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
  for (let i = 0; i < 6; i++) { if ((await app(page, () => window.__app.state.speed)) === 1) break; await page.keyboard.press('KeyS'); await page.waitForTimeout(90); }
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.4, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(420);
  const cap = await app(page, () => ({ children: document.querySelectorAll('#captions .w').length, active: document.querySelectorAll('#captions .chunk.active').length, cur: document.querySelectorAll('#captions .w.cur, #captions .w.done').length, text: (document.querySelector('#captions .chunk.active')?.textContent || '').trim().slice(0, 60), visible: !document.querySelector('#captions')?.classList.contains('off') }));
  ok(cap.children > 20 && cap.text.length > 0, 'Altyazı kelimeleri sahne metniyle dolu', cap.text);
  ok(cap.active === 1 && cap.cur > 0, 'Sahne boyunca aktif altyazı parçası ve kelime vurgusu var', JSON.stringify(cap));
  ok(cap.visible, 'Altyazı katmanı açık');
  await page.keyboard.press('KeyB'); await page.waitForTimeout(360);
  ok(await page.locator('#sidebar').evaluate((el) => el.classList.contains('open')), 'B kısayolu Bölümler çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(240);
  await page.keyboard.press('KeyD'); await page.waitForTimeout(420);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'D kısayolu Derinleşme çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(240);
  await page.keyboard.press('KeyL'); await page.waitForTimeout(500);
  ok(await app(page, () => document.body.classList.contains('lab-open')), 'L kısayolu laboratuvarı açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Esc laboratuvarı kapatır');

  // ---------------------------------------------------------------- 6. Ansiklopedi
  console.log('\n6) Ansiklopedi çekmecesi: derinleşme, test, sözlük, tarihçe, kontrol listesi');
  await app(page, () => { const A = window.__app; A.loadScene(5, 1, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click();
  await page.waitForTimeout(600);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .katex').count()) > 0, 'KaTeX formülleri derinleşme notlarında işlenir');
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir');
  await page.locator('.ency-tab[data-tab="quiz"]').click();
  await page.waitForTimeout(320);
  const quizInfo = await app(page, () => { const ch = window.__app.currentChapter(); return { n: document.querySelectorAll('.quiz-q').length, answers: ch.quiz.map((q) => q.answer) }; });
  ok(quizInfo.n === 2, 'Mini test 2 soru gösterir', `${quizInfo.n} soru`);
  if (await page.locator('.quiz-reset').count()) { await page.locator('.quiz-reset').click(); await page.waitForTimeout(260); }
  for (let qi = 0; qi < quizInfo.answers.length; qi++) {
    await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click();
    await page.waitForTimeout(280);
  }
  const quizAfter = await page.locator('.quiz-score').innerText().catch(() => '');
  ok(/2\s*\/\s*2/.test(quizAfter), 'Doğru cevaplar sonrası skor 2 / 2', quizAfter.replace(/\s+/g, ' '));
  ok((await page.locator('.quiz-exp').count()) === 2, 'Her soruda açıklama görünür');
  ok((await page.locator('.quiz-opt.correct').count()) === 2, 'Doğru seçenekler işaretlenir');
  const savedQuiz = await app(page, () => { const p = JSON.parse(localStorage.getItem('gorsel-dersler-pcb-v1') || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; });
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları localStorage’a kaydedilir');
  await page.locator('.ency-tab[data-tab="glossary"]').click();
  await page.waitForTimeout(320);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 150, 'Sözlük 150+ terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('empedans');
  await page.waitForTimeout(280);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması listeyi daraltır', `empedans → ${gSearch} sonuç`);
  await page.locator('.ency-tab[data-tab="timeline"]').click();
  await page.waitForTimeout(700);
  const tlItems = await page.locator('#ency-body .tl-item').count();
  ok(tlItems === 16, 'Tarihçe zaman tüneli 16 durağı listeler', `${tlItems} durak`);
  ok((await page.locator('#ency-body .tl-item img').count()) === 16, 'Tarihçe görselleri (16 fotoğraf) yüklenir');
  await page.waitForTimeout(600);
  const tlImgsOk = await page.evaluate(() => [...document.querySelectorAll('#ency-body .tl-item img')].filter((i) => i.complete && i.naturalWidth > 0).length);
  ok(tlImgsOk >= 14, 'Tarihçe fotoğraflarının çoğu gerçekten yüklendi', `${tlImgsOk}/16`);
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
  await page.waitForTimeout(320);
  ok((await page.locator('#ency-body .chk-sec').count()) === 4 && (await page.locator('#ency-body .chk-item').count()) >= 24, 'Kontrol listesi sekmesi 4 bölüm ve 24+ madde gösterir');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(260);
  ok(!(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open'))), 'Escape çekmeceyi kapatır');

  // ---------------------------------------------------------------- 7. Bölümler çekmecesi
  console.log('\n7) Bölümler çekmecesi (13 bölüm)');
  await page.locator('#btn-chapters').click();
  await page.waitForTimeout(380);
  ok((await page.locator('#sidebar .ch-card').count()) === 13, 'Kenar çubuğu 13 bölüm kartı gösterir');
  await page.locator('#sidebar .ch-card[data-chapter="4"]').click();
  await page.waitForTimeout(560);
  const ch4 = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer }));
  ok(ch4.ch === 4 && ch4.sc === 0 && ch4.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch4));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  st = await app(page, () => ({ number: window.__app.currentChapter().number, scene: window.__app.currentScene().title }));
  ok(st.number === '04', 'Aktif bölüm 04 oldu', st.number);

  // ---------------------------------------------------------------- 8. 6 laboratuvar
  console.log('\n8) Altı interaktif laboratuvar');
  const labIds = ['stackup', 'impedance', 'returnpath', 'pdn', 'drc', 'bringup'];
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(520);
    const info = await app(page, () => {
      const ov = document.getElementById('lab-overlay');
      const cv = document.getElementById('lab-canvas');
      const main = document.getElementById('lab-main');
      return {
        open: document.body.classList.contains('lab-open') && ov.getAttribute('aria-hidden') === 'false',
        canvas: !!cv && cv.width > 300,
        controls: main ? main.querySelectorAll('input, button, select').length : 0,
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
    await page.waitForTimeout(380);
    ok(interacted > 0, `Lab "${id}" kontrolleri etkileşime yanıt verir`, `${interacted} etkileşim`);
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(300);
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }
  // --- Lab'a özgü sayısal doğrulamalar ---
  await app(page, () => window.__app.openLab('stackup')); await page.waitForTimeout(450);
  ok((await RO(page, 'ro-total')) === '1,60 mm', 'Stackup labı varsayılan 4 katman = 1,60 mm', await RO(page, 'ro-total'));
  await page.locator('#seg-layers button[data-v="6"]').click(); await page.waitForTimeout(350);
  ok((await RO(page, 'ro-stack')).includes('6L') && !(await RO(page, 'ro-wsl')).startsWith('—'), 'Stackup labı 6 katmanda stripline genişliği hesaplar', `${await RO(page, 'ro-total')} · ${await RO(page, 'ro-wsl')}`);
  await page.locator('#seg-layers button[data-v="4"]').click(); await page.waitForTimeout(300);
  const wBefore = await RO(page, 'ro-wms');
  await setRange(page, 'r-pre', 0.10); await page.waitForTimeout(300);
  ok((await RO(page, 'ro-wms')) !== wBefore, 'Prepreg incelince 50 Ω iz genişliği değişir', `${wBefore} → ${await RO(page, 'ro-wms')}`);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(250);

  await app(page, () => window.__app.openLab('impedance')); await page.waitForTimeout(450);
  ok(/^(49,99|50,00) Ω$/.test(await RO(page, 'ro-z0')), 'Empedans labı varsayılan 50,00 Ω (≈49,99) verir', await RO(page, 'ro-z0'));
  await page.locator('#seg-mode button[data-v="diff"]').click(); await page.waitForTimeout(400);
  const zd1 = await RO(page, 'ro-zd');
  ok(zd1 !== '—' && /Ω/.test(zd1), 'Diferansiyel modda Zdiff hesaplanır', zd1);
  await setRange(page, 'r-s', 0.30); await page.waitForTimeout(300);
  ok((await RO(page, 'ro-zd')) !== zd1, 'Boşluk s değişince Zdiff değişir', `${zd1} → ${await RO(page, 'ro-zd')}`);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(250);

  await app(page, () => window.__app.openLab('returnpath')); await page.waitForTimeout(450);
  ok((await RO(page, 'ro-area')) === '3,2 mm²', 'Dönüş yolu labı varsayılan çevrim alanı 3,2 mm²', await RO(page, 'ro-area'));
  await page.locator('#t-ret').click(); await page.waitForTimeout(380);
  ok((await RO(page, 'ro-area')) === '48,0 mm²', 'Dönüş viası kapatılınca çevrim alanı 48,0 mm²’ye çıkar', await RO(page, 'ro-area'));
  await page.locator('#t-split').click(); await page.waitForTimeout(380);
  ok((await RO(page, 'ro-area')) === '76,8 mm²', 'Yarık eklenince çevrim alanı 76,8 mm² olur', await RO(page, 'ro-area'));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(250);

  await app(page, () => window.__app.openLab('pdn')); await page.waitForTimeout(450);
  ok((await RO(page, 'ro-zt')) === '5,0 mΩ', 'PDN labı varsayılan hedef empedans 5,0 mΩ', await RO(page, 'ro-zt'));
  await setRange(page, 'r-i', 20); await page.waitForTimeout(300);
  ok((await RO(page, 'ro-zt')) === '2,5 mΩ', 'Akım basamağı 20 A olunca hedef empedans 2,5 mΩ’a iner', await RO(page, 'ro-zt'));
  const z100a = await RO(page, 'ro-z100');
  await page.locator('#seg-bank button[data-v="47u"]').click(); await page.waitForTimeout(300);
  ok((await RO(page, 'ro-z100')) !== z100a, 'Bank büyüyünce 100 MHz empedansı değişir', `${z100a} → ${await RO(page, 'ro-z100')}`);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(250);

  await app(page, () => window.__app.openLab('drc')); await page.waitForTimeout(450);
  ok((await RO(page, 'ro-viol')) === '5 / 7', 'DRC labı varsayılan 5 ihlal bulur', await RO(page, 'ro-viol'));
  // tüm düzeltmeleri uygula
  for (const k of ['r1', 'g1', 'g2', 'v1', 'v2', 'silk', 'acid']) { await page.locator(`.fix-btn[data-fix="${k}"]`).click(); await page.waitForTimeout(90); }
  await page.waitForTimeout(350);
  ok((await RO(page, 'ro-viol')) === '0 / 7' && (await RO(page, 'ro-pass')).includes('ONAYI'), 'DRC labı tüm düzeltmelerle 0 ihlal ve üretim onayı verir', `${await RO(page, 'ro-viol')} · ${await RO(page, 'ro-pass')}`);
  await setRange(page, 'r-clear', 0.20); await page.waitForTimeout(300);
  ok((await RO(page, 'ro-viol')) === '0 / 7', 'Düzeltilmiş geometri 0,20 mm sıkı kuralda da geçer', await RO(page, 'ro-viol'));
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(250);

  await app(page, () => window.__app.openLab('bringup')); await page.waitForTimeout(450);
  await page.locator('#bu-power').click(); await page.waitForTimeout(300);
  ok((await RO(page, 'ro-v5')) === '0,00 V' && /Önce/.test(await page.locator('#bu-msg').innerText()), 'Bring-up labı ölçüm yapmadan enerji vermeyi reddeder', await page.locator('#bu-msg').innerText());
  await page.locator('#bu-inspect').click(); await page.locator('#bu-measure').click(); await page.waitForTimeout(200);
  await page.locator('#bu-power').click(); await page.waitForTimeout(420);
  ok((await RO(page, 'ro-v33')) === '3,31 V' && (await RO(page, 'ro-v12')) === '1,19 V', 'Doğru sırayla enerjide 3V3 3,31 V ve 1V2 1,19 V okunur', `${await RO(page, 'ro-v33')} · ${await RO(page, 'ro-v12')}`);
  await page.locator('#bu-verify').click(); await page.waitForTimeout(350);
  ok((await RO(page, 'ro-state')).includes('DOĞRULANDI'), 'Bring-up doğrulaması tamamlanınca durum DOĞRULANDI olur', await RO(page, 'ro-state'));
  await page.locator('#t-fault').click(); await page.waitForTimeout(420);
  ok((await RO(page, 'ro-state')).includes('sınır') && /CC/.test(await RO(page, 'ro-i')), 'Kısa devrede 0,25 A akım sınırı CC moduna geçip kartı korur', `${await RO(page, 'ro-state')} · ${await RO(page, 'ro-i')}`);
  // Lab gezinme ve ilgili bölüm
  await page.locator('.lab-tab[data-lab="pdn"]').click(); await page.waitForTimeout(420);
  ok((await page.locator('.lab-tab.active').getAttribute('data-lab')) === 'pdn' && (await page.locator('#lab-top-title').innerText()).length > 3, 'Lab gezinme çubuğuyla başka laba geçilir ve başlık güncellenir');
  await page.locator('.lab-tab[data-lab="bringup"]').click(); await page.waitForTimeout(420);
  await page.locator('#lab-open-chapter').click(); await page.waitForTimeout(700);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 11 && st.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp 11. bölümü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await app(page, () => window.__app.openLab('stackup')); await page.waitForTimeout(350);
  await page.locator('#lab-close').click(); await page.waitForTimeout(280);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Kapat düğmesi laboratuvarı kapatır');

  // ---------------------------------------------------------------- 9. Bölüm sonu kartı
  console.log('\n9) Bölüm sonu kartı ve sonraki bölüm');
  await app(page, () => { const A = window.__app; A.goToChapter(0, { autoplay: false, announce: false }); A.loadScene(0, 2, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(500);
  ok(await page.locator('#end-card').evaluate((el) => el.classList.contains('show')), 'Bölüm bitince kapanış kartı açılır');
  ok((await page.locator('#end-card .end-title').innerText()).includes('Sıradaki durak'), 'Kart sıradaki bölümü duyurur');
  await page.locator('#end-card [data-end-action="next"]').click();
  await page.waitForTimeout(680);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended, playing: window.__app.state.playing }));
  ok(st.ch === 1 && st.sc === 0 && !st.ended, '"Sonraki Bölüm" düğmesi 01. bölümü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  ok(!(await page.locator('#end-card').evaluate((el) => el.classList.contains('show'))), 'Bölüm geçişinde kapanış kartı gizlenir');

  // ---------------------------------------------------------------- 10. Final kartı & devam
  console.log('\n10) Final kartı (Bölüm 12 sonu) ve yenilemede devam');
  await app(page, () => { const A = window.__app; A.loadScene(12, 3, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(500);
  const endTxt = (await page.locator('#end-card').innerText()).replace(/\s+/g, ' ');
  ok(endTxt.includes('YOLCULUK TAMAMLANDI'), 'Son bölüm sonunda "Yolculuk Tamamlandı" kartı görünür');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1, 'Final kartında yeniden başlat düğmesi var');
  await page.locator('#end-card [data-end-action="cover"]').click();
  await page.waitForTimeout(560);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');
  await app(page, () => window.__app.startJourney());
  await page.waitForTimeout(520);
  await app(page, () => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); });
  await page.waitForTimeout(220);
  await app(page, () => { window.__app.seek(7, {}); });
  await page.waitForTimeout(280);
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
  console.log('\n11) Mobil ve tablet taşma + altyazı yerleşimi');
  for (const [label, w, h] of [['Mobil dikey (390×844)', 390, 844], ['Mobil yatay (844×390)', 844, 390], ['Tablet dikey (768×1024)', 768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    await app(page, () => {
      const A = window.__app;
      A.loadScene(2, 1, { autoplay: false, announce: false });
      A.pause({ save: false, pulse: false });
      A.seek(A.state.duration * 0.55, { noSave: true });
    });
    await page.waitForTimeout(320);
    const geom = await app(page, () => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      return { overlap, capTop: cap.top, sfBottom: sf.bottom, capBottom: cap.bottom, vh: window.innerHeight, overflowX: document.documentElement.scrollWidth - window.innerWidth };
    });
    ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1 && geom.capBottom <= geom.vh + 1, `${label}: altyazı videonun üstüne binmez`, JSON.stringify(geom));
    ok(geom.overflowX <= 1, `${label}: yatay taşma yok`, `${geom.overflowX}px`);
    // kapakta taşma kontrolü
    await app(page, () => window.__app.showCover());
    await page.waitForTimeout(350);
    const cov = await app(page, () => ({ overflowX: document.documentElement.scrollWidth - window.innerWidth, title: (() => { const r = document.querySelector('#cover .cover-title').getBoundingClientRect(); return r.left >= -1 && r.right <= window.innerWidth + 1; })() }));
    ok(cov.overflowX <= 1 && cov.title, `${label}: kapak başlığı sığar, yatay taşma yok`, JSON.stringify(cov));
    await app(page, () => window.__app.startJourney());
    await page.waitForTimeout(350);
    await app(page, () => window.__app.pause({ save: false, pulse: false }));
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
