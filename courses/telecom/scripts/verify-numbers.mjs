// Sayısal doğrulama: anlatı, derinleşme ve laboratuvarlarda geçen temel örnekler
// Çalıştırma: node scripts/verify-numbers.mjs
const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const log10 = Math.log10;
const rows = [];
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(3)) : actual, expected, unit });
};

// Bölüm 11 / 02: Kablosuz link bütçesi — 3,5 GHz, 500 m, 100 MHz, NF 7 dB, P_t 30 dBm, G_t 8 dBi
const fspl35 = 32.44 + 20 * log10(0.5) + 20 * log10(3500);
check('FSPL(3,5 GHz, 500 m)', fspl35, 97.26, 0.1, 'dB');
const eirp = 30 + 8;
check('EIRP', eirp, 38, 0, 'dBm');
const prx = eirp - fspl35;
check('P_rx', prx, -59.26, 0.1, 'dBm');
const noise = -174 + 10 * log10(100e6) + 7;
check('Gürültü tabanı N (100 MHz, NF 7)', noise, -87.0, 0.05, 'dBm');
const snr = prx - noise;
check('SNR', snr, 27.74, 0.1, 'dB');
const snrLin = Math.pow(10, snr / 10);
const cap = 100e6 * Math.log2(1 + snrLin);
check('Shannon kapasitesi C', cap / 1e6, 920.4, 0.5, 'Mbit/s');
check('Spektral verim η', Math.log2(1 + snrLin), 9.2, 0.03, 'bit/s/Hz');
check('Doğrusal SNR', snrLin, 594, 10, '');

// Bölüm 02: Friis örneği — 2,4 GHz, 200 m, 20 dBm, G_t=G_r=6 dBi
const fspl24 = 32.44 + 20 * log10(0.2) + 20 * log10(2400);
check('FSPL(2,4 GHz, 200 m)', fspl24, 86.05, 0.1, 'dB');
check('Friis P_rx (20 dBm, 6+6 dBi)', 20 + 6 + 6 - fspl24, -54.05, 0.1, 'dBm');

// Bölüm 04: Kuantizasyon / PCM
check('SQNR 8 bit', 6.02 * 8 + 1.76, 49.92, 0.02, 'dB');
check('SQNR 16 bit', 6.02 * 16 + 1.76, 98.08, 0.02, 'dB');
check('16 bit seviye sayısı', 2 ** 16, 65536, 0, '');
check('T1 kanal bit hızı (8 kHz × 8 bit)', 8000 * 8 / 1000, 64, 0, 'kbit/s');
check('T1 toplam (193 bit × 8000 çerçeve)', 193 * 8000 / 1e6, 1.544, 0.001, 'Mbit/s');
check('E1 toplam (32 × 64 kbit/s)', 32 * 64 / 1000, 2.048, 0.001, 'Mbit/s');
check('PCM 8 bit @ 8 kHz çift yön (2×64 kbit/s)', 8000 * 8 * 2 / 1000, 128, 0, 'kbit/s');

// Bölüm 05: Entropi ve kapasite
const H = (ps) => -ps.reduce((s, p) => s + (p > 0 ? p * Math.log2(p) : 0), 0);
check('H(0,25×4) entropi', H([0.25, 0.25, 0.25, 0.25]), 2, 0, 'bit/sembol');
check('H(0,5,0,25,0,125,0,125) Huffman örneği', H([0.5, 0.25, 0.125, 0.125]), 1.75, 0.001, 'bit/sembol');
// Laboratuvar varsayılanı: kaydırıcı 70 → B = 10^2,1 = 125,8925 MHz
check('Shannon-Hartley B=125,89 MHz, SNR 20 dB', Math.pow(10, 2.1) * Math.log2(1 + 100), 838.2, 0.15, 'Mbit/s');

// Bölüm 03–05: Analog / FM / örnekleme
check('Nyquist: 3,4 kHz ses × 2 = 8 kHz', 2 * 3.4, 6.8, 0.001, 'kHz (6,8 < 8)');
check('FM Carson örneği (Δf=5 kHz, f_m=15 kHz değil; B=2(Δf+f_m))', 2 * (5 + 15), 40, 0, 'kHz');
check('5G numeroloji 30 kHz (15×2¹)', 15 * 2 ** 1, 30, 0, 'kHz');
check('5G numeroloji 120 kHz (15×2³)', 15 * 2 ** 3, 120, 0, 'kHz');

// Bölüm 07: Ethernet PHY
check('1000BASE-T', 4 * 125 * 2, 1000, 0, 'Mbit/s');
check('10GBASE-T', 4 * 800 * 3.125, 10000, 0, 'Mbit/s');
check('10GBASE-T çift başına', 10000 / 4, 2500, 0, 'Mbit/s = 800 MBd × 3,125 bit');
check('Cat 8 frekans sınırı', 2000, 2000, 0, 'MHz');

// Bölüm 08: Fiber bütçesi
check('Fiber bütçe marjı (+2 − (−28) − 20,8)', 2 - (-28) - (100 * 0.2 + 0.8), 9.2, 0.001, 'dB');
check('1550 nm zayıflama 100 km (0,2 dB/km)', 100 * 0.2, 20, 0, 'dB');
check('1550 nm foton enerjisi E=hc/λ', 1239.84 / 1550, 0.7999, 0.002, 'eV');
check('100BASE-TX: 125 MBd × 4/5 (4B5B)', 125 * 0.8, 100, 0, 'Mbit/s');

// Bölüm 09–12: Ağ / optik / kuantum
check('800G = 8 × 100G', 8 * 100, 800, 0, 'Gbit/s');
check('1,6T = 8 × 200G', 8 * 200, 1600, 0, 'Gbit/s');
check('80 λ × 800G', 80 * 800 / 1000, 64, 0, 'Tbit/s');
check('GEO gidiş-dönüş (35 786 km × 2 / c)', (2 * 35786e3 / 299792458) * 1000, 238.7, 0.5, 'ms');
check('LEO 550 km saf yayılım gidiş-dönüşü', (2 * 550e3 / 299792458) * 1000, 3.67, 0.2, 'ms (uçtan uca RTT daha yüksek)');

let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`\n${ok}/${rows.length} sayısal kontrol geçti.`);

// İçerik metinlerinde geçmişte yakalanan hatalı ifadelerin geri dönmediğini doğrula
import fs from 'node:fs';
const guards = [
  ['src/data/chapters/ch07.js', /3,25|üç nokta yüz yirmi beş milyar bit/, '10GBASE-T çift başına 2,5 Gbit/s olmalı'],
  ['src/data/chapters/ch08.js', /yüzde birlik gücünün çok üzerinde|farklı dalga boylarında yayınlanır/, 'fiber kaybı %1 ve PON aşağı yön TDM olmalı'],
  ['src/data/chapters/ch05.js', /sıfır virgül altmış dokuz desibel altı/, 'ln 2 enerji oranı (0,693 ≈ −1,59 dB) olmalı'],
  ['src/data/chapters/ch11.js', /mikrodalga servisler|(?<!yüz )binlerce kat fazlası/, 'mikroservisler ve yüz binlerce kat olmalı'],
  ['src/data/chapters/ch00.js', /yüz elli yıllık|Yüz Elli Yıllık/, 'iki asırlık olmalı'],
  ['src/data/glossary.js', /ln 2 = −1,59 dB|3 sendrom biti/, 'ln 2 ≈ 0,693 ve denetim (parite) biti olmalı'],
  ['src/data/deep/ch06.js', /Doppler’e duyarlılık artar|yuvarlanma faktörü|15, 30, 60, 120, 240 kHz seçilebilir/, 'nümeroloji/Doppler/roll-off düzeltmeleri korunmalı'],
  ['src/data/deep/ch10.js', /400–800 MHz kanal|~20 kat|binlerce kat/, 'FR2 kanal, LoRa 32× ve enerji düzeltmeleri korunmalı'],
];
let gOk = 0;
for (const [file, re, msg] of guards) {
  const txt = fs.readFileSync(file, 'utf8');
  const clean = !re.test(txt);
  if (clean) gOk++;
  console.log(`${clean ? '✓' : '✗'} metin koruması: ${msg}`);
}
console.log(`${gOk}/${guards.length} metin koruması geçti.`);
if (ok !== rows.length || gOk !== guards.length) process.exit(1);
