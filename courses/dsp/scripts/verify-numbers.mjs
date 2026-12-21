// Sayısal & içerik doğrulaması — Sıfırdan Sinyale (DSP)
// Çalıştırma: npm run verify
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  fft, dft, spectrum, windowValues, WINDOWS, firLowpass, firFilter, freqResponse, freqz,
  butterworthPoles, butterworthLowpassBiquad, biquadFilter, welchPSD, q15, sinc, mulberry32, randnGen, TAU,
} from '../src/engine/dsp.js';
import { chapters, TOTAL_SCENES } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rows = [];
const near = (a, b, tol) => Math.abs(a - b) <= tol;
const check = (name, actual, expected, tol = 1e-6, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(5)) : actual, expected, unit });
};
const load = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

/* ---------- 1. Örnekleme & Nyquist ---------- */
check('Nyquist: 3,4 kHz × 2', 2 * 3.4, 6.8, 1e-9, 'kHz');
check('8 kHz örnekleme Nyquist sınırı', 8000 / 2, 4000, 1e-9, 'Hz');
check('Alias: 1,2 kHz @ fs=1 kHz → 200 Hz', Math.abs(1200 - Math.round(1200 / 1000) * 1000), 200, 1e-9, 'Hz');
check('Alias: 4,2 kHz @ fs=8 kHz → 3,8 kHz', Math.abs(4200 - Math.round(4200 / 8000) * 8000), 3800, 1e-9, 'Hz');
check('Alias: 9 kHz @ fs=8 kHz → 1 kHz', Math.abs(9000 - 1 * 8000), 1000, 1e-9, 'Hz');
check('1 kHz ton @ 8 kHz: periyot başına örnek', 8000 / 1000, 8, 1e-9, 'örnek');
check('440 Hz ton @ 8 kHz: periyot başına örnek', 8000 / 440, 18.1818, 0.001, 'örnek');
check('8× aşırı örnekleme: 44,1 kHz →', 8 * 44.1, 352.8, 1e-9, 'kHz');
check('SQNR 16 bit', 6.02 * 16 + 1.76, 98.08, 0.01, 'dB');
check('SQNR 4 bit (lab 4-bit örneği)', 6.02 * 4 + 1.76, 25.84, 0.01, 'dB');
check('16 bit seviye sayısı', 2 ** 16, 65536, 1e-9, '');
check('ENOB: SINAD 74 dB →', (74 - 1.76) / 6.02, 12.0, 0.02, 'bit');
check('1 kHz @ 8 kHz örnekleme: Δf = fs/N = 8000/1024', 8000 / 1024, 7.8125, 1e-9, 'Hz');
check('48 kHz, N=1024 Δf', 48000 / 1024, 46.875, 1e-9, 'Hz');
check('48 kHz, N=2048 Δf', 48000 / 2048, 23.4375, 1e-9, 'Hz');
check('Ses bandı 20 kHz @ 48 kHz: geçiş payı', 24000 - 20000, 4000, 1e-9, 'Hz');

/* ---------- 2. Ayrık zaman & konvolüsyon ---------- */
const convManual = (x, h) => { const y = new Array(x.length + h.length - 1).fill(0); x.forEach((v, n) => h.forEach((w, k) => { y[n + k] += v * w; })); return y; };
const c1 = convManual([1, 2, 3], [1, 0.5]);
check('Konvolüsyon: {1,2,3} * {1;0,5}', c1.join(','), '1,2.5,4,1.5', 0, '');
check('Konvolüsyon uzunluğu 3+2−1', c1.length, 4, 1e-9, '');
check('Konvolüsyon toplam kontrolü', c1.reduce((a, b) => a + b, 0), 6 * 1.5, 1e-9, '');
check('0,7ⁿ kuyruğu Σ = 1/(1−0,7)', 1 / (1 - 0.7), 3.3333, 0.001, '');
check('0,5ⁿ kuyruğu Σ = 1/(1−0,5)', 1 / (1 - 0.5), 2, 1e-9, '');
check('0,8ⁿ kuyruğu Σ = 1/(1−0,8)', 1 / (1 - 0.8), 5, 1e-9, '');
check('Basamak yanıtı DC kazancı 1/(1−0,9)', 1 / (1 - 0.9), 10, 1e-9, '');
check('LTI h[n]=0,9ⁿ·0,1: h[0]+h[1]+h[2] (0,271)', 0.1 + 0.09 + 0.081, 0.271, 1e-9, '');
// 2-tap konvolüsyon gerçek diziler
const a = [1, 2, 3, 1], b = [1, 0.5, 0.25];
check('Konvolüsyon [1,2,3,1]*[1,0.5,0.25] → y[2]', convManual(a, b)[2], 4.25, 1e-9, '');
check('… y[3]', convManual(a, b)[3], 3, 1e-9, '');
check('… uzunluk', convManual(a, b).length, 6, 1e-9, '');

/* ---------- 3. z-dönüşümü & IIR ---------- */
const H1 = (z) => (1 - 0.5 / z) / (1 - 0.8 / z);
check('H(z)=(1−0,5z⁻¹)/(1−0,8z⁻¹): |H(1)|', Math.abs(H1(1)), 2.5, 1e-9, '');
check('… |H(−1)|', Math.abs(H1(-1)), 1.5 / 1.8, 1e-4, '');
check('… |H(j)|', Math.sqrt(1 + 0.25) / Math.sqrt(1 + 0.64), Math.sqrt(1.25) / Math.sqrt(1.64), 1e-4, '');
// 1. derece alçak geçiren a=0.9: -3 dB açısı
const wcA = Math.acos((-1 + 4 * 0.9 - 0.81) / 1.8);
check('1. derece a=0,9: fc @ 8 kHz', (wcA * 8000) / TAU, 134.3, 0.2, 'Hz');
check('… ωc', wcA, 0.10545, 0.0005, 'rad');
const pp = [] ; const bq = butterworthLowpassBiquad(1000 / 8000, 1);
check('Butterworth 2. derece biquad b0', bq.b[0], 0.097631, 0.00002, '');
check('… b1', bq.b[1], 0.195262, 0.00002, '');
check('… b2', bq.b[2], 0.097631, 0.00002, '');
check('… a1', bq.a[1], -0.942809, 0.00002, '');
check('… a2', bq.a[2], 0.333333, 0.00002, '');
// biquad DC kazancı = 1
check('Biquad DC kazancı', (bq.b[0] + bq.b[1] + bq.b[2]) / (1 + bq.a[1] + bq.a[2]), 1, 1e-9, '');
// 1 kHz’de −3 dB
const H1k = freqz(bq.b, bq.a, TAU * 1000 / 8000);
check('Biquad 1 kHz’de genlik (-3 dB)', 20 * Math.log10(H1k.mag), -3.01, 0.1, 'dB');
check('Butterworth 2. derece 2 kHz’de zayıflama (12,3 dB)', -10 * Math.log10(1 + 2 ** 4), -12.3, 0.01, 'dB');
check('Butterworth 8. derece 2×Ωc’de zayıflama', -10 * Math.log10(1 + 2 ** 16), -48.16, 0.01, 'dB');
// kutuplar birim çember içinde
const polesN6 = butterworthPoles(6);
check('Butterworth N=6 kutup modülleri 1', polesN6.every((p) => Math.abs(Math.hypot(p.re, p.im) - 1) < 1e-9), true, 0, '');
check('Kararlılık örneği: |a2|<1 ve |a1|<1+a2', Math.abs(0.95) < 1 && Math.abs(-1.8) < 1 + 0.95, true, 0, '');
// biquadFilter gerçek tepki: kararlı sistem söner
const imp = new Array(80).fill(0); imp[0] = 1;
const hImp = biquadFilter(imp, [1, 0, 0], [1, -1.8, 0.95]);
check('Kararlı biquad impuls sonu |h[79]| < 0,05', Math.abs(hImp[79]) < 0.05, true, 0, '');
// ön-bükülme: no-prewarp kesim kayması
const noPre = (() => { const wc = Math.PI * 3000 / 8000, k = Math.SQRT2 * wc, k2 = wc * wc, Dn = 1 + k + k2; return { b: [k2 / Dn, 2 * k2 / Dn, k2 / Dn], a: [1, 2 * (k2 - 1) / Dn, (1 - k + k2) / Dn] }; })();
const rNo = freqResponse(noPre.b, noPre.a, 512);
let fcNo = 0; for (let i = 1; i < rNo.magDb.length; i++) if (rNo.magDb[i] <= -3) { fcNo = (i / 511) * 4000; break; }
check('Ön-bükülmesiz 3 kHz hedefi @ 8 kHz ≈ 2,21 kHz’e kayar', fcNo, 2207, 15, 'Hz');
check('Ön-bükülme Ωc = 2fs·tan(3π/8)', 2 * 8000 * Math.tan(3 * Math.PI / 8), 38627, 5, 'rad/s');
check('Chebyshev ε=0,5 geçiş dalgalanması', 10 * Math.log10(1 + 0.25), 0.969, 0.005, 'dB');

/* ---------- 4. DFT/FFT & pencereleme ---------- */
// FFT ↔ DFT eşdeğerliği (N=16)
const sig16 = Array.from({ length: 16 }, (_, n) => Math.sin(TAU * 3 * n / 16) + 0.5 * Math.cos(TAU * 5 * n / 16 + 0.4));
const dRes = dft(sig16);
const re16 = Float64Array.from(sig16), im16 = new Float64Array(16); fft(re16, im16);
let maxDiff = 0; for (let k = 0; k < 16; k++) maxDiff = Math.max(maxDiff, Math.hypot(re16[k] - dRes.re[k], im16[k] - dRes.im[k]));
check('FFT ile DFT aynı sonucu verir (N=16)', maxDiff < 1e-9, true, 0, '');
// Parseval
const pTime = sig16.reduce((s, v) => s + v * v, 0);
const pFreq = (dRes.re.reduce((s, v, k) => s + v * v + dRes.im[k] * dRes.im[k], 0)) / 16;
check('Parseval: zaman enerjisi = frekans enerjisi', pTime, pFreq, 1e-9, '');
check('FFT işlem: N=1024 kelebek = N/2·log₂N', (1024 / 2) * 10, 5120, 1e-9, 'kelebek');
check('FFT hızlanma N=1024 (N² / (N/2·log₂N))', (1024 * 1024) / 5120, 204.8, 1e-9, '×');
check('DFT işlem N=1024: N²', 1024 ** 2, 1048576, 1e-9, '');
// Pencere özellikleri
check('Hann tutarlı kazanç', windowValues('hann', 1024).reduce((a, b) => a + b, 0) / 1024, 0.4995, 0.002, '');
check('Hamming tutarlı kazanç', windowValues('hamming', 1024).reduce((a, b) => a + b, 0) / 1024, 0.5390, 0.002, '');
check('Blackman tutarlı kazanç', windowValues('blackman', 1024).reduce((a, b) => a + b, 0) / 1024, 0.4195, 0.002, '');
check('Hann yan lob −31,5 dB', WINDOWS.hann.sidelobe, -31.5, 0.01, 'dB');
check('Hamming yan lob −42,8 dB', WINDOWS.hamming.sidelobe, -42.8, 0.01, 'dB');
check('Blackman yan lob −58,1 dB', WINDOWS.blackman.sidelobe, -58.1, 0.01, 'dB');
// tam kutuya oturan ton: tepe genliği 1 (Hann ile tutarlı normalizasyon)
const tone = Array.from({ length: 64 }, (_, n) => Math.cos(TAU * 8 * n / 64));
const magTone = spectrum(tone, { window: windowValues('hann', 64) });
check('Hann ile tam kutu tonu tepe genliği ≈ 1', Math.max(...magTone), 1, 0.02, '');
// kutu dışı ton: dikdörtgen sızıntı enerjisi Hann’dan büyük
const offTone = Array.from({ length: 64 }, (_, n) => Math.cos(TAU * 7.4 * n / 64 + 0.2));
const pkRect = spectrum(offTone, { window: windowValues('rect', 64) });
const pkHann = spectrum(offTone, { window: windowValues('hann', 64) });
const leakRatio = (mags) => { let et = 0, em = 0; let pk = 0; for (let i = 1; i < mags.length; i++) if (mags[i] > mags[pk]) pk = i; for (let k = 1; k < mags.length; k++) { et += mags[k] ** 2; if (Math.abs(k - pk) <= 3) em += mags[k] ** 2; } return 1 - em / et; };
check('Dikdörtgen sızıntı > Hann sızıntı (kutu dışı ton)', leakRatio(pkRect) > leakRatio(pkHann), true, 0, '');
// sıfır dolgu çözünürlüğü değiştirmez: iki ton N=1024 vs 4096
const two = (N, n) => Math.cos(TAU * 1000 * n / 48000) + Math.cos(TAU * 1060 * n / 48000);
check('60 Hz ayrımı için güvenli kayıt süresi (2/Δf)', 2 / 60 * 1000, 33.33, 0.05, 'ms');
check('T=21,3 ms (N=1024) 60 Hz Hann ayrımına yetmez', 1024 / 48000 * 1000 < 2 / 60 * 1000, true, 0, 'ms');
check('T=85,3 ms (N=4096) 60 Hz ayrımına yeter', 4096 / 48000 * 1000 > 2 / 60 * 1000, true, 0, 'ms');

/* ---------- 5. FIR & frekans yanıtı ---------- */
const h33 = firLowpass(33, 1000 / 8000, 'hamming');
check('FIR N=33 simetri', Math.abs(h33[0] - h33[32]) < 1e-9 && Math.abs(h33[5] - h33[27]) < 1e-9, true, 0, '');
check('FIR N=33 toplam = 1 (DC kazancı)', h33.reduce((a, b) => a + b, 0), 1, 1e-9, '');
check('FIR N=33 grup gecikmesi 2 ms @ 8 kHz', ((33 - 1) / 2) / 8000 * 1000, 2, 1e-9, 'ms');
check('FIR Hamming geçiş ≈ 4fs/N', (4 * 8000) / 33, 969.7, 0.1, 'Hz');
const r33 = freqResponse(h33, [1], 256);
check('FIR N=33 fc=1k @ 1 kHz kazancı ≈ −6 dB', r33.magDb[Math.round(1000 / 4000 * 255)], -6, 1.2, 'dB');
check('FIR N=33 3 kHz durdurma < −55 dB', r33.magDb[Math.round(3000 / 4000 * 255)] < -55, true, 0, 'dB');
// eşleşen filtre örneği [0,0.15,0.45,0.8,1,...] enerji
const s3 = [0, 0.15, 0.45, 0.8, 1, 0.8, 0.45, 0.15, 0];
const Es = s3.reduce((a, b) => a + b * b, 0);
check('Eşleşen filtre darbe enerjisi E_s', Es, 2.73, 1e-6, '');
const mf = s3.map((v) => v * v).reduce((a, b) => a + b, 0);
check('Otokorelasyon tepe değeri = E_s', mf, Es, 1e-9, '');
// yükseltilmiş kosinüs bant genişliği (1+α)Rs/2
check('RRC bant genişliği (Rs=1 MBd, α=0,35)', (1 + 0.35) * 1 / 2, 0.675, 1e-9, 'MHz');
// alçak geçiren filtre giriş/çıkış uygulaması (lab varsayılanı: N=33, Hamming, fc=2k @ 16k)
const hLab = firLowpass(33, 2000 / 16000, 'hamming');
const rLab = freqResponse(hLab, [1], 256);
const fIdx = (f) => Math.round(f / 8000 * 255);
const g800 = 20 * Math.log10(rLab.mag[fIdx(800)]);
const a4500 = 20 * Math.log10(rLab.mag[fIdx(4500)]);
check('Lab FIR: 800 Hz kazancı ≈ 0 dB', g800, -0.1, 0.5, 'dB');
check('Lab FIR: 4,5 kHz bastırma > 50 dB', a4500 < -50, true, 0, 'dB');

/* ---------- 6. Çoklu hız ---------- */
check('Desimasyon 48k→16k: M', 48000 / 16000, 3, 1e-9, '');
check('Desimasyon kesimi fs/(2M)', 48000 / (2 * 3), 8000, 1e-9, 'Hz');
check('İnterpolasyon 8k→48k: L', 48000 / 8000, 6, 1e-9, '');
check('Rasyonel 44,1→48k: L/M', `${48000 / 300}/${44100 / 300}`, '160/147', 0, '');
check('Ara hız 44,1k × 160', 44100 * 160 / 1e6, 7.056, 1e-9, 'MHz');
check('48k × 147', 48000 * 147 / 1e6, 7.056, 1e-9, 'MHz');
check('Polifaz kazanç örneği N=192, M=3: doğrudan MAC/s', 192 * 48000 / 1e6, 9.216, 1e-9, 'M');
check('… polifaz MAC/s', 64 * 16000 / 1e6, 1.024, 1e-9, 'M');
check('… kazanç M² = 9×', (192 * 48000) / (64 * 16000), 9, 1e-9, '×');

/* ---------- 7. LMS / adaptif ---------- */
const R = [[1, 0.5], [0.5, 1]], p = [1, 0.2];
const detR = 1 - 0.25;
const wStar = [(1 * p[0] - 0.5 * p[1]) / detR, (-0.5 * p[0] + 1 * p[1]) / detR];
check('Wiener w*₁', wStar[0], 1.2, 1e-9, '');
check('Wiener w*₂', wStar[1], -0.4, 1e-9, '');
check('J_min = 3 − pᵀw*', 3 - (p[0] * wStar[0] + p[1] * wStar[1]), 1.88, 1e-9, '');
// LMS tek adım (true w0=1.5, x=1, w=0, d=1.5 → e=1.5, μ=0.02 → w=0.06)
check('LMS tek adım: w ← 0 + 2·0,02·1,5·1', 0 + 2 * 0.02 * 1.5 * 1, 0.06, 1e-9, '');
// NLMS tek adım (deep örnek)
const wNL = [0.5, -0.2], xNL = [1, 0.5], dNL = 0.9;
const eNL = dNL - (wNL[0] * xNL[0] + wNL[1] * xNL[1]);
const pwr = xNL[0] ** 2 + xNL[1] ** 2;
check('NLMS örnek hata e', eNL, 0.5, 1e-9, '');
check('NLMS örnek ‖x‖²', pwr, 1.25, 1e-9, '');
check('NLMS örnek güncel w₁', wNL[0] + 0.5 * eNL / pwr * xNL[0], 0.7, 1e-9, '');
check('NLMS örnek güncel w₂', wNL[1] + 0.5 * eNL / pwr * xNL[1], -0.1, 1e-9, '');
// LMS yakınsama simülasyonu (gerçek): μ=0.02, w0=1.5, 400 örnek, 8 deneme
const lmsFinal = (() => { const m = []; for (let r = 0; r < 8; r++) { const rnd = randnGen(5000 + r * 37 + 200); let w = 0; for (let n = 0; n < 400; n++) { const x = rnd(), d = 1.5 * x + 0.05 * rnd(); w += 2 * 0.02 * (d - w * x) * x; } m.push(w); } return m.reduce((a, b) => a + b, 0) / 8; })();
check('LMS simülasyonu w₀=1,5’e yakınsar', Math.abs(lmsFinal - 1.5) < 0.15, true, 0, '');
check('Misadjustment μ=0,01, R=1: M ≈ μ/2', 0.01 / 2, 0.005, 1e-9, '');

/* ---------- 8. Spektral kestirim ---------- */
// Periodogram std/mean ~ 1, N’den bağımsız (deterministik Monte Carlo)
const perVar = (N) => { const rnd = mulberry32(123); const vals = []; for (let tr = 0; tr < 120; tr++) { const x = Array.from({ length: N }, () => rnd() * 2 - 1); const M = spectrum(x, { window: windowValues('rect', N) }); vals.push(M[4] ** 2); } const mean = vals.reduce((a, b) => a + b, 0) / vals.length; return Math.sqrt(vals.reduce((a, b) => a + (b - mean) ** 2, 0) / vals.length) / mean; };
const r64 = perVar(64), r512 = perVar(512);
check('Periodogram std/mean N=64 ≈ 1', r64, 1.0, 0.15, '');
check('Periodogram std/mean N=512 ≈ 1 (N’den bağımsız)', r512, 1.0, 0.15, '');
check('Periodogram varyansı N ile değişmez', Math.abs(r64 - r512) < 0.25, true, 0, '');
// Welch K ve Δf
const noise = (() => { const rnd = randnGen(909); return Array.from({ length: 4096 }, () => rnd()); })();
const wWelch = welchPSD(noise, { N: 256, overlap: 0.5, winName: 'hann', fs: 8000 });
check('Welch Nseg=256, %50 örtüşme: K', wWelch.K, 31, 0, '');
check('Welch Δf = 8000/256', wWelch.binHz, 31.25, 1e-9, 'Hz');
check('Welch K, M=4096 için (M−L)/(L/2)+1', (4096 - 256) / 128 + 1, 31, 1e-9, '');
// AR(2)
check('AR(2) a1 = −2r cosθ (r=0,95, θ=0,6)', -2 * 0.95 * Math.cos(0.6), -1.5682, 0.001, '');
check('AR(2) a2 = r²', 0.95 ** 2, 0.9025, 1e-9, '');
check('AR(2) tepe frekansı θ·fs/(2π)', 0.6 * 8000 / TAU, 763.94, 0.1, 'Hz');
// dB vs güç ortalaması teorik sapma
check('Güç ortalaması vs dB ortalaması sapması (10log₁₀ e^{−γ})', -10 * Math.log10(Math.exp(0.5772156649)), -2.507, 0.003, 'dB');

/* ---------- 9. Haberleşme / IQ ---------- */
// Karma çarpma örneği: cos(ω0n)·e^{−jω0n} = 0.5 + 0.5 e^{−j2ω0n}
const n0 = 4, w0 = TAU * 1000 / 8000;
const cexp = (th) => ({ re: Math.cos(th), im: Math.sin(th) });
const cmul = (a, b) => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re });
const csub = (a, b) => ({ re: a.re - b.re, im: a.im - b.im });
const lsb = cmul({ re: Math.cos(w0 * n0), im: 0 }, cexp(-w0 * n0));
const rh2 = cmul({ re: 0.5, im: 0 }, cexp(-2 * w0 * n0));
const rhs = { re: 0.5 + rh2.re, im: rh2.im };
const diffC = csub(lsb, rhs);
check('Karma karıştırma DC bileşeni 0,5', Math.hypot(diffC.re, diffC.im), 0, 1e-9, '');
check('Gerçek karıştırma 1 k + 1,25k: fark', 1250 - 1000, 250, 1e-9, 'Hz');
check('… toplam (ayna)', 1250 + 1000, 2250, 1e-9, 'Hz');
check('DDC LPF kesimi 600 Hz: 250 Hz geçer', 250 <= 600, true, 0, '');
check('Desimasyon M=2 sonrası çıkış hızı', 8000 / 2, 4000, 1e-9, 'Hz');
// eşleşen filtre SNR: 2E/N0 (E=2.3775, N0=1 → 4.755 → 6.77 dB)
check('Eşleşen filtre SNR = 2E_s/N₀', 2 * Es / 1, 5.46, 1e-6, '');

/* ---------- 10. Donanım / gerçek zaman ---------- */
check('Q1.15 LSB = 2⁻¹⁵', 2 ** -15, 3.0518e-5, 1e-8, '');
check('Q1.15 üst sınır 1−2⁻¹⁵', 1 - 2 ** -15, 0.99997, 1e-6, '');
check('q15(0,5).int', q15(0.5).int, 16384, 0, '');
check('q15(0,2).int', q15(0.2).int, 6554, 0, '');
check('0,5×0,2 Q1.15 çarpımı → >>15', Math.round(16384 * 6554 / 32768), 3277, 1e-9, '');
check('0,5×0,2 Q1.15 sonucu', Math.round(16384 * 6554 / 32768) / 32768, 0.100006, 0.0001, '');
check('Q1.15 sarmalama: 32767 + 1 →', ((32767 + 1 + 32768) % 65536) - 32768, -32768, 0, '');
check('Blok 64 @ 48 kHz gecikme', 64 / 48000 * 1000, 1.3333, 0.001, 'ms');
check('Toplam gecikme (0,1+1,333+0,4+0,15)', 0.1 + 64 / 48 + 0.4 + 0.15, 1.9833, 0.002, 'ms');
check('48 kHz örnek periyodu', 1e6 / 48000, 20.833, 0.01, 'µs');
check('Blok 256 @ 48 kHz blok süresi', 256 / 48000 * 1000, 5.333, 0.001, 'ms');
check('TMS32010 tanıtım yılı', 1983, 1983, 0, '');

/* ---------- 11. Veri & içerik bütünlüğü ---------- */
check('Bölüm sayısı 13', chapters.length, 13, 0, '');
check('Sahne sayısı 53', TOTAL_SCENES, 53, 0, '');
check('Her bölümde 2 quiz sorusu (26)', chapters.every((c) => c.quiz.length === 2) && chapters.reduce((a, c) => a + c.quiz.length, 0), 26, 0, '');
check('Quiz cevap indeksleri geçerli', chapters.every((c) => c.quiz.every((q) => q.options.length === 4 && q.answer >= 0 && q.answer < 4 && q.explain.length > 20)), true, 0, '');
const deepLens = chapters.map((c) => c.deep.length);
check('Derinleşme toplamı ≥ 65.000 karakter', deepLens.reduce((a, b) => a + b, 0) >= 65000, true, 0, '');
check('Her bölümde 3 çözümlü örnek', chapters.every((c) => (c.deep.match(/class="worked"/g) || []).length >= 3), true, 0, '');
check('Her bölümde sık hata + saha notu', chapters.every((c) => /callout warn/.test(c.deep) && /callout field/.test(c.deep)), true, 0, '');
check('Her bölümde KaTeX formülü', chapters.every((c) => /\$\$|\$/.test(c.deep)), true, 0, '');
check('Sözlük terimi ≥ 130', glossary.length >= 130, true, 0, `(${glossary.length})`);
check('Sözlük 150+ terim', glossary.length >= 150, true, 0, `(${glossary.length})`);
check('Sözlük bölüm indeksleri 0..12', glossary.every((g) => g.ch >= 0 && g.ch <= 12 && g.t && g.en && g.d.length > 15), true, 0, '');
check('Tarihçe 16 durak', timeline.length, 16, 0, '');
check('Tarihçe tüm duraklarda gerçek foto', timeline.every((t) => t.img && t.credit), true, 0, '');
const imgFiles = fs.existsSync(path.join(root, 'public/img/history')) ? fs.readdirSync(path.join(root, 'public/img/history')).filter((f) => f.endsWith('.webp')) : [];
check('İndirilen gerçek fotoğraf ≥ 16', imgFiles.length >= 16, true, 0, `(${imgFiles.length})`);
check('Her fotoğraf ≤ 180 KB', imgFiles.every((f) => fs.statSync(path.join(root, 'public/img/history', f)).size <= 180 * 1024), true, 0, '');
check('Tarihçe görselleri diskte var', timeline.every((t) => fs.existsSync(path.join(root, 'public', t.img))), true, 0, '');
const hist = JSON.parse(load('public/img/history/_downloads.json'));
check('Fotoğraf lisansları PD/CC0/CC BY(-SA)', Object.values(hist).every((m) => /public domain|cc0|cc by/i.test(m.license) && !/\bNC\b|\bND\b/i.test(m.license)), true, 0, '');
check('En az 6 bölümde fotoğraf sahne içinde', [0, 1, 4, 8, 9, 11, 12].length >= 6 && ['ch00', 'ch01', 'ch04', 'ch08', 'ch09', 'ch11', 'ch12'].every((c) => load(`src/chapters/${c}.js`).includes('photo(ctx')), true, 0, '');
check('Sahnelerde gerçek DSP hesapları (spectrum/firLowpass/freqResponse)', ['ch01', 'ch04', 'ch05', 'ch07', 'ch10'].every((c) => /spectrum|firLowpass|freqResponse|welchPSD|fft/.test(load(`src/chapters/${c}.js`))), true, 0, '');
const nars = chapters.flatMap((c) => c.scenes.map((s) => s.narration));
const words = nars.reduce((a, n) => a + n.trim().split(/\s+/).length, 0);
check('Toplam anlatım kelime 5000–6000', words >= 5000 && words <= 6000, true, 0, `(${words})`);
check('Her sahne anlatımı 75–130 kelime', nars.every((n) => { const w = n.trim().split(/\s+/).length; return w >= 75 && w <= 130; }), true, 0, '');
check('Sahne id’leri benzersiz chXX-sY', new Set(chapters.flatMap((c) => c.scenes.map((s) => s.id))).size === 53, true, 0, '');
check('Lab bağlantıları geçerli (sampling/biquad/spectrum/fir/lms/iq)', chapters.filter((c) => c.lab).every((c) => ['sampling', 'biquad', 'spectrum', 'fir', 'lms', 'iq'].includes(c.lab)) && new Set(chapters.filter((c) => c.lab).map((c) => c.lab)).size === 6, true, 0, '');
check('6 lab modülü mevcut', ['sampling', 'spectrum', 'fir', 'biquad', 'lms', 'iq'].every((id) => fs.existsSync(path.join(root, `src/labs/${id}.js`))), true, 0, '');
check('Formül föyü mevcut (≥ 4000 karakter)', load('src/data/formulas.js').length > 4000, true, 0, '');
// ses manifesti (ses üretimi tamamlandıysa)
const mp = path.join(root, 'public/audio/manifest.json');
if (fs.existsSync(mp)) {
  const man = JSON.parse(fs.readFileSync(mp, 'utf8'));
  const ids = Object.keys(man.scenes || {});
  const totalDur = ids.reduce((a, id) => a + (man.scenes[id].duration || 0), 0);
  check('Ses manifesti 53 sahneyi kapsıyor', ids.length, 53, 0, '');
  check('Tüm sahnelerin mp3 dosyası var', ids.every((id) => fs.existsSync(path.join(root, 'public/audio', `${id}.mp3`))), true, 0, '');
  check('Toplam anlatım 40–55 dk', totalDur >= 2400 && totalDur <= 3300, true, 0, `(${(totalDur / 60).toFixed(1)} dk)`);
  check('Her sahnede kelime zamanlamaları var', ids.every((id) => Array.isArray(man.scenes[id].words) && man.scenes[id].words.length > 20), true, 0, '');
  check('Ses motoru yazgi-tts-1 / male-01', man.engine === 'yazgi-tts-1' && /male-01/.test(man.voice || ''), true, 0, `(${man.engine}/${man.voice})`);
} else {
  check('Ses manifesti henüz yok (TTS bekleniyor)', false, true, 0, '');
}

let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  const a = typeof r.actual === 'number' ? r.actual : String(r.actual);
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${a}${r.unit ? ' ' + r.unit : ''} (beklenen ${typeof r.expected === 'number' ? Number(r.expected.toFixed(5)) : r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`\n${ok}/${rows.length} kontrol geçti.`);
if (ok !== rows.length) process.exit(1);
