// Telden Göreve — uçtan uca smoke testleri (Playwright + headless Chrome/Edge)
// Çalıştırma: npm test   (sunucu yoksa dist/ üzerinden preview başlatılır)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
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

let base = process.env.APP_URL || null;
let server = null;
if (!base) {
  // Önce derlenmiş dist/ önizlemesini ayrı bir portta başlat (geliştirme sunucusuyla çakışmasın)
  const port = 4185, url = `http://127.0.0.1:${port}/`;
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/ yok. Önce `npm run build` alın ya da APP_URL ile çalışan bir sunucu belirtin.');
    process.exit(2);
  }
  server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 60 && !(await reachable(url)); i++) await sleep(250);
  if (!(await reachable(url))) { server.kill(); console.error('Preview sunucusu başlatılamadı.'); process.exit(2); }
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
const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim();
const STORE = 'telden-goreve-v1';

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
      coverOpen: A.state.coverOpen,
    };
  });
  ok(meta.chapters === 13, '13 bölüm yüklü', `bulunan ${meta.chapters}`);
  ok(meta.scenes === 51, '51 sahne yüklü', `bulunan ${meta.scenes}`);
  ok(meta.manifest === 51, 'Ses manifesti 51 sahneyi kapsıyor', `bulunan ${meta.manifest}`);
  ok(meta.total > 2500 && meta.total < 2700, 'Toplam anlatım ~43 dk', `${meta.total.toFixed(1)} sn`);
  ok(meta.quizOk, 'Her bölümde en az 2 quiz sorusu var');
  ok(meta.deepOk, 'Her bölümde derinleşme içeriği var');
  ok(meta.coverOpen, 'Açılışta kapak ekranı açık');
  ok(await page.locator('#cover .cover-title').isVisible(), 'Kapak başlığı görünür');
  const coverTxt = norm(await page.locator('#cover').innerText());
  ok(/TELDEN GÖREVE/i.test(coverTxt) && !/Gigabit/i.test(coverTxt), 'Kapak yeni markayı taşır, eski proje kalıntısı yok');

  // ---------------------------------------------------------------- 2. Başlat / oynat / duraklat
  console.log('\n2) Yolculuğu başlat, oynat / duraklat');
  await page.locator('#btn-start').click();
  await page.waitForTimeout(600);
  let st = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, playing: window.__app.state.playing }));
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
  ok(sp2 !== before.speed, 'Hız düğmesi oynatma hızını değiştirir', `${before.speed} → ${sp2}`);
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
  ok((await app(page, () => window.__app.state.speed)) !== sp2 || sp2 !== before.speed, 'S kısayolu hızı döndürür');
  for (let i = 0; i < 8; i++) { if ((await app(page, () => window.__app.state.speed)) === 1) break; await page.keyboard.press('KeyS'); await page.waitForTimeout(80); }
  await app(page, () => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.4, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await page.waitForTimeout(400);
  const cap = await app(page, () => ({ children: document.querySelectorAll('#captions .cap-word, #captions .word, #captions span').length, text: (document.querySelector('#captions')?.textContent || '').trim().slice(0, 60), visible: !document.querySelector('#captions')?.classList.contains('off') }));
  ok(cap.children > 0 && cap.text.length > 0, 'Altyazı kelimeleri sahne metniyle dolu', cap.text);
  ok(cap.visible, 'Altyazı katmanı açık');
  // Çekmece & laboratuvar kısayolları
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

  // ---------------------------------------------------------------- 6. Çekmeceler + quiz + sözlük + saha + tarihçe
  console.log('\n6) Ansiklopedi çekmecesi: derinleşme, test, sözlük, saha rehberi, tarihçe');
  await app(page, () => { const A = window.__app; A.loadScene(5, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); });
  await page.locator('#btn-deep').click();
  await page.waitForTimeout(500);
  ok(await page.locator('#encyclopedia').evaluate((el) => el.classList.contains('open')), 'Derinleşme çekmecesi açılır');
  ok((await page.locator('#ency-body .katex').count()) > 0, 'KaTeX formülleri derinleşme notlarında işlenir');
  ok((await page.locator('#ency-body .deep').count()) === 1, 'Derinleşme içeriği yüklenir');

  await page.locator('.ency-tab[data-tab="quiz"]').click();
  await page.waitForTimeout(300);
  const quizInfo = await app(page, () => {
    const ch = window.__app.currentChapter();
    return { n: document.querySelectorAll('.quiz-q').length, answers: ch.quiz.map((q) => q.answer) };
  });
  ok(quizInfo.n === quizInfo.answers.length && quizInfo.n >= 2, 'Mini test tüm soruları gösterir', `${quizInfo.n} soru`);
  if (await page.locator('.quiz-reset').count()) { await page.locator('.quiz-reset').click(); await page.waitForTimeout(250); }
  for (let qi = 0; qi < quizInfo.answers.length; qi++) {
    await page.locator(`.quiz-opt[data-quiz-q="${qi}"][data-quiz-opt="${quizInfo.answers[qi]}"]`).click();
    await page.waitForTimeout(250);
  }
  const quizAfter = await page.locator('.quiz-score').innerText().catch(() => '');
  ok(new RegExp(`${quizInfo.n}\\s*\\/\\s*${quizInfo.n}`).test(quizAfter), `Doğru cevaplar sonrası skor ${quizInfo.n} / ${quizInfo.n}`, norm(quizAfter));
  ok((await page.locator('.quiz-exp').count()) === quizInfo.n, 'Her soruda açıklama görünür');
  ok((await page.locator('.quiz-opt.correct').count()) === quizInfo.n, 'Doğru seçenekler işaretlenir');
  const savedQuiz = await app(page, () => { const p = JSON.parse(localStorage.getItem('telden-goreve-v1') || '{}'); return p.quiz && p.quiz[window.__app.currentChapter().id]; });
  ok(Array.isArray(savedQuiz) && savedQuiz.length === quizInfo.n, 'Quiz cevapları localStorage’a kaydedilir');

  await page.locator('.ency-tab[data-tab="glossary"]').click();
  await page.waitForTimeout(300);
  const gAll = await page.locator('#gloss-list .gloss-item').count();
  ok(gAll === 150, 'Sözlük 150 terim listeler', `${gAll} terim`);
  await page.locator('#gloss-input').fill('krimp');
  await page.waitForTimeout(250);
  const gSearch = await page.locator('#gloss-list .gloss-item').count();
  ok(gSearch > 0 && gSearch < gAll, 'Sözlük araması listeyi daraltır', `krimp → ${gSearch} sonuç`);
  await page.locator('#gloss-input').fill('');

  // Saha Rehberi
  await page.locator('.ency-tab[data-tab="field"]').click();
  await page.waitForTimeout(400);
  const fieldInfo = await app(page, () => ({
    tabs: document.querySelectorAll('#ency-body .field-tab-btn').length,
    items: document.querySelectorAll('#ency-body .field-check').length,
    stds: document.querySelectorAll('#ency-body .std-table tbody tr').length,
    intro: document.querySelector('#ency-body .deep-lead')?.textContent || '',
  }));
  ok(fieldInfo.tabs === 5, 'Saha Rehberi 5 kapı kontrol listesi sunar', `${fieldInfo.tabs} liste`);
  ok(fieldInfo.items === 10, 'İlk kapı 10 kontrol maddesi gösterir', `${fieldInfo.items} madde`);
  ok(fieldInfo.stds === 18, 'Standart haritası 18 satır gösterir', `${fieldInfo.stds} satır`);
  ok(/5 KAPI, 40 KONTROL MADDESİ, 18 STANDART/.test(norm(fieldInfo.intro)), 'Saha Rehberi özeti doğru', norm(fieldInfo.intro));
  await page.locator('#ency-body .field-item').first().click();
  await page.waitForTimeout(350);
  const fieldAfter = await app(page, () => {
    const p = JSON.parse(localStorage.getItem('telden-goreve-v1') || '{}');
    return { keys: Object.keys(p.fieldChecks || {}), intro: document.querySelector('#ency-body .field-intro')?.textContent || '', prog: document.querySelector('#ency-body .field-progress span')?.textContent || '' };
  });
  ok(fieldAfter.keys.length === 1 && fieldAfter.keys[0].startsWith('design:'), 'Saha maddesi işaretlenince localStorage’a yazılır', JSON.stringify(fieldAfter.keys));
  ok(/1 \/ 40/.test(norm(fieldAfter.intro)) && /1 \/ 10/.test(norm(fieldAfter.prog)), 'İlerleme sayacı güncellenir', `${norm(fieldAfter.prog)} · ${norm(fieldAfter.intro).slice(-24)}`);
  await page.locator('#ency-body .field-reset').click();
  await page.waitForTimeout(350);
  const fieldReset = await app(page, () => Object.keys(JSON.parse(localStorage.getItem('telden-goreve-v1') || '{}').fieldChecks || {}).length);
  ok(fieldReset === 0, 'Liste sıfırlanınca işaretler temizlenir');
  // sekme değiştirme
  await page.locator('#ency-body .field-tab-btn').nth(2).click();
  await page.waitForTimeout(300);
  const fieldOther = await app(page, () => ({ items: document.querySelectorAll('#ency-body .field-check').length, active: document.querySelector('#ency-body .field-tab-btn.active')?.dataset.fieldOpen }));
  ok(fieldOther.items === 10 && fieldOther.active === 'assembly', 'Başka kapı sekmesine geçilince o listenin maddeleri yüklenir', JSON.stringify(fieldOther));

  await page.locator('.ency-tab[data-tab="timeline"]').click();
  await page.waitForTimeout(500);
  const tlItems = await page.locator('#ency-body .tl-item').count();
  ok(tlItems === 16, 'Tarihçe zaman tüneli 16 durağı listeler', `${tlItems} durak`);
  const tlLayout = await page.evaluate(() => {
    const items = [...document.querySelectorAll('#ency-body .tl-item')];
    if (!items.length) return null;
    const body = document.getElementById('ency-body');
    const br = body.getBoundingClientRect();
    let bad = 0;
    for (const item of items) {
      const txt = item.querySelector(':scope > div:last-child');
      if (!txt) { bad++; continue; }
      const tr = txt.getBoundingClientRect();
      if (tr.right > br.right + 1 || tr.left < br.left - 1 || tr.height < 10) bad++;
      if (item.scrollWidth > item.clientWidth + 2) bad++;
    }
    return { bad, total: items.length, overflowX: body.scrollWidth > body.clientWidth + 2 };
  });
  ok(tlLayout && tlLayout.bad === 0 && !tlLayout.overflowX, 'Tarihçe kartları taşmadan yerleşir', JSON.stringify(tlLayout));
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
  const ch4 = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, drawer: window.__app.state.drawer }));
  ok(ch4.ch === 4 && ch4.sc === 0 && ch4.drawer === null, 'Bölüm kartı ilgili bölümü açar ve çekmeceyi kapatır', JSON.stringify(ch4));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  st = await app(page, () => ({ number: window.__app.currentChapter().number }));
  ok(st.number === '04', 'Aktif bölüm 04 oldu', st.number);

  // ---------------------------------------------------------------- 8. 6 laboratuvar
  console.log('\n8) Altı interaktif laboratuvar');
  const labIds = ['wire', 'connector', 'crimp', 'harness', 'bus', 'acceptance'];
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
      const seg = [...main.querySelectorAll('button')].find((b) => !b.classList.contains('active') && !b.disabled && !b.classList.contains('lab-reset') && !b.classList.contains('switch'));
      if (seg) { seg.click(); n++; }
      return n;
    });
    await page.waitForTimeout(400);
    ok(interacted > 0, `Lab "${id}" kontrolleri etkileşime yanıt verir`, `${interacted} etkileşim`);
    await app(page, () => window.__app.closeLab());
    await page.waitForTimeout(250);
    ok(!(await app(page, () => document.body.classList.contains('lab-open'))), `Lab "${id}" kapatılır`);
  }

  // 8a. Kablo seçici: varsayılan 16 AWG kalır, 10 AWG geçer
  await app(page, () => window.__app.openLab('wire'));
  await page.waitForTimeout(500);
  let ro = await app(page, () => ({ verdict: document.querySelector('#lab-main [data-ro="verdict"]')?.textContent || '', drop: document.querySelector('#lab-main [data-ro="drop"]')?.textContent || '' }));
  ok(/KALIR/.test(ro.verdict) && /1[.,]80 V/.test(ro.drop), 'Kablo labı: 16 AWG · 4 A · 15 m varsayılanı %2 sınırında kalır', `${ro.verdict} · ${ro.drop}`);
  await page.locator('#seg-awg button[data-v="10"]').click();
  await page.waitForTimeout(300);
  ro = await app(page, () => ({ verdict: document.querySelector('#lab-main [data-ro="verdict"]')?.textContent || '', drop: document.querySelector('#lab-main [data-ro="drop"]')?.textContent || '' }));
  ok(/GEÇER/.test(ro.verdict), 'Kablo labı: 10 AWG’ye geçince gerilim düşümü sınırın altına iner', `${ro.verdict} · ${ro.drop}`);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);

  // 8b. Konnektör seçici: fiber → ARINC 801
  await app(page, () => window.__app.openLab('connector'));
  await page.waitForTimeout(500);
  const connTop = norm(await page.locator('#lab-main .lab-card.top .lab-card-head strong').innerText());
  ok(/MIL-DTL-38999 Seri III/.test(connTop), 'Konnektör labı: yüksek titreşim + sızdırmaz senaryoda 38999 Seri III önerilir', connTop);
  await page.locator('#seg-sig button[data-v="fiber"]').click();
  await page.waitForTimeout(300);
  const connFiber = norm(await page.locator('#lab-main .lab-card.top .lab-card-head strong').innerText());
  ok(/ARINC 801/.test(connFiber), 'Konnektör labı: fiber sinyalde ARINC 801 öne çıkar', connFiber);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);

  // 8c. Krimp laboratuvarı: karar + çekme testi
  await app(page, () => window.__app.openLab('crimp'));
  await page.waitForTimeout(500);
  await page.locator('#lab-main .diag-btn.accept').click();
  await page.waitForTimeout(350);
  const crimpProg = norm(await page.locator('#lab-main .diag-progress').innerText());
  ok(/1 \/ 6/.test(crimpProg), 'Krimp labı: Numune A kabul edilince ilerleme 1/6 olur', crimpProg);
  await page.locator('#seg-mode button[data-v="pull"]').click();
  await page.waitForTimeout(450);
  await page.locator('#seg-awg button[data-v="20"]').click();
  await page.waitForTimeout(250);
  const crimpMin = norm(await page.locator('#lab-main [data-ro="ro-min"]').innerText());
  ok(crimpMin === '92 N', 'Krimp labı: 20 AWG minimum çekme kuvveti 92 N', crimpMin);
  await page.evaluate(() => { const el = document.getElementById('r-force'); el.value = '50'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(250);
  const crimpLow = norm(await page.locator('#lab-main [data-ro="ro-res"]').innerText());
  ok(/YETERSİZ/.test(crimpLow), 'Krimp labı: 50 N < 92 N → YETERSİZ', crimpLow);
  await page.evaluate(() => { const el = document.getElementById('r-force'); el.value = '120'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(250);
  const crimpHigh = norm(await page.locator('#lab-main [data-ro="ro-res"]').innerText());
  ok(/SINIR AŞILDI/.test(crimpHigh), 'Krimp labı: 120 N ≥ 92 N → sınır aşıldı', crimpHigh);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);

  // 8d. Demet laboratuvarı: bükülme kuralları
  await app(page, () => window.__app.openLab('harness'));
  await page.waitForTimeout(500);
  let h = await app(page, () => ({ rule: document.querySelector('#lab-main [data-ro="ro-rule"]')?.textContent || '', min: document.querySelector('#lab-main [data-ro="ro-min"]')?.textContent || '' }));
  ok(/3× \/ 10×OD/.test(h.rule), 'Demet labı: koaksiyelsiz ince demet 3×OD / 10×OD kuralı', h.rule);
  await page.locator('#tg-coax').click();
  await page.waitForTimeout(350);
  h = await app(page, () => ({ rule: document.querySelector('#lab-main [data-ro="ro-rule"]')?.textContent || '', min: document.querySelector('#lab-main [data-ro="ro-min"]')?.textContent || '' }));
  ok(/6× \/ 10×OD/.test(h.rule) && /\(6×OD\)/.test(h.min), 'Demet labı: koaksiyel eklenince minimum 6×OD olur', `${h.rule} · ${h.min}`);
  await page.locator('#tg-kap').click();
  await page.waitForTimeout(350);
  h = await app(page, () => ({ rule: document.querySelector('#lab-main [data-ro="ro-rule"]')?.textContent || '', min: document.querySelector('#lab-main [data-ro="ro-min"]')?.textContent || '', opt: document.querySelector('#lab-main [data-ro="ro-opt"]')?.textContent || '' }));
  ok(/10× \/ 15×OD/.test(h.rule) && /\(15×OD\)/.test(h.opt), 'Demet labı: poliimid yalıtım 10×OD / 15×OD kuralına geçirir', `${h.rule} · ${h.opt}`);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);

  // 8e. Veri yolu laboratuvarı: sonlandırma ve stub
  await app(page, () => window.__app.openLab('bus'));
  await page.waitForTimeout(500);
  let bus = await app(page, () => ({ v: document.querySelector('#lab-main [data-ro="ro-verdict"]')?.textContent || '', g: document.querySelector('#lab-main [data-ro="ro-gamma"]')?.textContent || '' }));
  ok(/TEMİZ/.test(bus.v) && /0[.,]00/.test(bus.g), 'Veri yolu labı: doğru sonlandırmada hat temiz (Γ=0)', `${bus.v} · Γ=${bus.g}`);
  await page.locator('#seg-term button[data-v="yok"]').click();
  await page.waitForTimeout(350);
  bus = await app(page, () => ({ v: document.querySelector('#lab-main [data-ro="ro-verdict"]')?.textContent || '', g: document.querySelector('#lab-main [data-ro="ro-gamma"]')?.textContent || '', w: document.querySelector('#lab-main [data-ro="ro-vswr"]')?.textContent || '' }));
  ok(/BOZULMUŞ/.test(bus.v) && /\+1[.,]00/.test(bus.g) && /∞/.test(bus.w), 'Veri yolu labı: sonlandırma yoksa Γ=+1, VSWR=∞, hat bozulur', JSON.stringify(bus));
  await page.locator('#seg-term button[data-v="yanlis"]').click();
  await page.waitForTimeout(350);
  bus = await app(page, () => ({ g: document.querySelector('#lab-main [data-ro="ro-gamma"]')?.textContent || '', w: document.querySelector('#lab-main [data-ro="ro-vswr"]')?.textContent || '' }));
  ok(/0[.,]12/.test(bus.g) && /1[.,]28/.test(bus.w), 'Veri yolu labı: 100 Ω yanlış sonlandırma Γ≈0,12 ve VSWR≈1,28 verir', JSON.stringify(bus));
  await page.locator('#seg-term button[data-v="ok"]').click();
  await page.waitForTimeout(250);
  await page.evaluate(() => { const el = document.getElementById('r-stub'); el.value = '25'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(300);
  bus = await app(page, () => ({ s: document.querySelector('#lab-main [data-ro="ro-stub"]')?.textContent || '', v: document.querySelector('#lab-main [data-ro="ro-verdict"]')?.textContent || '' }));
  ok(/AŞILDI/.test(bus.s) && /BOZULMUŞ/.test(bus.v), 'Veri yolu labı: 25 ft stub (sınır 20 ft) bozulma yaratır', `${bus.s} · ${bus.v}`);
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);

  // 8f. Kabul testi laboratuvarı: testler + teşhis
  await app(page, () => window.__app.openLab('acceptance'));
  await page.waitForTimeout(500);
  for (const t of ['cont', 'ir', 'bond', 'tdr']) { await page.locator(`#lab-main .diag-test[data-test="${t}"]`).click(); await page.waitForTimeout(140); }
  const accDone = await app(page, () => ({ prog: document.querySelector('#lab-main #test-progress')?.textContent || '', rows: document.querySelectorAll('#lab-main .diag-log-row.done').length }));
  ok(/4 \/ 4/.test(accDone.prog) && accDone.rows === 4, 'Kabul testi labı: dört test çalışınca günlük dolar', `${accDone.prog} · ${accDone.rows} satır`);
  await page.locator('#lab-main .diag-choice[data-diag="crimp"]').click();
  await page.waitForTimeout(250);
  ok(await page.locator('#lab-main #diag-feedback').evaluate((el) => el.classList.contains('bad')), 'Kabul testi labı: yanlış teşhis uyarı verir');
  await page.locator('#lab-main .diag-choice[data-diag="intermittent"]').click();
  await page.waitForTimeout(250);
  const accFb = norm(await page.locator('#lab-main #diag-feedback').innerText());
  ok(await page.locator('#lab-main #diag-feedback').evaluate((el) => el.classList.contains('good')) && /Doğru teşhis/.test(accFb), 'Kabul testi labı: Vaka 1’de doğru teşhis onaylanır');
  await page.locator('#seg-case button[data-v="2"]').click();
  await page.waitForTimeout(350);
  const accReset = await app(page, () => ({ prog: document.querySelector('#lab-main #test-progress')?.textContent || '', rows: document.querySelectorAll('#lab-main .diag-log-row.done').length, active: document.querySelector('#seg-case button.active')?.dataset.v || '' }));
  ok(/0 \/ 4/.test(accReset.prog) && accReset.rows === 0 && accReset.active === '2', 'Kabul testi labı: vaka değişince testler ve teşhis sıfırlanır', JSON.stringify(accReset));
  await app(page, () => window.__app.closeLab());
  await page.waitForTimeout(200);

  // 8g. Gezinme çubuğu ve "İlgili bölümü aç"
  await app(page, () => window.__app.openLab('wire'));
  await page.waitForTimeout(450);
  await page.locator('.lab-tab[data-lab="bus"]').click();
  await page.waitForTimeout(500);
  ok((await page.locator('.lab-tab.active').getAttribute('data-lab')) === 'bus', 'Lab gezinme çubuğuyla Veri Yolu laboratuvarına geçilir');
  ok((await page.locator('#lab-top-title').innerText()).length > 3, 'Lab başlığı güncellenir');
  await page.locator('#lab-open-chapter').click();
  await page.waitForTimeout(700);
  st = await app(page, () => ({ ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex, lab: document.body.classList.contains('lab-open') }));
  ok(!st.lab && st.ch === 8 && st.sc === 0, '“İlgili bölümü aç” laboratuvarı kapatıp Veri Yolları bölümünü açar', JSON.stringify(st));
  await app(page, () => window.__app.pause({ save: false, pulse: false }));
  await app(page, () => window.__app.openLab('wire'));
  await page.waitForTimeout(400);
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
  const endTxt = norm(await page.locator('#end-card').innerText());
  ok(endTxt.includes('YOLCULUK TAMAMLANDI'), 'Son bölüm sonunda "Yolculuk Tamamlandı" kartı görünür');
  ok((await page.locator('#end-card [data-end-action="restart"]').count()) === 1, 'Final kartında yeniden başlat düğmesi var');
  await page.locator('#end-card [data-end-action="cover"]').click();
  await page.waitForTimeout(500);
  ok(await app(page, () => window.__app.state.coverOpen), 'Final kartından kapağa dönülür');
  // Kaldığın yerden devam
  await app(page, () => window.__app.startJourney());
  await page.waitForTimeout(500);
  await app(page, () => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(3, 1, { autoplay: false, announce: false }); A.seek(7, {}); });
  await page.waitForTimeout(300);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await page.waitForTimeout(450);
  const resumed = await app(page, () => ({ visible: !document.getElementById('cover-resume')?.hidden, text: document.getElementById('cover-resume-text')?.textContent || '' }));
  ok(resumed.visible, 'Yenileme sonrası "Kaldığınız yerden devam et" görünür', norm(resumed.text));
  if (resumed.visible) {
    await page.locator('#cover-resume').click();
    await page.waitForTimeout(650);
    const r2 = await app(page, () => ({ cover: window.__app.state.coverOpen, ch: window.__app.state.chapterIndex, sc: window.__app.state.sceneIndex }));
    ok(!r2.cover && r2.ch === 3 && r2.sc === 1, 'Devam et: kaldığı bölüm/sahneye döner', JSON.stringify(r2));
    await app(page, () => window.__app.pause({ save: false, pulse: false }));
  }

  // ---------------------------------------------------------------- 11. Mobil ve tablet altyazı yerleşimi
  console.log('\n11) Mobil ve tablet altyazı yerleşimi');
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
      return { overlap, capTop: cap.top, sfBottom: sf.bottom, capBottom: cap.bottom, vh: window.innerHeight, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
    });
    ok(geom.overlap <= 0.5 && geom.capTop >= geom.sfBottom - 1 && geom.capBottom <= geom.vh + 1, `${label}: altyazı videonun üstüne binmez`, JSON.stringify(geom));
    ok(geom.sw <= geom.cw + 2, `${label}: yatay sayfa taşması yok`, `${geom.sw} / ${geom.cw}`);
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
} else {
  console.log('Tüm smoke testleri geçti.');
}
process.exit(failed ? 1 : 0);
