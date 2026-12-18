// Lab 02 — Konnektör Seçici (eğitim amaçlı kural tabanlı öneri)
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';
import { labHeader, labBg, ctlSlider, ctlSeg, ctlToggle, labTip, bindRange, bindSeg, bindToggle, LW } from './common.js';

const CW = 1280, CH = 300;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const SIGNALS = [
  { v: 'discrete', l: 'Diskret / düşük hız' }, { v: 'power', l: 'Güç' },
  { v: '1553', l: '1553 twinax' }, { v: 'eth', l: 'Yüksek hızlı Ethernet' },
  { v: 'rf', l: 'RF / koaksiyel' }, { v: 'fiber', l: 'Fiber optik' },
];
const VIB_LABEL = { low: 'düşük', medium: 'orta', high: 'yüksek' };

function scoreFamilies(st) {
  const ext = st.env === 'ext' || st.env === 'space';
  const out = [];
  const add = (id, name, kind, score, reason, caution) => out.push({ id, name, kind, score: clamp(Math.round(score), 5, 99), reason, caution });

  // MIL-DTL-38999 Seri III
  {
    let s = 66; const r = [], c = [];
    if (st.vib === 'high') { s += 14; r.push('Yüksek titreşim: üç başlangıçlı dişli kendinden kilitlemeli kavrama'); }
    if (st.vib === 'low') { s -= 5; c.push('Düşük titreşimli ortamda ihtiyaçtan pahalı olabilir'); }
    if (st.sealed) { s += 8; r.push('Sızdırmazlık: grommet + arayüz contası + arka kapak aksesuarları'); }
    if (ext) { s += 6; }
    if (st.env === 'space') { r.push('Uzay sınıfı finiş (G) ve düşük gaz çıkışlı aksesuar seçenekleri mevcut'); }
    if (st.contacts > 100) { s -= 8; c.push(`128 kontağa kadar kapasite; ${st.contacts} kontak için kabuk/insert doğrulanmalı`); }
    else r.push('Sinyal + güç + koaksiyel/twinax/fiber hibrit insert seçenekleri');
    if (st.signal === 'fiber') { c.push('Fiber için 38999 gövde + ARINC 801 termini kombinasyonu değerlendirilmeli'); }
    if (st.weight) { s -= 7; c.push('Kompozit gövde/hafif seri seçenekleri araştırılmalı'); }
    if (st.maintain === 'frequent') { s += 2; }
    add('d38999-3', 'MIL-DTL-38999 Seri III', 'circular', s, r.slice(0, 3), c.slice(0, 2).join(' · '));
  }
  // MIL-DTL-38999 Seri I/II
  {
    let s = 60; const r = [], c = [];
    if (st.vib === 'low') { s += 8; r.push('Hafif titreşimde süngü kilit hızlı ve yeterli'); }
    if (st.vib === 'high') { s -= 14; c.push('Yüksek titreşimde kendinden kilitli Seri III daha güvenli'); }
    if (st.maintain === 'frequent') { s += 7; r.push('Sık eşleşme için hızlı süngü kilit'); }
    if (st.sealed) s += 5;
    if (st.weight) s += 4;
    if (ext && st.vib === 'high') s -= 5;
    add('d38999-12', 'MIL-DTL-38999 Seri I / II', 'circular', s, r.slice(0, 2), c.slice(0, 1).join('') || 'Kilit dayanımı Seri III’ten düşük');
  }
  // MIL-DTL-26482
  {
    let s = 56; const r = [], c = [];
    if (st.maintain === 'frequent') { s += 10; r.push('Hızlı süngü eşleşme, sık bakım için pratik'); }
    if (st.vib === 'high') { s -= 12; c.push('Sürekli yüksek titreşimde 38999 Seri III tercih edilir'); }
    if (st.sealed) { s += 6; r.push('Çevresel sızdırmaz orta boy dairesel aile'); }
    if (st.contacts > 61) { s -= 10; c.push('Kontak yoğunluğu 61 civarında sınırlıdır'); }
    if (st.env === 'space') s -= 10;
    add('d26482', 'MIL-DTL-26482', 'circular', s, r.slice(0, 2), c.slice(0, 1).join('') || 'Orta yoğunluk, süngü kilit');
  }
  // MIL-DTL-5015
  {
    let s = 48; const r = [], c = [];
    if (st.signal === 'power') { s += 14; r.push('Geniş kesitli güç kontakları ve büyük gövde'); }
    if (st.contacts <= 30) { s += 6; r.push('Az sayıda büyük kontak için uygun'); }
    if (st.vib === 'high') { s -= 10; c.push('Ağır gövde; yeni hafif tasarımlar için dezavantaj'); }
    if (st.weight) { s -= 12; c.push('Ağır ve hacimli'); }
    if (st.signal === 'eth' || st.signal === 'fiber' || st.signal === 'rf') { s -= 12; c.push('Yüksek hızlı/RF/fiber için uygun değil'); }
    add('d5015', 'MIL-DTL-5015', 'circular', s, r.slice(0, 2), c.slice(0, 1).join('') || 'Eski platformlarda yaygın, büyük gövde');
  }
  // D-sub 24308
  {
    let s = 58; const r = [], c = [];
    if (st.env === 'avionics' && st.vib !== 'high') { s += 14; r.push('Kabin içi/benign ortamda ekonomik ve yaygın'); }
    if (st.maintain === 'frequent') { s += 8; r.push('Kolay erişim ve hızlı bakım'); }
    if (ext) { s -= 22; c.push('Çevresel sızdırmazlık yok (non-environmental)'); }
    if (st.vib === 'high') { s -= 16; c.push('Yüksek titreşimde kilit/kontak güvenilirliği sınırlı'); }
    if (st.contacts > 50 && st.contacts <= 104) { s += 4; r.push('Yüksek kontak sayılı varyantlar (104’e kadar)'); }
    if (st.signal === 'eth' || st.signal === 'rf' || st.signal === 'fiber') { s -= 14; c.push('Yüksek hızlı/RF/fiber için özel varyant gerekir'); }
    add('dsub', 'MIL-DTL-24308 (D-sub)', 'rect', s, r.slice(0, 2), c.slice(0, 1).join('') || 'Benign ortam, rack/panel arayüzü');
  }
  // Micro-D 83513
  {
    let s = 56; const r = [], c = [];
    if (st.weight) { s += 16; r.push('Hafif ve yüksek yoğunluk (1,27 mm adım)'); }
    if (st.contacts >= 40) { s += 8; r.push('Dar alanda çok sayıda kontak (9–100)'); }
    if (st.env === 'avionics' && st.vib !== 'high') { s += 6; }
    if (st.vib === 'high') { s -= 8; c.push('Yüksek titreşimde kilit ve zorlanma giderme dikkatle tasarlanmalı'); }
    if (st.signal === 'power') { s -= 12; c.push('Kontak başına tipik 3 A; güç hatları için uygun değil'); }
    if (st.signal === 'eth' || st.signal === 'rf' || st.signal === 'fiber') { s -= 10; c.push('Yüksek hızlı/RF/fiber için özel konfigürasyon gerekir'); }
    add('microd', 'MIL-DTL-83513 (Micro-D)', 'rect', s, r.slice(0, 2), c.slice(0, 1).join('') || 'Kompakt, 3 A/kontak sınıfı');
  }
  // ARINC 801 fiber
  {
    let s = st.signal === 'fiber' ? 96 : 16; const r = [], c = [];
    if (st.signal === 'fiber') { r.push('Fiber optik için 1,25 mm seramik ferrule, cinsiyetsiz #16 termini'); r.push('MIL-DTL-38999 Seri III tipi gövde ile yüksek titreşim ve sızdırmazlık'); }
    else c.push('Yalnızca fiber optik sinyaller içindir');
    add('arinc801', 'ARINC 801 (fiber)', 'fiber', s, r.slice(0, 2), c.slice(0, 1).join(''));
  }
  return out.sort((a, b) => b.score - a.score);
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage compact"><canvas id="lab-canvas" aria-label="Önerilen konnektör ailesi ve karşılaştırma"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-env', 'Kurulum ortamı', [{ v: 'avionics', l: 'İç mekân aviyonik' }, { v: 'ext', l: 'Dış gövde / yük' }, { v: 'space', l: 'Uzay' }], 'avionics', { wide: true })}
      ${ctlSeg('seg-vib', 'Titreşim', [{ v: 'low', l: 'Düşük' }, { v: 'medium', l: 'Orta' }, { v: 'high', l: 'Yüksek' }], 'high')}
      ${ctlSeg('seg-sig', 'Sinyal türü', SIGNALS, 'discrete', { wide: true })}
      ${ctlSlider('r-contacts', 'Kontak sayısı', 4, 128, 1, 40, (v) => `${v} kontak`)}
      ${ctlSeg('seg-maint', 'Bakım / eşleşme sıklığı', [{ v: 'rare', l: 'Nadir' }, { v: 'medium', l: 'Orta' }, { v: 'frequent', l: 'Sık' }], 'medium')}
      ${ctlToggle('tg-sealed', 'Çevresel sızdırmazlık gerekli', true, 'nem, toz, sıvı')}
      ${ctlToggle('tg-weight', 'Ağırlık öncelikli', false, 'hafiflik ön planda')}
    </div>
    <div id="conn-result" class="lab-result-grid"></div>
    <div class="lab-tip"><strong>Nasıl okunmalı?</strong> Puanlar eğitim amaçlı kural tabanlı bir yaklaşımdır; gerçek seçim insert düzeni, servis sınıfı, finiş, aksesuar, QPL durumu ve program gereksinimleriyle doğrulanır. “En yüksek puan” tek başına tasarım onayı değildir.</div>
    ${labTip(meta)}
  `;
  const canvas = root.querySelector('#lab-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = CW * 1.5; canvas.height = CH * 1.5;
  const state = { env: 'avionics', vib: 'high', signal: 'discrete', contacts: 40, maint: 'medium', sealed: true, weight: false };
  const res = root.querySelector('#conn-result');
  const A = '#f6b64e', B = '#5ad7e8';

  function draw(top, list) {
    ctx.setTransform(1.5, 0, 0, 1.5, 0, 0); ctx.clearRect(0, 0, CW, CH);
    labBg(ctx, A, B);
    D.text(ctx, 'ÖNERİLEN AİLE', 44, 46, { size: 12, family: 'mono', weight: 700, color: B, ls: 1.2 });
    D.text(ctx, `Ortam: ${state.env === 'avionics' ? 'iç mekân' : state.env === 'ext' ? 'dış gövde/yük' : 'uzay'} · titreşim: ${VIB_LABEL[state.vib]} · ${state.contacts} kontak · ${SIGNALS.find((s) => s.v === state.signal)?.l}`, 1236, 46, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.58)', align: 'right' });
    // ikon
    if (top.kind === 'circular') {
      K.connectorFace(ctx, 158, 160, 88, { pins: clamp(Math.round(Math.sqrt(state.contacts) * 1.6), 8, 26), color: A, accent: B, t: null, keyAngle: -Math.PI / 2, knurl: true });
    } else if (top.kind === 'fiber') {
      K.connectorFace(ctx, 158, 160, 88, { pins: 12, color: A, accent: B, socket: true, t: null, keyAngle: -Math.PI / 2, knurl: true });
      D.tag(ctx, 158, 86, 'FIBER · ARINC 801', { color: '#07101b', bg: B, size: 10.5, weight: 700, align: 'center' });
    } else {
      D.roundRect(ctx, 62, 112, 196, 96, 14); ctx.fillStyle = 'rgba(18,30,50,0.92)'; ctx.fill(); ctx.strokeStyle = B; ctx.lineWidth = 2.2; ctx.stroke();
      D.roundRect(ctx, 74, 122, 172, 76, 10); ctx.fillStyle = '#0a1220'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.3; ctx.stroke();
      for (let i = 0; i < 18; i++) { const c = i % 9; const xx = 86 + c * 18 + (i < 9 ? 0 : 9), yy = 138 + Math.floor(i / 9) * 28; D.circle(ctx, xx, yy, 4.6, { fill: i % 3 === 0 ? A : B }); }
      D.text(ctx, 'D-sub / Micro-D', 160, 238, { size: 11, family: 'mono', weight: 600, color: 'rgba(206,224,246,0.6)', align: 'center' });
    }
    // başlık & puan
    D.text(ctx, top.name, 300, 110, { size: 30, family: 'display', weight: 600, color: '#f6f9fe' });
    D.tag(ctx, 300, 146, `UYGUNLUK ${top.score} / 100`, { color: '#07101b', bg: top.score >= 78 ? '#6ee7a8' : top.score >= 60 ? A : '#fb7185', size: 11.5, weight: 700 });
    (top.reason || []).forEach((r, i) => { D.circle(ctx, 314, 186 + i * 24, 3.2, { fill: '#6ee7a8' }); D.text(ctx, r, 326, 190 + i * 24, { size: 11.2, color: 'rgba(218,242,232,0.86)', maxWidth: 420 }); });
    if (top.caution) D.text(ctx, 'Dikkat: ' + top.caution, 300, 268, { size: 10.6, family: 'mono', weight: 600, color: '#fecdd3', maxWidth: 450 });
    // top3
    const bx = 760, bw = 456;
    D.text(ctx, 'İLK ÜÇ ADAY', bx, 86, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
    list.slice(0, 3).forEach((f, i) => {
      const y = 112 + i * 56;
      D.text(ctx, `${i + 1}. ${f.name}`, bx, y, { size: 12.6, weight: 600, color: i === 0 ? '#fff4dc' : 'rgba(224,236,250,0.84)' });
      D.text(ctx, `${f.score}`, bx + bw, y, { size: 12.6, family: 'mono', weight: 700, color: i === 0 ? A : 'rgba(224,236,250,0.7)', align: 'right' });
      D.roundRect(ctx, bx, y + 10, bw, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
      D.roundRect(ctx, bx, y + 10, bw * (f.score / 100), 8, 4); ctx.fillStyle = i === 0 ? A : i === 1 ? B : 'rgba(192,132,252,0.85)'; ctx.fill();
    });
  }

  function update() {
    const list = scoreFamilies(state);
    draw(list[0], list);
    res.innerHTML = list.slice(0, 4).map((f, i) => `
      <div class="lab-card ${i === 0 ? 'top' : ''}">
        <div class="lab-card-head"><span class="lab-rank">${i + 1}</span><strong>${f.name}</strong><span class="lab-score">${f.score}</span></div>
        <div class="lab-bar"><i style="width:${f.score}%"></i></div>
        ${(f.reason || []).map((r) => `<div class="lab-reason">✓ ${r}</div>`).join('')}
        ${f.caution ? `<div class="lab-caution">! ${f.caution}</div>` : ''}
      </div>`).join('');
  }
  bindSeg(root, 'seg-env', state, 'env', update);
  bindSeg(root, 'seg-vib', state, 'vib', update);
  bindSeg(root, 'seg-sig', state, 'signal', update);
  bindRange(root, 'r-contacts', state, 'contacts', (v) => `${v} kontak`, update);
  bindSeg(root, 'seg-maint', state, 'maint', update);
  bindToggle(root, 'tg-sealed', state, 'sealed', update);
  bindToggle(root, 'tg-weight', state, 'weight', update);
  update();
  return {};
}
