// Uçtan uca duman testi — Sıfırdan RF'e (Playwright + vite preview)
// Çalıştırma: npm test
// Sabit port kullanmaz: boş port bulur, preview sunucusunu başlatır, iş bitince kapatır.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn, execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].find((p) => fs.existsSync(p));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const freePort = () => new Promise((resolve, reject) => {
  const srv = net.createServer();
  srv.unref();
  srv.on('error', reject);
  srv.listen(0, '127.0.0.1', () => { const { port } = srv.address(); srv.close(() => resolve(port)); });
});
const reachable = async (url) => {
  try { const r = await fetch(url, { signal: AbortSignal.timeout(1200) }); return r.ok; } catch { return false; }
};

if (!CHROME) { console.error('Chrome/Edge bulunamadı.'); process.exit(2); }
if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
  console.log('[smoke] dist bulunamadı, önce build alınıyor…');
  execSync('npm run build', { cwd: root, stdio: 'inherit' });
}

const port = await freePort();
const URL_APP = `http://127.0.0.1:${port}/`;
const server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
let up = false;
for (let i = 0; i < 80; i++) { if (await reachable(URL_APP)) { up = true; break; } await sleep(250); }
if (!up) { server.kill(); console.error('[smoke] preview sunucusu başlatılamadı'); process.exit(2); }

const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok: !!ok, detail });
  console.log(`${ok ? '✓' : '✗'} ${String(results.length).padStart(2, '0')}. ${name}${detail ? ` — ${detail}` : ''}`);
};

const browser = await chromium.launch({
  executablePath: CHROME, headless: true,
  args: ['--autoplay-policy=no-user-gesture-required', '--disable-features=CalculateNativeWinOcclusion', '--hide-scrollbars'],
});
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const consoleErrors = [];
const pageErrors = [];
const badResponses = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', (e) => pageErrors.push(String(e.message || e)));
page.on('response', (r) => { if (r.status() >= 400) badResponses.push(`${r.status()} ${r.url()}`); });

const ev = (fn, arg) => page.evaluate(fn, arg);
const state = () => ev(() => { const s = window.__app.state; return { coverOpen: s.coverOpen, ci: s.chapterIndex, si: s.sceneIndex, time: s.time, duration: s.duration, playing: s.playing, ended: s.ended, drawer: s.drawer, encyTab: s.encyTab, cc: s.cc, muted: s.muted, speed: s.speed, endedFlag: s.ended }; });
const blur = () => ev(() => { try { document.activeElement && document.activeElement.blur && document.activeElement.blur(); } catch { /* */ } });
const press = async (key, wait = 140) => { await page.keyboard.press(key); await sleep(wait); };

try {
  // =========================================================================
  await page.goto(URL_APP, { waitUntil: 'networkidle' });
  await ev(() => { try { localStorage.clear(); } catch { /* */ } });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await ev(async () => { await document.fonts.ready; if (window.__app.imagesReady) await window.__app.imagesReady; });
  await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
  await sleep(350);

  // --- A. Veri bütünlüğü ---------------------------------------------------
  const d = await ev(() => {
    const A = window.__app;
    const chs = A.chapters;
    const scenes = chs.flatMap((c) => c.scenes);
    return {
      chapters: chs.length,
      scenes: scenes.length,
      counts: chs.map((c) => c.scenes.length),
      uniqueIds: new Set(scenes.map((s) => s.id)).size,
      quiz: chs.reduce((a, c) => a + c.quiz.length, 0),
      quizPer: chs.map((c) => c.quiz.length),
      quizValid: chs.every((c) => c.quiz.every((q) => q.options.length === 4 && q.answer >= 0 && q.answer < 4 && q.explain.length > 30 && q.q.length > 10)),
      deepMin: Math.min(...chs.map((c) => (c.deep || '').length)),
      deepTotal: chs.reduce((a, c) => a + (c.deep || '').length, 0),
      deepOk: chs.every((c) => (c.deep.match(/class="worked"/g) || []).length >= 3 && c.deep.includes('callout warn') && c.deep.includes('callout field') && c.deep.includes('$$') && !c.deep.includes('hazırlanıyor')),
      manifestCount: Object.keys(A.manifest.scenes || {}).length,
      totalSec: A.totalNarrationSeconds(),
      narrationCount: scenes.filter((s) => s.narration && s.narration.split(/\s+/).length >= 70).length,
      narrationWordsOk: scenes.every((s) => { const w = s.narration.trim().split(/\s+/).length; return w >= 70 && w <= 112; }),
      titles: chs.map((c) => c.title),
      hasLabCtl: !!A.getLabCtl(),
      oldKey: localStorage.getItem('sifirdan-gigabite-v1'),
      keyList: Object.keys(localStorage),
    };
  });
  check('13 bölüm yüklü', d.chapters === 13, String(d.chapters));
  check('56 sahne yüklü', d.scenes === 56, String(d.scenes));
  check('Bölüm sahne dağılımı brief ile aynı (3,5,5,5,4,4,5,5,4,4,4,4,4)', JSON.stringify(d.counts) === JSON.stringify([3, 5, 5, 5, 4, 4, 5, 5, 4, 4, 4, 4, 4]), d.counts.join(','));
  check('Sahne id’leri benzersiz', d.uniqueIds === 56, String(d.uniqueIds));
  check('26 quiz sorusu (her bölümde 2)', d.quiz === 26 && d.quizPer.every((n) => n === 2), String(d.quiz));
  check('Quiz seçenek/cevap/açıklamaları geçerli', d.quizValid);
  check('Her bölümde derinleşme (≥3 çözümlü örnek, uyarı, saha notu, KaTeX)', d.deepOk, `min ${d.deepMin} karakter`);
  check('Toplam derinleşme ≥ 65.000 karakter', d.deepTotal >= 65000, `${d.deepTotal} karakter`);
  check('Tüm sahnelerin anlatımı 70–112 kelime', d.narrationWordsOk && d.narrationCount === 56, `${d.narrationCount}/56`);
  check('Ses manifesti 56 sahneyi kapsıyor', d.manifestCount === 56, String(d.manifestCount));
  check('Toplam ses süresi 44–47 dk aralığında', d.totalSec >= 44 * 60 && d.totalSec <= 47.5 * 60, `${(d.totalSec / 60).toFixed(2)} dk (${Math.round(d.totalSec)} sn)`);
  check('Laboratuvar denetleyicisi hazır', d.hasLabCtl);
  check('Eski ders localStorage anahtarı yok', d.oldKey === null && !d.keyList.some((k) => /gigabit|sifirdan-gigabite/.test(k)), d.keyList.join(','));

  // --- B. Kapak -------------------------------------------------------------
  const cover0 = await ev(() => {
    const cv = document.getElementById('cover-canvas');
    const c2 = cv.getContext('2d');
    let nonZero = 0;
    try { const img = c2.getImageData(0, 0, Math.min(cv.width, 400), Math.min(cv.height, 300)).data; for (let i = 0; i < img.length; i += 4) if (img[i] + img[i + 1] + img[i + 2] > 24) nonZero++; } catch { /* */ }
    return {
      coverOpen: window.__app.state.coverOpen,
      dataCover: document.getElementById('app').dataset.cover,
      coverHidden: document.getElementById('cover').classList.contains('hidden'),
      title: document.querySelector('.cover-title').textContent.replace(/\s+/g, ' ').trim(),
      kicker: document.querySelector('.cover-kicker').textContent,
      meta: [...document.querySelectorAll('#cover-meta strong')].map((e) => e.textContent.trim()),
      titleFont: getComputedStyle(document.querySelector('.cover-title .grad')).backgroundImage || getComputedStyle(document.querySelector('.cover-title .grad')).color,
      canvasPainted: nonZero > 500,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      startVisible: (() => { const r = document.getElementById('btn-start').getBoundingClientRect(); return r.width > 100 && r.height > 30 && r.top < window.innerHeight && r.left >= 0; })(),
    };
  });
  check('Kapak açılışta görünür', cover0.coverOpen && cover0.dataCover === 'true' && !cover0.coverHidden);
  check('Kapak başlığı “SIFIRDAN RF’E”', /SIFIRDAN/.test(cover0.title) && /RF'E/.test(cover0.title), cover0.title);
  check('Kapak kicker brief ile aynı', cover0.kicker.includes('İLETİM HATTINDAN ANTENE'));
  check('Kapak meta: 13 bölüm, 56 sahne, ≈ dk, 6 lab', cover0.meta[0] === '13' && cover0.meta[1] === '56' && /≈\s*\d+\s*dk/.test(cover0.meta[2]) && cover0.meta[3] === '6', cover0.meta.join(' | '));
  check('Kapak canvas’ı çiziliyor (boş değil)', cover0.canvasPainted);
  check('Kapak yatay taşma yok', cover0.overflow <= 1, `${cover0.overflow}px`);
  check('“Yolculuğu Başlat” düğmesi görünür', cover0.startVisible);

  // --- C. Başlatma ----------------------------------------------------------
  await page.click('#btn-start');
  await sleep(800);
  let s = await state();
  await ev(() => window.__app.pause({ save: false, pulse: false }));
  await sleep(250);
  s = await state();
  check('Başlat: kapak kapanır, sinema açılır', !s.coverOpen && s.ci === 0 && s.si === 0, `ci=${s.ci} si=${s.si}`);
  const c0 = await ev(() => ({
    nowScene: document.getElementById('now-scene').textContent,
    nowTitle: document.getElementById('now-title').textContent,
    canvasW: document.getElementById('stage-canvas').width,
    canvasH: document.getElementById('stage-canvas').height,
    audioSrc: (document.getElementById('narration-audio') || {}).src || '',
    cinemaAria: document.getElementById('cinema').getAttribute('aria-hidden'),
  }));
  check('İlk sahne başlığı ve sahne sayacı doğru', c0.nowScene === 'BÖLÜM 00 · SAHNE 1 / 3' && c0.nowTitle.length > 5, `${c0.nowScene} · ${c0.nowTitle}`);
  check('Sahne canvas’ı 16:9 yüksek çözünürlüklü', c0.canvasW >= 1600 && Math.abs(c0.canvasW / c0.canvasH - 16 / 9) < 0.02, `${c0.canvasW}×${c0.canvasH}`);
  check('İlk sahnenin ses dosyası yüklü', /ch00-s1\.mp3/.test(c0.audioSrc), c0.audioSrc.split('/').pop());

  // --- D. Oynat / duraklat ---------------------------------------------------
  await page.click('#btn-play');
  await sleep(1200);
  s = await state();
  const playInfo = await ev(() => { const a = document.getElementById('narration-audio'); return { t: a.currentTime, paused: a.paused, ready: a.readyState }; });
  check('Oynat düğmesi oynatmayı başlatır', s.playing === true);
  check('Ses/zaman ilerliyor', s.time > 0.2 || playInfo.t > 0.2, `state.time=${s.time.toFixed(2)} audio.currentTime=${playInfo.t.toFixed(2)}`);
  await page.click('#btn-play');
  await sleep(300);
  s = await state();
  check('Oynat düğmesi duraklatır', s.playing === false);

  // --- E. Altyazı, CC, ses, hız ---------------------------------------------
  await ev(() => { const A = window.__app; A.seek(A.state.duration * 0.5, { noSave: true }); });
  await sleep(350);
  const cap = await ev(() => {
    const words = [...document.querySelectorAll('#captions .w')];
    const cur = document.querySelectorAll('#captions .w.cur').length;
    const done = document.querySelectorAll('#captions .w.done').length;
    const A = window.__app;
    const sc = A.currentScene();
    const narrTokens = sc.narration.trim().split(/\s+/).length;
    const cr = document.getElementById('captions').getBoundingClientRect();
    const kr = document.getElementById('console').getBoundingClientRect();
    return { total: words.length, narrTokens, cur, done, captionBottom: cr.bottom, consoleTop: kr.top, capW: cr.width, capH: cr.height, curWord: (document.querySelector('#captions .w.cur') || {}).textContent || '' };
  });
  check('Altyazı tüm anlatım kelimelerini içeriyor (eksiksiz)', cap.total === cap.narrTokens && cap.total > 60, `${cap.total}/${cap.narrTokens} kelime`);
  check('Kelime kelime vurgu çalışıyor (seek sonrası cur+done)', cap.cur === 1 && cap.done > 5 && cap.done < cap.total - 3, `cur=${cap.cur} done=${cap.done} (${cap.curWord})`);
  check('Masaüstünde altyazı konsolla çakışmıyor', cap.captionBottom <= cap.consoleTop + 1 && cap.capH > 20, `caption.bottom=${cap.captionBottom.toFixed(1)} console.top=${cap.consoleTop.toFixed(1)}`);
  await page.click('#btn-cc');
  await sleep(180);
  let ccState = await ev(() => ({ cc: window.__app.state.cc, off: document.getElementById('captions').classList.contains('off') }));
  check('CC düğmesi altyazıyı kapatır', ccState.cc === false && ccState.off === true);
  await page.click('#btn-cc');
  await sleep(180);
  ccState = await ev(() => ({ cc: window.__app.state.cc, off: document.getElementById('captions').classList.contains('off') }));
  check('CC düğmesi altyazıyı geri açar', ccState.cc === true && ccState.off === false);
  await page.click('#btn-mute');
  await sleep(180);
  let muteState = await ev(() => ({ muted: window.__app.state.muted, audioMuted: document.getElementById('narration-audio').muted, label: document.getElementById('btn-mute').getAttribute('aria-label') }));
  check('Sessize alma düğmesi çalışır', muteState.muted === true && muteState.audioMuted === true, muteState.label);
  await page.click('#btn-mute');
  await sleep(150);
  await page.click('#btn-speed');
  await sleep(150);
  let sp = await ev(() => ({ speed: window.__app.state.speed, label: document.getElementById('btn-speed').textContent.trim() }));
  check('Hız düğmesi 1× → 1,25× döngüsü', sp.speed === 1.25 && /1[.,]25/.test(sp.label), `${sp.speed} (${sp.label})`);
  for (let i = 0; i < 4; i++) { await page.click('#btn-speed'); await sleep(90); }
  sp = await ev(() => ({ speed: window.__app.state.speed, label: document.getElementById('btn-speed').textContent.trim() }));
  check('Hız döngüsü 1×’e geri döner', sp.speed === 1, `${sp.speed}`);

  // --- F. Zaman çizelgesi ve sahne gezinme ----------------------------------
  await ev(() => window.__app.seek(2, { noSave: true }));
  await sleep(150);
  const tl = await ev(() => ({
    segs: document.querySelectorAll('#tl-track .tl-seg').length,
    active: [...document.querySelectorAll('#tl-track .tl-seg')].findIndex((e) => e.classList.contains('active')),
    firstFill: document.querySelector('#tl-track .tl-seg .tl-seg-fill').style.width,
    width: document.getElementById('timeline').getBoundingClientRect().width,
    label: document.getElementById('time-label').textContent,
  }));
  check('Zaman çizelgesi 3 sahne segmenti ve ilk segment aktif', tl.segs === 3 && tl.active === 0 && tl.width > 300, `${tl.segs} seg, ${Math.round(tl.width)}px, ${tl.label}`);
  const segBox = await page.locator('#tl-track .tl-seg[data-scene="2"]').boundingBox();
  await page.mouse.click(segBox.x + segBox.width * 0.5, segBox.y + segBox.height * 0.5);
  await sleep(450);
  s = await state();
  check('Zaman çizelgesine tıklamak sahneyi değiştirir', s.si === 2 && s.ended === false, `si=${s.si} t=${s.time.toFixed(1)}`);
  await ev(() => { window.__app.loadScene(0, 0, { autoplay: false, announce: false }); });
  await sleep(300);
  await page.click('#btn-next');
  await sleep(400);
  let np = await ev(() => ({ si: window.__app.state.sceneIndex, label: document.getElementById('now-scene').textContent }));
  check('Sonraki sahne düğmesi çalışır', np.si === 1 && np.label === 'BÖLÜM 00 · SAHNE 2 / 3', np.label);
  await page.click('#btn-prev');
  await sleep(400);
  np = await ev(() => ({ si: window.__app.state.sceneIndex, label: document.getElementById('now-scene').textContent }));
  check('Önceki sahne düğmesi çalışır', np.si === 0 && np.label === 'BÖLÜM 00 · SAHNE 1 / 3', np.label);

  // --- G. Klavye kısayolları ------------------------------------------------
  await blur();
  await press('n', 350);
  s = await state();
  check('Kısayol N → sonraki sahne', s.si === 1, `si=${s.si}`);
  await blur();
  await press('Shift+ArrowLeft', 350);
  s = await state();
  check('Kısayol Shift+← → önceki sahne', s.si === 0, `si=${s.si}`);
  await blur();
  await press('Shift+ArrowRight', 350);
  s = await state();
  check('Kısayol Shift+→ → sonraki sahne', s.si === 1, `si=${s.si}`);
  await ev(() => window.__app.seek(5, { noSave: true }));
  await blur();
  await press('ArrowRight', 180);
  const tR = (await state()).time;
  await press('ArrowLeft', 180);
  const tL = (await state()).time;
  check('Kısayol ←/→ 5 saniye sarar', Math.abs(tR - 10) < 0.6 && Math.abs(tL - 5) < 0.6, `→ ${tR.toFixed(1)} sn, ← ${tL.toFixed(1)} sn`);
  await blur();
  await press('Space', 700);
  const sp1 = (await state()).playing;
  await blur();
  await press('Space', 300);
  const sp2 = (await state()).playing;
  check('Kısayol Boşluk oynat/duraklat', sp1 === true && sp2 === false);
  await blur();
  await press('c', 160);
  const ccOff = await ev(() => window.__app.state.cc === false && document.getElementById('captions').classList.contains('off'));
  await blur();
  await press('c', 160);
  const ccOn = await ev(() => window.__app.state.cc === true && !document.getElementById('captions').classList.contains('off'));
  check('Kısayol C altyazıları açar/kapatır', ccOff && ccOn);
  await blur();
  await press('m', 160);
  const mOn = await ev(() => window.__app.state.muted === true && document.getElementById('narration-audio').muted === true);
  await blur();
  await press('m', 160);
  const mOff = await ev(() => window.__app.state.muted === false);
  check('Kısayol M sesi kapatır/açar', mOn && mOff);
  await blur();
  await press('s', 160);
  const spKey = (await state()).speed;
  check('Kısayol S oynatma hızını değiştirir', spKey === 1.25, `${spKey}×`);
  for (let i = 0; i < 4; i++) { await blur(); await press('s', 90); }
  await blur();
  await press('b', 450);
  const sb = await ev(() => ({
    drawer: window.__app.state.drawer,
    open: document.getElementById('sidebar').classList.contains('open'),
    cards: document.querySelectorAll('#sidebar-list .ch-card').length,
    firstTitle: (document.querySelector('#sidebar-list .ch-card .ch-title') || {}).textContent || '',
    durationsOk: [...document.querySelectorAll('#sidebar-list .ch-card .ch-dur')].every((e) => /^\d{1,2}d? ?\d{0,2}:?\d{0,2}$/.test(e.textContent.trim()) || /^\d+:\d{2}$/.test(e.textContent.trim())),
    lastTitle: [...document.querySelectorAll('#sidebar-list .ch-card .ch-title')].pop()?.textContent || '',
  }));
  check('Kısayol B bölüm çekmecesini açar', sb.drawer === 'sidebar' && sb.open === true);
  check('Bölüm çekmecesinde 13 bölüm kartı ve konular', sb.cards === 13 && sb.firstTitle.length > 3 && sb.lastTitle.length > 3, `${sb.cards} kart · ilk: ${sb.firstTitle} · son: ${sb.lastTitle}`);
  await press('Escape', 350);
  s = await state();
  check('Escape çekmeceyi kapatır', s.drawer === null && !(await ev(() => document.getElementById('sidebar').classList.contains('open'))));
  await blur();
  await press('d', 600);
  const dp = await ev(() => {
    const A = window.__app; const body = document.getElementById('ency-body');
    return { drawer: A.state.drawer, tab: A.state.encyTab, katex: body.querySelectorAll('.katex').length, display: body.querySelectorAll('.katex-display').length, err: body.querySelectorAll('.katex-error').length, raw: body.innerText.includes('$$') || body.innerText.includes('\\frac'), title: document.getElementById('ency-title').textContent };
  });
  check('Kısayol D derinleşme panelini açar', dp.drawer === 'ency' && dp.tab === 'deep');
  check('Derinleşme notu KaTeX ile dizilir', dp.katex >= 8 && dp.display >= 2 && dp.err === 0 && !dp.raw, `${dp.katex} formül, ${dp.display} blok`);
  await press('Escape', 350);
  check('Escape ansiklopediyi kapatır', (await state()).drawer === null);
  await blur();
  await press('l', 600);
  const labKeyOpen = await ev(() => ({ open: window.__app.getLabCtl().isOpen(), id: window.__app.getLabCtl().currentId(), overlay: document.getElementById('lab-overlay').classList.contains('open') }));
  check('Kısayol L laboratuvarı açar', labKeyOpen.open && labKeyOpen.overlay && !!labKeyOpen.id, labKeyOpen.id);
  await press('Escape', 350);
  const labKeyClosed = await ev(() => ({ open: window.__app.getLabCtl().isOpen(), overlay: document.getElementById('lab-overlay').classList.contains('open') }));
  check('Escape laboratuvarı kapatır', !labKeyClosed.open && !labKeyClosed.overlay);

  // --- H. Bölüm gezinme + tüm bölümlerde derinleşme/KaTeX --------------------
  await blur();
  await press('b', 400);
  await page.click('.ch-card[data-chapter="6"]');
  await sleep(650);
  await ev(() => window.__app.pause({ save: false, pulse: false }));
  s = await state();
  const navCh6 = await ev(() => ({ label: document.getElementById('now-scene').textContent, title: document.getElementById('now-title').textContent, drawer: window.__app.state.drawer, segs: document.querySelectorAll('#tl-track .tl-seg').length }));
  check('Çekmeceden bölüm seçimi bölümü açar', s.ci === 6 && s.si === 0 && navCh6.drawer === null && navCh6.label === 'BÖLÜM 06 · SAHNE 1 / 5' && navCh6.segs === 5, `${navCh6.label} · ${navCh6.title}`);
  const deepAll = [];
  for (let ci = 0; ci < 13; ci++) {
    deepAll.push(await ev((ci) => {
      const A = window.__app;
      A.loadScene(ci, 0, { autoplay: false, announce: false });
      A.pause({ save: false, pulse: false });
      A.openDrawer('ency', 'deep');
      const body = document.getElementById('ency-body');
      const r = { ci, katex: body.querySelectorAll('.katex').length, err: body.querySelectorAll('.katex-error').length, worked: body.querySelectorAll('.worked').length, warn: body.querySelectorAll('.callout.warn').length, field: body.querySelectorAll('.callout.field').length, len: body.innerText.length, rawDollar: body.innerText.includes('$$') };
      A.closeDrawer(true);
      return r;
    }, ci));
    await sleep(40);
  }
  check('13 bölümün derinleşmesi KaTeX hatasız açılır', deepAll.every((r) => r.katex >= 6 && r.err === 0 && !r.rawDollar), deepAll.map((r) => r.katex).join(','));
  check('Her derinleşmede 3+ çözümlü örnek, uyarı ve saha notu DOM’da var', deepAll.every((r) => r.worked >= 3 && r.warn >= 1 && r.field >= 1 && r.len > 1500), deepAll.map((r) => r.worked).join(','));

  // --- I. Mini test + localStorage ------------------------------------------
  await ev(() => { const A = window.__app; A.loadScene(0, 0, { autoplay: false, announce: false }); A.openDrawer('ency', 'quiz'); });
  await sleep(350);
  const qMeta = await ev(() => {
    const A = window.__app;
    return { qs: document.querySelectorAll('.quiz-q').length, opts: document.querySelectorAll('.quiz-opt').length, score: document.querySelector('.quiz-score').textContent.trim(), answers: A.chapters[0].quiz.map((q) => q.answer) };
  });
  check('Mini test 2 soru ve 8 seçenek gösterir', qMeta.qs === 2 && qMeta.opts === 8, qMeta.score);
  const wrong0 = (qMeta.answers[0] + 1) % 4;
  await page.click(`.quiz-opt[data-quiz-q="0"][data-quiz-opt="${wrong0}"]`);
  await sleep(250);
  const qWrong = await ev(() => ({
    wrong: document.querySelectorAll('.quiz-opt.wrong').length,
    correct: document.querySelectorAll('.quiz-opt.correct').length,
    exp: document.querySelectorAll('.quiz-exp').length,
    expStrong: (document.querySelector('.quiz-exp strong') || {}).textContent || '',
    saved: (() => { try { return JSON.parse(localStorage.getItem('gorsel-dersler-rf-v1') || 'null'); } catch { return null; } })(),
    keys: Object.keys(localStorage),
  }));
  check('Yanlış cevap anında değerlendirilir ve açıklama gösterilir', qWrong.wrong === 1 && qWrong.correct === 1 && qWrong.exp === 1 && /Doğru cevap/.test(qWrong.expStrong), qWrong.expStrong.trim());
  check('Quiz sonucu gorsel-dersler-rf-v1 anahtarına kaydedilir', qWrong.keys.includes('gorsel-dersler-rf-v1') && Array.isArray(qWrong.saved?.quiz?.['0']) && qWrong.saved.quiz['0'][0] === wrong0, qWrong.keys.join(','));
  const wrong1 = (qMeta.answers[1] + 1) % 4;
  await page.click(`.quiz-opt[data-quiz-q="1"][data-quiz-opt="${wrong1}"]`);
  await sleep(250);
  const qAllWrong = await ev(() => ({ resets: document.querySelectorAll('.quiz-reset').length, score: document.querySelector('.quiz-score').textContent.trim(), foot: (document.querySelector('.quiz-foot') || {}).innerText || '' }));
  check('İki soru yanlış cevaplanınca skor 0/2 ve “Tekrar dene” görünür', qAllWrong.resets === 1 && qAllWrong.score === 'SKOR 0 / 2', qAllWrong.score);
  await page.click('.quiz-reset');
  await sleep(250);
  const qReset = await ev(() => ({ enabled: [...document.querySelectorAll('.quiz-opt')].filter((b) => !b.disabled).length, exp: document.querySelectorAll('.quiz-exp').length, resets: document.querySelectorAll('.quiz-reset').length }));
  check('“Tekrar dene” testi sıfırlar', qReset.enabled === 8 && qReset.exp === 0 && qReset.resets === 0);
  await page.click(`.quiz-opt[data-quiz-q="0"][data-quiz-opt="${qMeta.answers[0]}"]`);
  await sleep(160);
  await page.click(`.quiz-opt[data-quiz-q="1"][data-quiz-opt="${qMeta.answers[1]}"]`);
  await sleep(220);
  const qDone = await ev(() => ({
    score: document.querySelector('.quiz-score').textContent.trim(),
    exps: [...document.querySelectorAll('.quiz-exp strong')].map((e) => e.textContent.trim()),
    quiz: (() => { try { return JSON.parse(localStorage.getItem('gorsel-dersler-rf-v1') || 'null')?.quiz?.['0']; } catch { return null; } })(),
  }));
  check('Doğru cevaplar skoru 2/2 yapar ve kaydedilir', qDone.score === 'SKOR 2 / 2' && qDone.exps.length === 2 && qDone.exps.every((t) => t.startsWith('Doğru')) && JSON.stringify(qDone.quiz) === JSON.stringify(qMeta.answers), `${qDone.score} · ${JSON.stringify(qDone.quiz)}`);

  // --- J. Sözlük ------------------------------------------------------------
  await page.click('.ency-tab[data-tab="glossary"]');
  await sleep(350);
  const gl0 = await ev(() => ({ items: document.querySelectorAll('.gloss-item').length, chips: document.querySelectorAll('.g-chip').length, count: document.querySelector('.gloss-count').textContent.trim() }));
  check('Sözlük 174 terim ve 14 bölüm çipi gösterir', gl0.items === 174 && gl0.chips === 14 && gl0.count.includes('174 terim'), `${gl0.items} terim, ${gl0.chips} çip`);
  await page.fill('#gloss-input', 'vswr');
  await sleep(300);
  const gl1 = await ev(() => ({ items: document.querySelectorAll('.gloss-item').length, count: document.querySelector('.gloss-count').textContent.trim(), hasVswr: [...document.querySelectorAll('.gloss-term strong')].some((e) => /VSWR/i.test(e.textContent)), defs: [...document.querySelectorAll('.gloss-def')].every((e) => e.textContent.trim().length > 10) }));
  check('Sözlük araması filtreler (vswr)', gl1.items > 0 && gl1.items < 174 && gl1.hasVswr && gl1.defs && /vswr/i.test(gl1.count), gl1.count);
  await page.fill('#gloss-input', '');
  await sleep(250);
  await page.click('.g-chip[data-gch="2"]');
  await sleep(300);
  const gl2 = await ev(() => ({ items: document.querySelectorAll('.gloss-item').length, chs: [...document.querySelectorAll('.gloss-item .gloss-ch')].map((e) => e.textContent.trim()), count: document.querySelector('.gloss-count').textContent.trim() }));
  check('Sözlük bölüm filtresi yalnızca o bölüm terimlerini gösterir', gl2.items > 5 && gl2.items < 174 && gl2.chs.every((c) => c === 'B02'), `${gl2.items} terim (${gl2.count})`);
  await page.click('.g-chip[data-gch="all"]');
  await sleep(250);
  await page.fill('#gloss-input', 'zzzzqqq');
  await sleep(250);
  const gl3 = await ev(() => ({ empty: document.querySelectorAll('.gloss-empty').length, items: document.querySelectorAll('.gloss-item').length }));
  check('Sözlük boş sonuç durumu gösterir', gl3.empty === 1 && gl3.items === 0);
  await page.fill('#gloss-input', '');
  await sleep(200);
  await ev(() => window.__app.closeDrawer(true));

  // --- K. Tarihçe -----------------------------------------------------------
  await ev(() => window.__app.openDrawer('ency', 'timeline'));
  await sleep(500);
  for (let i = 0; i < 18; i++) { await ev((i) => { const b = document.getElementById('ency-body'); b.scrollTop = i * 420; }, i); await sleep(120); }
  await sleep(600);
  const tlc = await ev(() => {
    const b = document.getElementById('ency-body');
    const imgs = [...document.querySelectorAll('.tl-item img')];
    return {
      items: document.querySelectorAll('.tl-item').length,
      imgs: imgs.length,
      loaded: imgs.filter((i) => i.complete && i.naturalWidth > 0).length,
      credits: [...document.querySelectorAll('.tl-item .tl-credit')].filter((e) => e.textContent.trim().length > 5).length,
      overflow: b.scrollWidth - b.clientWidth,
      years: [...document.querySelectorAll('.tl-year')].map((e) => e.textContent.trim()),
    };
  });
  check('Tarihçe 16 durak içerir', tlc.items === 16 && tlc.years[0].length > 0 && tlc.years[15].length > 0, `${tlc.items} durak: ${tlc.years[0]} → ${tlc.years[15]}`);
  check('Tarihçede ≥14 gerçek fotoğraf yükleniyor', tlc.imgs >= 14 && tlc.loaded >= 14, `${tlc.loaded}/${tlc.imgs} yüklendi`);
  check('Tarihçe görsellerinin künyesi ve düzeni sağlam', tlc.credits === tlc.items && tlc.overflow <= 2, `${tlc.credits} künye, taşma ${tlc.overflow}px`);

  // --- L. Formül föyü -------------------------------------------------------
  await page.click('.ency-tab[data-tab="formulas"]');
  await sleep(350);
  const fm = await ev(() => {
    const body = document.getElementById('ency-body');
    return { fcards: body.querySelectorAll('.fcard').length, katex: body.querySelectorAll('.katex').length, err: body.querySelectorAll('.katex-error').length, raw: body.innerText.includes('$$'), lead: (body.querySelector('.deep-lead') || {}).textContent || '', overflow: body.scrollWidth - body.clientWidth };
  });
  check('Formül föyü sekmesi kartlar ve KaTeX formülleriyle dolu', fm.fcards >= 12 && fm.katex >= 12 && fm.err === 0 && !fm.raw && /FORMÜL FÖYÜ/.test(fm.lead), `${fm.fcards} kart, ${fm.katex} formül`);
  check('Formül föyü yatay taşmıyor', fm.overflow <= 2, `${fm.overflow}px`);
  await press('Escape', 350);
  check('Formül föyünden Escape ile çıkılır', (await state()).drawer === null);

  // --- M. Altı laboratuvar --------------------------------------------------
  const labs = [
    { id: 'line', ch: 1, title: 'İletim Hattı', slider: '#r-rl', value: '200', ro: 'ro-vswr' },
    { id: 'smith', ch: 2, title: 'Smith', slider: '#r-rl', value: '220', ro: 'ro-vswr' },
    { id: 'vna', ch: 4, title: 'VNA', slider: '#r-f0', value: '2.46', ro: 'ro-s21' },
    { id: 'array', ch: 6, title: 'Dizi', slider: '#r-n', value: '16', ro: 'ro-hpbw' },
    { id: 'friis', ch: 8, title: 'Friis', slider: '#r-d', value: '100', ro: 'ro-fspl' },
    { id: 'noise', ch: 9, title: 'Gürültü', slider: '#r-nfl', value: '3', ro: 'ro-nf' },
  ];
  for (const lab of labs) {
    await ev((id) => window.__app.openLab(id), lab.id);
    await sleep(650);
    const lo = await ev(() => {
      const ov = document.getElementById('lab-overlay');
      const cv = document.getElementById('lab-canvas');
      const A = window.__app;
      return {
        open: ov.classList.contains('open') && ov.getAttribute('aria-hidden') === 'false' && A.getLabCtl().isOpen(),
        id: A.getLabCtl().currentId(),
        title: document.getElementById('lab-top-title').textContent,
        navTabs: document.querySelectorAll('#lab-nav .lab-tab').length,
        activeTab: (document.querySelector('#lab-nav .lab-tab.active') || {}).dataset?.lab || '',
        canvas: !!cv && cv.width > 400 && cv.height > 200,
        ranges: document.querySelectorAll('#lab-main input[type="range"]').length,
        controls: document.querySelectorAll('#lab-main input[type="range"], #lab-main [role="group"] button, #lab-main [role="switch"]').length,
        readouts: document.querySelectorAll('#lab-main [data-ro]').length,
        labOpenClass: document.body.classList.contains('lab-open'),
      };
    });
    check(`Lab [${lab.id}] açılır, başlık/sekme doğru`, lo.open && lo.id === lab.id && lo.labOpenClass && lo.navTabs === 6 && lo.activeTab === lab.id, `${lo.title} · ${lo.navTabs} sekme`);
    check(`Lab [${lab.id}] canvas ve kontrolleri çizer`, lo.canvas && lo.ranges >= 3 && lo.controls >= 4 && lo.readouts >= 5, `${lo.ranges} kaydırıcı, ${lo.controls} kontrol, ${lo.readouts} okuma`);
    const inter = await ev(({ slider, value, ro }) => {
      const inp = document.querySelector(slider);
      const out = () => { const el = document.querySelector(`[data-ro="${ro}"]`); return el ? el.textContent : ''; };
      const before = out();
      if (inp) { inp.value = value; inp.dispatchEvent(new Event('input', { bubbles: true })); }
      return new Promise((res) => setTimeout(() => { try { res({ before, after: out(), exists: !!inp }); } catch (e) { res({ before, after: '', exists: false, err: String(e) }); } }, 400));
    }, lab);
    check(`Lab [${lab.id}] etkileşimi okumaları günceller`, inter.exists && inter.after.length > 0 && inter.after !== inter.before, `${inter.before.trim()} → ${inter.after.trim()}`);
    await page.click('#lab-close');
    await sleep(300);
    const lc = await ev(() => ({ open: window.__app.getLabCtl().isOpen(), overlay: document.getElementById('lab-overlay').classList.contains('open'), body: document.body.classList.contains('lab-open') }));
    check(`Lab [${lab.id}] kapatma düğmesiyle kapanır`, !lc.open && !lc.overlay && !lc.body);
  }

  // --- N. Friis lab: negatif SNR'de pozitif Shannon kapasitesi ----------------
  await ev(() => window.__app.openLab('friis'));
  await sleep(500);
  const friisWeak = await ev(() => {
    const set = (id, v) => { const el = document.getElementById(id); if (el) { el.value = String(v); el.dispatchEvent(new Event('input', { bubbles: true })); } };
    const ro = (id) => { const el = document.querySelector(`[data-ro="${id}"]`); return el ? el.textContent.trim() : ''; };
    set('r-f', 28); set('r-d', 100); set('r-pt', 0); set('r-gt', 0); set('r-gr', 0); set('r-le', 50); set('r-b', 10); set('r-nf', 15); set('r-rain', 100);
    return new Promise((res) => setTimeout(() => { try { res({ snr: ro('ro-snr'), cap: ro('ro-cap'), pr: ro('ro-pr'), margin: ro('ro-margin') }); } catch (e) { res({ snr: '', cap: '', pr: '', margin: '' }); } }, 600));
  });
  const capNum = parseFloat((friisWeak.cap.match(/([\d.,]+)(?:×10⁻[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?\s*bit\/s/) || [])[1]?.replace(',', '.') || '0');
  check('Friis lab: aşırı kayıpta SNR negatif ve uyarı gösterilir', /−|-\d/.test(friisWeak.snr) && friisWeak.snr.includes('⚠') && /−|-\d/.test(friisWeak.margin), `SNR ${friisWeak.snr} · marj ${friisWeak.margin}`);
  check('Friis lab: SNR < 0 iken Shannon kapasitesi pozitif ama zayıf etiketli', friisWeak.cap.includes('zayıf; SNR < 0') && capNum > 0, `${capNum} · ${friisWeak.cap}`);
  await page.click('#seg-preset button[data-v="5g"]');
  await sleep(500);
  const friisOk = await ev(() => {
    const ro = (id) => { const el = document.querySelector(`[data-ro="${id}"]`); return el ? el.textContent.trim() : ''; };
    return { snr: ro('ro-snr'), cap: ro('ro-cap'), active: (document.querySelector('#seg-preset button.active') || {}).dataset?.v || '' };
  });
  check('Friis lab: 5G senaryosunda SNR pozitif ve kapasite Gbit/s mertebesinde', !friisOk.snr.includes('⚠') && /^[\d.,]+ dB$/.test(friisOk.snr) && /Gbit\/s|Mbit\/s/.test(friisOk.cap) && friisOk.active === '5g', `${friisOk.snr} · ${friisOk.cap}`);
  await page.click('#lab-close');
  await sleep(300);
  await ev(() => window.__app.openLab('vna'));
  await sleep(400);
  await page.click('#lab-open-chapter');
  await sleep(800);
  await ev(() => window.__app.pause({ save: false, pulse: false }));
  s = await state();
  const labToCh = await ev(() => ({ label: document.getElementById('now-scene').textContent, open: window.__app.getLabCtl().isOpen() }));
  check('Lab “İlgili bölümü aç” doğru bölüme gider ve lab kapanır', s.ci === 4 && s.si === 0 && !labToCh.open && labToCh.label.startsWith('BÖLÜM 04'), labToCh.label);

  // --- O. Bölüm sonu ve final kartları --------------------------------------
  await ev(() => { const A = window.__app; A.loadScene(0, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.finishChapter(); });
  await sleep(450);
  const end1 = await ev(() => {
    const ec = document.getElementById('end-card');
    return {
      show: ec.classList.contains('show'), aria: ec.getAttribute('aria-hidden'), text: ec.innerText,
      actions: [...ec.querySelectorAll('[data-end-action]')].map((b) => b.dataset.endAction),
      ended: window.__app.state.ended,
    };
  });
  check('Bölüm sonu kartı açılır ve sonraki bölümü önerir', end1.show && end1.aria === 'false' && end1.ended && end1.text.includes('BÖLÜM 00 TAMAMLANDI') && end1.text.includes('Sıradaki durak') && end1.actions.includes('next'), end1.actions.join(','));
  await page.click('#end-card [data-end-action="next"]');
  await sleep(700);
  await ev(() => window.__app.pause({ save: false, pulse: false }));
  s = await state();
  const endNext = await ev(() => ({ show: document.getElementById('end-card').classList.contains('show'), label: document.getElementById('now-scene').textContent }));
  check('Bölüm sonu “Sonraki Bölüm” düğmesi bölüm 01’i açar', s.ci === 1 && s.si === 0 && !endNext.show, endNext.label);
  await ev(() => { const A = window.__app; A.loadScene(12, 3, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.finishChapter(); });
  await sleep(450);
  const endF = await ev(() => {
    const ec = document.getElementById('end-card');
    return { show: ec.classList.contains('show'), text: ec.innerText, actions: [...ec.querySelectorAll('[data-end-action]')].map((b) => b.dataset.endAction) };
  });
  check('Final kartı “YOLCULUK TAMAMLANDI” ve doğru istatistikleri gösterir', endF.show && endF.text.includes('YOLCULUK TAMAMLANDI') && endF.text.includes("Sıfırdan RF'e — ve ötesi") && /13\s*bölüm/.test(endF.text) && /56\s*sahne/.test(endF.text) && /6\s*laboratuvar/.test(endF.text) && ['restart', 'labs', 'deep', 'cover'].every((a) => endF.actions.includes(a)), endF.actions.join(','));
  await page.click('#end-card [data-end-action="cover"]');
  await sleep(500);
  const coverBack = await ev(() => ({
    coverOpen: window.__app.state.coverOpen, hidden: document.getElementById('cover').classList.contains('hidden'),
    resumeHidden: document.getElementById('cover-resume').hidden, resumeText: document.getElementById('cover-resume-text').textContent,
    metaDur: document.getElementById('meta-duration').textContent.trim(), totalMin: Math.round(window.__app.totalNarrationSeconds() / 60),
  }));
  check('Final kartından kapağa dönülür ve devam düğmesi görünür', coverBack.coverOpen && !coverBack.hidden && coverBack.resumeHidden === false && /Kaldığın yerden devam et/.test(coverBack.resumeText), coverBack.resumeText);
  check('Kapak süre etiketi gerçek toplam ses süresiyle uyumlu', coverBack.metaDur === `≈ ${coverBack.totalMin} dk`, coverBack.metaDur);

  // --- P. Yeniden yükleme sonrası kaldığın yerden devam ----------------------
  await page.click('#btn-browse');
  await sleep(600);
  await ev(() => { const A = window.__app; A.pause({ save: false, pulse: false }); A.closeDrawer(); A.loadScene(3, 1, { autoplay: false, announce: false }); A.seek(A.state.duration * 0.4); });
  await sleep(450);
  const beforeReload = await ev(() => ({ dur: window.__app.state.duration, t: window.__app.state.time, title: window.__app.currentScene().title }));
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__app, null, { timeout: 20000 });
  await ev(async () => { await document.fonts.ready; if (window.__app.imagesReady) await window.__app.imagesReady; });
  await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
  await sleep(450);
  const afterReload = await ev(() => {
    const r = document.getElementById('cover-resume');
    let saved = null; try { saved = JSON.parse(localStorage.getItem('gorsel-dersler-rf-v1') || 'null'); } catch { /* */ }
    return {
      coverOpen: window.__app.state.coverOpen, resumeHidden: r.hidden, resumeText: document.getElementById('cover-resume-text').textContent,
      savedResume: saved && saved.resume, savedCompleted: saved && Object.keys(saved.completed || {}).length, savedQuiz: saved && saved.quiz && saved.quiz['0'],
      legacy: localStorage.getItem('sifirdan-gigabite-v1'),
      keys: Object.keys(localStorage),
    };
  });
  check('Yeniden yükleme sonrası kapak “kaldığın yerden devam” gösterir', afterReload.coverOpen && !afterReload.resumeHidden && afterReload.resumeText.includes('Bölüm 03') && afterReload.resumeText.includes(beforeReload.title), afterReload.resumeText);
  check('localStorage’da yalnızca gorsel-dersler-rf-v1 ve doğru veriler var', afterReload.keys.includes('gorsel-dersler-rf-v1') && afterReload.legacy === null && afterReload.savedResume?.chapterIndex === 3 && afterReload.savedResume?.sceneIndex === 1 && afterReload.savedCompleted >= 2 && Array.isArray(afterReload.savedQuiz), `completed=${afterReload.savedCompleted}, resume=${JSON.stringify(afterReload.savedResume)}`);
  await page.click('#cover-resume');
  await sleep(1100);
  await ev(() => window.__app.pause({ save: false, pulse: false }));
  await sleep(250);
  s = await state();
  const capCur = await ev(() => ({ cur: document.querySelectorAll('#captions .w.cur').length, total: document.querySelectorAll('#captions .w').length, title: document.getElementById('now-title').textContent }));
  check('Devam et: bölüm 03 sahne 2 ve kayıtlı zamandan başlar', !s.coverOpen && s.ci === 3 && s.si === 1 && s.time >= beforeReload.dur * 0.4 - 1.5 && capCur.title === beforeReload.title, `t=${s.time.toFixed(1)} / ${beforeReload.dur.toFixed(1)} sn · ${capCur.title}`);
  check('Devam eden sahnede altyazı kelimesi senkron', capCur.cur === 1 && capCur.total > 40, `${capCur.total} kelime`);
  await ev(() => window.__app.showCover());
  await sleep(400);

  // --- R. Mobil 390×844 ------------------------------------------------------
  await page.setViewportSize({ width: 390, height: 844 });
  await sleep(450);
  const mobCover = await ev(() => {
    const ov = document.documentElement.scrollWidth - window.innerWidth;
    const b = document.getElementById('btn-start').getBoundingClientRect();
    const title = document.querySelector('.cover-title').getBoundingClientRect();
    const foot = document.querySelector('.cover-foot').getBoundingClientRect();
    return { ov, start: { l: b.left, r: b.right, t: b.top, b: b.bottom, w: b.width }, titleW: title.width, vw: window.innerWidth, vh: window.innerHeight, footBottom: foot.bottom };
  });
  check('Mobil (390×844) kapak yatay taşmıyor', mobCover.ov <= 1, `${mobCover.ov}px`);
  check('Mobil kapak başlık ve başlat düğmesi ekrana sığıyor', mobCover.start.l >= 0 && mobCover.start.r <= mobCover.vw && mobCover.start.w > 150 && mobCover.titleW <= mobCover.vw, `btn ${Math.round(mobCover.start.l)}–${Math.round(mobCover.start.r)}px, başlık ${Math.round(mobCover.titleW)}px`);
  await page.click('#btn-start');
  await sleep(800);
  await ev(() => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(1, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.seek(A.state.duration * 0.5, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await sleep(550);
  const mobCinema = await ev(() => {
    const cr = document.getElementById('captions').getBoundingClientRect();
    const kr = document.getElementById('console').getBoundingClientRect();
    const fr = document.getElementById('stage-frame').getBoundingClientRect();
    const tr = document.querySelector('.top-actions').getBoundingClientRect();
    return { ov: document.documentElement.scrollWidth - window.innerWidth, cr: { l: cr.left, r: cr.right, t: cr.top, b: cr.bottom, h: cr.height, w: cr.width }, kt: kr.top, kb: kr.bottom, frameW: fr.width, frameH: fr.height, topRight: tr.right, vw: window.innerWidth, vh: window.innerHeight, cur: document.querySelectorAll('#captions .w.cur').length };
  });
  check('Mobil sinema görünümü yatay taşmıyor', mobCinema.ov <= 1, `${mobCinema.ov}px`);
  check('Mobilde altyazı konsolun üstünde ve ekran içinde', mobCinema.cr.l >= 0 && mobCinema.cr.r <= mobCinema.vw && mobCinema.cr.b <= mobCinema.kt + 1 && mobCinema.cr.h > 20 && mobCinema.kt < mobCinema.vh, `caption ${Math.round(mobCinema.cr.t)}–${Math.round(mobCinema.cr.b)}px, konsol ${Math.round(mobCinema.kt)}–${Math.round(mobCinema.kb)}px`);
  check('Mobil sahne 16:9 oranını korur, altyazı kelimesi vurgulu', Math.abs(mobCinema.frameW / mobCinema.frameH - 16 / 9) < 0.04 && mobCinema.cur === 1, `${Math.round(mobCinema.frameW)}×${Math.round(mobCinema.frameH)}`);
  await ev(() => window.__app.openDrawer('sidebar'));
  await sleep(500);
  const mobSide = await ev(() => { const sb = document.getElementById('sidebar'); return { ov: document.documentElement.scrollWidth - window.innerWidth, sbOv: sb.scrollWidth - sb.clientWidth, cards: sb.querySelectorAll('.ch-card').length, w: Math.round(sb.getBoundingClientRect().width) }; });
  check('Mobil bölüm çekmecesi taşmıyor (13 kart)', mobSide.ov <= 1 && mobSide.sbOv <= 2 && mobSide.cards === 13, `çekmece ${mobSide.w}px, taşma ${mobSide.ov}/${mobSide.sbOv}px`);
  await ev(() => { window.__app.closeDrawer(true); window.__app.openDrawer('ency', 'deep'); });
  await sleep(500);
  const mobEncy = await ev(() => { const e = document.getElementById('encyclopedia'); const b = document.getElementById('ency-body'); const r = e.getBoundingClientRect(); return { ov: document.documentElement.scrollWidth - window.innerWidth, bOv: b.scrollWidth - b.clientWidth, l: r.left, r: r.right, vw: window.innerWidth, katex: b.querySelectorAll('.katex').length }; });
  check('Mobil ansiklopedi çekmecesi ve KaTeX formülleri taşmıyor', mobEncy.ov <= 1 && mobEncy.bOv <= 2 && mobEncy.l >= -1 && mobEncy.r <= mobEncy.vw + 1 && mobEncy.katex >= 6, `${Math.round(mobEncy.l)}–${Math.round(mobEncy.r)}px, taşma ${mobEncy.ov}/${mobEncy.bOv}px, ${mobEncy.katex} formül`);
  const mobDeepAll = await ev(() => {
    const A = window.__app; const out = [];
    for (let ci = 0; ci < 13; ci++) {
      A.loadScene(ci, 0, { autoplay: false, announce: false });
      A.openDrawer('ency', 'deep');
      const b = document.getElementById('ency-body');
      out.push({ ci, ov: b.scrollWidth - b.clientWidth, katex: b.querySelectorAll('.katex').length });
      A.closeDrawer(true);
    }
    return out;
  });
  check('Mobilde 13 bölümün derinleşmesi de yatay taşmıyor', mobDeepAll.every((r) => r.ov <= 2 && r.katex >= 6), mobDeepAll.map((r) => `${r.ci}:${r.ov}px`).join(' '));
  await ev(() => window.__app.closeDrawer(true));
  await ev(() => { window.__app.loadScene(1, 2, { autoplay: false, announce: false }); window.__app.pause({ save: false, pulse: false }); });
  await ev(() => window.__app.openLab('line'));
  await sleep(600);
  const mobLab = await ev(() => { const o = document.getElementById('lab-overlay'); const c = document.getElementById('lab-canvas').getBoundingClientRect(); return { ov: document.documentElement.scrollWidth - window.innerWidth, lOv: o.scrollWidth - o.clientWidth, cw: c.width, ch: c.height, open: o.classList.contains('open') }; });
  check('Mobil laboratuvar (line) taşmıyor ve canvas çiziliyor', mobLab.open && mobLab.ov <= 1 && mobLab.lOv <= 2 && mobLab.cw > 200 && mobLab.ch > 120, `canvas ${Math.round(mobLab.cw)}×${Math.round(mobLab.ch)}px, taşma ${mobLab.ov}/${mobLab.lOv}px`);
  await ev(() => window.__app.closeLab());
  await sleep(300);

  // --- S. Tablet 768×1024 ----------------------------------------------------
  await page.setViewportSize({ width: 768, height: 1024 });
  await ev(() => window.__app.showCover());
  await sleep(500);
  const tabCover = await ev(() => {
    const ov = document.documentElement.scrollWidth - window.innerWidth;
    const b = document.getElementById('btn-start').getBoundingClientRect();
    return { ov, l: b.left, r: b.right, vw: window.innerWidth, w: b.width };
  });
  check('Tablet (768×1024) kapak taşmıyor ve başlat görünür', tabCover.ov <= 1 && tabCover.l >= 0 && tabCover.r <= tabCover.vw && tabCover.w > 180, `${tabCover.ov}px`);
  await page.click('#btn-start');
  await sleep(800);
  await ev(() => { const A = window.__app; A.pause({ save: false, pulse: false }); A.loadScene(6, 2, { autoplay: false, announce: false }); A.pause({ save: false, pulse: false }); A.seek(A.state.duration * 0.55, { noSave: true }); A.state.forceRender = true; A.state.dirty = true; });
  await sleep(500);
  const tabCinema = await ev(() => {
    const cr = document.getElementById('captions').getBoundingClientRect();
    const kr = document.getElementById('console').getBoundingClientRect();
    return { ov: document.documentElement.scrollWidth - window.innerWidth, crL: cr.left, crR: cr.right, crB: cr.bottom, kt: kr.top, kb: kr.bottom, vw: window.innerWidth, vh: window.innerHeight, cur: document.querySelectorAll('#captions .w.cur').length, secs: document.querySelectorAll('#tl-track .tl-seg').length, active: [...document.querySelectorAll('#tl-track .tl-seg')].findIndex((e) => e.classList.contains('active')) };
  });
  check('Tablet sinema taşmıyor, 5 sahnelik çizelge doğru', tabCinema.ov <= 1 && tabCinema.secs === 5 && tabCinema.active === 2, `taşma ${tabCinema.ov}px, aktif segment ${tabCinema.active}`);
  check('Tablet altyazı konsolla çakışmıyor', tabCinema.crL >= 0 && tabCinema.crR <= tabCinema.vw && tabCinema.crB <= tabCinema.kt + 1 && tabCinema.cur === 1, `caption.bottom=${tabCinema.crB.toFixed(1)} konsol.top=${tabCinema.kt.toFixed(1)}`);
  await ev(() => window.__app.openDrawer('sidebar'));
  await sleep(500);
  const tabSide = await ev(() => { const sb = document.getElementById('sidebar'); return { ov: document.documentElement.scrollWidth - window.innerWidth, sbOv: sb.scrollWidth - sb.clientWidth, cards: sb.querySelectorAll('.ch-card').length, active: (sb.querySelector('.ch-card.active .ch-title') || {}).textContent || '' }; });
  check('Tablet bölüm çekmecesi taşmıyor, aktif bölüm işaretli', tabSide.ov <= 1 && tabSide.sbOv <= 2 && tabSide.cards === 13 && tabSide.active.length > 3, tabSide.active);
  await ev(() => { window.__app.closeDrawer(true); window.__app.openDrawer('ency', 'quiz'); });
  await sleep(500);
  const tabEncy = await ev(() => { const e = document.getElementById('encyclopedia'); const b = document.getElementById('ency-body'); const r = e.getBoundingClientRect(); return { ov: document.documentElement.scrollWidth - window.innerWidth, bOv: b.scrollWidth - b.clientWidth, l: r.left, r: r.right, vw: window.innerWidth, qs: b.querySelectorAll('.quiz-q').length }; });
  check('Tablet ansiklopedi (test sekmesi) taşmıyor', tabEncy.ov <= 1 && tabEncy.bOv <= 2 && tabEncy.l >= -1 && tabEncy.r <= tabEncy.vw + 1 && tabEncy.qs === 2, `${tabEncy.qs} soru, taşma ${tabEncy.ov}/${tabEncy.bOv}px`);
  await ev(() => window.__app.closeDrawer(true));
  await ev(() => window.__app.openLab('smith'));
  await sleep(600);
  const tabLab = await ev(() => { const o = document.getElementById('lab-overlay'); const c = document.getElementById('lab-canvas').getBoundingClientRect(); return { ov: document.documentElement.scrollWidth - window.innerWidth, lOv: o.scrollWidth - o.clientWidth, cw: c.width, ch: c.height, open: o.classList.contains('open'), title: document.getElementById('lab-top-title').textContent }; });
  check('Tablet laboratuvar (smith) taşmıyor', tabLab.open && tabLab.ov <= 1 && tabLab.lOv <= 2 && tabLab.cw > 300 && tabLab.ch > 150, `${tabLab.title} · canvas ${Math.round(tabLab.cw)}×${Math.round(tabLab.ch)}px`);
  await ev(() => { window.__app.closeLab(); window.__app.showCover(); });
  await sleep(400);
  await page.setViewportSize({ width: 1600, height: 900 });
  await sleep(300);

  // --- T. Konsol ve ağ temizliği --------------------------------------------
  check('Sayfa hatası (pageerror) yok', pageErrors.length === 0, pageErrors.slice(0, 3).join(' | '));
  check('Konsol hatası yok', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));
  check('Başarısız ağ isteği (4xx/5xx) yok', badResponses.length === 0, badResponses.slice(0, 3).join(' | '));
} catch (err) {
  check('Beklenmeyen test hatası', false, String(err && err.stack ? err.stack.split('\n').slice(0, 3).join(' ') : err));
} finally {
  await browser.close().catch(() => {});
  server.kill();
}

const passed = results.filter((r) => r.ok).length;
const failed = results.length - passed;
console.log(`\nSmoke test: ${passed}/${results.length} geçti${failed ? `, ${failed} başarısız` : ''}.`);
if (failed) {
  console.log('Başarısız kontroller:');
  results.filter((r) => !r.ok).forEach((r) => console.log(` - ${r.name}${r.detail ? `: ${r.detail}` : ''}`));
  process.exit(1);
}
if (results.length < 50) { console.log('UYARI: 50 kontrol eşiğinin altında!'); process.exit(1); }
process.exit(0);
