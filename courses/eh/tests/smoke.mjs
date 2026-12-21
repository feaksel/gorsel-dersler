// Uçtan uca smoke testleri — Playwright (headless Chrome/Edge)
// Derler, boş portta vite preview başlatır, iş bitince süreci kapatır.
// Çalıştırma: npm test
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
const reachable = async (url) => { try { const r = await fetch(url, { signal: AbortSignal.timeout(1500) }); return r.ok; } catch { return false; } };
const freePort = () => new Promise((resolve, reject) => {
  const srv = net.createServer(); srv.unref(); srv.on('error', reject);
  srv.listen(0, '127.0.0.1', () => { const { port } = srv.address(); srv.close(() => resolve(port)); });
});

let server = null;
let base = process.env.APP_URL || null;
async function prepareServer() {
  if (base) return;
  console.log('(vite build çalıştırılıyor…)');
  const vite = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
  const build = spawnSync(process.execPath, [vite, 'build'], { cwd: root, stdio: 'ignore' });
  if (build.status !== 0) { console.error('vite build başarısız'); process.exit(2); }
  const port = await freePort();
  const url = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [vite, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(url)); i++) await sleep(250);
  if (!(await reachable(url))) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
  base = url;
  console.log(`(dist önizlemesi: ${base})`);
}

let passed = 0, failed = 0;
const failures = [];
const ok = (cond, msg, detail = '') => {
  if (cond) { passed++; console.log(`  ✓ ${msg}`); }
  else { failed++; failures.push(msg + (detail ? ` — ${detail}` : '')); console.log(`  ✗ ${msg}${detail ? ` — ${detail}` : ''}`); }
};
const app = (page, fn, arg) => page.evaluate(fn, arg);

if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); process.exit(2); }
let browser = null;
try {
  await prepareServer();
  browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--disable-features=CalculateNativeWinOcclusion'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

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
      total: A.totalNarrationSeconds(), quiz: A.chapters.reduce((a, c) => a + c.quiz.length, 0),
      deepChars: A.chapters.reduce((a, c) => a + c.deep.length, 0), deepOk: A.chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 1500),
      coverOpen: A.state.coverOpen, scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth,
      scopeVisible: !!document.querySelector('#cover-scope') && getComputedStyle(document.querySelector('#cover-scope')).display !== 'none',
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 53, '53 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 53, 'Ses manifesti 53 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total > 2600 && meta.total < 2850, 'Toplam anlatım ~44–47 dk', `${meta.total.toFixed(1)} sn`);
  ok(meta.quiz === 26, '26 quiz sorusu var', `${meta.quiz}`);
  ok(meta.deepOk && meta.deepChars >= 60000, 'Derinleşme içeriği ≥ 60.000 karakter', `${meta.deepChars}`);
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  ok(meta.scopeVisible, 'Kapak kapsam uyarısı görünür');
  ok(meta.scrollW <= meta.innerW + 1, 'Kapakta yatay taşma yok', `${meta.scrollW}/${meta.innerW}`);
  ok(await page.evaluate(async () => { const r = await fetch('./img/history/chain-home-mast.webp'); return r.ok; }), 'Arşiv görselleri alt yoldan yüklenebilir');

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(700);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok(await page.locator('#cinema').getAttribute('aria-hidden') === 'false', 'Sinema sahnesi erişilebilir');
  await page.locator('#btn-play').click(); await page.waitForTimeout(220);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await page.keyboard.press('Space'); await page.waitForTimeout(300);
  ok((await app(page, () => window.__app.state.playing)) === true, 'Boşluk tuşu oynatmayı başlatır');
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await page.waitForTimeout(150);

  // ---------------------------------------------------------------- 3. Sahne gezinme
  console.log('\n3) Sahne gezinme (düğmeler ve klavye)');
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
  await page.keyboard.press('Shift+ArrowLeft'); await page.waitForTimeout(300);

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

  // ---------------------------------------------------------------- 5. Konsol kontrolleri & kısayollar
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
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.4, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(450);
  const cap = await app(page, () => ({ children: document.querySelectorAll('#captions .w').length, cur: document.querySelectorAll('#captions .w.cur, #captions .w.done').length, visible: !document.querySelector('#captions')?.classList.contains('off') }));
  ok(cap.children > 50 && cap.cur > 3, 'Altyazı kelimeleri dolu ve karaoke ilerliyor', `${cap.cur}/${cap.children}`);
  ok(cap.visible, 'Altyazı katmanı açık');
  await page.keyboard.press('KeyB'); await page.waitForTimeout(320);
  ok(await page.locator('#sidebar').evaluate((el) => el.classList.contains('open')), 'B kısayolu Bölümler çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(220);
  await page.keyboard.press('KeyD'); await page.waitForTimeout(420);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'D kısayolu Derinleşme çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(220);
  await page.keyboard.press('KeyL'); await page.waitForTimeout(480);
  ok(await app(page, () => document.body.classList.contains('lab-open')), 'L kısayolu laboratuvarı açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(260);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Esc laboratuvarı kapatır');

  // ---------------------------------------------------------------- 6. Ansiklopedi
  console.log('\n6) Ansiklopedi: derinleşme, test, sözlük, tarihçe');
  await app(page, () => { const A = window.__app; A.loadScene(5, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click(); await page.waitForTimeout(500);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .katex').count()) > 0, 'KaTeX formülleri derinleşme notlarında işlenir');
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir');
  ok((await page.locator('#ency-body .worked').count()) >= 3, 'Bölüm derinleşmesinde ≥3 çözümlü örnek var');
  ok((await page.locator('#ency-body .callout').count()) >= 2, 'Kapsam uyarısı ve sahadan not kutuları var');

  await page.locator('.ency-tab[data-tab="quiz"]').click(); await page.waitForTimeout(300);
  const quizInfo = await app(page, () => ({ n: document.querySelectorAll('.quiz-q').length, answers: window.__app.currentChapter().quiz.map((q) => q.answer), opts: [...document.querySelectorAll('.quiz-q')].every((q) => q.querySelectorAll('.quiz-opt').length === 4) }));
  ok(quizInfo.n === 2 && quizInfo.opts, 'Mini test 2 soru × 4 seçenek gösterir', `${quizInfo.n} soru`);
  if (await page.locator('.quiz-reset').count()) { await page.locator('.quiz-reset').click(); await page.waitForTimeout(250); }
  for (let qi = 0; qi < quizInfo.answers.length; qi++) { await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click(); await page.waitForTimeout(250); }
  const quizAfter = (await page.locator('.quiz-score').innerText().catch(() => '')).replace(/\s+/g, ' ');
  ok(/2\s*\/\s*2/.test(quizAfter), 'Doğru cevaplar sonrası skor 2 / 2', quizAfter);
  ok((await page.locator('.quiz-exp').count()) === 2, 'Her soruda açıklama görünür');
  const savedQuiz = await app(page, () => { const p = JSON.parse(localStorage.getItem('gorsel-dersler-eh-v1') || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; });
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları gorsel-dersler-eh-v1 anahtarına kaydedilir');

  await page.locator('.ency-tab[data-tab="glossary"]').click(); await page.waitForTimeout(300);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll === 150, 'Sözlük 150 terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('karistirma'); await page.waitForTimeout(250);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Türkçe karaktersiz arama (“karistirma”) sonuç bulur', `${gSearch} sonuç`);
  await page.locator('#gloss-input').fill(''); await page.waitForTimeout(200);
  await page.locator('#gloss-cats .g-chip', { hasText: 'ECCM' }).first().click(); await page.waitForTimeout(250);
  const gCat = await page.locator('#gloss-list .gloss-item').count();
  ok(gCat > 10 && gCat < gAll, 'Kategori filtresi (ECCM) listeyi daraltır', `${gCat} terim`);

  await page.locator('.ency-tab[data-tab="timeline"]').click(); await page.waitForTimeout(700);
  const tlItems = await page.locator('#ency-body .tl-item').count();
  ok(tlItems === 15, 'Tarihçe 15 durak listeler', `${tlItems} durak`);
  const tlImgs = await page.evaluate(async () => {
    const imgs = [...document.querySelectorAll('#ency-body .tl-item img')];
    await Promise.all(imgs.map((im) => im.complete ? Promise.resolve() : new Promise((r) => { im.onload = r; im.onerror = r; })));
    return { n: imgs.length, ok: imgs.filter((im) => im.naturalWidth > 0).length };
  });
  ok(tlImgs.n >= 15 && tlImgs.ok >= 15, 'Tarihçe görselleri (15 fotoğraf) yüklenir', JSON.stringify(tlImgs));
  const tlLayout = await page.evaluate(() => {
    const item = document.querySelector('#ency-body .tl-item'); if (!item) return null;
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
  await page.locator('#btn-chapters').click(); await page.waitForTimeout(350);
  ok((await page.locator('#sidebar .ch-card').count()) === 13, 'Kenar çubuğu 13 bölüm kartı gösterir');
  await page.locator('#sidebar .ch-card[data-chapter="4"]').click(); await page.waitForTimeout(550);
  const ch4 = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer, playing: window.__app.state.playing }));
  ok(ch4.ch === 4 && ch4.sc === 0 && ch4.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch4));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  ok((await app(page, () => window.__app.currentChapter().number)) === '04', 'Aktif bölüm 04 oldu');

  // ---------------------------------------------------------------- 8. 6 laboratuvar
  console.log('\n8) Altı interaktif laboratuvar');
  const labIds = ['jamming', 'drfm', 'freqhop', 'tdoa', 'chaff', 'rwr'];
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(480);
    const info = await app(page, () => {
      const ov = document.getElementById('lab-overlay'); const cv = document.getElementById('lab-canvas'); const main = document.getElementById('lab-main');
      return {
        open: document.body.classList.contains('lab-open') && ov.getAttribute('aria-hidden') === 'false',
        canvas: !!cv && cv.width > 300, controls: main ? main.querySelectorAll('input, button, select').length : 0,
        title: document.getElementById('lab-top-title')?.textContent || '', navActive: document.querySelector('.lab-tab.active')?.dataset.lab || '',
        data: cv ? cv.toDataURL('image/png').length : 0,
      };
    });
    ok(info.open && info.canvas && info.controls > 0, `Lab "${id}" açılır, canvas ve kontroller hazır`, `${info.controls} kontrol, ${info.data} bayt`);
    ok(info.navActive === id && info.title.length > 3, `Lab "${id}" gezinmede aktif ve başlık doğru`, info.title);
    const interacted = await app(page, () => {
      const main = document.getElementById('lab-main'); let n = 0;
      const range = main.querySelector('input[type="range"]');
      if (range) {
        const min = Number(range.min || 0), max = Number(range.max || 100), cur = Number(range.value);
        range.value = String(Math.abs(max - cur) > Math.abs(cur - min) ? max : min);
        range.dispatchEvent(new Event('input', { bubbles: true })); range.dispatchEvent(new Event('change', { bubbles: true })); n++;
      }
      const seg = [...main.querySelectorAll('.seg button, button.switch')].find((b) => !b.classList.contains('active') && !b.classList.contains('on') && !b.disabled && !b.classList.contains('lab-reset'));
      if (seg) { seg.click(); n++; }
      return n;
    });
    await page.waitForTimeout(300);
    ok(interacted > 0, `Lab "${id}" kontrolleri etkileşime yanıt verir`, `${interacted} etkileşim`);
    await app(page, () => window.__app.closeLab()); await page.waitForTimeout(220);
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }
  // Lab hesaplama doğrulamaları
  await app(page, () => window.__app.openLab('jamming')); await page.waitForTimeout(420);
  const js0 = await page.locator('[data-ro="ro-js"]').innerText();
  await page.evaluate(() => { const el = document.getElementById('r-pj'); el.value = '3'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(300);
  const js1 = await page.locator('[data-ro="ro-js"]').innerText();
  ok(js0 !== js1 && /\+5[0-9]/.test(js1.replace(',', '.')), 'J/S labı: karıştırıcı gücü 1 W→1 kW J/S’yi ~+20 dB artırır', `${js0} → ${js1}`);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(180);

  await app(page, () => window.__app.openLab('drfm')); await page.waitForTimeout(420);
  const dr0 = await page.locator('[data-ro="ro-sqnr"]').innerText();
  await page.evaluate(() => { const el = document.getElementById('r-bits'); el.value = '12'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(250);
  const dr1 = await page.locator('[data-ro="ro-sqnr"]').innerText();
  ok(dr0 !== dr1 && /74/.test(dr1.replace(',', '.')), 'DRFM labı: 12 bit → SQNR 74,0 dB', `${dr0} → ${dr1}`);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(180);

  await app(page, () => window.__app.openLab('freqhop')); await page.waitForTimeout(420);
  const fh0 = await page.locator('[data-ro="ro-jam"]').innerText();
  await page.evaluate(() => { const el = document.getElementById('r-hop'); el.value = '2500'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(280);
  const fh1 = await page.locator('[data-ro="ro-jam"]').innerText();
  ok(fh0 !== fh1 && /%0/.test(fh1), 'Frekans atlama labı: hop 2500/s olunca takipçi payı %0', `${fh0} → ${fh1}`);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(180);

  await app(page, () => window.__app.openLab('tdoa')); await page.waitForTimeout(450);
  const td0 = await page.locator('[data-ro="ro-ell"]').innerText();
  await page.locator('#t-fdoa').click(); await page.waitForTimeout(400);
  const td1 = await page.locator('[data-ro="ro-ell"]').innerText();
  ok(td0 !== td1, 'TDOA/FDOA labı: FDOA eklenince belirsizlik değişir', `${td0} → ${td1}`);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(180);

  await app(page, () => window.__app.openLab('chaff')); await page.waitForTimeout(420);
  const ch0 = await page.locator('[data-ro="ro-total"]').innerText();
  await page.evaluate(() => { const el = document.getElementById('r-f'); el.value = '3'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(300);
  const ch1 = await page.locator('[data-ro="ro-total"]').innerText();
  ok(ch0 !== ch1 && /35[.,]|36[.,]/.test(ch1), 'Chaff labı: 10→3 GHz toplam RCS ~+10,5 dB artar', `${ch0} → ${ch1}`);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(180);

  await app(page, () => window.__app.openLab('rwr')); await page.waitForTimeout(420);
  const rw0 = await page.locator('[data-ro="ro-count"]').innerText();
  await page.evaluate(() => { const el = document.getElementById('r-thresh'); el.value = '-28'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(300);
  const rw1 = await page.locator('[data-ro="ro-count"]').innerText();
  ok(rw0 !== rw1, 'RWR labı: algılama eşiği yükselince algılanan yayıcı sayısı azalır', `${rw0} → ${rw1}`);
  await app(page, () => window.__app.closeLab()); await page.waitForTimeout(180);

  // Lab gezinme + ilgili bölümü aç
  await app(page, () => window.__app.openLab('jamming')); await page.waitForTimeout(400);
  await page.locator('.lab-tab[data-lab="rwr"]').click(); await page.waitForTimeout(450);
  ok((await page.locator('.lab-tab.active').getAttribute('data-lab')) === 'rwr', 'Lab gezinme çubuğuyla RWR laboratuvarına geçilir');
  ok((await page.locator('#lab-top-title').innerText()).includes('RWR'), 'Lab başlığı güncellenir');
  await page.locator('#lab-open-chapter').click(); await page.waitForTimeout(750);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 9 && st.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp Bölüm 09’u açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await app(page, () => window.__app.openLab('jamming')); await page.waitForTimeout(350);
  await page.locator('#lab-close').click(); await page.waitForTimeout(250);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Kapat düğmesi laboratuvarı kapatır');

  // ---------------------------------------------------------------- 9. Bölüm sonu kartı
  console.log('\n9) Bölüm sonu kartı ve sonraki bölüm');
  await app(page, () => { const A = window.__app; A.goToChapter(0, { autoplay: false, announce: false }); A.loadScene(0, 2, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(450);
  ok(await page.locator('#end-card').evaluate((el) => el.classList.contains('show')), 'Bölüm bitince kapanış kartı açılır');
  ok((await page.locator('#end-card .end-title').innerText()).includes('Sıradaki durak'), 'Kart sıradaki bölümü duyurur');
  await page.locator('#end-card [data-end-action="next"]').click(); await page.waitForTimeout(650);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended, playing: window.__app.state.playing }));
  ok(st.ch === 1 && st.sc === 0 && !st.ended, '"Sonraki Bölüm" düğmesi 01. bölümü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  ok(!(await page.locator('#end-card').evaluate((el) => el.classList.contains('show'))), 'Bölüm geçişinde kapanış kartı gizlenir');

  // ---------------------------------------------------------------- 10. Final kartı & devam
  console.log('\n10) Final kartı (Bölüm 12 sonu) ve devam');
  await app(page, () => { const A = window.__app; A.loadScene(12, 3, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(450);
  const endTxt = (await page.locator('#end-card').innerText()).replace(/\s+/g, ' ');
  ok(endTxt.includes('YOLCULUK TAMAMLANDI'), 'Son bölüm sonunda "Yolculuk Tamamlandı" kartı görünür');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1, 'Final kartında yeniden başlat düğmesi var');
  ok(/kapsam dışıdır|eğitim ve farkındalık/i.test(endTxt), 'Final kartı kapsam sınırını hatırlatır');
  await page.locator('#end-card [data-end-action="cover"]').click(); await page.waitForTimeout(500);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');
  await app(page, () => window.__app.startJourney()); await page.waitForTimeout(500);
  await app(page, () => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); A.seek(7, {}); });
  await page.waitForTimeout(250);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.waitForTimeout(450);
  const resumed = await app(page, () => ({ visible: !document.getElementById('cover-resume')?.hidden, text: document.getElementById('cover-resume-text')?.textContent || '' }));
  ok(resumed.visible, 'Yenileme sonrası "Kaldığınız yerden devam et" görünür', resumed.text);
  if (resumed.visible) {
    await page.locator('#cover-resume').click(); await page.waitForTimeout(650);
    const r2 = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex }));
    ok(!r2.cover && r2.ch === 3 && r2.sc === 1, 'Devam et: kaldığı bölüm/sahneye döner', JSON.stringify(r2));
    await app(page, () => window.__app.pause({ save: false, pulse: false }));
  }

  // ---------------------------------------------------------------- 11. Mobil / tablet
  console.log('\n11) Mobil ve tablet: taşma ve altyazı yerleşimi');
  for (const [label, w, h] of [['Mobil dikey (390×844)', 390, 844], ['Mobil yatay (844×390)', 844, 390], ['Tablet dikey (768×1024)', 768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.evaluate(() => window.__app.showCover());
    await page.waitForTimeout(350);
    const coverOv = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, title: document.querySelector('.cover-title')?.getBoundingClientRect().right || 0 }));
    ok(coverOv.sw <= coverOv.iw + 1 && coverOv.title <= coverOv.iw + 2, `${label}: kapakta yatay taşma yok`, JSON.stringify(coverOv));
    await app(page, () => {
      const A = window.__app;
      if (A.state.coverOpen) { A.state.coverOpen = false; A.state.needResumePulse = false; document.getElementById('cover').classList.add('hidden'); document.body.classList.remove('cover-open'); document.getElementById('app').dataset.cover = 'false'; document.getElementById('cinema').setAttribute('aria-hidden', 'false'); }
      A.loadScene(2, 2, { autoplay: false, announce: false });
      A.pause({ save: false, pulse: false });
      A.seek(A.state.duration * 0.55, { noSave: true });
      A.state.forceRender = true; A.state.dirty = true;
    });
    await page.waitForTimeout(350);
    const geom = await app(page, () => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      return { overlap, capTop: cap.top, sfBottom: sf.bottom, capBottom: cap.bottom, vh: window.innerHeight, sw: document.documentElement.scrollWidth, iw: window.innerWidth };
    });
    ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1 && geom.capBottom <= geom.vh + 1, `${label}: altyazı videoya taşmaz/çakışmaz`, JSON.stringify(geom));
    ok(geom.sw <= geom.iw + 1, `${label}: sinema sahnesinde yatay taşma yok`, `${geom.sw}/${geom.iw}`);
    await page.evaluate(() => window.__app.openDrawer('sidebar')); await page.waitForTimeout(300);
    const dr = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    ok(dr.sw <= dr.iw + 1, `${label}: bölümler çekmecesinde yatay taşma yok`, `${dr.sw}/${dr.iw}`);
    await page.evaluate(() => { window.__app.closeDrawer(); window.__app.openLab('jamming'); });
    await page.waitForTimeout(450);
    const lb = await page.evaluate(() => {
      const main = document.getElementById('lab-main');
      return { sw: document.documentElement.scrollWidth, iw: window.innerWidth, lsw: main ? main.scrollWidth : 0, lcw: main ? main.clientWidth : 0 };
    });
    ok(lb.sw <= lb.iw + 1 && lb.lsw <= lb.lcw + 1, `${label}: laboratuvarda yatay taşma yok`, JSON.stringify(lb));
    await page.evaluate(() => window.__app.closeLab()); await page.waitForTimeout(200);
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
  if (browser) await browser.close().catch(() => {});
  if (server && !server.killed) { try { server.kill(); } catch { /* */ } }
}

console.log(`\n${'─'.repeat(52)}`);
console.log(`Smoke testleri: ${passed} geçti, ${failed} başarısız`);
if (failed) {
  console.log('Başarısızlar:');
  failures.forEach((f) => console.log('  - ' + f));
  process.exit(1);
}
