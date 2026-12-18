// Lab 06 — Kabul Testi & Arıza Teşhisi
import * as D from '../engine/draw.js';
import { labHeader, labTip, ctlSeg } from './common.js';

const CW = 1280, CH = 356;
const A = '#10b981', B = '#f59e0b';
const TESTS = [
  { id: 'cont', l: 'Süreklilik' }, { id: 'ir', l: 'İzolasyon (IR)' }, { id: 'bond', l: 'Ekran / Bond' }, { id: 'tdr', l: 'TDR' },
];
const DIAG = [
  { id: 'intermittent', l: 'Kesintili kontak / geri çekilmiş kontak' },
  { id: 'crimp', l: 'Yüksek dirençli krimp' },
  { id: 'short', l: 'Kısa devre — yalıtım hasarı' },
  { id: 'shield', l: 'Ekran sonlandırma kopuk (360° bağlantı yok)' },
];
const CASES = [
  {
    name: 'Vaka 1', hint: 'Titreşimde ortaya çıkan kesinti', fault: 'intermittent',
    tests: {
      cont: 'P1-4 ↔ P2-4: duruşta 0,8 Ω; hafif hareketle 42 Ω (kesintili). Diğer hatlar normal.',
      ir: 'Tüm hatlar arası ve gövdeye karşı > 500 MΩ — normal.',
      bond: 'Ekran → gövde: 3,2 mΩ — normal.',
      tdr: 'P2 yakınında (~0,15 m) kısa süreli pozitif empedans sıçraması.',
    },
    root: 'Kontak yuvada tam oturmamış veya tutma tırnağı ezilmiş. Onaylı yeni kontak, doğru krimp ve yerleştirme aletiyle yenilenir; hafif çekmeyle doğrulanır.',
  },
  {
    name: 'Vaka 2', hint: 'Isınan / gerilim düşen hat', fault: 'crimp',
    tests: {
      cont: 'W3 (P1-3 ↔ P2-3): 1,9 Ω (beklenen ~0,3 Ω). Diğer hatlar normal.',
      ir: 'Tüm hatlar arası ve gövdeye karşı > 500 MΩ — normal.',
      bond: 'Ekran → gövde: 2,8 mΩ — normal.',
      tdr: 'P1 konnektörüne çok yakın (~0,05 m) küçük pozitif yansıma.',
    },
    root: 'Eksik / gevşek krimp veya oksitlenmiş temas. Krimp kesiti ve tel telleri incelenir; onaylı kontakla doğru alet ve ayarla yeniden krimplenir.',
  },
  {
    name: 'Vaka 3', hint: 'İki hat birbirine değiyor', fault: 'short',
    tests: {
      cont: 'W2 ile W5 arasında 0,4 Ω; W2/W5 kendi uçlarına beklenen düşük dirençle ulaşmıyor. Diğer hatlar normal.',
      ir: 'W2–W5 arası 0,2 MΩ (beklenen > 100 MΩ). Diğerleri > 500 MΩ.',
      bond: 'Ekran → gövde: 3,0 mΩ — normal.',
      tdr: 'Hat boyunca ~1,20 m’de negatif empedans çukuru (kısa devre).',
    },
    root: 'Yalıtım hasarı ve iletkenler arası temas (sıkışmış tel, aşınma veya talaş). Onaylı bakım verisine göre hat kesilip yeniden yapılır; yalnızca bantla “tamir” edilmez.',
  },
  {
    name: 'Vaka 4', hint: 'EMC / sinyal kalitesi düşük', fault: 'shield',
    tests: {
      cont: 'Tüm sinyal hatları normal (beklenen düşük direnç).',
      ir: 'Hatlar arası ve gövdeye karşı > 500 MΩ — normal.',
      bond: 'Ekran → gövde: 480 mΩ (hedef ≤ 15 mΩ) — YÜKSEK.',
      tdr: 'P1 arka kapağında (~0,0 m) ekran yolu süreksiz; iç iletkenler normal.',
    },
    root: 'Ekran 360° arka kapağa bağlanmamış (pigtail, kirli/boyalı yüzey veya gevşek klemp). Kelepçe/konik yüzey temizlenip 360° düşük empedansla bağlanır.',
  },
];

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-controls" style="margin-top:12px">
      ${ctlSeg('seg-case', 'Arıza senaryosu', CASES.map((c, i) => ({ v: i, l: `${c.name} · ${c.hint}` })), 0, { wide: true })}
    </div>
    <div class="lab-stage compact2"><canvas id="lab-canvas" aria-label="Harness arıza teşhis şeması ve ölçüm ekranı"></canvas></div>
    <div class="diag-tests">
      ${TESTS.map((t) => `<button type="button" class="diag-test" data-test="${t.id}"><span class="dt-ico">▶</span><span>${t.l}</span></button>`).join('')}
      <span class="diag-progress" id="test-progress">0 / 4 test çalıştırıldı</span>
    </div>
    <div class="lab-result-grid two">
      <div class="lab-card"><div class="lab-card-head"><strong>Ölçüm Günlüğü</strong></div><div id="test-log" class="diag-log"></div></div>
      <div class="lab-card"><div class="lab-card-head"><strong>Teşhisiniz</strong></div>
        <div class="diag-choices">${DIAG.map((d) => `<button type="button" class="diag-choice" data-diag="${d.id}">${d.l}</button>`).join('')}</div>
        <div id="diag-feedback" class="diag-feedback">Önce testleri çalıştırın, sonra arızanın türünü seçin.</div>
      </div>
    </div>
    <div class="lab-tip"><strong>Yöntem:</strong> Her test farklı bir hata sınıfını yakalar. Tek bir ölçümle karar vermeyin; belirtileri birleştirip kök nedeni doğrulayın. (Senaryolar eğitim amaçlıdır.)</div>
    ${labTip(meta)}
  `;
  const canvas = root.querySelector('#lab-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = CW * 1.5; canvas.height = CH * 1.5;
  const state = { caseIdx: 0, done: {}, active: null, diag: null };
  const logEl = root.querySelector('#test-log'), fbEl = root.querySelector('#diag-feedback'), progEl = root.querySelector('#test-progress');
  const WIRES = ['#f6b64e', '#5ad7e8', '#f472b6', '#6ee7a8', '#c084fc', '#dfe9fa'];
  let clock = 0, raf = 0, alive = true;

  function draw() {
    const cs = CASES[state.caseIdx];
    ctx.setTransform(1.5, 0, 0, 1.5, 0, 0); ctx.clearRect(0, 0, CW, CH);
    const bg = ctx.createLinearGradient(0, 0, CW * 0.6, CH); bg.addColorStop(0, '#081120'); bg.addColorStop(0.6, '#060b15'); bg.addColorStop(1, '#040810');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, CW, CH);
    D.text(ctx, `KABUL TESTİ · ${cs.name.toUpperCase()}`, 40, 34, { size: 12.5, family: 'mono', weight: 700, color: A, ls: 1.2 });
    D.text(ctx, 'Harness S/N 001 · P1 → P2 · 6 iletken + 360° ekran', CW - 40, 34, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.58)', align: 'right' });
    // harness şeması
    const x0 = 84, x1 = 1196, y0 = 58;
    D.roundRect(ctx, 40, 48, 1200, 172, 14); ctx.fillStyle = 'rgba(8,14,26,0.6)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1.2; ctx.stroke();
    D.roundRect(ctx, 88, 68, 62, 128, 10); ctx.fillStyle = '#1a2639'; ctx.fill(); ctx.strokeStyle = D.withAlpha(A, 0.8); ctx.lineWidth = 2; ctx.stroke();
    D.roundRect(ctx, 1130, 68, 62, 128, 10); ctx.fillStyle = '#1a2639'; ctx.fill(); ctx.strokeStyle = D.withAlpha(B, 0.8); ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, 'P1', 119, 138, { size: 18, family: 'display', weight: 600, color: '#f4f8ff', align: 'center' });
    D.text(ctx, 'P2', 1161, 138, { size: 18, family: 'display', weight: 600, color: '#f4f8ff', align: 'center' });
    // ekran
    ctx.save(); ctx.strokeStyle = 'rgba(223,233,250,0.3)'; ctx.setLineDash([5, 5]); ctx.lineWidth = 1.5;
    D.roundRect(ctx, 164, 58, 952, 148, 18); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 6; i++) {
      const y = 84 + i * 19;
      const col = WIRES[i];
      const isFaultWire = (cs.fault === 'intermittent' && i === 3) || (cs.fault === 'crimp' && i === 2) || (cs.fault === 'short' && (i === 1 || i === 4));
      D.line(ctx, 164, y, 1130, y, { color: D.withAlpha(col, 0.28), lw: 6 });
      D.line(ctx, 164, y, 1130, y, { color: col, lw: 3, glow: 4 });
      if (state.active === 'cont' || state.active === 'tdr') {
        // hareketli ölçüm darbesi
        for (let k = 0; k < 2; k++) {
          const s = D.mod(clock * 0.38 + k / 2, 1);
          const px = D.lerp(164, 1130, s);
          if (i !== 1 && i !== 4) D.glowDot(ctx, px, y, 3.2, col, 10, 0.9);
        }
      }
      D.text(ctx, `W${i + 1}`, 172, y - 7, { size: 8.4, family: 'mono', weight: 600, color: 'rgba(206,224,246,0.55)' });
    }
    // test vurgusu: bond ekran uçları
    if (state.active === 'bond') {
      [174, 1118].forEach((x) => D.circle(ctx, x, 108, 14 + 2 * Math.sin(clock * 5), { stroke: '#6ee7a8', lw: 2.4 }));
      D.tag(ctx, 400, 116, 'ekran → gövde ölçümü', { color: '#d1fae5', bg: 'rgba(8,22,18,0.92)', border: 'rgba(110,231,168,0.4)', size: 9.6 });
    }
    if (state.active === 'ir') D.tag(ctx, 400, 116, 'iletkenler arası + gövdeye karşı direnç', { color: '#dbeafe', bg: 'rgba(8,16,32,0.92)', border: 'rgba(96,165,250,0.4)', size: 9.6 });
    if (state.active === 'cont') D.tag(ctx, 400, 116, 'uçtan uca süreklilik / pim haritası', { color: '#fff3dc', bg: 'rgba(28,18,6,0.92)', border: 'rgba(246,182,78,0.4)', size: 9.6 });

    // ALT: ölçüm ekranı
    const by = 236;
    if (state.active === 'tdr') {
      D.roundRect(ctx, 40, by, 1200, 100, 14); ctx.fillStyle = 'rgba(3,8,15,0.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.2; ctx.stroke();
      const gx = 70, gy = by + 14, gw = 760, gh = 72, base = gy + gh * 0.72;
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.05)'; for (let i = 1; i < 12; i++) { ctx.beginPath(); ctx.moveTo(gx + (gw * i) / 12, gy); ctx.lineTo(gx + (gw * i) / 12, gy + gh); ctx.stroke(); } ctx.restore();
      D.plot(ctx, (uu) => -Math.exp(-Math.pow((uu - 0.05) * 28, 2)) * 0.7 - Math.exp(-Math.pow((uu - (cs.fault === 'cont' ? 0.88 : cs.fault === 'crimp' ? 0.07 : cs.fault === 'short' ? 0.55 : 0.025)) * 24, 2)) * (cs.fault === 'short' ? -0.5 : 0.45), { x: gx, y: base, w: gw, amp: 92, color: cs.fault === 'short' ? '#fb7185' : B, lw: 2.6, samples: 320, glow: 8 });
      D.text(ctx, 'TDR · yansıma zamanı → arıza mesafesi', gx, gy + 14, { size: 9.6, family: 'mono', weight: 600, color: B });
      D.text(ctx, state.done.tdr ? cs.tests.tdr : 'TDR testi henüz çalıştırılmadı.', 860, by + 44, { size: 11.2, color: state.done.tdr ? 'rgba(226,238,252,0.86)' : 'rgba(206,224,246,0.45)', maxWidth: 360 });
      if (state.done.tdr) D.text(ctx, 'Arıza yeri yaklaşık olarak yansımanın geldiği zamandan hesaplanır.', 860, by + 78, { size: 10.2, family: 'mono', color: 'rgba(206,224,246,0.55)' });
    } else {
      D.roundRect(ctx, 40, by, 1200, 100, 14); ctx.fillStyle = 'rgba(8,14,26,0.72)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.2; ctx.stroke();
      const label = state.active === 'cont' ? 'SÜREKLİLİK ÖLÇERİ' : state.active === 'ir' ? 'İZOLASYON DİRENCİ (500 V DC)' : state.active === 'bond' ? 'EKİRAN–GÖVDE BOND ÖLÇERİ (4 TELLİ KELVİN)' : 'ÖLÇÜM EKRANI';
      D.text(ctx, label.replace('EKİRAN', 'EKRAN'), 72, by + 32, { size: 10.2, family: 'mono', weight: 700, color: A, ls: 0.8 });
      D.text(ctx, state.active && state.done[state.active] ? cs.tests[state.active] : 'Bir test düğmesine basın: sonuç burada ve günlükte görünür.', 72, by + 64, { size: 13, color: state.active && state.done[state.active] ? 'rgba(232,243,255,0.9)' : 'rgba(206,224,246,0.45)', maxWidth: 1120 });
    }
  }
  function updateUI() {
    const cs = CASES[state.caseIdx];
    const order = TESTS.map((t) => t.id);
    logEl.innerHTML = order.map((id) => {
      const t = TESTS.find((x) => x.id === id);
      return `<div class="diag-log-row ${state.done[id] ? 'done' : ''}"><span class="dl-name">${t.l}</span><span class="dl-val">${state.done[id] ? cs.tests[id] : '— henüz çalıştırılmadı —'}</span></div>`;
    }).join('');
    const n = order.filter((id) => state.done[id]).length;
    progEl.textContent = `${n} / 4 test çalıştırıldı`;
    root.querySelectorAll('.diag-test').forEach((b) => {
      b.classList.toggle('done', !!state.done[b.dataset.test]);
      b.classList.toggle('active', state.active === b.dataset.test);
      b.querySelector('.dt-ico').textContent = state.done[b.dataset.test] ? '✓' : '▶';
    });
    root.querySelectorAll('.diag-choice').forEach((b) => b.classList.toggle('correct', state.diag === cs.fault && b.dataset.diag === cs.fault));
    if (state.diag === null) {
      fbEl.innerHTML = 'Önce testleri çalıştırın, sonra arızanın türünü seçin.';
      fbEl.className = 'diag-feedback';
    } else if (state.diag === cs.fault) {
      fbEl.innerHTML = `<strong>Doğru teşhis ✓</strong><br>${cs.root}<br><span class="ok">Kök neden doğrulandı; onarım onaylı veriyle yapılır ve testler tekrarlanır.</span>`;
      fbEl.className = 'diag-feedback good';
    } else {
      fbEl.innerHTML = `<strong>Henüz değil ✕</strong><br>Seçtiğiniz neden ölçümlerle tam uyuşmuyor. Test sonuçlarını yeniden karşılaştırın: hangi hat(lar), hangi ölçüm(ler) sapma gösteriyor?`;
      fbEl.className = 'diag-feedback bad';
    }
    draw();
  }
  const seg = root.querySelector('#seg-case');
  seg.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-v]'); if (!b) return;
    seg.querySelectorAll('button[data-v]').forEach((x) => x.classList.toggle('active', x === b));
    state.caseIdx = Number(b.dataset.v); state.done = {}; state.active = null; state.diag = null; updateUI();
  });
  root.querySelectorAll('.diag-test').forEach((b) => b.addEventListener('click', () => {
    state.active = b.dataset.test; state.done[b.dataset.test] = true; updateUI();
  }));
  root.querySelectorAll('.diag-choice').forEach((b) => b.addEventListener('click', () => {
    state.diag = b.dataset.diag; updateUI();
  }));
  updateUI();
  const loop = () => { if (!alive) return; clock += 0.016; if (state.active === 'cont' || state.active === 'tdr' || state.active === 'bond') draw(); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { alive = false; cancelAnimationFrame(raf); } };
}
