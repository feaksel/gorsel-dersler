// Depoda saklanan küçük sentetik IQ kaydını üretir: public/data/sdr-capture.iq + .json
// Format: int16 little-endian interleaved I,Q. Tüm sinyaller bu betikle sentezlenir;
// gerçek bir yayından alıntı içermez. Çalıştırma: node scripts/make-capture.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as D from '../src/engine/dsp.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'public', 'data');
fs.mkdirSync(outDir, { recursive: true });

const FRAMES = [
  { id: 'adsb-id', label: 'ADS-B DF17 · tanımlama (çağrı işareti)', hex: '8D4840D6202CC371C32CE0576098' },
  { id: 'adsb-pos-even', label: 'ADS-B DF17 · konum (çift çerçeve)', hex: '8D40621D58C382D690C8AC2863A7' },
  { id: 'adsb-pos-odd', label: 'ADS-B DF17 · konum (tek çerçeve)', hex: '8D40621D58C386435CC412692AD6' },
  { id: 'adsb-vel', label: 'ADS-B DF17 · hız', hex: '8D485020994409940838175B284F' },
  { id: 'adsb-bad', label: 'ADS-B DF17 · bozuk çerçeve (CRC hatası)', hex: '8D485020994409940838175B284E' },
];

const samples = []; // [i, q] float −1..1
const segments = [];
const PAD = 80;
const NOISE = 0.025;

function pushIQ(iq) { for (const s of iq) samples.push(s); }

// --- ADS-B bölümleri (4 MS/s) ---
for (let fi = 0; fi < FRAMES.length; fi++) {
  const fr = FRAMES[fi];
  const startSample = samples.length;
  const frameIQ = D.encodeAdsbIQ(fr.hex, 0.82);
  const segLen = PAD + frameIQ.length + PAD;
  for (let k = 0; k < segLen; k++) {
    const seed = 10000 + fi * 977 + k * 1.37;
    const ni = D.gauss(seed) * NOISE, nq = D.gauss(seed + 33.1) * NOISE;
    const s = frameIQ[k - PAD];
    samples.push(s ? [s[0] + ni, s[1] + nq] : [ni, nq]);
  }
  segments.push({
    id: fr.id, type: 'adsb', label: fr.label, offset: startSample, samples: segLen,
    sampleRate: 4000000, freqMHz: 1090, frameOffset: PAD, frameSamples: frameIQ.length,
  });
}

// --- NOAA APT bölümü (48 kHz karma FM taban bant, 2 satır = 1 s) ---
function synthAptLine(lineIdx) {
  const imgA = new Array(909), imgB = new Array(909);
  for (let i = 0; i < 909; i++) {
    // Yapay "Dünya" deseni: koyu uzay, aydınlık bulut kütleleri, koyu deniz
    const x = i / 908;
    const cloud = Math.exp(-((x - 0.28 - 0.05 * lineIdx) ** 2) / 0.018) * 0.65
      + Math.exp(-((x - 0.62 + 0.04 * lineIdx) ** 2) / 0.03) * 0.5
      + 0.12 * Math.sin(i * 0.21 + lineIdx * 1.4);
    const limb = 0.18 + 0.55 * Math.sin(Math.PI * Math.min(1, Math.max(0, (x - 0.1) / 0.8))) ** 0.5;
    imgA[i] = Math.round(255 * D.clamp(0.06 + limb * 0.55 + cloud * 0.55, 0, 1));
    imgB[i] = Math.round(255 * D.clamp(0.08 + limb * 0.75 + cloud * 0.25 + 0.08 * Math.cos(i * 0.08), 0, 1));
  }
  const tele = new Array(45);
  for (let i = 0; i < 45; i++) tele[i] = 0.15 + 0.65 * ((Math.floor(i / 5) % 8) / 8);
  return D.buildAptLine(imgA, imgB, tele, tele);
}
const aptStart = samples.length;
const aptLines = [synthAptLine(0), synthAptLine(1)];
const aptIQ = D.encodeAptIQ(aptLines, { fs: 48000, deviation: 15000, offset: 6000, amp: 0.78 });
const aptNoiseSeed = 777000;
for (let k = 0; k < aptIQ.length; k++) {
  const s = aptIQ[k];
  samples.push([s[0] + D.gauss(aptNoiseSeed + k * 0.71) * 0.012, s[1] + D.gauss(aptNoiseSeed + k * 0.71 + 41.7) * 0.012]);
}
segments.push({
  id: 'apt-2lines', type: 'apt', label: 'NOAA APT · 2 satır sentetik görüntü (48 kHz karma)', offset: aptStart,
  samples: aptIQ.length, sampleRate: 48000, lines: 2, linePixels: 2080, pixelRate: 4160,
});

// --- int16 LE yaz ---
const buf = Buffer.alloc(samples.length * 4);
for (let k = 0; k < samples.length; k++) {
  const i16 = Math.max(-32767, Math.min(32767, Math.round(samples[k][0] * 32767)));
  const q16 = Math.max(-32767, Math.min(32767, Math.round(samples[k][1] * 32767)));
  buf.writeInt16LE(i16, k * 4);
  buf.writeInt16LE(q16, k * 4 + 2);
}
fs.writeFileSync(path.join(outDir, 'sdr-capture.iq'), buf);
const meta = {
  format: 'int16-iq-le',
  description: 'SDR dersi Lab 05 için sentetik IQ kaydı. Gerçek yayın kaydı değildir; tüm örnekler scripts/make-capture.mjs ile üretilmiştir.',
  legal: 'Yalnızca eğitim amaçlı sentetik veri. Gerçek alımlarda açık ve yasal yayınlarla sınırlı kalın.',
  totalSamples: samples.length,
  fileBytes: buf.length,
  sampleLayout: 'sol sağ: int16 I, int16 Q (little-endian), normalize -32768..32767',
  segments,
};
fs.writeFileSync(path.join(outDir, 'sdr-capture.json'), JSON.stringify(meta, null, 2), 'utf8');
console.log(`[capture] ${samples.length} karma örnek, ${(buf.length / 1024).toFixed(1)} KB → public/data/sdr-capture.iq`);
console.log(`[capture] ${segments.length} bölüm: ${segments.map((s) => `${s.id}(${s.samples})`).join(', ')}`);
