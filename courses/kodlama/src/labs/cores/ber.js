// BER & AWGN kanal çekirdeği: Q fonksiyonu, teori eğrileri, gerçek bit benzetimi
// Scheme'ler: kodlanmamış BPSK, Hamming(7,4) sert karar, (7,5)₈ K=3 evrişimli sert/yumuşak Viterbi
import { hamming74Encode, hamming74Decode } from './hamming.js';
import { convEncode, viterbiDecode } from './conv.js';

/** Q(x) = 0.5·erfc(x/√2) — Abramowitz–Stegun 7.1.26 (|hata| ≤ 1,5×10⁻⁷). */
export function erfc(x) {
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const poly = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  const erfAbs = 1 - poly * Math.exp(-ax * ax);
  const erf = x >= 0 ? erfAbs : -erfAbs;
  return 1 - erf;
}
export const qfunc = (x) => 0.5 * erfc(x / Math.SQRT2);

/** Teorik kodlanmamış BPSK BER: Q(√(2·Eb/N0)). */
export function bpskBer(gammaDb) {
  const g = Math.pow(10, gammaDb / 10);
  return qfunc(Math.sqrt(2 * g));
}

/** İkili girdili AWGN kapasite sınırı: Eb/N0_min = (2^{2R}−1)/(2R) (doğrusal). */
export function shannonLimitLin(R) {
  return (Math.pow(2, 2 * R) - 1) / (2 * R);
}
export const shannonLimitDb = (R) => 10 * Math.log10(shannonLimitLin(R));

/** Deterministik PRNG — Box-Muller Gauss. */
export function makeRng(seed = 2026) {
  let s = seed >>> 0;
  return {
    next() {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    gauss() {
      let u = 0, v = 0;
      while (u === 0) u = this.next();
      while (v === 0) v = this.next();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    },
    bits(n) { return Array.from({ length: n }, () => (this.next() < 0.5 ? 1 : 0)); },
  };
}

// Evrişimli kod sabitleri: K=3, (7,5)₈
export const CONV_K = 3, CONV_G1 = 0o7, CONV_G2 = 0o5;

/**
 * Gerçek bit benzetimi. Toplam bilgi biti ≈ totalBits; blok/frame düzenli.
 * Dönüş: { errors, bits, ber }
 */
export function simulateScheme(scheme, gammaDb, totalBits = 20000, seed = 99) {
  const rng = makeRng(seed);
  const gamma = Math.pow(10, gammaDb / 10);
  let errors = 0, bits = 0;

  if (scheme === 'uncoded') {
    while (bits < totalBits) {
      const b = rng.next() < 0.5 ? 1 : 0;
      const x = b ? -1 : 1;
      const sigma = Math.sqrt(1 / (2 * gamma));
      const y = x + sigma * rng.gauss();
      const dec = y < 0 ? 1 : 0;
      if (dec !== b) errors++;
      bits++;
    }
    return { errors, bits, ber: errors / bits };
  }

  if (scheme === 'hamming74') {
    const R = 4 / 7;
    const sigma = Math.sqrt(1 / (2 * R * gamma));
    while (bits < totalBits) {
      const msg = [rng.next() < 0.5 ? 1 : 0, rng.next() < 0.5 ? 1 : 0, rng.next() < 0.5 ? 1 : 0, rng.next() < 0.5 ? 1 : 0];
      const cw = hamming74Encode(msg);
      const rx = cw.map((b) => {
        const x = b ? -1 : 1;
        return (x + sigma * rng.gauss()) < 0 ? 1 : 0;
      });
      const dec = hamming74Decode(rx);
      for (let i = 0; i < 4; i++) if (dec.data[i] !== msg[i]) errors++;
      bits += 4;
    }
    return { errors, bits, ber: errors / bits };
  }

  if (scheme === 'conv-soft' || scheme === 'conv-hard') {
    const R = 1 / 2;
    const sigma = Math.sqrt(1 / (2 * R * gamma)); // = 1/√γ
    const frame = 64; // bilgi biti / çerçeve
    while (bits < totalBits) {
      const msg = rng.bits(frame);
      const { coded } = convEncode(msg, CONV_K, CONV_G1, CONV_G2, { terminate: true });
      if (scheme === 'conv-soft') {
        const rx = coded.map((b) => {
          const x = b ? -1 : 1;
          return x + sigma * rng.gauss();
        });
        const dec = viterbiDecode(rx, CONV_K, CONV_G1, CONV_G2, { terminated: true, hard: false });
        for (let i = 0; i < frame; i++) if (dec.bits[i] !== msg[i]) errors++;
      } else {
        const rx = coded.map((b) => {
          const x = b ? -1 : 1;
          return (x + sigma * rng.gauss()) < 0 ? 1 : 0;
        });
        const dec = viterbiDecode(rx, CONV_K, CONV_G1, CONV_G2, { terminated: true, hard: true });
        for (let i = 0; i < frame; i++) if (dec.bits[i] !== msg[i]) errors++;
      }
      bits += frame;
    }
    return { errors, bits, ber: errors / bits };
  }
  throw new Error(`Bilinmeyen scheme: ${scheme}`);
}

/** Bir noktada tüm şemaları çalıştır (lab için). */
export function simulateAll(gammaDb, totalBits = 20000, seed = 99) {
  return {
    gammaDb,
    uncoded: simulateScheme('uncoded', gammaDb, totalBits, seed + 1),
    hamming74: simulateScheme('hamming74', gammaDb, totalBits * 2, seed + 2),
    convSoft: simulateScheme('conv-soft', gammaDb, totalBits, seed + 3),
    convHard: simulateScheme('conv-hard', gammaDb, totalBits, seed + 4),
  };
}

/** Hamming(7,4) sert karar için teorik yaklaşık BER (kanal p'ye göre tam ağırlık sayacı). */
export function hamming74HardTheory(gammaDb) {
  // Kanal bit hata olasılığı p = Q(√(2·R·γ)), R = 4/7
  const R = 4 / 7;
  const p = qfunc(Math.sqrt(2 * R * Math.pow(10, gammaDb / 10)));
  // Kod kelimesi ağırlıkları: A0=1, A3=7, A4=7, A7=1 (7,4) Hamming
  // Sert karar çözücü: sendrom 0 → kabul; sendrom ≠ 0 → sendromun gösterdiği biti çevir.
  // Her (gönderilen kelime, hata deseni) çifti için sonuç belirlidir; simetriyle kelime 0 yeterli.
  // p'yi doğrudan kullan: 2^7 hata deseni üzerinden olasılık ağırlıklı beklenen bit hatası.
  let expected = 0;
  // sendrom → düzeltilen konum (1..7) veya 0
  const H = [[1, 0, 1, 0, 1, 0, 1], [0, 1, 1, 0, 0, 1, 1], [0, 0, 0, 1, 1, 1, 1]];
  for (let e = 0; e < 128; e++) {
    const err = Array.from({ length: 7 }, (_, i) => (e >> i) & 1);
    const weight = err.reduce((a, b) => a + b, 0);
    const prob = Math.pow(p, weight) * Math.pow(1 - p, 7 - weight);
    let s1 = 0, s2 = 0, s4 = 0;
    for (let i = 0; i < 7; i++) { s1 ^= H[0][i] & err[i]; s2 ^= H[1][i] & err[i]; s4 ^= H[2][i] & err[i]; }
    const pos = s1 + 2 * s2 + 4 * s4;
    const dec = err.slice();
    if (pos >= 1 && pos <= 7) dec[pos - 1] ^= 1;
    // Bilgi bitleri konum 3,5,6,7 (indeks 2,4,5,6)
    const wrong = dec[2] + dec[4] + dec[5] + dec[6];
    expected += prob * wrong / 4;
  }
  return expected;
}
