// GF(2^8) — ilkel polinom 0x11D (x^8 + x^4 + x^3 + x^2 + 1), üreteç α = 2.
// Reed-Solomon, QR kodları ve bu dersin laboratuvarları için ortak cisim aritmetiği.

export const GF_POLY = 0x11d;
export const GF_ORDER = 255;

export const GF_EXP = new Uint8Array(512);
export const GF_LOG = new Uint8Array(256);

(function init() {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= GF_POLY;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

export const gfAdd = (a, b) => (a ^ b) & 0xff;
export const gfSub = gfAdd;

export function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

export function gfDiv(a, b) {
  if (b === 0) throw new Error('GF(256) sıfıra bölme');
  if (a === 0) return 0;
  return GF_EXP[(GF_LOG[a] - GF_LOG[b] + 255) % 255];
}

export function gfPow(a, e) {
  if (e === 0) return 1;
  if (a === 0) return 0;
  const m = ((e % 255) + 255) % 255;
  return GF_EXP[(GF_LOG[a] * m) % 255];
}

/** a^{-1} = a^{254} (a ≠ 0). */
export function gfInv(a) {
  if (a === 0) throw new Error('sıfırın tersi yok');
  return GF_EXP[255 - GF_LOG[a]];
}

/** Polinomlar: en yüksek dereceli katsayı başta (descending). */
export function polyMul(p, q) {
  const r = new Array(p.length + q.length - 1).fill(0);
  for (let i = 0; i < p.length; i++) {
    if (!p[i]) continue;
    for (let j = 0; j < q.length; j++) {
      if (q[j]) r[i + j] ^= gfMul(p[i], q[j]);
    }
  }
  return r;
}

export function polyAdd(p, q) {
  const n = Math.max(p.length, q.length);
  const r = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    const a = p[p.length - n + i] || 0;
    const b = q[q.length - n + i] || 0;
    r[i] = a ^ b;
  }
  return r;
}

/** p(x) değerini x'te hesapla (Horner). */
export function polyEval(p, x) {
  let y = p[0] || 0;
  for (let i = 1; i < p.length; i++) y = gfMul(y, x) ^ p[i];
  return y;
}

/** Üretici polinomu g(x) = Π_{j=fcr}^{fcr+nsym-1} (x − α^j) (azalan derece). */
export function rsGenerator(nsym, fcr = 0) {
  let g = [1];
  for (let i = 0; i < nsym; i++) g = polyMul(g, [1, GF_EXP[(fcr + i) % 255]]);
  return g;
}

/** Bit dizisi → bayt dizisi (8 bit, MSB önce). */
export function bitsToBytes(bits) {
  const out = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) {
    let v = 0;
    for (let j = 0; j < 8; j++) v = (v << 1) | (bits[i + j] ? 1 : 0);
    out.push(v);
  }
  return out;
}

export function byteToBits(b) {
  return Array.from({ length: 8 }, (_, i) => (b >> (7 - i)) & 1);
}

/** Baytı "0x1A" gibi on altılık yaz. */
export const hex2 = (b) => b.toString(16).toUpperCase().padStart(2, '0');
