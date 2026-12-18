// Bölüm 12 — Sahadan Dersler, Kontrol Listeleri, Ustalık (4 sahne)
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('On Altın Kural', 'Tüm yolculuğun özeti: malzeme, proses, geometri, ayırma, ekran, derating, etiket, test ve kayıt. On kural, bir telin ucundan görevin başarısına uzanan yolun haritasıdır.');
  const rules = [
    ['01', 'ORTAMA UYGUN SEÇ', 'Konnektör, arka kapak ve kablo; sıcaklık, titreşim, sıvı, basınç ve EMI’ye göre seçilir.', b],
    ['02', 'KALİBRE ALET, DOĞRU AYAR', 'Doğru çerçeve + pozisyoner + seçici ayar; mastarla doğrula, tam çevrimi zorla.', '#6ee7a8'],
    ['03', 'KANIT İSTEYEN KRİMP', 'Görsel denetim ve periyodik çekme testi olmadan krimpin güvenilirliği kanıtlanmaz.', a],
    ['04', '360° EKRAN', 'Ekran sinyal pimine değil, arka kapakta çevresel olarak gövdeye bağlanır.', '#c084fc'],
    ['05', 'GEOMETRİYE SAYGI', 'Demet çapı, doluluk, bükülme yarıçapı ve kenet aralığı hesaplanır, formboard’da doğrulanır.', '#f472b6'],
    ['06', 'AYIR VE KORU', 'Güç, düşük seviye sinyal, RF ve piroteknik ayrılır; keskin kenar, ısı, sürtünme korunur.', '#fb923c'],
    ['07', 'DERATİNG’İ UNUTMA', 'Gerilim düşümü, sıcaklık, yükseklik ve demet içi ısınma birlikte hesaplanır.', '#facc15'],
    ['08', 'OKUNABİLİR KİMLİK', 'Her tel ve konnektör kalıcı, doğru ve iki uçtan okunabilir biçimde etiketlenir.', '#38bdf8'],
    ['09', 'TEST VE KAYIT', 'Test üretimin ayrılmaz parçasıdır; sonuçlar izlenebilir biçimde kaydedilir.', '#34d399'],
    ['10', 'DEĞİŞİKLİĞİ BELGELE', 'Kayıt dışı onarım veya değişiklik; güvenilirliği ve hava elverişliliğini geçersiz kılar.', '#fb7185'],
  ];
  const cw = 276, gap = 16, x0 = 78, h = 228;
  rules.forEach(([n, ti, tx, c], i) => {
    const x = x0 + (i % 5) * (cw + gap), y = 216 + Math.floor(i / 5) * (h + 18);
    const ap = ep(u, 0.02 + i * 0.055, 0.14 + i * 0.055);
    const active = clamp(1 - Math.abs(u * 1.15 * 10 - i), 0, 1);
    ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * ap;
    D.panel(ctx, x, y, cw, h, { r: 18, fill: D.mix('#08101d', c, 0.04 + 0.08 * active), stroke: withAlpha(c, 0.24 + 0.4 * active), lw: 1.4 + active * 0.8 });
    D.text(ctx, n, x + 20, y + 50, { size: 34, family: 'display', weight: 600, color: c });
    D.circle(ctx, x + cw - 30, y + 32, 13, { fill: withAlpha(c, 0.14), stroke: c, lw: 1.6 });
    D.text(ctx, '✓', x + cw - 30, y + 37, { size: 11, weight: 800, color: c, align: 'center' });
    D.text(ctx, ti, x + 20, y + 94, { size: 16.5, family: 'display', weight: 600, color: '#f5f9fe', ls: 0.1, maxWidth: cw - 40 });
    D.line(ctx, x + 20, y + 110, x + cw - 20, y + 110, { color: withAlpha(c, 0.24), lw: 1.2 });
    D.paragraph(ctx, tx, x + 20, y + 136, cw - 40, { size: 12.6, color: 'rgba(222,235,250,0.8)', lh: 1.52, maxLines: 4 });
    ctx.restore();
  });
  D.tag(ctx, 800, 722, 'GÜVENİLİRLİK = DOĞRU MALZEME × DOĞRU İŞÇİLİK × DOĞRULANMIŞ KAYIT', { color: '#07101b', bg: a, size: 12, weight: 700, align: 'center', alpha: ep(u, 0.62, 0.76) });
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kazadan Öğrenmek', 'Havacılık hatalarını ağır bedellerle öğrenmiştir. Üç vaka, kablajın malzeme, güzergâh, sertifikasyon ve bakım kaydıyla bütün olduğunu gösterir.');
  const cases = [
    { yr: '1967', n: 'Apollo 1', c: '#fb923c', sym: 'capsule', what: 'Yer testi sırasında kapsülde yangın çıktı. Saf oksijenli ortamda elektriksel kıvılcım ve yanıcı malzemeler yangını hızlandırdı.', lesson: 'Kablo güzergâhı, bağlantılar, malzeme yanıcılığı ve kapsül atmosferi birlikte tasarlanır.' },
    { yr: '1996', n: 'TWA Flight 800', c: a, sym: 'tank', what: 'Merkez kanat yakıt tankındaki buhar patladı. NTSB, kısa devre kaynaklı arkı olası ateşleme kaynağı olarak değerlendirdi.', lesson: 'Yakıt tankı çevresindeki tesisat, kablo ayrımı, ark koruması ve yaşlanan kablaj muayenesi güçlendirildi.' },
    { yr: '1998', n: 'Swissair Flight 111', c: '#fb7185', sym: 'arc', what: 'Atlantik üzerindeki düşüşe giden yangın kokpit üstü bölgede başladı; eğlence sistemi kablosunda ark izi bulundu ve yangın başlangıcıyla ilişkilendirildi.', lesson: 'Onaysız değişiklik, yetersiz belgelenmiş güzergâh, yanıcı malzeme ve sertifikasyon boşlukları ölümcül olabilir.' },
  ];
  const cw = 468, gap = 20, y0 = 212, ch = 436;
  cases.forEach((cs, i) => {
    const x = 78 + i * (cw + gap);
    const ap = ep(u, 0.04 + i * 0.14, 0.2 + i * 0.14);
    ctx.save(); ctx.globalAlpha = 0.32 + 0.68 * ap;
    D.panel(ctx, x, y0, cw, ch, { r: 22, fill: 'rgba(8,14,26,0.8)', stroke: withAlpha(cs.c, 0.32) });
    D.text(ctx, cs.yr, x + 24, y0 + 52, { size: 34, family: 'display', weight: 600, color: cs.c });
    D.text(ctx, cs.n, x + 24, y0 + 82, { size: 19, family: 'display', weight: 600, color: '#f5f9fe' });
    // sembolik illüstrasyon paneli
    D.panel(ctx, x + 24, y0 + 100, cw - 48, 112, { r: 14, fill: 'rgba(4,8,16,0.7)', stroke: 'rgba(255,255,255,0.07)' });
    const sx = x + cw / 2, sy = y0 + 156;
    if (cs.sym === 'capsule') {
      D.circle(ctx, sx, sy, 28, { fill: 'rgba(60,80,110,0.45)', stroke: '#9fb3d0', lw: 2 });
      D.circle(ctx, sx + 14, sy + 8, 9, { fill: 'rgba(251,146,60,0.55)', stroke: cs.c, lw: 1.6 });
      for (let k = 0; k < 4; k++) D.arrow(ctx, sx + 140 + k * 12, sy + 30, sx + 150 + k * 12, sy - 16 - k * 6, { color: withAlpha('#fb923c', 0.55), lw: 2, head: 6 });
      D.text(ctx, 'saf O₂ ortamı', sx - 110, sy + 4, { size: 10, family: 'mono', color: 'rgba(255,214,180,0.7)' });
    } else if (cs.sym === 'tank') {
      D.roundRect(ctx, sx - 150, sy - 26, 300, 52, 16); ctx.fillStyle = 'rgba(60,80,110,0.45)'; ctx.fill(); ctx.strokeStyle = '#9fb3d0'; ctx.lineWidth = 2; ctx.stroke();
      D.roundRect(ctx, sx - 96, sy - 14, 192, 28, 10); ctx.fillStyle = withAlpha(a, 0.22); ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 1.6; ctx.stroke();
      D.text(ctx, 'YAKIT TANKI', sx, sy + 5, { size: 10.5, family: 'mono', weight: 700, color: '#ffe4b8', align: 'center' });
      K.pulseDot(ctx, [[sx - 150, sy - 40], [sx - 40, sy - 40]], mod(t * 0.5, 1), cs.c, { r: 4, glow: 12 });
      D.circle(ctx, sx - 30, sy - 40, 7, { fill: withAlpha(cs.c, 0.7) });
    } else {
      // kokpit üstü bölge
      D.roundRect(ctx, sx - 100, sy - 30, 200, 66, 14); ctx.fillStyle = 'rgba(40,56,82,0.55)'; ctx.fill(); ctx.strokeStyle = '#9fb3d0'; ctx.lineWidth = 2; ctx.stroke();
      D.line(ctx, sx - 70, sy + 20, sx + 70, sy + 20, { color: 'rgba(223,233,250,0.5)', lw: 3, dash: [8, 5] });
      D.circle(ctx, sx + 12, sy - 2, 13 + 3 * Math.sin(t * 7), { fill: 'rgba(251,113,133,0.25)', stroke: cs.c, lw: 2 });
      D.text(ctx, 'kokpit üstü', sx - 140, sy, { size: 10, family: 'mono', color: 'rgba(255,214,220,0.7)' });
      D.text(ctx, 'ark izi', sx + 48, sy + 4, { size: 10, family: 'mono', weight: 700, color: cs.c });
    }
    D.text(ctx, 'NE OLDU?', x + 24, y0 + 240, { size: 9.4, family: 'mono', weight: 700, color: cs.c, ls: 1 });
    D.paragraph(ctx, cs.what, x + 24, y0 + 262, cw - 48, { size: 12.2, color: 'rgba(222,235,250,0.82)', lh: 1.5, maxLines: 4 });
    D.line(ctx, x + 24, y0 + 336, x + cw - 24, y0 + 336, { color: withAlpha(cs.c, 0.25), lw: 1 });
    D.text(ctx, 'DERS', x + 24, y0 + 360, { size: 9.4, family: 'mono', weight: 700, color: '#6ee7a8', ls: 1 });
    D.paragraph(ctx, cs.lesson, x + 24, y0 + 382, cw - 48, { size: 12.2, color: 'rgba(212,250,235,0.86)', lh: 1.5, maxLines: 3 });
    ctx.restore();
  });
  // ortak ders
  D.tag(ctx, 800, 694, 'ORTAK DERS: MALZEME · GÜZERGÂH · MONTAJ · TEST · SERTİFİKASYON · KONFİGÜRASYON BİR BÜTÜNDÜR', { color: '#07101b', bg: a, size: 11.4, weight: 700, align: 'center', alpha: ep(u, 0.5, 0.66) });
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Saha Kontrol Listeleri', 'Beş kapı, kırk kontrol maddesi. Tasarımdan uçuşa hazırlığa kadar her aşamada tekrarlanabilir kontrol listeleri, teorik bilgiyi sahada güvenilir işe dönüştürür.');
  const gates = [
    { t: 'TASARIM', tag: 'DESIGN REVIEW', n: 10, c: b, items: ['Gerilim düşümü + derating', 'Yalıtım / konnektör / arka kapak', 'Ekran + topraklama stratejisi', 'Bükülme, doluluk, ayırma', 'DO-160 ve yedeklilik'] },
    { t: 'GELEN MALZEME', tag: 'INCOMING', n: 6, c: '#38bdf8', items: ['Parça no + revizyon', 'Sertifika + lot / QPL', 'Kablo ve konnektör özellikleri', 'Depolama + hasar kontrolü'] },
    { t: 'MONTAJ', tag: 'ASSEMBLY', n: 10, c: a, items: ['Formboard + güncel kablo listesi', 'Alet, ayar, mastar', 'Krimp + tel telleri + bellmouth', '360° ekran + tork', 'Etiket + FOD + alet sayımı'] },
    { t: 'TEST', tag: 'ACCEPTANCE', n: 8, c: '#6ee7a8', items: ['Süreklilik + pim haritası', 'İzolasyon direnci (IR)', 'DWV (gerekiyorsa)', 'Ekran/bond + TDR', 'Sonuç kaydı + sapma'] },
    { t: 'UÇUŞA HAZIRLIK', tag: 'FLIGHT READINESS', n: 6, c: '#f472b6', items: ['As-built + CoC + FAI', 'Fiziksel son muayene', 'Koruyucu kapaklar + FOD', 'Kırmızı etiket ayrımı', 'Açık sapma kalmadı'] },
  ];
  const cw = 276, gap = 16, y0 = 236, ch = 388;
  gates.forEach((g, i) => {
    const x = 78 + i * (cw + gap);
    const ap = ep(u, 0.04 + i * 0.1, 0.2 + i * 0.1);
    if (i < gates.length - 1) D.arrow(ctx, x + cw + 2, 424, x + cw + gap - 2, 424, { color: 'rgba(255,255,255,0.3)', lw: 2, head: 6, alpha: ap });
    ctx.save(); ctx.globalAlpha = 0.32 + 0.68 * ap;
    D.panel(ctx, x, y0, cw, ch, { r: 20, fill: 'rgba(8,14,26,0.8)', stroke: withAlpha(g.c, 0.3) });
    D.tag(ctx, x + 20, y0 + 32, `KAPI ${i + 1}`, { color: '#07101b', bg: g.c, size: 9.6, weight: 700 });
    D.text(ctx, g.t, x + 20, y0 + 76, { size: 18.5, family: 'display', weight: 600, color: '#f5f9fe', maxWidth: cw - 40 });
    D.text(ctx, g.tag, x + 20, y0 + 96, { size: 9, family: 'mono', weight: 600, color: withAlpha(g.c, 0.75), ls: 0.8 });
    D.text(ctx, `${g.n}`, x + 20, y0 + 148, { size: 38, family: 'display', weight: 600, color: g.c });
    D.text(ctx, 'kontrol maddesi', x + 76, y0 + 144, { size: 10.6, family: 'mono', color: 'rgba(214,230,248,0.62)' });
    D.line(ctx, x + 20, y0 + 164, x + cw - 20, y0 + 164, { color: withAlpha(g.c, 0.24), lw: 1.2 });
    g.items.forEach((it, k) => {
      const yy = y0 + 192 + k * 34;
      D.roundRect(ctx, x + 20, yy - 11, 16, 16, 4); ctx.strokeStyle = withAlpha(g.c, 0.6); ctx.lineWidth = 1.5; ctx.stroke();
      D.text(ctx, it, x + 44, yy + 2, { size: 10.8, color: 'rgba(222,235,250,0.82)', maxWidth: cw - 62 });
    });
    ctx.restore();
  });
  // alt bar
  D.panel(ctx, 78, 646, 1444, 78, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.09)' });
  D.text(ctx, '40 MADDE · 5 KAPI', 102, 678, { size: 11, family: 'mono', weight: 700, color: a, ls: 1 });
  D.text(ctx, 'İşaretlemeler tarayıcınızda saklanır; her projede ilgili kapıyı açıp sıfırlayarak yeniden kullanın.', 300, 678, { size: 13, color: 'rgba(224,236,252,0.84)' });
  D.tag(ctx, 1470, 694, 'Ansiklopedi → Saha', { color: '#07101b', bg: a, size: 10.5, weight: 700, align: 'right' });
  D.text(ctx, 'Bir kapı tamamlanmadan sonraki kapıya geçilmez; eksik kanıt varsa ürün karantinada bekler.', 102, 704, { size: 11.2, color: 'rgba(206,224,246,0.6)' });
}

function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Ustalık Yolu', 'Kablaj ve konnektör mühendisliği tek bir meslek değil, birbirine bağlı uzmanlıklardan oluşan bir kariyer alanıdır. En kritik nitelik ayrıntıya duyulan saygıdır.');
  // SOL: roller
  D.panel(ctx, 78, 204, 808, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'KARİYER ALANLARI', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const roles = [
    ['HARNESS TASARIM MÜHENDİSİ', 'Şema, kablo listesi, 3B güzergâh, seçim ve analiz · elektrik devreleri + iletim hattı + CAD/ECAD', b],
    ['ÜRETİM / PROSES MÜHENDİSİ', 'Formboard, takım, işlem talimatı, krimpleme/lehim prosesi ve doğrulama', a],
    ['KALİTE / DENETİM', 'IPC/WHMA-A-620 CIS/CIT, denetim, kök neden analizi, AS9100 / AS9102', '#6ee7a8'],
    ['SERTİFİKASYON / HAVA ELVERİŞLİLİĞİ', 'EWIS, DO-160, EMC, değişiklik değerlendirmesi ve uyum kanıtı', '#c084fc'],
    ['UZAY ÜRÜN GÜVENCESİ / MALZEME', 'Outgassing, ECSS/NASA standartları, temiz oda, ESD, parça izlenebilirliği', '#f472b6'],
  ];
  roles.forEach(([ti, tx, c], i) => {
    const y = 262 + i * 86;
    const ap = ep(u, 0.04 + i * 0.08, 0.18 + i * 0.08);
    ctx.save(); ctx.globalAlpha = 0.34 + 0.66 * ap;
    D.panel(ctx, 102, y, 760, 74, { r: 14, fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(c, 0.26) });
    D.roundRect(ctx, 118, y + 16, 6, 42, 3); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, ti, 140, y + 30, { size: 13.5, family: 'display', weight: 600, color: '#f4f8fd', ls: 0.2 });
    D.text(ctx, tx, 140, y + 52, { size: 10.8, color: 'rgba(212,227,247,0.64)', maxWidth: 704 });
    ctx.restore();
  });

  // SAĞ ÜST: öğrenme merdiveni
  D.panel(ctx, 910, 204, 612, 304, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'ÖĞRENME SIRASI · 6 ADIM', 934, 236, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const steps = ['Temel elektrik + iletim hattı', 'IPC/WHMA-A-620 Sınıf 3 farkındalığı', 'NASA-STD-8739.4 + krimp uygulaması', 'Konnektör katalogları + AS85049 arka kapaklar', 'SAE AS50881 + DO-160', 'MIL-STD-1553 / ARINC 429 / AFDX · EWIS'];
  steps.forEach((s, i) => {
    const x = 938 + i * 22, y = 444 - i * 30, w = 574 - i * 30, h = 30;
    const ap = ep(u, 0.06 + i * 0.08, 0.2 + i * 0.08);
    const c = [b, '#38bdf8', '#6ee7a8', a, '#fb923c', '#c084fc'][i];
    ctx.save(); ctx.globalAlpha = 0.32 + 0.68 * ap;
    D.panel(ctx, x, y, w, h, { r: 8, fill: withAlpha(c, 0.09), stroke: withAlpha(c, 0.38), lw: 1.3 });
    D.text(ctx, `0${i + 1}`, x + 14, y + 20, { size: 10, family: 'mono', weight: 700, color: c });
    D.text(ctx, s, x + 42, y + 20, { size: 11.2, weight: 600, color: '#eef5ff' });
    ctx.restore();
  });

  // SAĞ ALT: kapanış
  D.panel(ctx, 910, 526, 612, 186, { r: 22, fill: 'rgba(18,16,28,0.82)', stroke: withAlpha(a, 0.36) });
  D.text(ctx, 'SON SÖZ', 936, 560, { size: 10.5, family: 'mono', weight: 700, color: a, ls: 1.2 });
  D.paragraph(ctx, 'Bir uçağın ya da fırlatma aracının güvenilirliği, görünmeyen ayrıntılarda saklıdır: doğru krimplenmiş bir kontak, 360° bağlanmış bir ekran, okunabilir bir etiket ve eksiksiz bir test kaydı.', 936, 592, 562, { size: 14.2, weight: 500, color: 'rgba(236,243,253,0.92)', lh: 1.58, maxLines: 4 });
  D.text(ctx, 'Teldedir görev; ayrıntıdadır güvenilirlik.', 936, 676, { size: 17, family: 'display', weight: 600, color: a });
  D.tag(ctx, 936, 704, 'Laboratuvarlar · Saha Rehberi · Kaynakça', { color: 'rgba(226,238,252,0.82)', bg: 'rgba(255,255,255,0.045)', border: 'rgba(255,255,255,0.12)', size: 10.2 });
}

export function renderCh12(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
