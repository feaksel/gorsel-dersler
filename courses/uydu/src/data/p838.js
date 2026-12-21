// ITU-R P.838-3 (03/2005) Tablo 5 — yatay polarizasyon için k ve alfa katsayıları (1–40 GHz)
// Özgül yağmur zayıflaması: gamma_R = k * R^alpha  (dB/km)
export const P838_H = [
  [1, 0.0000259, 0.9691], [1.5, 0.0000443, 1.0185], [2, 0.0000847, 1.0664], [2.5, 0.0001321, 1.1209],
  [3, 0.000139, 1.2322], [3.5, 0.0001155, 1.4189], [4, 0.0001071, 1.6009], [4.5, 0.000134, 1.6948],
  [5, 0.0002162, 1.6969], [5.5, 0.0003909, 1.6499], [6, 0.0007056, 1.59], [7, 0.001915, 1.481],
  [8, 0.004115, 1.3905], [9, 0.007535, 1.3155], [10, 0.01217, 1.2571], [11, 0.01772, 1.214],
  [12, 0.02386, 1.1825], [13, 0.03041, 1.1586], [14, 0.03738, 1.1396], [15, 0.04481, 1.1233],
  [16, 0.05282, 1.1086], [17, 0.06146, 1.0949], [18, 0.07078, 1.0818], [19, 0.08084, 1.0691],
  [20, 0.09164, 1.0568], [21, 0.1032, 1.0447], [22, 0.1155, 1.0329], [23, 0.1286, 1.0214],
  [24, 0.1425, 1.0101], [25, 0.1571, 0.9991], [26, 0.1724, 0.9884], [27, 0.1884, 0.978],
  [28, 0.2051, 0.9679], [29, 0.2224, 0.958], [30, 0.2403, 0.9485], [31, 0.2588, 0.9392],
  [32, 0.2778, 0.9302], [33, 0.2972, 0.9214], [34, 0.3171, 0.9129], [35, 0.3374, 0.9047],
  [36, 0.358, 0.8967], [37, 0.3789, 0.889], [38, 0.4001, 0.8816], [39, 0.4215, 0.8743],
  [40, 0.4431, 0.8673],
];

/** Frekansa göre k ve alfa: log10(f) üzerinde log10(k) ve alfa doğrusal interpolasyon. */
export function p838Coeffs(fGHz) {
  const f = Math.max(1, Math.min(40, fGHz));
  const T = P838_H;
  if (f <= T[0][0]) return { k: T[0][1], alpha: T[0][2] };
  if (f >= T[T.length - 1][0]) { const t = T[T.length - 1]; return { k: t[1], alpha: t[2] }; }
  for (let i = 0; i < T.length - 1; i++) {
    const a = T[i], b = T[i + 1];
    if (f >= a[0] && f <= b[0]) {
      const w = (Math.log10(f) - Math.log10(a[0])) / (Math.log10(b[0]) - Math.log10(a[0]));
      const k = Math.pow(10, Math.log10(a[1]) + w * (Math.log10(b[1]) - Math.log10(a[1])));
      const alpha = a[2] + w * (b[2] - a[2]);
      return { k, alpha };
    }
  }
  return { k: T[0][1], alpha: T[0][2] };
}

/** Basitleştirilmiş yağmur zayıflaması: 3 km yağmur katmanı, eğik yol h/sin(el). */
export function rainAttenuationDb(fGHz, rainRateMmH, elevDeg, rainHeightKm = 3) {
  if (!(rainRateMmH > 0)) return { gamma: 0, lengthKm: 0, lossDb: 0, k: 0, alpha: 0 };
  const { k, alpha } = p838Coeffs(fGHz);
  const gamma = k * Math.pow(rainRateMmH, alpha);
  const el = Math.max(5, Math.min(90, elevDeg));
  const lengthKm = rainHeightKm / Math.sin(el * Math.PI / 180);
  return { gamma, lengthKm, lossDb: gamma * lengthKm, k, alpha };
}
