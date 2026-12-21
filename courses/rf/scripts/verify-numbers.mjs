// Sayısal + içerik doğrulaması — Sıfırdan RF'e
// Çalıştırma: npm run verify (node scripts/verify-numbers.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as M from '../src/data/rf-math.js';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';
import { labList } from '../src/data/labs.js';
import { formulaSheet } from '../src/data/formulas.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const deg = (r) => (r * 180) / Math.PI;

const rows = [];
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : actual, expected, unit });
};

// ---- Bölüm 00: spektrum ve dalga boyu
check('λ(2,4 GHz)', (M.C0 / 2.4e9) * 100, 12.5, 0.02, 'cm');
check('Yarım dalga dipol 0,48λ (2,4 GHz)', (M.C0 / 2.4e9) * 0.48 * 100, 6.0, 0.02, 'cm');
check('λ(77 GHz)', (M.C0 / 77e9) * 1000, 3.896, 0.01, 'mm');

// ---- Bölüm 01: iletim hatları
const g100 = M.gammaLoad(100, 0, 50);
check('Γ(100 Ω, 50 Ω)', g100.re, 1 / 3, 0.001, '');
check('VSWR(100 Ω, 50 Ω)', M.vswrOfGamma(g100.re, g100.im), 2, 0.001, '');
check('Dönüş kaybı VSWR=2', M.returnLossDb(1 / 3), 9.542, 0.01, 'dB');
check('Yansıyan güç % (Γ=1/3)', Math.pow(1 / 3, 2) * 100, 11.11, 0.02, '%');
check('Uyumsuzluk kaybı VSWR=2', M.mismatchLossDb(1 / 3), 0.512, 0.005, 'dB');
check('VSWR=1,5 → |Γ|', M.gammaOfVswr(1.5), 0.2, 0.001, '');
check('VSWR=3 → uyumsuzluk kaybı', M.mismatchLossDb(M.gammaOfVswr(3)), 1.249, 0.01, 'dB');
const zq = M.zinLossless({ re: 100, im: 0 }, 50, Math.PI / 2);
check('λ/4 giriş empedansı 50²/100', zq.re, 25, 0.01, 'Ω');
const z8 = M.zinLossless({ re: 50, im: 50 }, 50, Math.PI / 4);
check('Zin(50+j50, λ/8) gerçek', z8.re, 100, 0.05, 'Ω');
check('Zin(50+j50, λ/8) sanal', z8.im, -50, 0.05, 'Ω');
check('Deri derinliği Cu 100 MHz', M.skinDepthCopper(100e6) * 1e6, 6.61, 0.05, 'µm');
check('Deri derinliği Cu 1 GHz', M.skinDepthCopper(1e9) * 1e6, 2.09, 0.05, 'µm');
check('RG-58 α 100 MHz', M.coaxAttenDbPerM(100), 0.19, 0.005, 'dB/m');
check('RG-58 α 1 GHz', M.coaxAttenDbPerM(1000), 0.601, 0.01, 'dB/m');
check('30 m @1 GHz kayıp', M.coaxAttenDbPerM(1000) * 30, 18.02, 0.05, 'dB');
check('30 m @1 GHz kalan güç %', Math.pow(10, -18.02 / 10) * 100, 1.58, 0.03, '%');
check('Çeyrek dalga trafo 50→100', M.quarterWaveZ0(50, 100), 70.71, 0.01, 'Ω');
check('λg/4 @1 GHz VF 0,66', ((M.C0 / 1e9) * 0.66 / 4) * 100, 4.947, 0.01, 'cm');

// ---- Bölüm 02–03: Smith chart ve uyumlama
const gz = M.gammaOfZ(2, 1);
check('Γ(2+j1) gerçek', gz.re, 0.4, 0.001, '');
check('Γ(2+j1) sanal', gz.im, 0.2, 0.001, '');
check('VSWR(2+j1)', M.vswrOfGamma(gz.re, gz.im), 2.618, 0.01, '');
check('RL(2+j1)', M.returnLossDb(Math.hypot(gz.re, gz.im)), 6.99, 0.02, 'dB');
const ln = M.lNetworkValues(50, 200, 100e6);
check('L-network 50→200 Q', ln.Q, 1.732, 0.002, '');
check('L-network Xs', ln.Xs, 86.6, 0.05, 'Ω');
check('L-network Xp', ln.Xp, 115.47, 0.05, 'Ω');
check('L-network L', ln.L * 1e9, 137.83, 0.1, 'nH');
check('L-network C', ln.C * 1e12, 13.78, 0.05, 'pF');
const ln2 = M.lNetworkValues(50, 100, 100e6);
check('L-network 50→100 Q', ln2.Q, 1.0, 0.001, '');
check('L-network 50→100 L', ln2.L * 1e9, 79.58, 0.1, 'nH');
check('L-network 50→100 C', ln2.C * 1e12, 15.915, 0.05, 'pF');
const ss = M.singleStubSolutions({ re: 2, im: 2 }, 50);
check('Tek stub l₁ (2+j2)', ss[0].l1, 0.21955, 0.0005, 'λ');
check('Tek stub kısa devre l₂', ss[0].lShort, 0.08975, 0.0005, 'λ');
check('Tek stub açık devre l₂', ss[0].lOpen, 0.33975, 0.0005, 'λ');
check('Tek stub b_need', ss[0].bNeed, -1.5811, 0.002, '');

// ---- Bölüm 04: S parametreleri
const s11 = Math.pow(10, -16 / 20);
check('|S11| (−16 dB)', s11, 0.1585, 0.0005, '');
check('VSWR (S11 −16 dB)', (1 + s11) / (1 - s11), 1.377, 0.002, '');
check('S21 −2,5 dB geçen güç %', Math.pow(10, -0.25) * 100, 56.23, 0.05, '%');
check('Kablo gecikmesi 1 m VF 0,66', (1 / (0.66 * M.C0)) * 1e9, 5.05, 0.02, 'ns');

// ---- Bölüm 05: rezonatör ve filtre
const f0 = M.lcResonanceHz(100e-9, 10e-12);
check('LC rezonans 100 nH ∥ 10 pF', f0 / 1e6, 159.15, 0.05, 'MHz');
const q = M.resonatorQ(2 * Math.PI * f0, 100e-9, 2);
check('Seri RLC Q (R=2 Ω)', q, 50, 0.05, '');
check('BW = f0/Q', f0 / q / 1e6, 3.183, 0.01, 'MHz');
check('Cohn IL (Σg=3,21, Qu=1000, FBW %2)', M.cohnInsertionLossDb(M.CHEB3_01_SUM, 1000, 0.02), 0.6975, 0.005, 'dB');
check('Butterworth n=5 @2fc', M.butterworthDb(2, 5), -30.103, 0.05, 'dB');

// ---- Bölüm 06–07: antenler
check('Dizi HPBW N=8, d=0,5λ', M.arrayHpbwDeg(8, 0.5, 0), 12.69, 0.05, '°');
check('Dizi faktörü tepe (N=8, 0°)', M.arrayFactorPower(8, 0.5, 0, 0), 1.0, 0.0001, '');
check('Dizi faktörü sıfır (N=8, 90°)', M.arrayFactorPower(8, 0.5, 90, 0), 0, 1e-6, '');
check('Izgara lobu sınırı d/λ (45°)', M.gratingLobeLimitD(45), 0.5858, 0.001, '');
check('Dizi kazancı 256 eleman', 10 * Math.log10(256), 24.08, 0.01, 'dB');
check('Çanak kazancı 1,2 m @12 GHz η=0,65', M.dishGainDbi(1.2, 12e9, 0.65), 41.70, 0.05, 'dBi');
check('Çanak HPBW 1,2 m @12 GHz', M.parabolHpbwDeg(1.2, 12e9), 1.458, 0.01, '°');
check('Uzak alan D=1 m, 10 GHz', (2 * 1 * 1) / 0.03, 66.67, 0.05, 'm');
check('Polarizasyon kaybı 45°', M.polMismatchLossDb(45), -3.01, 0.01, 'dB');
check('Polarizasyon kaybı 60°', M.polMismatchLossDb(60), -6.02, 0.01, 'dB');
check('Yama anten L (2,4 GHz FR4)', 0.49 * (M.C0 / 2.4e9) / Math.sqrt(4.4) * 100, 2.92, 0.02, 'cm');
check('Yama anten W (2,4 GHz FR4)', (M.C0 / 2.4e9) / 2 * Math.sqrt(2 / 5.4) * 100, 3.80, 0.03, 'cm');

// ---- Bölüm 08: yayılım, yağmur, link bütçesi
check('FSPL 2,4 GHz 100 m', M.fsplDb(2400, 0.1), 80.044, 0.02, 'dB');
check('Friis P_rx 2,4 GHz 100 m', M.friisRxDbm({ ptDbm: 20, gtDbi: 2, grDbi: 2, lossesDb: 0, fMHz: 2400, dKm: 0.1 }), -56.04, 0.03, 'dBm');
check('FSPL 3,5 GHz 1 km', M.fsplDb(3500, 1), 103.32, 0.02, 'dB');
check('3,5 GHz link P_rx', 30 + 12 - 2 - M.fsplDb(3500, 1), -63.32, 0.03, 'dBm');
check('Gürültü tabanı 100 MHz NF 7', M.noiseFloorDbm(100e6, 7), -87.0, 0.03, 'dBm');
check('3,5 GHz SNR', (30 + 12 - 2 - M.fsplDb(3500, 1)) - M.noiseFloorDbm(100e6, 7), 23.68, 0.04, 'dB');
check('Fresnel r1 5 km @5,8 GHz orta nokta', M.fresnelRadius(2500, 2500, 5.8e9), 8.038, 0.02, 'm');
check('Fresnel %60 açıklık', M.fresnelRadius(2500, 2500, 5.8e9) * 0.6, 4.823, 0.02, 'm');
check('Dünya kabartısı 2,5+2,5 km', M.earthBulgeM(2.5, 2.5), 0.3679, 0.005, 'm');
check('ITU-R P.838-3 kH @28 GHz', M.rainCoeffs(28).kh, 0.2051, 0.001, '');
check('ITU-R P.838-3 αH @28 GHz', M.rainCoeffs(28).ah, 0.9679, 0.001, '');
check('Yağmur 28 GHz 25 mm/sa', M.rainSpecificAttenuationDbKm(28, 25), 4.624, 0.02, 'dB/km');
check('Yağmur 28 GHz 100 mm/sa', M.rainSpecificAttenuationDbKm(28, 100), 17.689, 0.05, 'dB/km');
check('FSPL 28 GHz 1 km', M.fsplDb(28000, 1), 121.38, 0.03, 'dB');
check('FSPL 140 GHz 1 km', M.fsplDb(140000, 1), 135.36, 0.03, 'dB');
check('FSPL 300 GHz 1 km', M.fsplDb(300000, 1), 141.98, 0.03, 'dB');
check('FSPL 12 GHz GEO', M.fsplDb(12000, 35786), 205.10, 0.05, 'dB');
check('FSPL 12 GHz LEO 550 km', M.fsplDb(12000, 550), 168.83, 0.03, 'dB');
check('GEO RTT (2d/c)', 2 * M.propagationDelayMs(35786e3), 238.74, 0.1, 'ms');
check('LEO RTT 550 km', 2 * M.propagationDelayMs(550e3), 3.67, 0.02, 'ms');

// ---- Bölüm 09: gürültü ve doğrusalsızlık
check('Termal gürültü yoğunluğu 290 K', M.NOISE_DENSITY_DBM_HZ, -173.98, 0.02, 'dBm/Hz');
const F3 = M.noiseFigureToFactor(3);
check('NF 3 dB → F', F3, 1.9953, 0.002, '');
check('NF 3 dB → Te', M.teFromNf(3), 288.6, 0.5, 'K');
check('Gürültü tabanı 20 MHz NF 3', M.noiseFloorDbm(20e6, 3), -97.99, 0.03, 'dBm');
const casc = M.cascadeNoise([{ gDb: 15, nfDb: 1.2 }, { gDb: 8, nfDb: 7 }, { gDb: 20, nfDb: 4 }]);
check('Kaskad NF (LNA+karıştırıcı+IF)', casc.nfDb, 1.622, 0.01, 'dB');
const cascCable = M.cascadeNoise([{ gDb: -3, nfDb: 3 }, { gDb: 15, nfDb: 1.2 }, { gDb: 8, nfDb: 7 }, { gDb: 20, nfDb: 4 }]);
check('Kaskad NF (önde 3 dB kablo)', cascCable.nfDb, 4.622, 0.01, 'dB');
check('SFDR (IIP3 +10, N −100)', M.sfdrDb(10, -100), 73.333, 0.01, 'dB');
check('Duyarlılık (200 kHz, NF 5, SNR 10)', M.sensitivityDbm({ bandHz: 200e3, nfDb: 5, snrMinDb: 10 }), -105.99, 0.02, 'dBm');
check('OIP3 = IIP3 + G', 10 + 20, 30, 0, 'dBm');
check('RBW 10 kHz NF 20 gürültü tabanı', -174 + 10 * Math.log10(1e4) + 20, -114, 0.01, 'dBm');

// ---- Bölüm 10–12: mikrodalga, ölçüm, modern RF
const ms = M.microstripZ0(1.93, 4.4);
check('Mikroşerit Z0 (w/h 1,93, FR4)', ms.z0, 50.0, 0.6, 'Ω');
check('FR-4 50 Ω için w/h', M.microstripWoverH(50, 4.4), 1.93, 0.03, '');
check('WR-90 TE10 kesim frekansı', M.wgCutoffGHz(0.02286), 6.557, 0.005, 'GHz');
check('WR-90 λg @10 GHz', M.wgLambdaGuide(10e9, M.wgCutoffGHz(0.02286) * 1e9) * 1000, 39.71, 0.05, 'mm');
const fcW = M.wgCutoffGHz(0.02286);
check('WR-90 v_g/c @10 GHz', Math.sqrt(1 - Math.pow(fcW / 10, 2)), 0.755, 0.003, '');
check('LEO Doppler 12 GHz 7,6 km/s', (7.6e3 / M.C0) * 12e9 / 1e3, 304.2, 0.5, 'kHz');
check('GEO indirme SNR (12 GHz)', (85 + M.dishGainDbi(1.2, 12e9, 0.65) - M.fsplDb(12000, 35786)) - M.noiseFloorDbm(27e6, 1), 20.29, 0.1, 'dB');

let numericOk = 0;
for (const r of rows) {
  if (r.pass) numericOk++;
  if (!r.pass) console.log(`✗ ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`Sayısal kontroller: ${numericOk}/${rows.length} geçti.`);

// ===========================================================================
// İçerik / veri bütünlüğü kontrolleri
// ===========================================================================
const content = [];
const guard = (name, cond, detail = '') => { content.push({ pass: !!cond, name, detail }); if (!cond) console.log(`✗ ${name} — ${detail}`); };

const expectedScenes = [3, 5, 5, 5, 4, 4, 5, 5, 4, 4, 4, 4, 4];
guard('13 bölüm', TOTAL_CHAPTERS === 13, `bulunan ${TOTAL_CHAPTERS}`);
guard('56 sahne', TOTAL_SCENES === 56, `bulunan ${TOTAL_SCENES}`);
guard('Bölüm başına sahne dağılımı brief ile uyumlu', chapters.every((c, i) => c.scenes.length === expectedScenes[i]), chapters.map((c) => c.scenes.length).join(','));
const allQuiz = chapters.reduce((a, c) => a + (c.quiz?.length || 0), 0);
guard('26 quiz sorusu (bölüm başına 2)', allQuiz === 26 && chapters.every((c) => c.quiz.length === 2), `bulunan ${allQuiz}`);
guard('Quiz cevapları ve açıklamaları geçerli', chapters.every((c) => c.quiz.every((q) => q.options.length === 4 && q.answer >= 0 && q.answer < 4 && q.explain.length > 40)));
guard('6 laboratuvar', labList.length === 6, `bulunan ${labList.length}`);
guard('Sözlük ≥ 130 terim', glossary.length >= 130, `bulunan ${glossary.length}`);
guard('Sözlükte benzersiz terimler', new Set(glossary.map((g) => g.t)).size === glossary.length);
guard('Tarihçe 16 durak', timeline.length === 16, `bulunan ${timeline.length}`);
guard('Tarihçede en az 14 gerçek fotoğraf durağı', timeline.filter((t) => t.img).length >= 14, `${timeline.filter((t) => t.img).length} görsel`);
guard('Her bölümde derinleşme var', chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 1500));
const deepTotal = chapters.reduce((a, c) => a + c.deep.length, 0);
guard('Derinleşme toplamı ≥ 65.000 karakter', deepTotal >= 65000, `${deepTotal} karakter`);
guard('Her bölümde ≥3 çözümlü örnek, uyarı ve saha notu', chapters.every((c) => (c.deep.match(/class="worked"/g) || []).length >= 3 && (c.deep.match(/class="callout warn"/g) || []).length >= 1 && (c.deep.match(/class="callout field"/g) || []).length >= 1));
guard('Her bölümde KaTeX formülü var', chapters.every((c) => c.deep.includes('$$')));
guard('Formül föyü sekmesi dolu', typeof formulaSheet === 'string' && formulaSheet.length > 2500 && (formulaSheet.match(/class="fcard"/g) || []).length >= 12);
guard('Her sahne anlatımı 70–112 kelime', chapters.every((c) => c.scenes.every((s) => { const w = s.narration.trim().split(/\s+/).length; return w >= 70 && w <= 112; })));
guard('Sahnelerde tekrar eden id yok', new Set(chapters.flatMap((c) => c.scenes.map((s) => s.id))).size === 56);

// Fotoğraf dosyaları ve lisans meta verisi
const imgDir = path.join(root, 'public', 'img', 'history');
const downloads = JSON.parse(fs.readFileSync(path.join(imgDir, '_downloads.json'), 'utf8'));
const photoFiles = Object.keys(downloads);
guard('İndirilen fotoğraf sayısı ≥ 16', photoFiles.length >= 16, `${photoFiles.length}`);
guard('Tüm fotoğraflar mevcut ve ≤180 KB', photoFiles.every((k) => { const p = path.join(imgDir, `${k}.webp`); return fs.existsSync(p) && fs.statSync(p).size <= 180 * 1024; }));
const allowedLic = /^(Public domain|CC0|CC BY|CC BY-SA)/i;
guard('Tüm fotoğraf lisansları PD/CC0/CC BY/CC BY-SA', photoFiles.every((k) => allowedLic.test(downloads[k].license) && !/NC|ND/i.test(downloads[k].license)));
guard('Tarihçe görselleri ve sahnelerdeki görseller mevcut', timeline.filter((t) => t.img).every((t) => fs.existsSync(path.join(root, 'public', t.img))));
guard('En az 6 bölümde fotoğraf sahnesi kullanılıyor', (() => {
  const used = new Set();
  for (const f of fs.readdirSync(path.join(root, 'src', 'chapters'))) {
    if (!/^ch\d\d\.js$/.test(f)) continue;
    const txt = fs.readFileSync(path.join(root, 'src', 'chapters', f), 'utf8');
    if (/photo(WithCredit|Card)\(/.test(txt)) used.add(f);
  }
  return used.size >= 6;
})(), 'photoCard/photoWithCredit kullanan bölüm dosyası sayısı');

// Ses manifesti
const manifestPath = path.join(root, 'public', 'audio', 'manifest.json');
if (fs.existsSync(manifestPath)) {
  const mf = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const ids = Object.keys(mf.scenes || {});
  guard('Ses manifesti 56 sahneyi kapsıyor', ids.length === 56, `bulunan ${ids.length}`);
  guard('Manifestte her sahne için kelime zamanlaması var', chapters.every((c) => c.scenes.every((s) => Array.isArray(mf.scenes[s.id]?.words) && mf.scenes[s.id].words.length > 30)));
  const totalSec = ids.reduce((a, id) => a + (mf.scenes[id].duration || 0), 0);
  guard('Toplam ses süresi 44–47 dk (veya kabul aralığı 40–55)', totalSec >= 40 * 60 && totalSec <= 55 * 60, `${(totalSec / 60).toFixed(2)} dk`);
  guard('Tüm mp3 dosyaları mevcut', ids.every((id) => fs.existsSync(path.join(root, 'public', 'audio', `${id}.mp3`))));
} else {
  guard('Ses manifesti mevcut', false, 'public/audio/manifest.json yok');
}

// Metin korumaları (geçmişte yakalanan hata sınıfları)
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const textGuards = [
  ['src/data/chapters/ch08.js', /yirmi beş milimetre saatlik yağışta kilometre başına yaklaşık üç desibel/, '28 GHz 25 mm/sa yağmur 4,6 dB/km olmalı'],
  ['src/data/chapters/ch08.js', /100 milimetre saatlik sağanakta ise yaklaşık on desibel/, '28 GHz 100 mm/sa yağmur 17,7 dB/km olmalı'],
  ['src/data/chapters/ch02.js', /yukarı doğru hareket ettirir/, 'paralel C sabit g çemberinde saat yönünde kaydırır'],
  ['src/data/deep/ch08.js', /üç desibel, yüz milimetre/, 'derinleşmede eski yağmur değeri kalmamalı'],
  ['src/data/deep/ch12.js', /kW\?/, 'taslak ifade temizlenmeli'],
  ['src/main.js', /sifirdan-gigabite-v1/, 'localStorage anahtarı gorsel-dersler-rf-v1 olmalı'],
  ['src/main.js', /Sıfırdan Gigabit'e — ve ötesi/, 'final kart metni RF dersine uyarlanmalı'],
  ['index.html', /SIFIRDAN GIGABIT'E/, 'kapak markası RF olmalı'],
];
let tgOk = 0;
for (const [file, re, msg] of textGuards) {
  const clean = !re.test(read(file));
  if (clean) tgOk++;
  else console.log(`✗ metin koruması: ${msg} (${file})`);
}
console.log(`İçerik kontrolleri: ${content.filter((c) => c.pass).length}/${content.length} geçti.`);
console.log(`Metin korumaları: ${tgOk}/${textGuards.length} geçti.`);
console.log(`(Sözlük: ${glossary.length} terim · Derinleşme: ${deepTotal} karakter · Tarihçe: ${timeline.length} durak · Fotoğraf: ${photoFiles.length})`);

const allOk = numericOk === rows.length && content.every((c) => c.pass) && tgOk === textGuards.length;
if (!allOk) process.exit(1);
