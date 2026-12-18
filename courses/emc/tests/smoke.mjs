// Uçtan uca smoke testleri — Playwright (headless Chrome/Edge)
// Çalıştırma: npm test   (dist/ yoksa önce `npm run build`)
// Boş port bulunur, vite preview başlatılır, iş bitince süreç kapatılır.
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
  srv.listen(0, '127.0.0.1', () => { const { port } = srv.address(); srv.close(() => resolve(port)); });
});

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
  let up = false;
  for (let i = 0; i < 80 && !(await reachable(url)); i++) await sleep(250);
  up = await reachable(url);
  if (!up) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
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
  await page.waitForTimeout(300);

  // ---------------------------------------------------------------- 1. Veri & kapak
  console.log('\n1) Veri bütünlüğü ve kapak');
  const meta = await app(page, () => {
    const A = window.__app;
    const scenes = A.chapters.flatMap((c) => c.scenes);
    const manifestScenes = Object.keys(A.manifest.scenes || {}).filter((k) => /^ch\d+-s\d+$/.test(k));
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: manifestScenes.length,
      total: A.totalNarrationSeconds(), quiz: A.chapters.reduce((a, c) => a + c.quiz.length, 0),
      quizOk: A.chapters.every((c) => Array.isArray(c.quiz) && c.quiz.length === 2),
      deepOk: A.chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 3000),
      deepTotal: A.chapters.reduce((a, c) => a + c.deep.length, 0),
      coverOpen: A.state.coverOpen,
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 55, '55 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 55, 'Ses manifesti 55 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total > 2400 && meta.total < 3300, 'Toplam anlatım 40–55 dk', `${meta.total.toFixed(1)} sn`);
  ok(meta.quiz === 26 && meta.quizOk, 'Her bölümde 2 quiz sorusu (26)', `${meta.quiz}`);
  ok(meta.deepOk && meta.deepTotal >= 62000, 'Her bölümde derinleşme, toplam ≥ 62 bin karakter', `${meta.deepTotal}`);
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  const coverText = (await page.locator('#cover').innerText()).replace(/\s+/g, ' ');
  ok(coverText.includes("SIFIRDAN") && coverText.includes("EMC'YE"), 'Kapak başlığı EMC kimliğinde');

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(600);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing, title: window.__app.currentScene().title }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok(await page.locator('#cinema').getAttribute('aria-hidden') === 'false', 'Sinema sahnesi erişilebilir');
  await page.locator('#btn-play').click();
  await page.waitForTimeout(200);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await page.keyboard.press('Space');
  await page.waitForTimeout(250);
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
  await page.keyboard.press('Shift+ArrowLeft');
  await page.waitForTimeout(300);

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
  await page.waitForTimeout(300);

  // ---------------------------------------------------------------- 5. Konsol & kısayollar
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
  // altyazı doluluğu
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.45, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(450);
  const cap = await app(page, () => ({
    words: document.querySelectorAll('#captions .w').length,
    chunks: document.querySelectorAll('#captions .chunk').length,
    activeChunks: document.querySelectorAll('#captions .chunk.active').length,
    curWords: document.querySelectorAll('#captions .w.cur').length,
    doneWords: document.querySelectorAll('#captions .w.done').length,
    text: (document.querySelector('#captions')?.textContent || '').trim().slice(0, 50),
    visible: !document.querySelector('#captions')?.classList.contains('off'),
  }));
  ok(cap.words > 30 && cap.chunks > 2, 'Altyazı kelimeleri ve parçaları sahne metniyle dolu', `${cap.words} kelime, ${cap.text}`);
  ok(cap.visible && cap.activeChunks === 1, 'Altyazı katmanı açık ve aktif parça vurgulu');
  ok(cap.doneWords > 3 && cap.curWords >= 1, 'Karaoke altyazı: geçmiş kelimeler done, aktif kelime cur', `${cap.doneWords} done, ${cap.curWords} cur`);
  // çekmece & lab kısayolları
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
  console.log('\n6) Ansiklopedi çekmecesi: derinleşme, test, sözlük, tarihçe, kurallar');
  await app(page, () => { const A = window.__app; A.loadScene(5, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click();
  await page.waitForTimeout(500);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .katex').count()) > 0, 'KaTeX formülleri derinleşme notlarında işlenir');
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir');
  ok((await page.locator('#ency-body .worked').count()) >= 3, 'Derinleşmede en az 3 çözümlü örnek görünür');
  ok((await page.locator('#ency-body .callout').count()) >= 2, 'Derinleşmede hata ve saha notu kutuları var');
  await page.locator('.ency-tab[data-tab="quiz"]').click();
  await page.waitForTimeout(300);
  const quizInfo = await app(page, () => { const ch = window.__app.currentChapter(); return { n: document.querySelectorAll('.quiz-q').length, answers: ch.quiz.map((q) => q.answer) }; });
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
  const savedQuiz = await app(page, () => { const p = JSON.parse(localStorage.getItem('gorsel-dersler-emc-v1') || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; });
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları localStorage’a kaydedilir (gorsel-dersler-emc-v1)');

  await page.locator('.ency-tab[data-tab="glossary"]').click();
  await page.waitForTimeout(300);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 150, 'Sözlük 150+ terim listeler', `${gAll} terim`);
  ok((await page.locator('#gloss-list .gloss-cat').count()) > 50, 'Sözlükte kategori etiketleri görünür');
  await page.locator('#gloss-input').fill('Faraday');
  await page.waitForTimeout(250);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması listeyi daraltır', `Faraday → ${gSearch} sonuç`);
  await page.locator('#gloss-input').fill('');

  await page.locator('.ency-tab[data-tab="timeline"]').click();
  await page.waitForTimeout(600);
  const tlItems = await page.locator('#ency-body .tl-item').count();
  ok(tlItems === 16, 'Tarihçe zaman tüneli 16 durağı listeler', `${tlItems} durak`);
  ok((await page.locator('#ency-body .tl-item img').count()) >= 14, 'Tarihçe gerçek fotoğrafları yüklenir');
  const tlLoaded = await page.evaluate(() => [...document.querySelectorAll('#ency-body .tl-item img')].every((im) => im.complete && im.naturalWidth > 0));
  ok(tlLoaded, 'Tarihçedeki tüm fotoğraflar başarıyla çözüldü');
  const tlLayout = await page.evaluate(() => {
    const item = document.querySelector('#ency-body .tl-item');
    if (!item) return null;
    const fig = item.querySelector('.tl-figure').getBoundingClientRect();
    const txt = item.querySelector(':scope > div:last-child').getBoundingClientRect();
    const body = document.getElementById('ency-body').getBoundingClientRect();
    return { overlap: fig.right - txt.left, inside: txt.right <= body.right + 1 && fig.left >= body.left - 1 };
  });
  ok(tlLayout && tlLayout.overlap <= 0 && tlLayout.inside, 'Tarihçe görseli metin sütununa taşmaz', JSON.stringify(tlLayout));

  await page.locator('.ency-tab[data-tab="rules"]').click();
  await page.waitForTimeout(350);
  ok((await page.locator('#ency-body .rule-card').count()) === 20, 'Kurallar sekmesi 20 tasarım kuralı gösterir');
  ok((await page.locator('#ency-body .check-card').count()) === 2, 'Kurallar sekmesi 2 kontrol listesi gösterir');
  ok((await page.locator('#ency-body .check-card li').count()) >= 16, 'Kontrol listelerinde en az 16 madde var');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  ok(!(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open'))), 'Escape çekmeceyi kapatır');

  // ---------------------------------------------------------------- 7. Bölümler çekmecesi
  console.log('\n7) Bölümler çekmecesi (13 bölüm)');
  await page.locator('#btn-chapters').click();
  await page.waitForTimeout(350);
  ok((await page.locator('#sidebar .ch-card').count()) === 13, 'Kenar çubuğu 13 bölüm kartı gösterir');
  await page.locator('#sidebar .ch-card[data-chapter="4"]').click();
  await page.waitForTimeout(550);
  const ch4 = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer, playing: window.__app.state.playing }));
  ok(ch4.ch === 4 && ch4.sc === 0 && ch4.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch4));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  st = await app(page, () => ({ number: window.__app.currentChapter().number, scene: window.__app.currentScene().title }));
  ok(st.number === '04', 'Aktif bölüm 04 oldu', st.number);

  // ---------------------------------------------------------------- 8. 6 laboratuvar
  console.log('\n8) Altı interaktif laboratuvar');
  const labIds = ['modes', 'filter', 'shielding', 'looparea', 'standards', 'esd'];
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(480);
    const info = await app(page, () => {
      const ov = document.getElementById('lab-overlay');
      const cv = document.getElementById('lab-canvas');
      const main = document.getElementById('lab-main');
      return {
        open: document.body.classList.contains('lab-open') && ov.getAttribute('aria-hidden') === 'false',
        canvas: !!cv && cv.width > 300, controls: main ? main.querySelectorAll('input, button, select').length : 0,
        title: document.getElementById('lab-top-title')?.textContent || '',
        navActive: document.querySelector('.lab-tab.active')?.dataset.lab || '',
        readouts: main ? main.querySelectorAll('[data-ro]').length : 0,
        data: cv ? cv.toDataURL('image/png').length : 0,
      };
    });
    ok(info.open && info.canvas && info.controls > 0 && info.readouts >= 5, `Lab "${id}" açılır, canvas, kontroller ve okumalar hazır`, `${info.controls} kontrol, ${info.readouts} okuma, ${info.data} bayt PNG`);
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
      const seg = [...main.querySelectorAll('button')].find((b) => !b.classList.contains('active') && !b.disabled && !b.classList.contains('lab-reset') && b.closest('.seg'));
      if (seg) { seg.click(); n++; }
      return n;
    });
    await page.waitForTimeout(350);
    ok(interacted > 0, `Lab "${id}" kontrolleri etkileşime yanıt verir`, `${interacted} etkileşim`);
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(220);
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }

  // Lab'a özgü sayısal kontroller
  await app(page, () => window.__app.openLab('modes'));
  await page.waitForTimeout(400);
  const modesBefore = await app(page, () => document.querySelector('[data-ro="ro-icm"]')?.textContent || '');
  await page.locator('#s-preset button[data-v="dm"]').click();
  await page.waitForTimeout(350);
  const modesAfter = await app(page, () => ({ icm: document.querySelector('[data-ro="ro-icm"]')?.textContent || '', idm: document.querySelector('[data-ro="ro-idm"]')?.textContent || '' }));
  ok(modesBefore.length > 2 && modesAfter.icm !== modesBefore && /µA|0,00/.test(modesAfter.icm), 'Mod labı: diferansiyele geçince ortak mod akımı sıfıra düşer', `${modesBefore} → ${modesAfter.icm}`);
  ok(/mA/.test(modesAfter.idm), 'Mod labı: diferansiyel mod akımı mA cinsinden hesaplanır', modesAfter.idm);
  await app(page, () => window.__app.closeLab());

  await app(page, () => window.__app.openLab('filter'));
  await page.waitForTimeout(400);
  const filtBead = await app(page, () => document.querySelector('[data-ro="ro-il"]')?.textContent || '');
  await page.locator('#s-ftype button[data-v="cmchoke"]').click();
  await page.waitForTimeout(300);
  await page.locator('#s-mode button[data-v="dm"]').click();
  await page.waitForTimeout(350);
  const filtCm = await app(page, () => ({ il: document.querySelector('[data-ro="ro-il"]')?.textContent || '', compat: document.querySelector('[data-ro="ro-compat"]')?.textContent || '' }));
  ok(/dB/.test(filtBead) && filtCm.il !== filtBead, 'Filtre labı: filtre türü değişince ekleme kaybı güncellenir', `${filtBead} → ${filtCm.il}`);
  ok(filtCm.compat === 'Uyarı', 'Filtre labı: DM gürültüde CM şok için mod uyuşmazlığı uyarısı verir', filtCm.compat);
  await app(page, () => window.__app.closeLab());

  await app(page, () => window.__app.openLab('shielding'));
  await page.waitForTimeout(400);
  await page.evaluate(() => { const el = document.getElementById('r-d'); el.value = '150'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.evaluate(() => { const el = document.getElementById('r-freq'); el.value = '79'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(400);
  const shRes = await app(page, () => ({ se: document.querySelector('[data-ro="ro-se"]')?.textContent || '', ap: document.querySelector('[data-ro="ro-ap"]')?.textContent || '', res: document.querySelector('[data-ro="ro-res"]')?.textContent || '' }));
  const seNum = parseFloat((shRes.se.match(/([\d,]+)/) || ['0', '99'])[1].replace(',', '.'));
  ok(seNum < 5 && seNum >= 0, 'Ekranlama labı: 15 cm yarık 1 GHz’de rezonansa yaklaşır, SE çöker', JSON.stringify(shRes));
  ok(/MHz|GHz/.test(shRes.res), 'Ekranlama labı: açıklık rezonans frekansı hesaplanır', shRes.res);
  await app(page, () => window.__app.closeLab());

  await app(page, () => window.__app.openLab('looparea'));
  await page.waitForTimeout(400);
  const loop50 = await app(page, () => document.querySelector('[data-ro="ro-v"]')?.textContent || '');
  await page.evaluate(() => { const el = document.getElementById('r-d'); el.value = '10'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(350);
  const loop10 = await app(page, () => ({ v: document.querySelector('[data-ro="ro-v"]')?.textContent || '', g: document.querySelector('[data-ro="ro-gain"]')?.textContent || '' }));
  ok(loop10.v !== loop50 && /mV|µV/.test(loop10.v), 'Döngü alanı labı: ayrım değişince endüklenen gürültü değişir', `${loop50} → ${loop10.v}`);
  ok(/dB/.test(loop10.g), 'Döngü alanı labı: referansa göre kazanç dB cinsinden verilir', loop10.g);
  await app(page, () => window.__app.closeLab());

  await app(page, () => window.__app.openLab('standards'));
  await page.waitForTimeout(400);
  const stdCivil = await app(page, () => ({ mil: document.querySelector('[data-ro="ro-mil"]')?.textContent || '', do21: document.querySelector('[data-ro="ro-do21"]')?.textContent || '' }));
  ok(stdCivil.mil === 'Uygulanmaz' && /Kategori/.test(stdCivil.do21), 'Standart labı: ticari uçakta MIL-STD uygulanmaz, DO-160G kategorisi gösterilir', JSON.stringify(stdCivil));
  await page.locator('#s-plat button[data-v="askeri-ucak"]').click();
  await page.waitForTimeout(350);
  const stdMil = await app(page, () => ({ mil: document.querySelector('[data-ro="ro-mil"]')?.textContent || '', s: document.querySelector('[data-ro="ro-mils"]')?.textContent || '' }));
  ok(/8\s*\/\s*19/.test(stdMil.mil), 'Standart labı: askeri uçakta MIL-STD-461G 8 zorunlu test gösterir', stdMil.mil);
  await app(page, () => window.__app.closeLab());

  await app(page, () => window.__app.openLab('esd'));
  await page.waitForTimeout(400);
  const esd0 = await app(page, () => ({ vic: document.querySelector('[data-ro="ro-vic"]')?.textContent || '', st: document.querySelector('[data-ro="ro-status"]')?.textContent || '' }));
  await page.locator('#s-type button[data-v="surge"]').click();
  await page.waitForTimeout(400);
  const esdSurge = await app(page, () => ({ e: document.querySelector('[data-ro="ro-esrc"]')?.textContent || '', vic: document.querySelector('[data-ro="ro-vic"]')?.textContent || '' }));
  ok(/V/.test(esd0.vic) && esd0.st.length > 3, 'ESD labı: kalan gerilim ve koruma durumu hesaplanır', JSON.stringify(esd0));
  ok(/\bJ\b/.test(esdSurge.e), 'ESD labı: surge seçilince enerji joule cinsinden gösterilir', esdSurge.e);
  await app(page, () => window.__app.closeLab());

  // Lab gezinme, ilgili bölüm, kapatma
  await app(page, () => window.__app.openLab('modes'));
  await page.waitForTimeout(400);
  await page.locator('.lab-tab[data-lab="filter"]').click();
  await page.waitForTimeout(450);
  ok((await page.locator('.lab-tab.active').getAttribute('data-lab')) === 'filter', 'Lab gezinme çubuğuyla Filtre laboratuvarına geçilir');
  ok((await page.locator('#lab-top-title').innerText()).length > 3, 'Lab başlığı güncellenir');
  await page.locator('#lab-open-chapter').click();
  await page.waitForTimeout(650);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 5 && st.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp ilgili bölümü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await app(page, () => window.__app.openLab('modes'));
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
  ok(!(await page.locator('#end-card').evaluate((el) => el.classList.contains('show'))), 'Bölüm geçişinde kapanış kartı gizlenir');

  // ---------------------------------------------------------------- 10. Final kartı & devam
  console.log('\n10) Final kartı (Bölüm 12 sonu) ve kaldığın yerden devam');
  await app(page, () => { const A = window.__app; A.loadScene(12, 3, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(450);
  const endTxt = (await page.locator('#end-card').innerText()).replace(/\s+/g, ' ');
  ok(endTxt.includes('YOLCULUK TAMAMLANDI'), 'Son bölüm sonunda "Yolculuk Tamamlandı" kartı görünür');
  ok(endTxt.includes("Sıfırdan EMC'ye"), 'Final kartı EMC başlığını taşır');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1, 'Final kartında yeniden başlat düğmesi var');
  await page.locator('#end-card [data-end-action="cover"]').click();
  await page.waitForTimeout(500);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');
  await app(page, () => { window.__app.startJourney(); });
  await page.waitForTimeout(500);
  await app(page, () => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); A.seek(7, {}); });
  await page.waitForTimeout(350);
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
  } else ok(false, 'Devam et düğmesi görünmedi');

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
    await page.waitForTimeout(300);
    const geom = await app(page, () => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      const docW = document.documentElement.scrollWidth;
      const con = document.getElementById('console').getBoundingClientRect();
      return { overlap, capTop: cap.top, sfBottom: sf.bottom, capBottom: cap.bottom, vh: window.innerHeight, docW, iw: window.innerWidth, conTop: con.top, conW: con.width, conLeft: con.left };
    });
    ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1 && geom.capBottom <= geom.vh + 1, `${label}: altyazı videonun üstüne binmez`, JSON.stringify(geom));
    ok(geom.docW <= geom.iw + 1, `${label}: yatay taşma yok`, `${geom.docW} > ${geom.iw}`);
    ok(geom.conLeft >= -1 && geom.conLeft + geom.conW <= w + 1, `${label}: kontrol çubuğu görünüm içinde`, `${geom.conLeft} + ${geom.conW}`);
  }
  // mobilde çekmeceler ve kural sekmesi taşmıyor
  await page.setViewportSize({ width: 390, height: 844 });
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.openDrawer('ency', 'rules'); });
  await page.waitForTimeout(400);
  const mobRules = await app(page, () => {
    const body = document.getElementById('ency-body');
    const cards = [...document.querySelectorAll('#ency-body .rule-card')];
    return { open: document.getElementById('encyclopedia').classList.contains('open'), n: cards.length, overflow: body.scrollWidth - body.clientWidth, inside: cards.every((c) => c.getBoundingClientRect().right <= body.getBoundingClientRect().right + 1) };
  });
  ok(mobRules.open && mobRules.n === 20 && mobRules.overflow <= 1 && mobRules.inside, 'Mobil (390×844): Kurallar sekmesi taşmadan açılır', JSON.stringify(mobRules));
  await app(page, () => window.__app.closeDrawer());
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
