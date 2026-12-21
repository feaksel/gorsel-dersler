// Uçtan uca Playwright smoke testleri (boş portta vite preview ile çalışır; sabit port kullanmaz)
// Çalıştırma: npm test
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
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const getFreePort = () => new Promise((resolve, reject) => {
  const s = net.createServer();
  s.once('error', reject);
  s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => resolve(port)); });
});
const reachable = async (url) => {
  try { const r = await fetch(url, { signal: AbortSignal.timeout(1200) }); return r.ok; } catch { return false; }
};

let base = process.env.APP_URL || '';
let server = null;
if (!base) {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.log('dist/ yok; önce derleniyor…');
    execFileSync(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'build'], { cwd: root, stdio: 'inherit' });
  }
  const port = await getFreePort();
  base = `http://127.0.0.1:${port}/`;
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 80 && !(await reachable(base)); i++) await sleep(150);
  if (!(await reachable(base))) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
  console.log(`(dist önizlemesi: ${base}; boş port)`);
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
    const manifestScenes = Object.keys(A.manifest.scenes || {});
    return {
      chapters: A.chapters.length, scenes: scenes.length, manifest: manifestScenes.length,
      total: A.totalNarrationSeconds(), labs: new Set(A.chapters.map((c) => c.lab).filter(Boolean)).size,
      quizOk: A.chapters.every((c) => Array.isArray(c.quiz) && c.quiz.length === 2),
      deepOk: A.chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 1000),
      deepTotal: A.chapters.reduce((a, c) => a + c.deep.length, 0),
      coverOpen: A.state.coverOpen,
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 54, '54 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 54, 'Ses manifesti 54 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total > 2640 && meta.total < 3300, 'Toplam anlatım 44–55 dk aralığında', `${Math.floor(meta.total / 60)} dk ${Math.round(meta.total % 60)} sn`);
  ok(meta.quizOk, 'Her bölümde 2 quiz sorusu var');
  ok(meta.deepOk && meta.deepTotal >= 60000, 'Her bölümde derinleşme; toplam ≥ 60.000 karakter', `${meta.deepTotal} karakter`);
  ok(meta.labs === 6, 'Laboratuvara bağlı bölüm sayısı 6', `${meta.labs}`);
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  ok((await page.locator('#cover .scope-note').innerText()).includes('resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez'), 'Kapakta kapsam uyarısı görünür');
  ok((await page.locator('#meta-chapters').innerText()) === '13' && (await page.locator('#meta-scenes').innerText()) === '54', 'Kapak meta sayıları 13 bölüm / 54 sahne');
  ok(/dk/.test(await page.locator('#meta-duration').innerText()), 'Kapakta tahmini süre etiketi var');

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(550);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing }));
  ok(st.cover === false && st.ch === 0 && st.sc === 0, 'Başlat: kapak kapanır, Bölüm 00 Sahne 1 açılır', JSON.stringify(st));
  ok(st.playing === true, 'Başlat: anlatım otomatik oynar');
  ok((await page.locator('#cinema').getAttribute('aria-hidden')) === 'false', 'Sinema sahnesi erişilebilir');
  await page.locator('#btn-play').click();
  await page.waitForTimeout(180);
  ok((await app(page, () => window.__app.state.playing)) === false, 'Duraklat düğmesi oynatmayı durdurur');
  await page.keyboard.press('Space');
  await page.waitForTimeout(220);
  ok((await app(page, () => window.__app.state.playing)) === true, 'Boşluk tuşu oynatmayı başlatır');
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await page.waitForTimeout(120);

  // ---------------------------------------------------------------- 3. Sahne gezinme
  console.log('\n3) Sahne gezinme (düğmeler ve klavye)');
  await page.locator('#btn-next').click();
  await page.waitForTimeout(320);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Sonraki sahne düğmesi: sahne 2');
  await page.locator('#btn-prev').click();
  await page.waitForTimeout(320);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Önceki sahne düğmesi: sahne 1');
  await page.keyboard.press('Shift+ArrowRight');
  await page.waitForTimeout(320);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'Shift+→ sonraki sahne');
  await page.keyboard.press('Shift+ArrowLeft');
  await page.waitForTimeout(320);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 0, 'Shift+← önceki sahne');
  await page.keyboard.press('KeyN');
  await page.waitForTimeout(320);
  ok((await app(page, () => window.__app.state.sceneIndex)) === 1, 'N kısayolu sonraki sahneye geçer');
  await page.keyboard.press('Shift+ArrowLeft');
  await page.waitForTimeout(300);

  // ---------------------------------------------------------------- 4. Zaman çizelgesi
  console.log('\n4) Zaman çizelgesi tıklama');
  const seg = await page.locator('.tl-seg[data-scene="2"]').boundingBox();
  if (seg) {
    await page.mouse.click(seg.x + seg.width * 0.5, seg.y + seg.height / 2);
    await page.waitForTimeout(500);
    const tl = await app(page, () => ({ sc: window.__app.state.sceneIndex, time: window.__app.state.time, dur: window.__app.state.duration }));
    ok(tl.sc === 2, 'Zaman çizelgesinde 3. segmente tıklama sahne 3’e atlar', JSON.stringify(tl));
    ok(tl.time > tl.dur * 0.35 && tl.time < tl.dur * 0.7, 'Tıklanan noktaya yakın zamana konumlanır', `${tl.time.toFixed(1)} / ${tl.dur.toFixed(1)}`);
  } else ok(false, 'Zaman çizelgesi segmenti bulunamadı');
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(250);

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
  for (let i = 0; i < 6; i++) { if ((await app(page, () => window.__app.state.speed)) === 1) break; await page.keyboard.press('KeyS'); await page.waitForTimeout(70); }
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.4, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(350);
  const cap = await app(page, () => ({
    words: document.querySelectorAll('#captions .chunk .w').length,
    cur: document.querySelectorAll('#captions .chunk .w.cur').length,
    done: document.querySelectorAll('#captions .chunk .w.done').length,
    text: (document.querySelector('#captions')?.textContent || '').trim().slice(0, 50),
    visible: !document.querySelector('#captions')?.classList.contains('off'),
  }));
  ok(cap.words > 40 && cap.text.length > 0, 'Altyazı kelimeleri sahne metniyle dolu', `${cap.words} kelime`);
  ok(cap.cur === 1 && cap.done >= 1, 'Karaoke: aktif kelime ve tamamlanan kelimeler vurgulanır', JSON.stringify({ cur: cap.cur, done: cap.done }));
  ok(cap.visible, 'Altyazı katmanı açık');
  await page.keyboard.press('KeyB'); await page.waitForTimeout(300);
  ok(await page.locator('#sidebar').evaluate((el) => el.classList.contains('open')), 'B kısayolu Bölümler çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  await page.keyboard.press('KeyD'); await page.waitForTimeout(320);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'D kısayolu Derinleşme çekmecesini açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  await page.keyboard.press('KeyL'); await page.waitForTimeout(400);
  ok(await app(page, () => document.body.classList.contains('lab-open')), 'L kısayolu laboratuvarı açar');
  await page.keyboard.press('Escape'); await page.waitForTimeout(240);
  ok(!(await app(page, () => document.body.classList.contains('lab-open'))), 'Esc laboratuvarı kapatır');

  // ---------------------------------------------------------------- 6. Ansiklopedi
  console.log('\n6) Ansiklopedi: derinleşme, test, sözlük, tarihçe, standartlar');
  await app(page, () => { const A = window.__app; A.loadScene(5, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click();
  await page.waitForTimeout(420);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .deep .katex').count()) > 0, 'KaTeX formülleri derinleşme notlarında işlenir');
  ok((await page.locator('#ency-body .deep .worked').count()) >= 3, 'Bölüm derinleşmesinde en az 3 çözümlü örnek var');
  ok((await page.locator('#ency-body .deep .callout.warn').count()) >= 1, 'Derinleşmede sık yapılan hata kutusu var');

  await page.locator('.ency-tab[data-tab="quiz"]').click();
  await page.waitForTimeout(260);
  const quizInfo = await app(page, () => {
    const ch = window.__app.currentChapter();
    return { n: document.querySelectorAll('.quiz-q').length, answers: ch.quiz.map((q) => q.answer), key: 'gorsel-dersler-sertifikasyon-v1' };
  });
  ok(quizInfo.n === 2, 'Mini test 2 soru gösterir', `${quizInfo.n} soru`);
  for (let qi = 0; qi < quizInfo.answers.length; qi++) {
    await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click();
    await page.waitForTimeout(180);
  }
  const quizAfter = (await page.locator('.quiz-score').innerText()).replace(/\s+/g, ' ');
  ok(/2\s*\/\s*2/.test(quizAfter), 'Doğru cevaplar sonrası skor 2 / 2', quizAfter);
  ok((await page.locator('.quiz-exp').count()) === 2, 'Her soruda açıklama görünür');
  const savedQuiz = await app(page, () => { const p = JSON.parse(localStorage.getItem('gorsel-dersler-sertifikasyon-v1') || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; });
  ok(Array.isArray(savedQuiz) && savedQuiz.length === 2, 'Quiz cevapları derse özgü localStorage anahtarına kaydedilir');

  await page.locator('.ency-tab[data-tab="glossary"]').click();
  await page.waitForTimeout(260);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll >= 130, 'Sözlük 130+ terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('EWIS');
  await page.waitForTimeout(220);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması listeyi daraltır', `EWIS → ${gSearch} sonuç`);
  ok((await page.locator('#gloss-list .gloss-cat').count()) > 0, 'Sözlük terimlerinde kategori etiketi görünür');

  await page.locator('.ency-tab[data-tab="timeline"]').click();
  await page.waitForTimeout(420);
  ok((await page.locator('#ency-body .tl-item').count()) === 15, 'Tarihçe 15 durak listeler');
  ok((await page.locator('#ency-body .tl-item img').count()) === 10, 'Tarihçede 10 gerçek fotoğraf yüklenir');
  const tlLayout = await page.evaluate(() => {
    const item = document.querySelector('#ency-body .tl-item'); if (!item) return null;
    const fig = item.querySelector('.tl-figure').getBoundingClientRect();
    const txt = item.querySelector(':scope > div:last-child').getBoundingClientRect();
    const body = document.getElementById('ency-body').getBoundingClientRect();
    return { overlap: fig.right - txt.left, inside: txt.right <= body.right + 1 && fig.left >= body.left - 1 };
  });
  ok(tlLayout && tlLayout.overlap <= 0 && tlLayout.inside, 'Tarihçe görseli metin sütununa taşmaz', JSON.stringify(tlLayout));

  await page.locator('.ency-tab[data-tab="standards"]').click();
  await page.waitForTimeout(280);
  const std = await page.evaluate(() => ({ n: document.querySelectorAll('#ency-body .std-item').length, txt: document.getElementById('ency-body').innerText }));
  ok(std.n >= 12, 'Standartlar haritası 12+ belge kartı gösterir', `${std.n} kart`);
  ok(['DO-178C', 'DO-254', 'DO-160G', 'ARP4754B', 'DO-330'].every((k) => std.txt.includes(k)), 'Standartlar haritası kritik belgeleri içerir');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(220);
  ok(!(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open'))), 'Escape çekmeceyi kapatır');

  // ---------------------------------------------------------------- 7. Bölümler çekmecesi
  console.log('\n7) Bölümler çekmecesi (13 bölüm)');
  await page.locator('#btn-chapters').click();
  await page.waitForTimeout(320);
  ok((await page.locator('#sidebar .ch-card').count()) === 13, 'Kenar çubuğu 13 bölüm kartı gösterir');
  await page.locator('#sidebar .ch-card[data-chapter="4"]').click();
  await page.waitForTimeout(450);
  const ch4 = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer, playing: window.__app.state.playing }));
  ok(ch4.ch === 4 && ch4.sc === 0 && ch4.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch4));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));

  // ---------------------------------------------------------------- 8. Laboratuvarlar
  console.log('\n8) Altı interaktif laboratuvar + etkileşim mantığı');
  const labIds = ['dal', 'traceability', 'lifecycle', 'do160', 'do254', 'ewis'];
  for (const id of labIds) {
    await app(page, (labId) => window.__app.openLab(labId), id);
    await page.waitForTimeout(420);
    const info = await app(page, () => {
      const cv = document.getElementById('lab-canvas'); const main = document.getElementById('lab-main');
      return {
        open: document.body.classList.contains('lab-open') && document.getElementById('lab-overlay').getAttribute('aria-hidden') === 'false',
        canvas: !!cv && cv.width > 300, controls: main ? main.querySelectorAll('input, button, select').length : 0,
        navActive: document.querySelector('.lab-tab.active')?.dataset.lab || '', data: cv ? cv.toDataURL('image/png').length : 0,
      };
    });
    ok(info.open && info.canvas && info.controls > 0 && info.data > 5000, `Lab "${id}" açılır, canvas ve kontroller hazır`, `${info.controls} kontrol`);
    ok(info.navActive === id, `Lab "${id}" gezinmede aktif`);
    await page.waitForTimeout(180);
    await page.screenshot({ path: path.join(root, 'docs', 'qa', `lab-${id}.png`) });
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(180);
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }
  // DAL lab mantığı
  await app(page, () => window.__app.openLab('dal'));
  await page.waitForTimeout(350);
  await page.locator('#s-sev button[data-v="cat"]').click();
  await page.waitForTimeout(150);
  let ro = await app(page, () => ({ dal: document.querySelector('[data-ro="ro-dal"]').textContent, obj: document.querySelector('[data-ro="ro-obj"]').textContent, ind: document.querySelector('[data-ro="ro-indep"]').textContent, tql: document.querySelector('[data-ro="ro-tql"]').textContent }));
  ok(ro.dal.includes('A') && ro.obj.includes('71') && ro.ind.includes('30') && ro.tql === 'TQL-1', 'DAL labı: Felaket → DAL A, 71 hedef, 30 bağımsız, TQL-1', JSON.stringify(ro));
  await page.locator('#s-sev button[data-v="haz"]').click();
  await page.locator('#s-arch button[data-v="dual"]').click();
  await page.waitForTimeout(150);
  ro = await app(page, () => ({ status: document.querySelector('[data-ro="ro-status"]').textContent, obj: document.querySelector('[data-ro="ro-obj"]').textContent }));
  ok(ro.status.includes('Hedef karşılanıyor') && ro.obj.includes('69'), 'DAL labı: Tehlikeli + iki bağımsız kanal → hedef karşılanır (69 hedef)', JSON.stringify(ro));
  await page.locator('#s-arch button[data-v="ccf"]').click();
  await page.waitForTimeout(120);
  ok((await page.locator('[data-ro="ro-status"]').innerText()).includes('CCA'), 'DAL labı: Ortak nedenli mimaride CCA uyarısı verilir');
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(150);

  // traceability lab mantığı
  await app(page, () => window.__app.openLab('traceability'));
  await page.waitForTimeout(350);
  ok((await page.locator('#lab-canvas').evaluate((c) => c.width)) > 300, 'İzlenebilirlik labı canvas hazır');
  await page.locator('#trace-scn button[data-v="hlr"]').click();
  await page.waitForTimeout(150);
  const broken0 = await page.locator('.trace-chip.broken').count();
  ok(broken0 >= 1, 'İzlenebilirlik labı: “Kopuk HLR” senaryosu kopuk halka üretir', `${broken0} kopuk`);
  await page.locator('.trace-chip.broken').first().click();
  await page.waitForTimeout(150);
  const broken1 = await page.locator('.trace-chip.broken').count();
  ok(broken1 < broken0, 'Kopuk bağlantıya tıklamak onu onarır', `${broken0} → ${broken1}`);
  await page.locator('#trace-scn button[data-v="fail"]').click();
  await page.waitForTimeout(120);
  ok((await page.locator('[data-ro="ro-gaps"]').innerText()).match(/\d+/) && !(await page.locator('[data-ro="ro-status"]').innerText()).includes('Hazır'), 'Başarısız test senaryosu kapıyı kapatır');
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(150);

  // lifecycle lab mantığı
  await app(page, () => window.__app.openLab('lifecycle'));
  await page.waitForTimeout(350);
  await page.locator('#s-level button[data-v="A"]').click();
  await page.waitForTimeout(150);
  const reqA = await page.locator('.ev-item .ev-req').count();
  ok(reqA >= 9, 'Yaşam döngüsü labı: Seviye A en çok zorunlu kanıtı ister', `${reqA} zorunlu`);
  const unchecked = page.locator('.ev-item:has(.ev-req):not(.on)');
  while (await unchecked.count()) { await unchecked.first().click(); await page.waitForTimeout(30); }
  await page.waitForTimeout(150);
  ok((await page.locator('[data-ro="ro-status"]').innerText()).includes('Hazır'), 'Tüm zorunlu kanıtlar işaretlenince SOI#4 hazır olur');
  await page.locator('#s-level button[data-v="D"]').click();
  await page.waitForTimeout(150);
  ok((await page.locator('[data-ro="ro-obj"]').innerText()).includes('26') && (await page.locator('[data-ro="ro-indep"]').innerText()).includes('2'), 'Seviye D’de 26 hedef ve 2 bağımsız hedef görünür');
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(150);

  // DO-160 lab mantığı
  await app(page, () => window.__app.openLab('do160'));
  await page.waitForTimeout(350);
  let d160 = await app(page, () => ({ cat: document.querySelector('[data-ro="ro-cat"]').textContent, light: document.querySelector('[data-ro="ro-light"]').textContent }));
  ok(d160.cat === 'A1' && d160.light.includes('Seviye 3'), 'DO-160 labı: basınçlı bölme → A1 / Seviye 3', JSON.stringify(d160));
  await page.locator('#s-zone button[data-v="belly"]').click();
  await page.waitForTimeout(120);
  ok((await page.locator('[data-ro="ro-cat"]').innerText()) === 'D2', 'DO-160 labı: basınçsız gövde → D2 kategorisi');
  await page.locator('#s-zone button[data-v="external"]').click();
  await page.locator('#t-comp').click();
  await page.waitForTimeout(120);
  ok((await page.locator('[data-ro="ro-light"]').innerText()).includes('Seviye 5'), 'DO-160 labı: dış bölge + kompozit gövde → yıldırım Seviye 5');
  await page.locator('#s-ac button[data-v="heli"]').click();
  await page.locator('#s-zone button[data-v="bay"]').click();
  await page.waitForTimeout(120);
  ok((await page.locator('[data-ro="ro-vib"]').innerText()).includes('U/U2'), 'DO-160 labı: helikopter + bölme → U/U2 titreşim profili');
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(150);

  // DO-254 lab mantığı
  await app(page, () => window.__app.openLab('do254'));
  await page.waitForTimeout(350);
  let d254 = await app(page, () => ({ tool: document.querySelector('[data-ro="ro-tool"]').textContent, tql: document.querySelector('[data-ro="ro-tql"]').textContent, cls: document.querySelector('[data-ro="ro-cls"]').textContent }));
  ok(d254.tool.includes('nitelendirmesi gerekir') && d254.tql === 'TQL-2' && d254.cls.includes('Karmaşık'), 'DO-254 labı: FPGA + Seviye B + doğrulanmamış sentez → araç nitelendirmesi (TQL-2)', JSON.stringify(d254));
  await page.locator('#t-ver').click();
  await page.waitForTimeout(120);
  ok((await page.locator('[data-ro="ro-tool"]').innerText()).includes('gerekmez'), 'DO-254 labı: çıktı bağımsız doğrulanınca nitelendirme gerekmez');
  await page.locator('#s-hw button[data-v="simple"]').click();
  await page.waitForTimeout(120);
  ok((await page.locator('[data-ro="ro-cls"]').innerText()).includes('Basit'), 'DO-254 labı: basit mantık kalemi sınıflandırılır');
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(150);

  // EWIS lab mantığı
  await app(page, () => window.__app.openLab('ewis'));
  await page.waitForTimeout(350);
  const sc0 = await page.locator('[data-ro="ro-score"]').innerText();
  await page.locator('#ewis-grid .ev-item:not(.on)').first().click();
  await page.waitForTimeout(120);
  const sc1 = await page.locator('[data-ro="ro-score"]').innerText();
  ok(sc0 !== sc1, 'EWIS labı: madde işaretlemek ağırlıklı puanı değiştirir', `${sc0} → ${sc1}`);
  for (const cat of ['sep', 'id', 'con', 'mnt']) {
    await page.locator(`#s-cat button[data-v="${cat}"]`).click();
    await page.waitForTimeout(80);
    await page.locator('#ewis-all').click();
    await page.waitForTimeout(80);
  }
  const finalEwis = await app(page, () => ({ simple: document.querySelector('[data-ro="ro-simple"]').textContent, crit: document.querySelector('[data-ro="ro-crit"]').textContent, risk: document.querySelector('[data-ro="ro-risk"]').textContent }));
  ok(finalEwis.simple.includes('40 / 40') && finalEwis.crit.includes('0') && finalEwis.risk.includes('Düşük'), 'EWIS labı: tüm kategoriler tamamlanınca %100 ve düşük risk', JSON.stringify(finalEwis));
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(150);

  // Lab gezinme + ilgili bölümü aç
  await app(page, () => window.__app.openLab('dal'));
  await page.waitForTimeout(300);
  await page.locator('.lab-tab[data-lab="do160"]').click();
  await page.waitForTimeout(350);
  ok((await page.locator('.lab-tab.active').getAttribute('data-lab')) === 'do160' && (await page.locator('#lab-top-title').innerText()).includes('DO-160G'), 'Lab gezinme çubuğuyla DO-160G laboratuvarına geçilir');
  await page.locator('#lab-open-chapter').click();
  await page.waitForTimeout(550);
  const opened = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!opened.lab && opened.ch === 7 && opened.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp Bölüm 07’yi açar', JSON.stringify(opened));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));

  // ---------------------------------------------------------------- 9. Bölüm sonu / final kartı
  console.log('\n9) Bölüm sonu kartı, final kartı ve devam');
  await app(page, () => { const A = window.__app; A.goToChapter(0, { autoplay: false, announce: false }); A.loadScene(0, 2, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(380);
  ok(await page.locator('#end-card').evaluate((el) => el.classList.contains('show')), 'Bölüm bitince kapanış kartı açılır');
  ok((await page.locator('#end-card .end-title').innerText()).includes('Sıradaki durak'), 'Kart sıradaki bölümü duyurur');
  await page.locator('#end-card [data-end-action="next"]').click();
  await page.waitForTimeout(550);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, ended: window.__app.state.ended }));
  ok(st.ch === 1 && st.sc === 0 && !st.ended, '“Sonraki Bölüm” düğmesi 01. bölümü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));

  await app(page, () => { const A = window.__app; A.loadScene(12, 4, { autoplay: false, announce: false }); A.finishChapter(); });
  await page.waitForTimeout(380);
  const endTxt = (await page.locator('#end-card').innerText()).replace(/\s+/g, ' ');
  ok(endTxt.includes('YOLCULUK TAMAMLANDI') && endTxt.includes('Sıfırdan Sertifikasyona'), 'Final kartı “Yolculuk Tamamlandı” ve ders adını gösterir');
  ok(endTxt.includes('eğitim ve farkındalık amaçlıdır'), 'Final kartında kapsam uyarısı yinelenir');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1, 'Final kartında yeniden başlat düğmesi var');
  await page.locator('#end-card [data-end-action="cover"]').click();
  await page.waitForTimeout(420);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');
  await app(page, () => { window.__app.startJourney(); });
  await page.waitForTimeout(420);
  await app(page, () => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); A.seek(7, {}); });
  await page.waitForTimeout(220);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.waitForTimeout(420);
  const resumed = await app(page, () => ({ visible: !document.getElementById('cover-resume')?.hidden, text: document.getElementById('cover-resume-text')?.textContent || '' }));
  ok(resumed.visible, 'Yenileme sonrası “Kaldığın yerden devam et” görünür', resumed.text);
  if (resumed.visible) {
    await page.locator('#cover-resume').click();
    await page.waitForTimeout(520);
    const r2 = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex }));
    ok(!r2.cover && r2.ch === 3 && r2.sc === 1, 'Devam et: kaldığı bölüm/sahneye döner', JSON.stringify(r2));
    await app(page, () => window.__app.pause({ save: false, pulse: false }));
  }

  // ---------------------------------------------------------------- 10. Mobil / tablet
  console.log('\n10) Mobil ve tablet yerleşimi');
  for (const [label, w, h] of [['Mobil dikey (390×844)', 390, 844], ['Mobil yatay (844×390)', 844, 390], ['Tablet dikey (768×1024)', 768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    await app(page, () => {
      const A = window.__app;
      if (A.state.coverOpen) A.startJourney();
      A.pause({ save: false, pulse: false });
      A.loadScene(2, 1, { autoplay: false, announce: false });
      A.seek(A.state.duration * 0.55, { noSave: true });
      A.state.forceRender = true; A.state.dirty = true;
    });
    await page.waitForTimeout(260);
    const geom = await app(page, () => {
      const de = document.documentElement;
      const sf = document.getElementById('stage-frame').getBoundingClientRect();
      const cap = document.getElementById('captions').getBoundingClientRect();
      return {
        overflow: Math.max(de.scrollWidth - window.innerWidth, document.body.scrollWidth - window.innerWidth),
        overlap: Math.max(0, Math.min(sf.bottom, cap.bottom) - Math.max(sf.top, cap.top)),
        capTop: cap.top, capBottom: cap.bottom, sfBottom: sf.bottom, vh: window.innerHeight,
      };
    });
    ok(geom.overflow <= 1, `${label}: yatay taşma yok`, `${geom.overflow}px`);
    ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1 && geom.capBottom <= geom.vh + 1, `${label}: altyazı sahneyle ve ekranla çakışmaz`, JSON.stringify(geom));
  }
  await page.setViewportSize({ width: 1440, height: 900 });

  // ---------------------------------------------------------------- 11. Konsol
  console.log('\n11) Konsol / sayfa hataları');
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
