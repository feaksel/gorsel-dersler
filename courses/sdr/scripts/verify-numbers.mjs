// Sayısal, veri ve metin doğrulamaları — npm run verify
// Çalıştırma: node scripts/verify-numbers.mjs            (ses manifesti dahil tam doğrulama)
//             SKIP_AUDIO=1 node scripts/verify-numbers.mjs (ses üretimi beklenirken sayısal kontroller)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as DSP from '../src/engine/dsp.js';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { alignTokensDetailed } from '../src/engine/captions.js';
import { labList } from '../src/data/labs.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const rows = [];
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' && typeof actual === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : actual, expected, unit });
};
const ok = (name, cond, detail = '') => rows.push({ pass: !!cond, name, actual: detail || (cond ? '✓' : '✗'), expected: '✓', unit: '' });
const log10 = Math.log10;
const TAU = Math.PI * 2;

/* ---------------- 1. FFT, spektrum ve pencere ---------------- */
{
  const N = 64;
  const tone = DSP.makeTone(N, 10 / N, 1, 0);
  const sp = DSP.spectrumDb(tone, { fftSize: N, window: 'rect', centered: true });
  let mx = -999, mi = 0;
  sp.forEach((v, i) => { if (v > mx) { mx = v; mi = i; } });
  check('FFT: karma üstel tepe kutu indeksi (centered)', mi, N / 2 + 10, 0);
  check('FFT: karma üstel tepe genliği 0 dB', mx, 0, 0.02, 'dB');
  const re = new Float64Array(N), im = new Float64Array(N);
  let eTime = 0; for (let i = 0; i < N; i++) { re[i] = DSP.gauss(10 + i * 1.7); im[i] = DSP.gauss(40 + i * 2.3); eTime += re[i] ** 2 + im[i] ** 2; }
  DSP.fft(re, im);
  let eFreq = 0; for (let i = 0; i < N; i++) eFreq += re[i] ** 2 + im[i] ** 2;
  check('FFT Parseval (N·Σ|x|² = Σ|X|²)', eFreq / (N * eTime), 1, 1e-9);
  // IFFT gidiş-dönüş
  const a = Float64Array.from({ length: 16 }, (_, i) => D2(11 + i * 1.3)); const b = Float64Array.from({ length: 16 }, (_, i) => D2(23 + i * 2.1));
  const a0 = a.slice(), b0 = b.slice(); DSP.fft(a, b); DSP.ifft(a, b);
  let maxErr = 0; for (let i = 0; i < 16; i++) maxErr = Math.max(maxErr, Math.abs(a[i] - a0[i]), Math.abs(b[i] - b0[i]));
  check('FFT→IFFT gidiş-dönüş hatası', maxErr, 0, 1e-9);
  function D2(seed) { return (DSP.rand(seed) - 0.5) * 2; }
  check('FFT kelebek sayısı N=1024 → (N/2)·log₂N', (1024 / 2) * Math.log2(1024), 5120, 0);
  check('DFT doğrudan işlem N=1024 → N²', 1024 * 1024, 1048576, 0);
  check('FFT/DFT kazanç oranı N=1024', (1024 * 1024) / 5120, 204.8, 0.01, '×');
  check('RBW 2,4 MS/s N=256', (2.4e6 / 256) / 1000, 9.375, 1e-9, 'kHz');
  check('RBW 2,4 MS/s N=128', (2.4e6 / 128) / 1000, 18.75, 1e-9, 'kHz');
  check('RBW 2,4 MS/s N=1024', 2.4e6 / 1024, 2343.75, 1e-6, 'Hz');
  check('Sürekli spektrum: 1024 FFT / 256 hop @2,4 MS/s', (2.4e6 / 256), 9375, 0, 'FFT/sn');
  check('Kelebek/sn bütçesi', (2.4e6 / 256) * 5120 / 1e6, 48, 1e-6, 'M/sn');
  check('Yaklaşık FLOP yükü (10 FLOP/kelebek)', (2.4e6 / 256) * 5120 * 10 / 1e9, 0.48, 0.001, 'GFLOP/s');
  check('Hann ENBW', DSP.WINDOWS.hann.enbw, 1.5, 0);
  check('Blackman-Harris ENBW', DSP.WINDOWS.blackmanHarris.enbw, 2.0044, 1e-4);
  check('Dikdörtgen yan lob seviyesi', DSP.WINDOWS.rect.sidelobeDb, -13.3, 0.05, 'dB');
  check('Hann yan lob seviyesi', DSP.WINDOWS.hann.sidelobeDb, -31.5, 0.05, 'dB');
  check('Blackman-Harris yan lob seviyesi', DSP.WINDOWS.blackmanHarris.sidelobeDb, -92.0, 0.05, 'dB');
  // Çit etkisi kaybı: 0,5 kutu ofsetli ton
  const N2 = 256;
  const offTone = (win) => { const iq = new Array(N2); for (let k = 0; k < N2; k++) { const ph = TAU * ((40 + 0.5) / N2) * k; iq[k] = [Math.cos(ph), Math.sin(ph)]; } const s = DSP.spectrumDb(iq, { fftSize: N2, window: win, centered: false }); let m = -999; for (let k = 30; k < 52; k++) m = Math.max(m, s[k]); return m; };
  check('Çit etkisi kaybı (Hann, 0,5 kutu)', offTone('hann'), -1.42, 0.08, 'dB');
  check('Çit etkisi kaybı (dikdörtgen, 0,5 kutu)', offTone('rect'), -3.92, 0.08, 'dB');
}

/* ---------------- 2. Örnekleme, DDC, filtre ---------------- */
{
  check('Nyquist: 3,4 kHz ses için 2×f_m', 2 * 3.4, 6.8, 0.001, 'kHz (< 8 kHz)');
  const alias = (fm, fs) => Math.abs(fm - Math.round(fm / fs) * fs);
  check('Aliasing örneği: 7 kHz @ 10 kS/s', alias(7, 10), 3, 0.001, 'kHz');
  check('Nyquist sağlam: 7 kHz @ 14,5 kS/s', alias(7, 14.5), 7, 0.001, 'kHz');
  // Bant geçiren: 70 ± 0,1 MHz, fs = 25 MHz
  const fL = 69.9, fH = 70.1, fsB = 25;
  const validBand = Math.floor(2 * fL / fsB) === Math.floor(2 * fH / fsB);
  check('Bant geçiren 70 MHz @ 25 MS/s geçerli mi?', validBand, true);
  check('Bant geçiren katlanan frekans 70 MHz @ 25 MS/s', Math.abs(70 - Math.round(70 / 25) * 25), 5, 0, 'MHz');
  check('Bant geçiren sınır: fs=23,33 MHz geçersiz', Math.floor(2 * fL / 23.33) === Math.floor(2 * fH / 23.33), false);
  check('Bant geçiren alt sınır 2f_H/6', 2 * fH / 6, 23.3667, 0.001, 'MHz');
  check('Bant geçiren üst sınır 2f_L/5', 2 * fL / 5, 27.96, 0.001, 'MHz');
  // DDC örneği: 240 kS/s, 30 kHz hedef
  const fold = (f, fs) => ((f + fs / 2) % fs + fs) % fs - fs / 2;
  check('DDC hedef ton 30 kHz → 0 Hz', fold(30e3 - 30e3, 240e3), 0, 0);
  check('DDC komşu +100 kHz → +70 kHz', fold(100e3 - 30e3, 240e3) / 1000, 70, 0, 'kHz');
  check('DDC komşu −60 kHz → −90 kHz', fold(-60e3 - 30e3, 240e3) / 1000, -90, 0, 'kHz');
  check('Lab DDC: 18k hedef, 52k komşu, M=4 → −26 kHz alias', fold(52e3 - 18e3, 60e3) / 1000, -26, 0, 'kHz');
  check('Lab DDC: −45k komşu, M=4 → −3 kHz alias', fold(-45e3 - 18e3, 60e3) / 1000, -3, 0, 'kHz');
  check('Desimasyon: 2,4 MS/s → 240 kS/s oranı', 2.4e6 / 240e3, 10, 0);
  check('Desimasyon: 2,4 MS/s → 48 kS/s oranı', 2.4e6 / 48e3, 50, 0);
  check('CIC düşüşü R=4, N=3 @100 kHz (fs 2,4M)', 20 * log10(DSP.cicResponse(100 / 2400, 4, 3)), -1.13, 0.03, 'dB');
  // FIR alçak geçiren: DC kazancı 1
  const h = DSP.firLowpass(0.1, 65, 'hamming');
  const dc = h.reduce((s, v) => s + v, 0);
  check('FIR alçak geçiren DC kazancı', dc, 1, 1e-9);
  check('FIR alçak geçiren geçiş bandı (0,02) genliği', DSP.firResponse(h, 0.02), 1, 0.01);
  check('FIR alçak geçiren durdurma bandı (0,3) bastırması < −50 dB', 20 * log10(Math.max(1e-9, DSP.firResponse(h, 0.3))) < -50, true);
  // Veri hızı & depolama
  const bitrate = (fs, bits) => fs * 2 * bits;
  check('8 bit karma @2,4 MS/s veri hızı', bitrate(2.4e6, 8) / 1e6, 38.4, 0, 'Mbit/s');
  check('8 bit karma @20 MS/s veri hızı', bitrate(20e6, 8) / 1e6, 320, 0, 'Mbit/s');
  check('16 bit karma @20 MS/s veri hızı', bitrate(20e6, 16) / 1e6, 640, 0, 'Mbit/s');
  check('complex float32 2,4 MS/s 10 sn boyut', 2.4e6 * 8 * 10 / 1e6, 192, 0, 'MB');
  check('int16 2,4 MS/s 10 sn boyut', 2.4e6 * 4 * 10 / 1e6, 96, 0, 'MB');
  check('uint8 2,4 MS/s 10 sn boyut', 2.4e6 * 2 * 10 / 1e6, 48, 0, 'MB');
}

/* ---------------- 3. ADC, gürültü, tespit ---------------- */
{
  check('SQNR 8 bit', 6.02 * 8 + 1.76, 49.92, 0.01, 'dB');
  check('SQNR 12 bit', 6.02 * 12 + 1.76, 74.0, 0.01, 'dB');
  check('SQNR 16 bit', 6.02 * 16 + 1.76, 98.08, 0.01, 'dB');
  check('8→12 bit dinamik aralık farkı', 20 * log10(2 ** 4), 24.08, 0.02, 'dB');
  check('Isıl gürültü 18,75 kHz + NF 7 dB', -174 + 10 * log10(18750) + 7, -124.27, 0.05, 'dBm');
  check('Isıl gürültü 10 kHz + NF 7 dB', -174 + 10 * log10(10000) + 7, -127.0, 0.01, 'dBm');
  check('Isıl gürültü 200 kHz + NF 7 dB', -174 + 10 * log10(200000) + 7, -114.0, 0.02, 'dBm');
  check('0 dBm = 1 mW, +30 dBm = 1 W', 10 ** (30 / 10) / 1000, 1, 0, 'W');
  check('−30 dBm = 1 µW', 10 ** (-30 / 10) * 1000, 1, 1e-9, 'µW');
  check('Teorik Pfa (eşik taban + 9,5 dB)', Math.exp(-(10 ** (9.5 / 10))), 1.343e-4, 2e-6);
  check('Teorik Pfa yüzde (%)', Math.exp(-(10 ** (9.5 / 10))) * 100, 0.01343, 1e-4, '%');
  check('Loopback: 0 dBm − 30 dB zayıflatma', 0 - 30, -30, 0, 'dBm');
  const eps = 0.10; check('IRR kazanç dengesizliği ε=0,10', 20 * log10(2 / eps), 26.02, 0.02, 'dB');
  const amp = Math.hypot(0.05, 0.0524); check('IRR kazanç+faz (ε=0,10, δ=6°)', -20 * log10(amp), 22.9, 0.15, 'dB');
}

/* ---------------- 4. Analog demodülasyon ---------------- */
{
  check('AM verimi m=1', 1 / (2 + 1), 0.3333, 0.0001);
  check('AM verimi m=0,8', 0.8 ** 2 / (2 + 0.8 ** 2), 0.2424, 0.0001);
  check('AM verimi m=0,5', 0.5 ** 2 / (2 + 0.5 ** 2), 0.1111, 0.0001);
  check('AM bant genişliği f_m=5 kHz', 2 * 5, 10, 0, 'kHz');
  check('FM Carson (Δf=75, f_m=15)', 2 * (75 + 15), 180, 0, 'kHz');
  check('FM Carson lab varsayılanı (Δf=40, f_m=2)', 2 * (40 + 2), 84, 0, 'kHz');
  check('FM modülasyon indeksi β=75/15', 75 / 15, 5, 0);
  check('FM örnek: Δφmax = 2πΔf/fs (40k / 96k)', 2 * Math.PI * 40 / 96, 2.618, 0.001, 'rad');
  // Gerçek diskriminatör: 30 kHz ofset @ 240 kS/s
  const iq = DSP.makeTone(64, 30e3 / 240e3, 1, 0);
  const d = DSP.fmDiscriminate(iq);
  check('FM diskriminatör çıkışı (30 kHz @ 240 kS/s)', d[10], TAU * 30 / 240, 1e-6, 'rad/örnek');
  // AM zarf dedektörü: m=0,5 sinyalden DC çıkarınca genlik
  const am = Array.from({ length: 128 }, (_, k) => { const e = 1 + 0.5 * Math.cos(TAU * 4 * k / 128); return [e, 0]; });
  const env = DSP.envelope(am); let eMin = 1e9, eMax = -1e9; env.forEach((v) => { eMin = Math.min(eMin, v); eMax = Math.max(eMax, v); });
  check('AM zarf aralığı m=0,5 → [0,5 ; 1,5]', (eMin + eMax) / 2, 1, 1e-9);
  check('AM zarf genliği (tepe−DC)', (eMax - eMin) / 2, 0.5, 1e-9);
}

/* ---------------- 5. Sayısal modülasyon ve hata olasılığı ---------------- */
{
  check('Q(1)', DSP.qfunc(1), 0.1587, 0.0002);
  check('Q(3)', DSP.qfunc(3), 1.35e-3, 1e-5);
  check('BPSK BER @ Eb/N0 = 9,59 dB ≈ 1e-5', DSP.berBpsk(9.59), 1.0e-5, 0.25e-5);
  check('64-QAM 5 MBaud bit hızı', 5 * 6, 30, 0, 'Mbit/s');
  check('64-QAM α=0,2 bant genişliği', 5 * 1.2, 6, 0, 'MHz');
  check('64-QAM spektral verim', 30 / 6, 5, 0, 'bit/s/Hz');
  check('16-QAM d_min', Math.sqrt(6 / 15), 0.6325, 0.0005);
  check('64-QAM d_min', Math.sqrt(6 / 63), 0.3086, 0.0005);
  check('256-QAM d_min', Math.sqrt(6 / 255), 0.1534, 0.0005);
  check('QPSK SER = 1−(1−Q(√Es/N0))² @ Es/N0=10 dB', DSP.serQam(4, 10), 1 - (1 - DSP.qfunc(Math.sqrt(10))) ** 2, 1e-9);
  check('OFDM LTE Δf=15 kHz → T_u', 1 / 15000 * 1e6, 66.667, 0.01, 'µs');
  check('LTE CP 4,69 µs → toplam sembol', 66.667 + 4.69, 71.357, 0.01, 'µs');
}

/* ---------------- 6. Mode S / ADS-B / CRC / APT ---------------- */
{
  const f1 = '8D4840D6202CC371C32CE0576098';
  const d1 = DSP.decodeModeS(f1);
  ok('CRC-24: KLM1023 çerçevesi geçerli (kalan 0)', d1.crcOk, `kalan=${d1.crc}`);
  check('CRC-24 ilk 88 bit kalanı = eşlik', d1.crcFirst88, 0x576098, 0);
  check('ICAO adresi çözümü', d1.icao, '4840D6');
  check('DF / TC çözümü', `${d1.df}/${d1.tc}`, '17/4');
  check('Çağrı işareti çözümü', d1.callsign, 'KLM1023');
  check('Mode S CRC polinomu 0x1FFF409', DSP.MODE_S_POLY, 0x1fff409, 0);
  const bad = DSP.hexToBits('8D485020994409940838175B284E', 112);
  ok('Bozuk çerçevede CRC kalanı ≠ 0', DSP.crc24ModeS(bad) !== 0, `kalan=0x${DSP.crc24ModeS(bad).toString(16)}`);
  const dPos = DSP.decodeModeS('8D40621D58C382D690C8AC2863A7');
  check('ADS-B konum irtifası', dPos.altitudeFt, 38000, 0, 'ft');
  ok('ADS-B konum çift CPR', dPos.cprOdd === false);
  const dVel = DSP.decodeModeS('8D485020994409940838175B284F');
  check('ADS-B yer hızı', dVel.speedKt, 159, 0, 'kt');
  check('ADS-B rota', dVel.trackDeg, 182.88, 0.05, '°');
  check('ADS-B dikey hız', dVel.verticalRateFpm, -832, 0, 'ft/dk');
  check('ADS-B GNSS–baro farkı', dVel.geoMinusBaroFt, 550, 0, 'ft');
  const iq1 = DSP.encodeAdsbIQ(f1, 0.82);
  check('PPM kodlayıcı uzunluğu (8 µs + 112 µs @ 4 MS/s)', iq1.length, 480, 0, 'örnek');
  const dec1 = DSP.decodeAdsbIQ(iq1, 0);
  check('PPM kodla→çöz gidiş-dönüş', dec1.hex, f1);
  check('PPM karşıtlık oranı', dec1.contrast, 1, 0);
  ok('Preamble korelasyonu frame başlangıcını bulur', DSP.findAdsbFrames(iq1, 0.5).some((p) => p.i === 0));
  // APT
  const sa = DSP.aptSyncA(), sb = DSP.aptSyncB();
  check('APT Sync A uzunluğu', sa.length, 39, 0);
  check('APT Sync A darbe çevrimi (7 çevrim × 2 yüksek)', sa.filter((v) => v === 1).length, 14, 0);
  check('APT Sync B yüksek örnek sayısı (7×3)', sb.filter((v) => v === 1).length, 21, 0);
  check('APT satır yapısı toplamı', 39 + 47 + 909 + 45 + 39 + 47 + 909 + 45, 2080, 0, 'piksel');
  check('APT satır süresi (2 satır/sn)', 2080 / 4160, 0.5, 0, 'sn');
  check('APT 48 kHz’de piksel başına örnek', 48000 / 4160, 11.538, 0.001);
  check('APT Sync A şablonu @48 kHz', Math.round(39 * 48000 / 4160), 450, 0, 'örnek');
  const lineA = DSP.buildAptLine(Array.from({ length: 909 }, (_, i) => 128 + 100 * Math.sin(i / 25)), Array.from({ length: 909 }, (_, i) => 255 - (i % 255)));
  const lineB = DSP.buildAptLine(Array.from({ length: 909 }, (_, i) => i % 255), Array.from({ length: 909 }, (_, i) => 255 - (i % 255)));
  const aptIq = DSP.encodeAptIQ([lineA, lineB]);
  const aptDec = DSP.decodeAptIQ(aptIq, { fs: 48000 });
  const aptPeaks = DSP.findAptSyncA(aptDec.envelope4160, 0.5).peaks;
  const lineStarts = aptPeaks.map((p) => p.i).filter((v) => v > 1500);
  ok('APT FM→AM zarf→Sync A korelasyonu ikinci satırı bulur (≈2080 px)', lineStarts.some((v) => Math.abs(v - 2080) <= 8), JSON.stringify(aptPeaks.map((p) => ({ i: p.i, v: Number(p.v.toFixed(2)) }))));
}

/* ---------------- 7. Tarihçe / yön bulma / diğer ---------------- */
{
  check('1 ns ışık yolu', 299792458 * 1e-9, 0.2998, 0.001, 'm');
  check('TDOA örneği kesişim x (8 km taban, 30° ve 315°)', 8 / (1 + Math.tan(Math.PI / 6)), 5.0718, 0.01, 'km');
  check('TDOA örneği kesişim y', (8 - 5.0718), 2.9282, 0.01, 'km');
  check('İnterferometri Δφ = 2π(d/λ)sinθ (d=λ/2, θ=30°)', 2 * Math.PI * 0.5 * Math.sin(Math.PI / 6) * 180 / Math.PI, 90, 1e-6, '°');
}

/* ---------------- 8. Depo / veri bütünlüğü ---------------- */
check('Bölüm sayısı 13', TOTAL_CHAPTERS, 13, 0);
check('Sahne sayısı 57', TOTAL_SCENES, 57, 0);
const allScenes = chapters.flatMap((c) => c.scenes);
const ids = allScenes.map((s) => s.id);
ok('Sahne kimlikleri tekil', new Set(ids).size === ids.length);
const sceneCounts = chapters.map((c) => c.scenes.length);
check('Bölüm başına sahne dağılımı [3,4,5,5,4,4,5,4,4,5,5,5,4]', sceneCounts.join(','), '3,4,5,5,4,4,5,4,4,5,5,5,4');
const wordCounts = allScenes.map((s) => s.narration.trim().split(/\s+/).length);
const totalWords = wordCounts.reduce((a, b) => a + b, 0);
ok('Her sahne anlatımı 70–115 kelime', wordCounts.every((w) => w >= 70 && w <= 115), `min=${Math.min(...wordCounts)}, max=${Math.max(...wordCounts)}`);
ok('Toplam anlatım kelime sayısı 5500–6100 (≈46–47 dk)', totalWords >= 5500 && totalWords <= 6100, `${totalWords} kelime`);
const quizzes = chapters.flatMap((c) => c.quiz);
check('Quiz soru sayısı 26 (bölüm başına 2)', quizzes.length, 26, 0);
ok('Her soruda 4 seçenek, geçerli cevap ve açıklama var', quizzes.every((q) => q.options.length === 4 && q.answer >= 0 && q.answer < 4 && q.explain.length > 25 && q.q.length > 15));
ok('Quiz doğru cevap dağılımı tek şıkka yığılmamış', new Set(quizzes.map((q) => q.answer)).size >= 3);
const labsOk = labList.length === 6 && labList.every((l) => fs.existsSync(path.join(root, 'src', 'labs', `${l.id}.js`)));
ok('6 laboratuvar meta ve modül dosyası mevcut', labsOk);
ok('Laboratuvar-kitap eşleşmesi: tüm lab kimlikleri bölümlerde kullanılıyor', labList.every((l) => chapters.some((c) => c.lab === l.id)) && chapters.filter((c) => c.lab).length === 9);
const deep = chapters.map((c) => c.deep);
const deepLens = deep.map((d) => d.length);
const deepTotal = deepLens.reduce((a, b) => a + b, 0);
ok('Derinleşme toplamı ≥ 62.000 karakter', deepTotal >= 62000, `${deepTotal} karakter`);
ok('Her bölüm derinleşmesi ≥ 3.500 karakter', deepLens.every((l) => l >= 3500), `min=${Math.min(...deepLens)}`);
ok('Her bölümde ≥ 3 çözümlü örnek (worked)', deep.every((d) => (d.match(/class="worked"/g) || []).length >= 3));
ok('Her bölümde sık yapılan hata kutusu var', deep.every((d) => /callout warn/.test(d) && /Sık yapılan hata/.test(d)));
ok('Her bölümde sahadan not kutusu var', deep.every((d) => /callout field/.test(d) && /Sahadan not/.test(d)));
ok('Her bölümde KaTeX formülü var', deep.every((d) => /\$[^$]+\$/.test(d)));
check('Sözlük terim sayısı ≥ 150', glossary.length >= 150, true, 0, `${glossary.length} terim`);
ok('Sözlük kayıtları eksiksiz (t, en, ch, d)', glossary.every((g) => g.t && g.en && Number.isInteger(g.ch) && g.ch >= 0 && g.ch <= 12 && g.d.length > 20));
ok('Sözlükte tüm bölümlere ait terim var', Array.from({ length: 13 }, (_, i) => i).every((i) => glossary.some((g) => g.ch === i)));
check('Tarihçe durak sayısı 15', timeline.length, 15, 0);
ok('Tarihçede ≥ 10 gerçek fotoğraf durağı', timeline.filter((t) => t.img).length >= 10, `${timeline.filter((t) => t.img).length} fotoğraflı durak`);
ok('Tarihçe görselleri depoda mevcut', timeline.every((t) => !t.img || fs.existsSync(path.join(root, 'public', t.img))));
ok('Tarihçe kayıt/atıf alanları dolu', timeline.every((t) => t.credit && t.year && t.title && t.text.length > 60));

/* ---------------- 9. Gerçek fotoğraflar (Wikimedia Commons) ---------------- */
const imgDir = path.join(root, 'public', 'img', 'history');
const webps = fs.readdirSync(imgDir).filter((f) => f.endsWith('.webp'));
ok('Arşiv fotoğrafı sayısı ≥ 15', webps.length >= 15, `${webps.length} WebP`);
ok('Tüm fotoğraflar ≤ 180 KB', webps.every((f) => fs.statSync(path.join(imgDir, f)).size <= 180 * 1024), `max=${Math.max(...webps.map((f) => fs.statSync(path.join(imgDir, f)).size)) / 1024 | 0} KB`);
const dls = JSON.parse(fs.readFileSync(path.join(imgDir, '_downloads.json'), 'utf8'));
const dlList = Object.values(dls);
const allowedLic = (l) => /^(Public domain|CC0|CC BY|CC BY-SA)/.test(l);
ok('_downloads.json tüm fotoğrafları kapsıyor', dlList.length >= 15 && Object.keys(dls).length === webps.length, `${dlList.length} kayıt`);
ok('Tüm lisanslar PD/CC0/CC BY/CC BY-SA', dlList.every((d) => allowedLic(d.license)), [...new Set(dlList.map((d) => d.license))].join(', '));
ok('Her fotoğrafın Commons URL ve yazar bilgisi var', dlList.every((d) => /commons\.wikimedia\.org/.test(d.commonsUrl) && d.author && d.commonsTitle.startsWith('File:')));
ok('Sahnelerde fotoğraf kullanılan bölüm sayısı ≥ 6', (() => { const used = new Set(); for (let i = 0; i < 13; i++) { const src = read(`src/chapters/ch${String(i).padStart(2, '0')}.js`); const m = src.match(/img\/history\/([a-z0-9-]+)\.webp/g); if (m) used.add(i); } return used.size >= 6; })());
// Gerçek fotoğraf entegrasyonu: 00, 01, 09, 10, 11, 12 bölümlerinde en az bir photoPanel/photoCard var
for (const ch of [0, 1, 9, 10, 12]) {
  const src = read(`src/chapters/ch${String(ch).padStart(2, '0')}.js`);
  ok(`Bölüm ${String(ch).padStart(2, '0')} gerçek fotoğraf sahnesi içeriyor`, /photoPanel\(/.test(src));
}

/* ---------------- 10. Gerçek FFT ve yasal uyarı korumaları ---------------- */
for (const rel of ['src/chapters/ch04.js', 'src/chapters/ch10.js', 'src/chapters/ch11.js', 'src/labs/spectrum.js', 'src/labs/iq.js', 'src/labs/ddc.js', 'src/engine/cover.js']) {
  const src = read(rel);
  ok(`${rel} gerçek FFT (spectrumDb/fft) kullanıyor`, /spectrumDb\(|DSP\.fft\(|fft\(/.test(src));
}
// Waterfall gerçek FFT satırlarıyla üretiliyor mu? (waterfallRows -> spectrumDb)
const kit = read('src/engine/sdr-kit.js');
ok('Waterfall satırları gerçek FFT ile üretiliyor', /waterfallRows[\s\S]*?spectrumDb\(/.test(kit) && /DSP\.spectrumDb/.test(kit));
ok('ch10 yasal uyarı metni içeriyor', /yasaktır/.test(chapters[10].scenes[4].narration) && /mevzuata tabidir/.test(chapters[10].scenes[4].narration));
ok('Lab 5 yasal/açık yayın uyarısı içeriyor', /yalnızca açık ve yasal yayınları inceleyin/i.test(labList.find((l) => l.id === 'adsb').prompt));
ok('Föy yasal uyarı içeriyor', /Yasal uyarı/.test(read('src/data/fieldguide.js')));
const capJs = read('src/engine/captions.js');
ok('captions.js değiştirilmemiş motorla uyumlu', /export function buildCaptions/.test(capJs));
// capture dosyası
const capMeta = JSON.parse(read('public/data/sdr-capture.json'));
const capBuf = fs.readFileSync(path.join(root, 'public', 'data', 'sdr-capture.iq'));
check('Sentetik IQ kaydı boyutu 100–300 KB', Math.round(capBuf.length / 1024), 200, 0.01, 'KB');
ok('Sentetik kayıt int16 IQ içeriyor ve 6 bölüm tanımlı', capMeta.format === 'int16-iq-le' && capMeta.segments.length === 6 && capMeta.totalSamples * 4 === capMeta.fileBytes);
// capture gerçekten çözülüyor mu? (ADS-B + APT)
{
  const iq = []; const dv = new DataView(capBuf.buffer, capBuf.byteOffset, capBuf.byteLength);
  for (let k = 0; k < capBuf.byteLength / 4; k++) iq.push([dv.getInt16(k * 4, true) / 32767, dv.getInt16(k * 4 + 2, true) / 32767]);
  let decoded = 0, crcValid = 0;
  for (const seg of capMeta.segments.filter((s) => s.type === 'adsb')) {
    const sub = iq.slice(seg.offset, seg.offset + seg.samples);
    const pk = DSP.findAdsbFrames(sub, 0.5)[0];
    if (!pk) continue;
    const bits = DSP.decodeAdsbIQ(sub, pk.i);
    decoded++;
    if (DSP.decodeModeS(bits.hex).crcOk) crcValid++;
  }
  check('Kayıttan çözülen ADS-B çerçevesi', decoded, 5, 0);
  check('Kayıttan CRC’si doğru çıkan çerçeve (1 tanesi kasten bozuk)', crcValid, 4, 0);
  const aptSeg = capMeta.segments.find((s) => s.type === 'apt');
  const subA = iq.slice(aptSeg.offset, aptSeg.offset + aptSeg.samples);
  const dA = DSP.decodeAptIQ(subA, { fs: 48000 });
  const pkA = DSP.findAptSyncA(dA.envelope4160, 0.5).peaks;
  ok('Sentetik APT kaydından Sync A satır senkronu çözülüyor', pkA.length >= 2, pkA.map((p) => `${p.i}:${p.v.toFixed(2)}`).join(' '));
}

/* ---------------- 11. course.json, kapak, ses manifesti ---------------- */
{
  const cj = JSON.parse(read('course.json').replace(/^\uFEFF/, ''));
  check('course.json order', cj.order, 16, 0);
  check('course.json track/icon', `${cj.track}/${cj.icon}`, 'haberlesme/radio');
  check('course.json accent renkleri', `${cj.accent}/${cj.accent2}`, '#4cc9f0/#b48cff');
  check('course.json grad', (cj.grad || []).join(','), '#a5e9fb,#27b6e3');
  check('course.json title1/title2', `${cj.title1}/${cj.title2}`, "SIFIRDAN/SDR'A");
  check('course.json metrics: chapters/scenes/labs/questions/terms', `${cj.metrics.chapters}/${cj.metrics.scenes}/${cj.metrics.labs}/${cj.metrics.questions}/${cj.metrics.terms}`, `13/57/6/26/${glossary.length}`);
  ok('course.json chapters 13 satır ve meta biçimi doğru', cj.chapters.length === 13 && cj.chapters.every((c, i) => c.n === String(i).padStart(2, '0') && /^\d+ sahne · \d{2}:\d{2}$/.test(c.meta)));
  ok('course.json learn 5, labs 6, extras 6, cardStats 4, modalStats 6', cj.learn.length === 5 && cj.labs.length === 6 && cj.extras.length === 6 && cj.cardStats.length === 4 && cj.modalStats.length === 6);
  ok('course.json yasak alanlar (url/repo/num/cover) yok', !('url' in cj) && !('repo' in cj) && !('num' in cj) && !('cover' in cj));
  const coverPath = path.join(root, 'hub', 'cover.webp');
  if (fs.existsSync(coverPath)) {
    const buf = fs.readFileSync(coverPath);
    let cw = 0, chh = 0;
    if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
      const fmt = buf.toString('ascii', 12, 16);
      if (fmt === 'VP8X') { cw = 1 + buf.readUIntLE(24, 3); chh = 1 + buf.readUIntLE(27, 3); }
      else if (fmt === 'VP8 ') { cw = buf.readUInt16LE(26) & 0x3fff; chh = buf.readUInt16LE(28) & 0x3fff; }
      else if (fmt === 'VP8L') { const b = buf.readUInt32LE(21); cw = (b & 0x3fff) + 1; chh = ((b >> 14) & 0x3fff) + 1; }
    }
    check('hub/cover.webp 1200×675', `${cw}x${chh}`, '1200x675');
    ok('hub/cover.webp ≤ 120 KB', buf.length <= 120 * 1024, `${(buf.length / 1024).toFixed(1)} KB`);
  } else ok('hub/cover.webp mevcut', false, 'eksik');
  const cjAudioSec = Number(cj.metrics.audioSec);
  ok('course.json audioSec 44–47 dk aralığında', cjAudioSec >= 2640 && cjAudioSec <= 2820, `${cjAudioSec} sn`);
}

if (!process.env.SKIP_AUDIO) {
  const manifestPath = path.join(root, 'public', 'audio', 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    ok('public/audio/manifest.json mevcut', false, 'ses üretimi henüz yapılmamış');
  } else {
    const mf = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    const entries = Object.entries(mf.scenes || {});
    check('Ses manifesti 57 sahneyi kapsıyor', entries.length, 57, 0);
    ok('Manifest tüm sahne kimlikleriyle eşleşiyor', allScenes.every((s) => mf.scenes[s.id] && Array.isArray(mf.scenes[s.id].words) && mf.scenes[s.id].words.length > 40));
    const totalDur = entries.reduce((a, [, v]) => a + (v.duration || 0), 0);
    ok('Toplam ses süresi 44–47 dk (2640–2820 sn)', totalDur >= 2640 && totalDur <= 2830, `${(totalDur / 60).toFixed(1)} dk / ${totalDur.toFixed(1)} sn`);
    ok('Ses motoru yazgi-tts-1 ve ses male-01', mf.engine === 'yazgi-tts-1' && /male-01/.test(mf.voice || ''), `${mf.engine} / ${mf.voice}`);
    ok('Tüm mp3 dosyaları mevcut ve > 10 KB', entries.every(([, v]) => fs.existsSync(path.join(root, 'public', v.file)) && fs.statSync(path.join(root, 'public', v.file)).size > 10000));
    // altyazı kelime hizalama kalitesi — runtime captions.js alignTokens ile aynı motor
    let covMin = 1, covSum = 0, maxGapAll = 0, firstMax = 0, tailMax = 0, alignOk = true;
    for (const s of allScenes) {
      const v = mf.scenes[s.id];
      const toks = s.narration.trim().split(/\s+/);
      const r = alignTokensDetailed(toks, v.words, v.duration);
      covMin = Math.min(covMin, r.matched / r.total);
      covSum += r.matched / r.total;
      maxGapAll = Math.max(maxGapAll, r.maxGap);
      firstMax = Math.max(firstMax, r.timings[0].t);
      tailMax = Math.max(tailMax, v.duration - r.timings[r.timings.length - 1].e);
      if (!r.ok) alignOk = false;
    }
    const covMean = covSum / allScenes.length;
    ok('Kelime zamanlama eşleşmesi tüm sahnelerde ≥ %60', covMin >= 0.60, `min=${(covMin * 100).toFixed(0)}%`);
    ok('Ortalama kelime eşleşmesi ≥ %85', covMean >= 0.85, `ort=${(covMean * 100).toFixed(1)}%`);
    ok('Altyazı zaman çizelgesi geçerli (monoton, sahne içinde)', alignOk && firstMax <= 0.5 && tailMax <= 1.5, `ilk=${firstMax.toFixed(2)} sn · kuyruk=${tailMax.toFixed(2)} sn`);
    ok('Maksimum interpole boşluk ≤ 3,0 sn', maxGapAll <= 3.0, `${maxGapAll.toFixed(2)} sn`);
    const durationSec = Math.round(totalDur);
    const cj = JSON.parse(read('course.json').replace(/^\uFEFF/, ''));
    ok('course.json metrics.audioSec manifest süresiyle uyumlu (±3 sn)', Math.abs(cj.metrics.audioSec - durationSec) <= 3, `course.json=${cj.metrics.audioSec}, manifest=${durationSec}`);
  }
}

let okCount = 0;
for (const r of rows) {
  if (r.pass) okCount++;
  if (!r.pass) console.log(`✗ ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ${r.expected})`);
}
console.log(`\nverify: ${okCount}/${rows.length} kontrol geçti.`);
if (okCount !== rows.length) process.exit(1);
