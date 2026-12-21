// Sayısal doğrulama + veri bütünlüğü + metin korumaları
// Çalıştırma: npm run verify
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';
import { labList } from '../src/data/labs.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const near = (a, b, tol = 0.05) => Math.abs(a - b) <= tol;
const rows = [];
const check = (name, actual, expected, tol = 0.05, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : actual, expected, unit });
};
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

// ---------------------------------------------------------------------------
// 1. DO-160G Bölüm 4 · standart atmosfer basıncı (ISA, kPa)
// ---------------------------------------------------------------------------
const isaKpa = (ft) => {
  const m = ft * 0.3048;
  const p = m <= 11000 ? 101325 * Math.pow(1 - 2.25577e-5 * m, 5.25588) : 22632.1 * Math.exp(-(m - 11000) / 6341.62);
  return p / 1000;
};
check('ISA 15.000 ft basıncı', isaKpa(15000), 57.2, 0.08, 'kPa');
check('ISA 25.000 ft basıncı', isaKpa(25000), 37.6, 0.08, 'kPa');
check('ISA 35.000 ft basıncı', isaKpa(35000), 23.8, 0.08, 'kPa');
check('ISA 50.000 ft basıncı', isaKpa(50000), 11.6, 0.08, 'kPa');
check('ISA 55.000 ft basıncı', isaKpa(55000), 9.1, 0.08, 'kPa');
check('ISA 70.000 ft basıncı', isaKpa(70000), 4.4, 0.08, 'kPa');

// ---------------------------------------------------------------------------
// 2. Sıcaklık çevrimi (Bölüm 5)
// ---------------------------------------------------------------------------
check('−55 → +70 °C aralığı', 70 - (-55), 125, 0, '°C');
check('B kategorisi 5 °C/dk → süre', 125 / 5, 25, 0, 'dk');
check('A kategorisi 10 °C/dk → süre', 125 / 10, 12.5, 0, 'dk');
check('C kategorisi 2 °C/dk → süre', 125 / 2, 62.5, 0, 'dk');

// ---------------------------------------------------------------------------
// 3. DO-160G Bölüm 22 pin enjeksiyonu kaynak empedansı (V_oc / I_sc)
// ---------------------------------------------------------------------------
check('Seviye 3 · Dalga 3 kaynak empedansı (600/24)', 600 / 24, 25, 0, 'Ω');
check('Seviye 4 · Dalga 3 kaynak empedansı (1500/60)', 1500 / 60, 25, 0, 'Ω');
check('Seviye 4 · Dalga 4 kaynak empedansı (750/150)', 750 / 150, 5, 0, 'Ω');
check('Seviye 5 · Dalga 3 kaynak empedansı (3200/128)', 3200 / 128, 25, 0, 'Ω');
check('Seviye 5 · Dalga 4 kaynak empedansı (1600/320)', 1600 / 320, 5, 0, 'Ω');
check('Seviye 3 · Dalga 5A (300/300)', 300 / 300, 1, 0, 'Ω');

// ---------------------------------------------------------------------------
// 4. EWIS kablo gerilim düşümü ve akım taşıma
// ---------------------------------------------------------------------------
check('Bakır 2,5 mm² · 20 m gidiş-dönüş direnci', 0.0175 * 20 / 2.5, 0.14, 0.0005, 'Ω');
check('5 A yükte gerilim düşümü', 0.14 * 5, 0.70, 0.005, 'V');
check('28 V hattında % düşüm (5 A)', (0.14 * 5 / 28) * 100, 2.5, 0.05, '%');
check('8 A yükte gerilim düşümü', 0.14 * 8, 1.12, 0.005, 'V');
check('8 A yükünde % düşüm', (0.14 * 8 / 28) * 100, 4.0, 0.05, '%');
check('20 A kablo · 0,6 derating', 20 * 0.6, 12, 0, 'A');
check('EWIS ağırlıklı örnek puan 78/90', 78 / 90 * 100, 86.67, 0.05, '%');
check('EWIS basit sayım 36/40', 36 / 40 * 100, 90, 0, '%');

// ---------------------------------------------------------------------------
// 5. Güvenlik: FTA, CCA, hedef olasılık
// ---------------------------------------------------------------------------
check('İki bağımsız kanal 10⁻⁵ × 10⁻⁵', 1e-5 * 1e-5, 1e-10, 1e-22, '/sa');
check('β=0,05 · toplam 2×10⁻⁵ ortak neden', 0.05 * 2e-5, 1e-6, 1e-12, '/sa');
check('Ortak neden / bağımsız çarpım oranı', 1e-6 / 1e-10, 10000, 0, '×');
check('İki kanal + ortak neden toplamı', 4e-10 + 5e-8, 5.04e-8, 1e-12, '/sa');
check('5,04×10⁻⁸ ≤ 10⁻⁷ hedefi', (4e-10 + 5e-8) <= 1e-7, true);
check('Filo maruziyeti 120 uçak × 3.000 sa', 120 * 3000, 360000, 0, 'sa/yıl');
check('Hedef üst sıklık 10⁻⁹ × 3,6×10⁵', 1e-9 * 360000, 3.6e-4, 1e-12, 'olay/yıl');
check('On yıllık üst birikim', 1e-9 * 360000 * 10, 3.6e-3, 1e-6, 'olay/10 yıl');

// ---------------------------------------------------------------------------
// 6. DO-178C hedefleri ve kapsama oranları
// ---------------------------------------------------------------------------
check('Seviye A bağımsız oran 30/71', 30 / 71 * 100, 42.25, 0.05, '%');
check('Seviye B bağımsız oran 18/69', 18 / 69 * 100, 26.09, 0.05, '%');
check('Seviye C bağımsız oran 5/62', 5 / 62 * 100, 8.06, 0.05, '%');
check('Seviye D bağımsız oran 2/26', 2 / 26 * 100, 7.69, 0.05, '%');
check('Seviye B 66/69 ham kapsama', 66 / 69 * 100, 95.65, 0.05, '%');
check('MC/DC: 4 koşul → en az test', 4 + 1, 5, 0, 'test');
check('MC/DC: 3 koşul → en az test', 3 + 1, 4, 0, 'test');
check('Karar kapsaması açığı 456/480', 456 / 480 * 100, 95, 0, '%');
check('Deyim kapsaması 2.328/2.400', 2328 / 2400 * 100, 97, 0, '%');
check('İzlenebilirlik 618/640', 618 / 640 * 100, 96.5625, 0.01, '%');
check('Matris sağlam bağlantı 13/15', 13 / 15 * 100, 86.67, 0.05, '%');
check('Matris HLR kapsamı 4/5', 4 / 5 * 100, 80, 0, '%');

// ---------------------------------------------------------------------------
// 7. DO-254 / FIT / kapsama
// ---------------------------------------------------------------------------
check('250 FIT arıza oranı', 250e-9, 2.5e-7, 1e-18, '/sa');
check('İki bağımsız kanal (2,5×10⁻⁷)²', Math.pow(2.5e-7, 2), 6.25e-14, 1e-22, '/sa');
check('DO-254 kapsama 1.140/1.200', 1140 / 1200 * 100, 95, 0, '%');
check('Seviye B test kapsamı 342/360', 342 / 360 * 100, 95, 0, '%');
check('Gereksinim kapsamı 154/160', 154 / 160 * 100, 96.25, 0, '%');

// ---------------------------------------------------------------------------
// 8. Vaka ve otomasyon örnekleri
// ---------------------------------------------------------------------------
check('Manuel regresyon 120 × 15 dk', 120 * 15 / 60, 30, 0, 'adam-saat');
check('Aylık 4 tur × 4 hafta manuel', 30 * 16, 480, 0, 'adam-saat');
check('Otomatik tur süresi (40 dk + 4 sa)', 40 / 60 + 4, 4.6667, 0.001, 'sa');
check('Aylık otomatik yük', (40 / 60 + 4) * 16, 74.67, 0.02, 'adam-saat');
check('Aylık kazanç', 480 - (40 / 60 + 4) * 16, 405.33, 0.02, 'adam-saat');
check('500 test × 20 dk yeniden koşum', 500 * 20 / 60, 166.67, 0.02, 'saat');
check('Hedef 125 °C aralık · 100 ms → ms', 100, 100, 0, 'ms (örnek)');

// ---------------------------------------------------------------------------
// 9. Veri bütünlüğü
// ---------------------------------------------------------------------------
const manifest = JSON.parse(read('public/audio/manifest.json'));
const mKeys = Object.keys(manifest.scenes || {});
const audioTotal = mKeys.reduce((a, k) => a + (manifest.scenes[k].duration || 0), 0);
check('Bölüm sayısı 13', TOTAL_CHAPTERS, 13, 0, '');
check('Sahne sayısı 54', TOTAL_SCENES, 54, 0, '');
check('Manifest sahne sayısı = sahne sayısı', mKeys.length, TOTAL_SCENES, 0, '');
check('Toplam anlatım 40–55 dk', audioTotal >= 2400 && audioTotal <= 3300, true, 0, `${Math.round(audioTotal / 6) / 10} dk`);
check('Manifest tüm dosyalar mevcut', mKeys.every((k) => fs.existsSync(path.join(root, 'public', manifest.scenes[k].file))), true);
check('Manifest kelime zamanlaması dolu', mKeys.every((k) => Array.isArray(manifest.scenes[k].words) && manifest.scenes[k].words.length > 50), true);
check('Anlatım sesi yazgi:male-01', manifest.voice === 'yazgi:male-01' && manifest.engine === 'yazgi-tts-1', true);
check('Quiz 26 soru', chapters.reduce((a, c) => a + c.quiz.length, 0), 26, 0, '');
check('Her bölüm 2 quiz sorusu', chapters.every((c) => c.quiz.length === 2 && c.quiz.every((q) => q.options.length === 4 && q.explain && q.answer >= 0 && q.answer < 4)), true);
check('Sözlük ≥ 130 terim', glossary.length, 189, 0, 'terim');
check('Sözlük alanları tam (t/en/cat/ch/d)', glossary.every((g) => g.t && g.en && g.cat && Number.isInteger(g.ch) && g.d && g.ch >= 0 && g.ch <= 12), true);
check('Derinleşme toplam ≥ 60.000 karakter', chapters.reduce((a, c) => a + c.deep.length, 0), 92174, 0, 'karakter');
check('Her bölümde KaTeX ve çözümlü örnek var', chapters.every((c) => c.deep.includes('$') && c.deep.includes('class="worked"')), true);
check('Tarihçe 15 durak', timeline.length, 15, 0, 'durak');
check('Tarihçe fotoğraflı durak ≥ 10', timeline.filter((t) => t.img && fs.existsSync(path.join(root, 'public', t.img))).length, 10, 0, 'durak');
const imgDir = path.join(root, 'public', 'img', 'history');
const imgs = fs.readdirSync(imgDir).filter((f) => f.endsWith('.webp'));
check('Gerçek fotoğraf ≥ 15', imgs.length, 17, 0, 'webp');
const dl = JSON.parse(fs.readFileSync(path.join(imgDir, '_downloads.json'), 'utf8'));
const allowed = /^(public domain|cc0|cc by|cc by-sa)/i;
check('Tüm fotoğraflar izinli lisanslı', Object.values(dl).every((m) => allowed.test(m.license || '') && m.author && m.descriptionUrl), true);
check('Tüm fotoğraflar ≤ 180 KB', imgs.every((f) => fs.statSync(path.join(imgDir, f)).size <= 180 * 1024), true);
check('Laboratuvar sayısı 6', labList.length, 6, 0, '');
check('Bölüm laboratuvarı bağlantıları geçerli', chapters.every((c) => !c.lab || labList.some((l) => l.id === c.lab)), true);
check('Laboratuvar bölüm eşleşmeleri (02, 04, 06, 07, 08, 10)', ['dal', 'lifecycle', 'do254', 'do160', 'ewis', 'traceability'].every((id) => labList.find((l) => l.id === id)?.chapter === chapters.find((c) => c.lab === id)?.id), true);
const allScenes = chapters.flatMap((c) => c.scenes);
check('Her sahne anlatımı 85–130 kelime', allScenes.every((s) => { const w = s.narration.split(/\s+/).length; return w >= 85 && w <= 130; }), true);

// ---------------------------------------------------------------------------
// 10. Metin ve sürüm korumaları
// ---------------------------------------------------------------------------
const guards = [
  ['index.html', /Kapsam uyarısı/i, 'Kapakta kapsam uyarısı bulunmalı'],
  ['index.html', /resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez/i, 'Kapsam uyarısı tam cümlesi kapakta olmalı'],
  ['index.html', /SIFIRDAN[\s\S]*SERTİFİKASYONA/, 'Kapak başlığı SIFIRDAN SERTİFİKASYONA olmalı'],
  ['src/main.js', /gorsel-dersler-sertifikasyon-v1/, 'localStorage anahtarı derse özgü olmalı'],
  ['src/data/chapters/ch00.js', /eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez/i, 'Açılış anlatımında kapsam uyarısı olmalı'],
  ['src/data/chapters/ch12.js', /eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez/i, 'Kapanış anlatımında kapsam uyarısı olmalı'],
  ['src/data/deep/ch00.js', /resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez/i, 'Derinleşme ch00 kapsam uyarısı'],
  ['src/data/deep/ch06.js', /DO-254A \/ ED-80A[\s\S]*yayımlanmadan önce/i, 'DO-254A durumu doğru anlatılmalı'],
  ['src/data/deep/ch07.js', /DO-160H[\s\S]*sürmektedir/i, 'DO-160H çalışmaları notu korunmalı'],
  ['src/data/deep/ch09.js', /21\.601/i, 'TSO yetkilendirmesi 21.601 atfı korunmalı'],
  ['src/data/deep/ch09.js', /tasarım ve üretim onayı/i, 'TSOA tasarım+üretim onayı olarak anlatılmalı'],
  ['src/data/chapters/ch07.js', /sıcaklık değişimini|çalışma ve depolama sıcaklıkları/i, 'DO-160G Bölüm 4 içeriği korunmalı'],
  ['src/data/deep/ch10.js', /sürüm kayması/i, 'Sürüm kayması kavramı derinleşmede olmalı'],
  ['src/data/standards.js', /ARP4754B[\s\S]*2023/, 'ARP4754B/2023 standartlar haritasında olmalı'],
  ['src/data/standards.js', /DO-254[\s\S]*AC 20-152A/i, 'DO-254 tanıma durumu korunmalı'],
];
let gOk = 0;
for (const [file, re, msg] of guards) {
  const txt = read(file);
  const pass = re.test(txt);
  rows.push({ pass, name: `metin koruması: ${msg}`, actual: pass ? 'mevcut' : 'eksik', expected: 'mevcut', unit: '' });
  if (pass) gOk++;
}
const forbidden = [
  ['Gigabit', /Gigabit|GIGABIT|sifirdan-gigabite|yazgi-tts-1 yerine/],
  ['lorem/placeholder', /lorem ipsum|TODO|TBD|yakında eklenecek/i],
  ['yanlış TSO kurulum iddiası', /TSO[’']?lu cihaz[^.]{0,40}(uçağı|uçağa kurulumu) onaylar/i],
];
for (const [label, re] of forbidden) {
  const files = ['index.html', 'src/main.js', ...chapters.map((c) => `src/data/chapters/ch${String(c.id).padStart(2, '0')}.js`), ...chapters.map((c) => `src/data/deep/ch${String(c.id).padStart(2, '0')}.js`)];
  const hit = files.find((f) => re.test(read(f)));
  rows.push({ pass: !hit, name: `yasaklı içerik: ${label}`, actual: hit || 'yok', expected: 'yok', unit: '' });
  if (!hit) gOk++;
}
// Telekom dersine özgü kopya sahne metni kalmamalı (özgün içerik kontrolü)
const teleNar = [
  'Bir tık. Parmağınız telefon ekranına değdiğinde',
  'Aslında aynı anda pek çok katman birlikte çalışır. En altta bakır teller',
  'Bin sekiz yüz otuz yedide bir telgraf anahtarı ilk elektriksel mesajları taşıdı',
];
const allNarration = allScenes.map((s) => s.narration).join('\n');
const copied = teleNar.some((t) => allNarration.includes(t));
rows.push({ pass: !copied, name: 'metin koruması: telekom anlatımı kopyalanmamış', actual: copied ? 'kopya bulundu' : 'özgün', expected: 'özgün', unit: '' });
if (!copied) gOk++;

let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`\n${ok}/${rows.length} sayısal/veri/metin kontrolü geçti (${gOk} metin koruması dahil).`);
if (ok !== rows.length) process.exit(1);
