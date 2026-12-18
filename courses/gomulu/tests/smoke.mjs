// Uçtan uca smoke testleri — Playwright (headless Chrome/Edge)
// Boş port bulur, dist önizlemesini kendisi başlatır ve test sonunda kapatır.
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
    s.unref();
    s.on('error', reject);
    s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => resolve(port)); });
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
  if (!(await reachable(url))) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
  base = url;
  console.log(`(dist önizlemesi üzerinden test: ${base}, boş port ${port})`);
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
    const manifestScenes = Object.keys(A.manifest.scenes || {}).filter((k) => /^ch\d+-s\d+$/.test(k));
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: manifestScenes.length,
      total: A.totalNarrationSeconds(), labChapters: A.chapters.filter((c) => c.lab).length,
      quizTotal: A.chapters.reduce((a, c) => a + c.quiz.length, 0),
      quizOk: A.chapters.every((c) => Array.isArray(c.quiz) && c.quiz.length === 2),
      deepOk: A.chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 4500),
      foy: (A.foySections || []).length,
      coverOpen: A.state.coverOpen,
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 55, '55 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 55, 'Ses manifesti 55 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total > 2550 && meta.total < 3150, 'Toplam anlatım ~45–47 dk', `${meta.total.toFixed(1)} sn`);
  ok(meta.quizOk && meta.quizTotal === 26, 'Her bölümde 2 quiz sorusu (toplam 26)', `${meta.quizTotal} soru`);
  ok(meta.deepOk, 'Her bölümde KaTeX derinleşme içeriği var');
  ok(meta.labChapters === 6, 'Altı bölüm bir laboratuvara bağlı', `${meta.labChapters}`);
  ok(meta.foy >= 6, 'Register & Komut Föyü bölümleri yüklü', `${meta.foy} bölüm`);
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  ok((await page.locator('#cover .cover-title').innerText()).replace(/\s+/g, ' ').includes('GÖMÜLÜYE'), 'Kapak başlığı “SIFIRDAN GÖMÜLÜYE”');

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(650);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing, title: window.__app.currentScene().title }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok(await page.locator('#cinema').getAttribute('aria-hidden') === 'false', 'Sinema sahnesi erişilebilir');
  ok(st.title === 'Enerji Verildiği An', 'İlk sahne başlığı doğru', st.title);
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
  await page.waitForTimeout(400);
  const cap = await app(page, () => ({ children: document.querySelectorAll('#captions .w').length, cur: document.querySelectorAll('#captions .w.cur').length, done: document.querySelectorAll('#captions .w.done').length, text: (document.querySelector('#captions')?.textContent || '').trim().slice(0, 50), visible: !document.querySelector('#captions')?.classList.contains('off') }));
  ok(cap.children > 10 && cap.text.length > 0, 'Altyazı kelimeleri sahne metniyle dolu', cap.text);
  ok(cap.cur + cap.done > 0 && cap.done > 2, 'Sahne ortasında karaoke kelime vurgusu ilerlemiş', JSON.stringify({ cur: cap.cur, done: cap.done }));
  ok(cap.visible, 'Altyazı katmanı açık');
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
  console.log('\n6) Ansiklopedi çekmecesi: derinleşme, test, sözlük, tarihçe, föy');
  await app(page, () => { const A = window.__app; A.loadScene(5, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click();
  await page.waitForTimeout(500);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .katex').count()) > 0, 'KaTeX formülleri derinleşme notlarında işlenir');
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir');
  ok((await page.locator('#ency-body .worked').count()) >= 3, 'Derinleşmede en az 3 çözümlü örnek görünür');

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
  const savedQuiz = await app(page, () => { const p = JSON.parse(localStorage.getItem('gorsel-dersler-gomulu-v1') || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; });
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları localStorage’a kaydedilir (gorsel-dersler-gomulu-v1)');

  await page.locator('.ency-tab[data-tab="glossary"]').click();
  await page.waitForTimeout(300);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 150, 'Sözlük 150+ terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('Cortex');
  await page.waitForTimeout(250);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması listeyi daraltır', `Cortex → ${gSearch} sonuç`);
  await page.locator('#gloss-input').fill('ivmeolcer');
  await page.waitForTimeout(200);
  ok((await page.locator('#gloss-list .gloss-item').count()) > 0, 'Sözlük araması Türkçe karakterden bağımsız çalışır (ivmeolcer)');
  await page.locator('#gloss-input').fill('');
  await page.waitForTimeout(200);

  await page.locator('.ency-tab[data-tab="timeline"]').click();
  await page.waitForTimeout(500);
  const tlItems = await page.locator('#ency-body .tl-item').count();
  ok(tlItems === 16, 'Tarihçe zaman tüneli 16 durağı listeler', `${tlItems} durak`);
  ok((await page.locator('#ency-body .tl-item img').count()) >= 14, 'Tarihçe görselleri yüklenir (≥14 fotoğraf)');
  const tlLayout = await page.evaluate(() => {
    const item = document.querySelector('#ency-body .tl-item');
    if (!item) return null;
    const fig = item.querySelector('.tl-figure').getBoundingClientRect();
    const txt = item.querySelector(':scope > div:last-child').getBoundingClientRect();
    const body = document.getElementById('ency-body').getBoundingClientRect();
    return { overlap: fig.right - txt.left, inside: txt.right <= body.right + 1 && fig.left >= body.left - 1 };
  });
  ok(tlLayout && tlLayout.overlap <= 0 && tlLayout.inside, 'Tarihçe görseli metin sütununa taşmaz', JSON.stringify(tlLayout));

  await page.locator('.ency-tab[data-tab="foy"]').click();
  await page.waitForTimeout(350);
  const foyText = await page.locator('#ency-body').innerText();
  ok((await page.locator('#ency-body .foy-sec').count()) >= 6, 'Register & Komut Föyü sekmesi bölümleri gösterir');
  ok(/RCC_AHB1ENR/.test(foyText) && /GPIOA_BSRR/.test(foyText) && /SCB_VTOR/.test(foyText), 'Föy gerçek STM32F446 register adlarını içerir');
  ok(/LDR r0/.test(foyText) && /CPSID i/.test(foyText), 'Föy Thumb-2 komut özetini içerir');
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
  const labIds = ['gpio', 'nvic', 'timer', 'proto', 'rtos', 'ringcrc'];
  const labTitles = { gpio: 'Kayıt Seviyesi GPIO & Blink', nvic: 'Kesme Önceliği & NVIC', timer: 'Zamanlayıcı & PWM Motor', proto: 'UART/SPI/I²C Protokol Çözücü', rtos: 'RTOS Görev Zamanlayıcı', ringcrc: 'Ring Buffer & CRC' };
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(500);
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
    ok(info.navActive === id && info.title === labTitles[id], `Lab "${id}" gezinmede aktif ve başlık doğru`, info.title);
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
      const seg = [...main.querySelectorAll('button')].find((b) => !b.classList.contains('active') && !b.disabled && !b.classList.contains('lab-reset') && !b.classList.contains('on'));
      if (seg) { seg.click(); n++; }
      return n;
    });
    await page.waitForTimeout(350);
    ok(interacted > 0, `Lab "${id}" kontrolleri etkileşime yanıt verir`, `${interacted} etkileşim`);
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(250);
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }
  // GPIO lab: saat kapısı, MODER, BSRR → LED
  await app(page, () => window.__app.openLab('gpio'));
  await page.waitForTimeout(400);
  await page.locator('#grid-rcc [data-bit="rcc0"]').click();
  await page.locator('#seg-moder [data-v="1"]').click();
  await page.locator('#sw-auto').click(); // otomatik blink kapalı → manuel kontrol
  await page.locator('#btn-set').click();
  await page.waitForTimeout(250);
  const gpioRO = await app(page, () => ({ led: document.querySelector('[data-ro="ro-led"]')?.textContent, pin: document.querySelector('[data-ro="ro-pin"]')?.textContent, clk: document.querySelector('[data-ro="ro-clk"]')?.textContent }));
  ok(/YANIYOR/.test(gpioRO.led) && /3,3 V/.test(gpioRO.pin) && /AÇIK/.test(gpioRO.clk), 'GPIO labı: GPIOAEN + MODER=01 + BSRR SET → PA5 3,3 V ve LED yanıyor', JSON.stringify(gpioRO));
  await page.locator('#btn-reset').click();
  await page.waitForTimeout(200);
  ok(/SÖNÜK/.test(await page.locator('[data-ro="ro-led"]').innerText()), 'GPIO labı: BSRR RESET → LED söner');
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);
  // NVIC lab: burst → preemption
  await app(page, () => window.__app.openLab('nvic'));
  await page.waitForTimeout(400);
  await page.locator('#btn-burst').click();
  await page.waitForTimeout(1300);
  const nvicRO = await app(page, () => ({ pre: document.querySelector('[data-ro="ro-pre"]')?.textContent, lat: document.querySelector('[data-ro="ro-lat"]')?.textContent, split: document.querySelector('[data-ro="ro-split"]')?.textContent }));
  ok(parseInt(nvicRO.pre, 10) >= 1, 'NVIC labı: B→A→C dizisinde preemption gerçekleşir', JSON.stringify(nvicRO));
  ok(/µs/.test(nvicRO.lat) && /EXTI0: 1\/0/.test(nvicRO.split), 'NVIC labı: gecikme ölçülür ve öncelik bölünmesi doğru (PRIGROUP=5, 4→1/0)', JSON.stringify(nvicRO));
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);
  // Timer lab: varsayılan 20 kHz / %30, PSC değişimi
  await app(page, () => window.__app.openLab('timer'));
  await page.waitForTimeout(500);
  const t1 = await app(page, () => ({ f: document.querySelector('[data-ro="ro-freq"]')?.textContent, d: document.querySelector('[data-ro="ro-duty"]')?.textContent, v: document.querySelector('[data-ro="ro-vavg"]')?.textContent }));
  ok(/20,00 kHz/.test(t1.f) && /%30,00/.test(t1.d) && /7,20 V/.test(t1.v), 'Timer labı: PSC=8, ARR=999, CCR=300 → 20 kHz, %30, 7,20 V', JSON.stringify(t1));
  await page.evaluate(() => { const el = document.getElementById('r-psc'); el.value = '3'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(300);
  const t2 = await page.locator('[data-ro="ro-freq"]').innerText();
  ok(t2 !== t1.f && /kHz/.test(t2), 'Timer labı: PSC değişince PWM frekansı güncellenir', `${t1.f} → ${t2}`);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);
  // Proto lab: SPI kip/hata, I²C adres/NACK
  await app(page, () => window.__app.openLab('proto'));
  await page.waitForTimeout(450);
  await page.locator('#seg-proto [data-v="spi"]').click();
  await page.waitForTimeout(350);
  ok(/0x3C/.test(await page.locator('[data-ro="ro-bytes"]').innerText()), 'Protokol labı: SPI TX 0xA5 → RX 0x3C');
  await page.locator('#sw-spierr').click();
  await page.waitForTimeout(300);
  ok(/UYUŞMAZLIĞI/.test(await page.locator('[data-ro="ro-status"]').innerText()), 'Protokol labı: SPI köle kipi uyuşmazlığı hata olarak raporlanır');
  await page.locator('#seg-proto [data-v="i2c"]').click();
  await page.waitForTimeout(350);
  ok(/0x68/.test(await page.locator('[data-ro="ro-bytes"]').innerText()), 'Protokol labı: I²C WHO_AM_I (0x75) → 0x68');
  await page.locator('#seg-i2c-addr [data-v="105"]').click();
  await page.waitForTimeout(350);
  ok(/NACK/.test(await page.locator('[data-ro="ro-status"]').innerText()), 'Protokol labı: yanlış adres 0x69 → NACK');
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);
  // RTOS lab: priority inheritance kapat → bekleme artar / inversion
  await app(page, () => window.__app.openLab('rtos'));
  await page.waitForTimeout(700);
  const rBefore = await page.locator('[data-ro="ro-wait"]').innerText();
  const uText = await page.locator('[data-ro="ro-util"]').innerText();
  await page.locator('#seg-inherit [data-v="off"]').click();
  await page.waitForTimeout(1700);
  const rAfter = await page.locator('[data-ro="ro-wait"]').innerText();
  const parseMax = (s) => parseFloat(String(s).split('/')[1].trim().replace(',', '.'));
  ok(/%68/.test(uText), 'RTOS labı: işlemci kullanımı %68 (0,08 + 0,30 + 0,30)', uText);
  ok(parseMax(rAfter) > parseMax(rBefore) && parseMax(rAfter) > 2.8, 'RTOS labı: öncelik devri kapatılınca H bekleme süresi artar (inversion)', `${rBefore} → ${rAfter}`);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);
  // Ring & CRC lab
  await app(page, () => window.__app.openLab('ringcrc'));
  await page.waitForTimeout(500);
  const c1 = await app(page, () => ({ c8: document.querySelector('[data-ro="ro-crc8"]')?.textContent, c16: document.querySelector('[data-ro="ro-crc16"]')?.textContent, c32: document.querySelector('[data-ro="ro-crc32"]')?.textContent, st: document.querySelector('[data-ro="ro-status"]')?.textContent }));
  ok(c1.c8 === '0xF4' && c1.c16 === '0x29B1' && c1.c32 === '0xCBF43926' && /GEÇERLİ/.test(c1.st), 'Ring & CRC labı: “123456789” → 0xF4 / 0x29B1 / 0xCBF43926 ve GEÇERLİ', JSON.stringify(c1));
  await page.locator('#sw-corrupt').click();
  await page.waitForTimeout(350);
  ok(/RED/.test(await page.locator('[data-ro="ro-status"]').innerText()), 'Ring & CRC labı: 1 bit bozulunca paket RED');
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);
  // Lab gezinme + ilgili bölümü aç
  await app(page, () => window.__app.openLab('gpio'));
  await page.waitForTimeout(400);
  await page.locator('.lab-tab[data-lab="ringcrc"]').click();
  await page.waitForTimeout(450);
  ok((await page.locator('.lab-tab.active').getAttribute('data-lab')) === 'ringcrc', 'Lab gezinme çubuğuyla Ring Buffer & CRC laboratuvarına geçilir');
  ok((await page.locator('#lab-top-title').innerText()) === 'Ring Buffer & CRC', 'Lab başlığı güncellenir');
  await page.locator('#lab-open-chapter').click();
  await page.waitForTimeout(700);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 8 && st.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp Bölüm 08’i açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await app(page, () => window.__app.openLab('gpio'));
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

  // ---------------------------------------------------------------- 11. Mobil ve tablet yerleşimi
  console.log('\n11) Mobil ve tablet yerleşimi');
  for (const [label, w, h] of [['Mobil dikey (390×844)', 390, 844], ['Mobil yatay (844×390)', 844, 390], ['Tablet dikey (768×1024)', 768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    await app(page, () => {
      const A = window.__app;
      A.loadScene(2, 1, { autoplay: false, announce: false });
      A.pause({ save: false, pulse: false });
      A.seek(A.state.duration * 0.55, { noSave: true });
    });
    await page.waitForTimeout(280);
    const geom = await app(page, () => {
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      const overlap = Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top));
      return { overlap, capTop: cap.top, sfBottom: sf.bottom, capBottom: cap.bottom, vh: window.innerHeight, overflowX: document.documentElement.scrollWidth - window.innerWidth };
    });
    ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1 && geom.capBottom <= geom.vh + 1, `${label}: altyazı videonun üstüne binmez`, JSON.stringify(geom));
    ok(geom.overflowX <= 1, `${label}: sinema yatay taşma yok`, `taşma ${geom.overflowX}px`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await app(page, () => window.__app.showCover());
  await page.waitForTimeout(350);
  const coverMob = await page.evaluate(() => ({ ox: document.documentElement.scrollWidth - window.innerWidth, titleVisible: !!document.querySelector('#cover .cover-title')?.offsetParent }));
  ok(coverMob.ox <= 1 && coverMob.titleVisible, 'Mobil (390×844): kapak taşmıyor ve başlık görünür', JSON.stringify(coverMob));
  await app(page, () => window.__app.startJourney());
  await page.waitForTimeout(350);
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  const drawersMob = await app(page, () => {
    const A = window.__app; A.openDrawer('sidebar');
    const open = document.getElementById('sidebar').classList.contains('open');
    const sb = document.getElementById('sidebar').getBoundingClientRect();
    A.closeDrawer();
    A.openLab('gpio');
    const lab = document.getElementById('lab-main').getBoundingClientRect();
    const ovx = document.documentElement.scrollWidth - window.innerWidth;
    A.closeLab();
    return { open, sbW: sb.width, labW: lab.width, ovx };
  });
  ok(drawersMob.open && drawersMob.sbW <= 391 && drawersMob.ovx <= 1, 'Mobil: Bölümler çekmecesi ve laboratuvar ekrana sığar', JSON.stringify(drawersMob));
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
