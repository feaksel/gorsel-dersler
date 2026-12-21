// Sayısal ve içerik doğrulaması: formüller, RV32I kodlamaları, simülatör, lab varsayılanları,
// veri bütünlüğü, fotoğraf/lisans ve metin korumaları. Çalıştırma: node scripts/verify-numbers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';
import { labList } from '../src/data/labs.js';
import { minimize } from '../src/labs/gates.js';
import { encodeR, encodeI, encodeS, encodeB, encodeU, encodeJ, decode, createCPU, stepCPU, PROGRAMS, assembleProgram } from '../src/data/rv32i.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const rows = [];
const near = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol;
const check = (name, actual, expected, tol = 0.01, unit = '') => {
  const pass = typeof expected === 'number' ? near(Number(actual), expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : String(actual), expected, unit });
};
const hex = (x) => '0x' + (x >>> 0).toString(16).padStart(8, '0');

// ---------------------------------------------------------------------------
// 1. Boolean cebri, Quine–McCluskey ve K-map
// ---------------------------------------------------------------------------
const maj = minimize([0, 0, 0, 1, 0, 1, 1, 1]);
check('QM çoğunluk: terim sayısı', maj.terms.length, 3, 0);
check('QM çoğunluk: literal sayısı', maj.literals, 6, 0);
check('QM çoğunluk: terimler {AB, AC, BC}', ['AB', 'AC', 'BC'].every((t) => maj.terms.some((x) => x.label === t)), true);
const fnC = minimize([0, 1, 0, 1, 0, 1, 0, 1]);
check('QM F=C: tek terim C', fnC.sop, 'C');
check('QM F=C: literal 1', fnC.literals, 1, 0);
const par = minimize([0, 1, 1, 0, 1, 0, 0, 1]);
check('QM eşlik (parity): 4 terim', par.terms.length, 4, 0);
check('QM eşlik: 12 literal', par.literals, 12, 0);
check('QM A·B: tek terim AB', minimize([0, 0, 0, 0, 0, 0, 1, 1]).sop, 'AB');
check('QM sabit 0', minimize([0, 0, 0, 0, 0, 0, 0, 0]).sop, '0');
check('QM sabit 1', minimize([1, 1, 1, 1, 1, 1, 1, 1]).sop, '1');
check('4-LUT fonksiyon sayısı 2^16', 2 ** 16, 65536, 0);
check('6-LUT hücre sayısı 2^6', 2 ** 6, 64, 0);
check('6-LUT fonksiyon sayısı 2^64', 2 ** 64 / 1e19, 1.8446744, 0.0001, '×10^19');

// ---------------------------------------------------------------------------
// 2. ADC, kuantizasyon, güç
// ---------------------------------------------------------------------------
const sqnr = (n) => 6.02 * n + 1.76;
check('SQNR 8 bit', sqnr(8), 49.92, 0.001, 'dB');
check('SQNR 12 bit', sqnr(12), 74.0, 0.001, 'dB');
check('SQNR 16 bit', sqnr(16), 98.08, 0.001, 'dB');
const lsb12 = 3.3 / 4096 * 1000;
check('12-bit ADC LSB (3,3 V)', lsb12, 0.80566, 0.0005, 'mV');
check('12-bit ADC yarım LSB', lsb12 / 2, 0.40283, 0.0005, 'mV');
check('CD stereo bit hızı (44,1 kHz × 16 × 2)', 44100 * 16 * 2 / 1e6, 1.4112, 0.0001, 'Mbit/s');
check('3 dk CD ham boyut (bayt)', 44100 * 16 * 2 * 180 / 8, 31752000, 1, 'B');
check('Dinamik güç αCV²f (15 pF, 3,3 V, 100 MHz, α=0,2)', 0.2 * 15e-12 * 3.3 * 3.3 * 1e8 * 1000, 3.267, 0.002, 'mW');
check('Gerilim 3,3→1,8 V güç oranı', (1.8 / 3.3) ** 2, 0.29752, 0.0005, '');

// ---------------------------------------------------------------------------
// 3. RV32I kodlamaları (gerçek formatlar)
// ---------------------------------------------------------------------------
check('addi x1,x0,5', hex(encodeI(5, 0, 0, 1, 0x13)), '0x00500093');
check('add x2,x1,x3', hex(encodeR(0, 3, 1, 0, 2, 0x33)), '0x00308133');
check('sw x2,8(x1)', hex(encodeS(8, 2, 1, 2, 0x23)), '0x0020a423');
check('beq x1,x2,+16', hex(encodeB(16, 2, 1, 0, 0x63)), '0x00208863');
check('jal x1,+8', hex(encodeJ(8, 1, 0x6f)), '0x008000ef');
check('lui x5,0x12345', hex(encodeU(0x12345, 5, 0x37)), '0x123452b7');
check('auipc x5,0x12345', hex(encodeU(0x12345, 5, 0x17)), '0x12345297');
check('slli x6,x6,3', hex((0 << 25) | (3 << 20) | (6 << 15) | (1 << 12) | (6 << 7) | 0x13), '0x00331313');
check('srai x1,x2,3', hex(encodeI(0x403, 2, 5, 1, 0x13)), '0x40315093');
check('lw x2,8(x1)', hex(encodeI(8, 1, 2, 2, 0x03)), '0x0080a103');
check('addi x3,x0,-1', hex(encodeI(-1, 0, 0, 3, 0x13)), '0xfff00193');
check('bne x2,x0,-16', hex(encodeB(-16, 0, 2, 1, 0x63)), '0xfe0118e3');
check('jal x0,0 (dur) = 0x0000006f', hex(encodeJ(0, 0, 0x6f)), '0x0000006f');
const dSW = decode(0x0020a423);
check('decode sw formatı S', dSW.format, 'S');
check('decode sw mnemonic', dSW.mnemonic, 'sw');
check('decode sw imm=8 rs1=1 rs2=2', `${dSW.imm},${dSW.rs1},${dSW.rs2}`, '8,1,2');
const dB = decode(0x00208863);
check('decode beq branch bayrağı', dB.isBranch, true);
check('decode beq offset=16', dB.imm, 16, 0);
const dAddi = decode(0x00500093);
check('decode addi rd=1 imm=5', `${dAddi.mnemonic},${dAddi.rd},${dAddi.imm}`, 'addi,1,5');
const pSum = assembleProgram('sum10');
check('assembler sum10 ilk komut', hex(pSum.code[0].word), '0x00000093');
check('assembler sum10 son komut jal x0,0', hex(pSum.code[pSum.code.length - 1].word), '0x0000006f');

// ---------------------------------------------------------------------------
// 4. RV32I beş aşamalı pipeline simülatörü (gerçek çalıştırma)
// ---------------------------------------------------------------------------
const runs = {};
for (const id of Object.keys(PROGRAMS)) {
  const cpu = createCPU(id);
  let guard = 0;
  while (!cpu.halted && guard++ < 400) stepCPU(cpu);
  runs[id] = { cpu, mem100: cpu.mem[0x100] | (cpu.mem[0x101] << 8) & 0xffff };
}
check('sum10 x1 = 55', runs.sum10.cpu.regs[1], 55, 0);
check('sum10 MEM[0x100] = 55 (0x37)', runs.sum10.mem100, 55, 0);
check('sum10 emekli komut 35', runs.sum10.cpu.retired, 35, 0);
check('sum10 çevrim 57', runs.sum10.cpu.cycle, 57, 0);
check('sum10 load-use stall yok', runs.sum10.cpu.stalls, 0, 0);
check('sum10 ileri besleme var', runs.sum10.cpu.forwards > 0, true);
check('loaduse x3 = 80', runs.loaduse.cpu.regs[3], 80, 0);
check('loaduse x4 = 85', runs.loaduse.cpu.regs[4], 85, 0);
check('loaduse tam 1 stall', runs.loaduse.cpu.stalls, 1, 0);
check('loaduse MEM[0x100] = 85', runs.loaduse.mem100, 85, 0);
check('arraysum x3 = 55', runs.arraysum.cpu.regs[3], 55, 0);
check('arraysum x1 son işaretçi 52 (0x34)', runs.arraysum.cpu.regs[1], 52, 0);
check('arraysum 5 load-use stall', runs.arraysum.cpu.stalls, 5, 0);
check('arraysum MEM[0x100] = 55', runs.arraysum.mem100, 55, 0);
check('fib x5 = 89 (F11)', runs.fib.cpu.regs[5], 89, 0);
check('fib MEM[0x100] = 89', runs.fib.mem100, 89, 0);
check('x0 daima 0', runs.fib.cpu.regs[0], 0, 0);

// ---------------------------------------------------------------------------
// 5. Zamanlama, pipeline, performans
// ---------------------------------------------------------------------------
const tmin = 1.2 + 6.5 + 0.8 + 0.4;
check('Kurulum bütçesi toplamı', tmin, 8.9, 0.001, 'ns');
check('100 MHz slack (T=10 ns)', 10 - tmin, 1.1, 0.001, 'ns');
check('Fmax = 1/8,9 ns', 1000 / tmin, 112.3596, 0.01, 'MHz');
check('Kritik yol 5,8 ns → Fmax', 1000 / 5.8, 172.4138, 0.01, 'MHz');
const pT = (k) => 8 / k + 0.4;
check('Pipeline k=2 T', pT(2), 4.4, 0.001, 'ns');
check('Pipeline k=4 Fmax', 1000 / pT(4), 416.6667, 0.01, 'MHz');
check('Pipeline k=8 Fmax', 1000 / pT(8), 714.2857, 0.01, 'MHz');
check('Pipeline k=16 T', pT(16), 0.9, 0.001, 'ns');
check('Pipeline k=16 gecikme k·T', 16 * pT(16), 14.4, 0.001, 'ns');
check('Pipeline k=16 ideal kazanç', pT(1) / pT(16), 9.3333, 0.01, '×');
const S = (n, k) => (n * k) / (n + k - 1);
check('Hızlanma S(100,5)', S(100, 5), 4.80769, 0.001, '×');
check('Hızlanma S(10,5)', S(10, 5), 3.57143, 0.001, '×');
check('Tek döngü sum10 süresi (35×12,5 ns)', 35 * 12.5, 437.5, 0.01, 'ns');
check('Pipeline sum10 süresi (57×2,9 ns)', runs.sum10.cpu.cycle * 2.9, 165.3, 0.01, 'ns');
check('Pipeline hızlanması sum10', 437.5 / (runs.sum10.cpu.cycle * 2.9), 2.6467, 0.01, '×');
// STA
check('STA WNS −0,312 ns → Fmax', 1000 / 10.312, 96.974, 0.01, 'MHz');
check('STA düzeltme +0,188 ns → Fmax', 1000 / (10 - 0.188), 101.917, 0.01, 'MHz');
check('Hold slack (0,7 − 0,75)', 0.7 - 0.75, -0.05, 1e-9, 'ns');
check('Hold düzeltme (+0,25 ns tampon)', (0.7 + 0.25) - 0.75, 0.2, 1e-9, 'ns');
// Önbellek
check('Önbellek etiket biti (32 − 5 − 6)', 32 - 5 - 6, 21, 0, 'bit');
check('AMAT %5 ıskalama, 50 çevrim ceza', 1 + 0.05 * 50, 3.5, 1e-9, 'çevrim');
check('AMAT 2 yollu %2 ıskalama', 1 + 0.02 * 50, 2.0, 1e-9, 'çevrim');
check('L2 ortalama ıskalama cezası (10 + 0,2×100)', 10 + 0.2 * 100, 30, 1e-9, 'çevrim');
check('L2 ile AMAT', 1 + 0.05 * 30, 2.5, 1e-9, 'çevrim');
check('Bellek kaynaklı CPI (1,4 erişim × %5 × 50)', 1 + 1.4 * 0.05 * 50, 4.5, 1e-9, '');
check('Load-use CPI katkısı (%20 × %50 × 1)', 0.2 * 0.5 * 1, 0.1, 1e-9, '');
check('Dal CPI katkısı (%15 × %10 × 2)', 0.15 * 0.1 * 2, 0.03, 1e-9, '');
check('Toplam CPI 1 + 0,10 + 0,03', 1 + 0.1 + 0.03, 1.13, 1e-9, '');
// FIFO / Gray
const gray = (n) => n ^ (n >> 1);
check('Gray(3) = 2', gray(3), 2, 0);
check('Gray(5) = 7', gray(5), 7, 0);
check('Gray(7) = 4', gray(7), 4, 0);
let grayOk = true; for (let i = 0; i < 15; i++) { const d = gray(i) ^ gray(i + 1); if ((d & (d - 1)) !== 0) grayOk = false; }
check('Gray ardışık tam 1 bit değişir (0..15)', grayOk, true);
// BRAM / DSP / LED / UART / SPI
check('36 Kb = 36.864 bit', 36 * 1024, 36864, 0, 'bit');
check('50 × 36 Kb = 1.800 Kb', 50 * 36, 1800, 0, 'Kb');
check('90 DSP × 100 MHz = 9 GMAC/s', 90 * 100e6 / 1e9, 9, 1e-9, 'GMAC/s');
check('100 MHz / 2^26 = 1,4901 Hz', 100e6 / 2 ** 26, 1.490116, 0.0005, 'Hz');
check('2^25 çevrim × 10 ns = 0,3355 s', 2 ** 25 * 10e-9, 0.335544, 1e-6, 's');
const div115 = Math.round(50e6 / 115200);
check('UART bölücü 50 MHz / 115200 → 434', div115, 434, 0);
const act115 = 50e6 / div115;
check('UART gerçek baud', act115, 115207.37, 0.05, 'baud');
check('UART baud hatası', ((act115 - 115200) / 115200) * 100, 0.00638, 0.0005, '%');
check('UART bit süresi 115200 baud', 1e6 / 115200, 8.68056, 0.001, 'µs');
check('UART 10 bit çerçeve süresi', 10 * 1e6 / 115200, 86.8056, 0.01, 'µs');
check('16× tik bölücüsü 434/16', div115 / 16, 27.125, 0.001, 'saat/tik');
check('16× tam sayı 27 → baud', 50e6 / (16 * 27), 115740.74, 0.05, 'baud');
check('16× tam sayı 27 hata', ((50e6 / (16 * 27) - 115200) / 115200) * 100, 0.4694, 0.001, '%');
check('100 MHz / 115200 bölücü', Math.round(100e6 / 115200), 868, 0);
check('SPI 12,5 MHz 8 bit süre', 8 / 12.5e6 * 1e9, 640, 0.01, 'ns');
check('AXI-Lite yazma (2+1+1 çevrim) 100 MHz', 4 * 10, 40, 0.01, 'ns');
// MTBF (τ=35 ps, T0=15 ps, 100 MHz, 1 MHz)
const mtbf = (trNs) => Math.exp(trNs / 0.035) / (15e-12 * 1e8 * 1e6);
check('MTBF paydası 1500', 15e-12 * 1e8 * 1e6, 1500, 1e-6, '');
check('MTBF t_r=0,5 ns → 1066,9 s', mtbf(0.5), 1066.88, 0.1, 's');
check('MTBF t_r=0,2 ns → 0,202 s', mtbf(0.2), 0.20211, 0.0005, 's');
check('MTBF t_r=8 ns → 1,23×10^96 s', mtbf(8) / 1e96, 1.2337, 0.002, '×10^96 s');
check('MTBF t_r=8 ns → 3,91×10^88 yıl', mtbf(8) / (86400 * 365.25) / 1e88, 3.9094, 0.002, '×10^88 yıl');
check('MTBF 2-FF (100 MHz tam periyot) astronomik > 10^88 yıl', mtbf(8) / (86400 * 365.25) > 1e88, true);

// ---------------------------------------------------------------------------
// 6. Veri bütünlüğü
// ---------------------------------------------------------------------------
check('Bölüm sayısı 13', TOTAL_CHAPTERS, 13, 0);
check('Sahne sayısı 56', TOTAL_SCENES, 56, 0);
const quizAll = chapters.flatMap((c) => c.quiz);
check('Her bölümde 2 quiz sorusu (26)', chapters.every((c) => c.quiz.length === 2) && quizAll.length === 26, true);
check('Quiz cevap indeksleri geçerli', quizAll.every((q) => q.answer >= 0 && q.answer < q.options.length && q.options.length === 4), true);
check('Quiz açıklamaları dolu', quizAll.every((q) => q.explain && q.explain.length > 40), true);
const sceneIds = chapters.flatMap((c) => c.scenes.map((s) => s.id));
check('Sahne id’leri benzersiz ve chXX-sY biçimli', new Set(sceneIds).size === 56 && sceneIds.every((id) => /^ch\d\d-s\d+$/.test(id)), true);
const words = chapters.flatMap((c) => c.scenes).map((s) => s.narration.trim().split(/\s+/).length);
check('Toplam anlatım kelimesi 5500–5900', words.reduce((a, b) => a + b, 0) >= 5500 && words.reduce((a, b) => a + b, 0) <= 5900, true);
check('Her sahne 70–135 kelime', Math.min(...words) >= 70 && Math.max(...words) <= 135, true);
check('Her sahne 30–60 sn anlatım (2,065 kelime/sn)', words.every((w) => w / 2.065 >= 30 && w / 2.065 <= 62), true);
const deepLens = chapters.map((c, i) => ({ i, len: c.deep.length, worked: (c.deep.match(/class="worked"/g) || []).length, warn: (c.deep.match(/callout warn/g) || []).length, field: (c.deep.match(/callout field/g) || []).length, stub: /<h3>stub<\/h3>/.test(c.deep) }));
const deepTotal = deepLens.reduce((a, d) => a + d.len, 0);
check('Derinleşme toplamı ≥ 62.000 karakter', deepTotal >= 62000, true);
check('Her bölümde derinleşme ≥ 3 çözümlü örnek', deepLens.every((d) => d.worked >= 3), true);
check('Her bölümde sık hata + sahadan not kutusu', deepLens.every((d) => d.warn >= 1 && d.field >= 1), true);
check('Derinleşmede stub/yer tutucu yok', deepLens.every((d) => !d.stub), true);
check('Sözlük ≥ 150 terim', glossary.length >= 150, true);
check('Sözlük kayıtları benzersiz', new Set(glossary.map((g) => g.t)).size === glossary.length, true);
check('Sözlük alanları dolu ve bölüm geçerli', glossary.every((g) => g.t && g.en && g.d && g.ch >= 0 && g.ch <= 12), true);
check('Tarihçe 16 durak', timeline.length === 16, true);
check('Tarihçede ≥ 10 gerçek fotoğraf durağı', timeline.filter((t) => t.img).length >= 10, true);
check('Tarihçe kronolojik yıl etiketleri', timeline.every((t, i) => i === 0 || parseInt(String(timeline[i - 1].year).replace(/\D+/g, '').slice(0, 4), 10) <= parseInt(String(t.year).replace(/\D+/g, '').slice(0, 4), 10) ), true);
check('Laboratuvar sayısı 6', labList.length === 6, true);
check('Lab kimlikleri beklenen 6 modül', ['gates', 'fsm', 'timing', 'cpu', 'fifo', 'uart'].every((id) => labList.some((l) => l.id === id)), true);
check('Her laboratuvar bir bölüme bağlı', labList.every((l) => l.chapter >= 0 && l.chapter <= 12), true);
check('Durum makinesi labı 2 makine içeriyor (kaynak)', fs.readFileSync(path.join(root, 'src/labs/fsm.js'), 'utf8').includes("seq: {") && fs.readFileSync(path.join(root, 'src/labs/fsm.js'), 'utf8').includes("vend: {"), true);
check('CPU lab RV32I modülünü kullanıyor', fs.readFileSync(path.join(root, 'src/labs/cpu.js'), 'utf8').includes("from '../data/rv32i.js'"), true);
check('6 lab dosyası mevcut', ['gates', 'fsm', 'timing', 'cpu', 'fifo', 'uart'].every((id) => fs.existsSync(path.join(root, `src/labs/${id}.js`))), true);

// Ses manifesti + süre
const audioDir = path.join(root, 'public/audio');
let manifest = null;
try { manifest = JSON.parse(fs.readFileSync(path.join(audioDir, 'manifest.json'), 'utf8')); } catch { manifest = null; }
check('Ses manifesti mevcut', !!manifest, true);
if (manifest) {
  const mScenes = Object.keys(manifest.scenes).filter((k) => /^ch\d\d-s\d+$/.test(k));
  let dur = 0, noWords = 0;
  for (const id of sceneIds) { const e = manifest.scenes[id]; if (!e) continue; dur += e.duration; if (!Array.isArray(e.words) || e.words.length === 0) noWords++; }
  check('Manifest 56 sahneyi kapsıyor', mScenes.length === 56, true);
  check('Manifest toplam süresi 44–47 dk (2640–2820 sn)', dur >= 2640 && dur <= 2820, true);
  check('Her manifest kaydında kelime zamanlaması var', noWords === 0, true);
  check('Ses motoru yazgi-tts-1 / male-01', manifest.engine === 'yazgi-tts-1' && /male-01/.test(manifest.voice || ''), true);
  const missingAudio = sceneIds.filter((id) => !fs.existsSync(path.join(audioDir, `${id}.mp3`)));
  check('56 MP3 dosyası diskte mevcut', missingAudio.length === 0, true);
}

// ---------------------------------------------------------------------------
// 7. Gerçek fotoğraflar + lisans tablosu
// ---------------------------------------------------------------------------
const imgDir = path.join(root, 'public/img/history');
const imgs = fs.existsSync(imgDir) ? fs.readdirSync(imgDir).filter((f) => f.endsWith('.webp')) : [];
check('Arşiv fotoğrafı ≥ 16 (WebP)', imgs.length >= 16, true);
check('Her fotoğraf ≤ 180 KB', imgs.every((f) => fs.statSync(path.join(imgDir, f)).size <= 180 * 1024), true);
let dl = {};
try { dl = JSON.parse(fs.readFileSync(path.join(imgDir, '_downloads.json'), 'utf8')); } catch { dl = {}; }
check('_downloads.json 16 kayıt içeriyor', Object.keys(dl).length >= 16, true);
check('Fotoğraf lisansları PD/CC0/CC BY/CC BY-SA', Object.values(dl).every((x) => /^(CC0|Public domain|PD|CC BY( [0-9.]+)?|CC BY-SA( [0-9.]+)?( [a-z]{2})?)$/i.test(x.license || '')), true);
check('Tarihçe görsel dosyaları mevcut', timeline.filter((t) => t.img).every((t) => fs.existsSync(path.join(root, 'public', t.img))), true);
check('Wikimedia atıf/lisans tablosu KAYNAKCA.md var', fs.existsSync(path.join(root, 'docs/KAYNAKCA.md')), true);
check('Her fotoğrafın alt/atıf metni tarihçede', timeline.filter((t) => t.img).every((t) => t.credit && /Wikimedia Commons/.test(t.credit)), true);

// ---------------------------------------------------------------------------
// 8. Metin korumaları (düzeltilen hataların geri dönmemesi)
// ---------------------------------------------------------------------------
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
// Olmaması gereken hatalı metinler (geri dönüş korumaları)
const guards = [
  ['src/data/chapters/ch01.js', /forward sadeleşir/, 'ch01: “B forward sadeleşir” yazım hatası düzeltilmiş olmalı'],
  ['src/data/chapters/ch04.js', /dengesiz bir noktada/, 'ch04: “kararsız denge noktası” ifadesi korunmalı'],
  ['src/data/chapters/ch10.js', /gerçek bir sistem üzerinde çipin/, 'ch10: “gerçek bir çipin minyatür örneği” ifadesi korunmalı'],
  ['src/data/deep/ch04.js', /12\{,\}3\\ \\text\{gün\}|\/ 1\{,\}5 \\approx|\\approx 202\\ \\text\{s\}/, 'deep ch04: hatalı MTBF payda (1,5 yerine 1500) geri dönmemeli'],
  ['src/chapters/ch12.js', /103,4 MHz/, 'ch12: STA düzeltme Fmax 101,9 MHz olmalı'],
  ['src/chapters/ch04.js', /103,4|303 \/ 1,5/, 'ch04: eski hatalı MTBF ifadeleri kalmamalı'],
  ['src/chapters/kit.js', /endX = shape === 'and' \? -0\.6 \* s/, 'kit.js gate: endX çift çarpım (s) hatası geri dönmemeli'],
];
for (const [file, re, msg] of guards) {
  let clean = false;
  try { clean = !re.test(read(file)); } catch { clean = false; }
  rows.push({ pass: clean, name: `metin koruması: ${msg}`, actual: clean ? 'temiz' : 'İHLAL', expected: 'temiz', unit: '' });
}
// Bulunması gereken doğru metinler (içerik korumaları)
const musts = [
  ['src/data/deep/ch04.js', /1500/, 'deep ch04: MTBF paydası 1500 açıkça yazılmalı'],
  ['src/data/deep/ch04.js', /3\{,\}9\\times10\^\{88\}/, 'deep ch04: 8 ns tam periyot MTBF ~3,9×10^88 yıl olmalı'],
  ['src/data/deep/ch08.js', /<td>16<\/td><td>0,9<\/td><td>1111,1<\/td><td>14,4<\/td><td>9,33×<\/td>/, 'deep ch08: 16 aşama 9,33× ideal kazanç satırı korunmalı'],
  ['src/chapters/ch12.js', /101,9 MHz/, 'ch12: STA düzeltme Fmax 101,9 MHz olmalı'],
  ['src/chapters/kit.js', /const endX = shape === 'and' \? -0\.6 : -0\.34;/, 'kit.js gate: doğru endX korunmalı'],
  ['docs/KAYNAKCA.md', /CC BY-SA|CC0|Public domain/, 'KAYNAKCA.md lisans tablosu içermeli'],
  ['docs/QA-RAPORU.md', /Rötüş|rötüş/i, 'QA-RAPORU.md rötüş turlarını içermeli'],
  ['tests/smoke.mjs', /gorsel-dersler-fpga-v1/, 'tests/smoke.mjs FPGA localStorage anahtarını sınamalı'],
];
for (const [file, re, msg] of musts) {
  let ok = false;
  try { ok = re.test(read(file)); } catch { ok = false; }
  rows.push({ pass: ok, name: `içerik koruması: ${msg}`, actual: ok ? 'mevcut' : 'EKSİK', expected: 'mevcut', unit: '' });
}

// ---------------------------------------------------------------------------
// Rapor
// ---------------------------------------------------------------------------
let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`\n[verify] ${ok}/${rows.length} kontrol geçti · derinleşme toplamı ${deepTotal} karakter · ${glossary.length} terim · ${chapters.flatMap((c) => c.scenes).length} sahne · ${labList.length} lab`);
if (manifest) {
  let dur = 0; for (const k of sceneIds) dur += manifest.scenes[k]?.duration || 0;
  console.log(`[verify] ses: ${sceneIds.length} sahne, ${dur.toFixed(1)} sn = ${(dur / 60).toFixed(2)} dk (hedef 44–47 dk)`);
}
if (ok !== rows.length) process.exit(1);
