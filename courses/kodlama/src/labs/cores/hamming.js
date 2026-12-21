// Hamming(7,4) ve genişletilmiş Hamming(8,4) — saf fonksiyonlar (tarayıcı + Node testleri)
// Yerleşim (1..7): [p1, p2, d1, p4, d2, d3, d4]; denetimler: p1→{1,3,5,7}, p2→{2,3,6,7}, p4→{4,5,6,7}

export const H74_PARITY_CHECKS = [
  [0, 2, 4, 6], // p1: konum 1,3,5,7 (0 tabanlı)
  [1, 2, 5, 6], // p2: konum 2,3,6,7
  [3, 4, 5, 6], // p4: konum 4,5,6,7
];
export const H74_DATA_POS = [2, 4, 5, 6]; // 1 tabanlı 3,5,6,7

export const H74_G = [
  [1, 1, 1, 0, 1, 0, 0],
  [1, 0, 0, 1, 0, 1, 0],
  [0, 1, 1, 1, 0, 0, 1],
  [1, 1, 0, 1, 0, 0, 0],
];
// Sistematik olmayan sıralama [d1,d2,d3,d4] → G yukarıdaki değil; kolay okunur H ve G:
// H (3×7): satırlar sırasıyla p1, p2, p4 denetimleri
export const H74_H = [
  [1, 0, 1, 0, 1, 0, 1],
  [0, 1, 1, 0, 0, 1, 1],
  [0, 0, 0, 1, 1, 1, 1],
];

const xor = (arr) => arr.reduce((a, b) => a ^ (b ? 1 : 0), 0);

/** 4 bilgi biti → 7 bitlik Hamming(7,4) kod kelimesi [p1,p2,d1,p4,d2,d3,d4]. */
export function hamming74Encode(data) {
  const d = [0, 1, 2, 3].map((i) => (data[i] ? 1 : 0));
  const p1 = d[0] ^ d[1] ^ d[3];
  const p2 = d[0] ^ d[2] ^ d[3];
  const p4 = d[1] ^ d[2] ^ d[3];
  return [p1, p2, d[0], p4, d[1], d[2], d[3]];
}

/** Alınan 7 bitlik kelimenin sendromu {s1, s2, s4, value, position}. */
export function hamming74Syndrome(r) {
  const s1 = xor([r[0], r[2], r[4], r[6]]);
  const s2 = xor([r[1], r[2], r[5], r[6]]);
  const s4 = xor([r[3], r[4], r[5], r[6]]);
  const value = s1 + 2 * s2 + 4 * s4;
  return { s1, s2, s4, value, position: value };
}

/** 7 bit al → düzeltilmiş kod kelimesi + mesaj. */
export function hamming74Decode(rx) {
  const r = rx.map((b) => (b ? 1 : 0));
  const syn = hamming74Syndrome(r);
  const corrected = r.slice();
  if (syn.value > 0 && syn.value <= 7) corrected[syn.value - 1] ^= 1;
  const data = H74_DATA_POS.map((p) => corrected[p]);
  return { corrected, data, syndrome: syn, errorPos: syn.value || 0 };
}

/** Genişletilmiş Hamming(8,4): 7 bit + genel çiftlik biti (çift parity, XOR=0). */
export function hamming84Encode(data) {
  const c7 = hamming74Encode(data);
  const p0 = xor(c7);
  return [...c7, p0];
}

/**
 * Genişletilmiş Hamming(8,4) çözücü (SECDED).
 * Dönüş: { corrected, data, syndrome, overallBad, kind: 'none'|'single'|'double'|'uncorrectable', errorPos }
 */
export function hamming84Decode(rx) {
  const r = rx.map((b) => (b ? 1 : 0));
  const c7 = r.slice(0, 7);
  const syn = hamming74Syndrome(c7);
  const overallBad = xor(r) === 1;
  const out = { corrected: r.slice(), data: [], syndrome: syn, overallBad, kind: 'none', errorPos: 0 };
  if (!overallBad && syn.value === 0) {
    out.kind = 'none';
  } else if (overallBad && syn.value === 0) {
    // Genel çiftlik biti bozuk
    out.corrected[7] ^= 1;
    out.kind = 'single';
    out.errorPos = 8;
  } else if (overallBad && syn.value !== 0) {
    // Tek hata, sendrom konumu verir
    out.corrected[syn.value - 1] ^= 1;
    out.kind = 'single';
    out.errorPos = syn.value;
  } else {
    // Genel çiftlik sağlam, sendrom sıfırdan farklı → çift hata (düzeltilemez, sezildi)
    out.kind = 'double';
  }
  out.data = H74_DATA_POS.map((p) => out.corrected[p]);
  return out;
}

/** Tüm 2^k kod kelimeleri (d_min doğrulaması için). */
export function enumerateCode(k, encode) {
  const out = [];
  for (let m = 0; m < (1 << k); m++) {
    const bits = Array.from({ length: k }, (_, i) => (m >> (k - 1 - i)) & 1);
    out.push(encode(bits));
  }
  return out;
}

export function minDistance(codewords) {
  let d = Infinity;
  for (let i = 0; i < codewords.length; i++) {
    for (let j = i + 1; j < codewords.length; j++) {
      let w = 0;
      for (let k = 0; k < codewords[i].length; k++) w += codewords[i][k] ^ codewords[j][k];
      if (w < d) d = w;
    }
  }
  return d;
}
