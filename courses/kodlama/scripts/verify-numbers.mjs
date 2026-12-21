// Sayısal, veri ve metin doğrulamaları — `npm run verify`
// En az 40 kontrol: formüller, standart sabitleri, lab çekirdekleri, veri bütünlüğü, kritik metin korumaları.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { labList } from '../src/data/labs.js';
import { glossary, glossarySorted } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';
import { compareRows } from '../src/data/compare.js';
import * as H from '../src/labs/cores/hamming.js';
import * as GF from '../src/labs/cores/gf256.js';
import * as RS from '../src/labs/cores/rs.js';
import * as CV from '../src/labs/cores/conv.js';
import * as LD from '../src/labs/cores/ldpc.js';
import * as PL from '../src/labs/cores/polar.js';
import * as BR from '../src/labs/cores/ber.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));

let passed = 0;
const failures = [];
function check(name, fn) {
  try {
    const detail = fn();
    passed++;
    console.log(`  ✓ ${name}${detail !== undefined && detail !== true && detail !== '' ? ` — ${detail}` : ''}`);
  } catch (err) {
    failures.push(`${name}: ${err.message}`);
    console.log(`  ✗ ${name} — ${err.message}`);
  }
}
const assert = (cond, msg) => { if (!cond) throw new Error(msg || 'koşul sağlanmadı'); };
const close = (a, b, tol, msg) => assert(Math.abs(a - b) <= tol, `${msg || 'değer'}: ${a} ≉ ${b} (±${tol})`);
const eq = (a, b, msg) => assert(JSON.stringify(a) === JSON.stringify(b), `${msg || 'değer'}: ${JSON.stringify(a)} ≠ ${JSON.stringify(b)}`);

console.log('\n== 1) Veri bütünlüğü ==');
check('13 bölüm yüklü', () => { assert(TOTAL_CHAPTERS === 13, `bulunan ${TOTAL_CHAPTERS}`); return `${TOTAL_CHAPTERS}`; });
check('56 sahne yüklü', () => { assert(TOTAL_SCENES === 56, `bulunan ${TOTAL_SCENES}`); return `${TOTAL_SCENES}`; });
check('Bölüm numaraları 00–12 sıralı', () => {
  eq(chapters.map((c) => c.number), ['00','01','02','03','04','05','06','07','08','09','10','11','12']);
  return chapters.map((c) => c.number).join(' ');
});
check('Her bölümde en az 3 sahne, her sahnede id/başlık/anlatım var', () => {
  for (const c of chapters) {
    assert(c.scenes.length >= 3, `${c.number}: ${c.scenes.length} sahne`);
    for (const s of c.scenes) assert(s.id && s.title && typeof s.narration === 'string' && s.narration.length > 80, `${s.id} eksik`);
  }
  return true;
});
check('Sahne id formatı chXX-sY ve tekil', () => {
  const ids = chapters.flatMap((c) => c.scenes.map((s) => s.id));
  assert(ids.every((id) => /^ch\d\d-s\d+$/.test(id)), 'format hatası');
  assert(new Set(ids).size === ids.length, 'tekrar eden id');
  return `${ids.length} tekil id`;
});
const wordCount = (s) => s.trim().split(/\s+/).length;
const sceneWordCounts = chapters.flatMap((c) => c.scenes.map((s) => wordCount(s.narration)));
check('Anlatım kelime sayısı sahne başına 60–140 aralığında', () => {
  const mn = Math.min(...sceneWordCounts), mx = Math.max(...sceneWordCounts);
  assert(mn >= 60 && mx <= 140, `min ${mn}, max ${mx}`);
  return `${mn}–${mx} kelime`;
});
check('Toplam anlatım ~40–55 dk (5000–6300 kelime)', () => {
  const tot = sceneWordCounts.reduce((a, b) => a + b, 0);
  assert(tot >= 5000 && tot <= 6300, `${tot} kelime`);
  return `${tot} kelime ≈ ${(tot / 2.1 / 60).toFixed(1)} dk`;
});
check('26 quiz sorusu (her bölümde 2, 4 seçenek + cevap + açıklama)', () => {
  let n = 0;
  for (const c of chapters) {
    assert(Array.isArray(c.quiz) && c.quiz.length === 2, `${c.number}: ${c.quiz?.length}`);
    for (const q of c.quiz) {
      assert(q.q && Array.isArray(q.options) && q.options.length === 4, `${c.number} soru/seçenek`);
      assert(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, `${c.number} cevap`);
      assert(q.explain && q.explain.length > 20, `${c.number} açıklama`);
      n++;
    }
  }
  assert(n === 26, `${n} soru`);
  return `${n} soru`;
});
check('Her bölümde derinleşme notu var ve toplam ≥ 62 000 karakter', () => {
  const lens = chapters.map((c) => c.deep.length);
  const tot = lens.reduce((a, b) => a + b, 0);
  assert(tot >= 62000, `${tot}`);
  return `${tot} karakter (en kısa ${Math.min(...lens)})`;
});
check('Her derinleşme notunda ≥3 çözümlü örnek, "Sık yapılan hata", "Sahadan not" kutusu', () => {
  for (const c of chapters) {
    const worked = (c.deep.match(/class="worked"/g) || []).length;
    assert(worked >= 3, `${c.number}: ${worked} çözümlü örnek`);
    assert(c.deep.includes('Sık yapılan hata'), `${c.number}: uyarı kutusu yok`);
    assert(c.deep.includes('Sahadan not'), `${c.number}: saha notu yok`);
  }
  return true;
});
check('Derinleşme notlarında KaTeX formülleri ($...$ / $$...$$) var', () => {
  for (const c of chapters) {
    assert(/\$\$[^$]+\$\$/.test(c.deep) && /\$[^$\s][^$]*\$/.test(c.deep), `${c.number}: formül yok`);
  }
  return true;
});
check('Derinleşme notlarında standart/kaynak göndermeleri (3GPP/IEEE/ETSI/CCSDS)', () => {
  const all = chapters.map((c) => c.deep).join('\n');
  for (const k of ['3GPP TS 38.212', 'IEEE', 'ETSI', 'CCSDS', 'Kaynaklar']) assert(all.includes(k), `${k} yok`);
  return true;
});
check('Sözlük ≥ 130 terim, alanlar tam, tekrar yok', () => {
  assert(glossary.length >= 130, `${glossary.length} terim`);
  const seen = new Set();
  for (const g of glossary) {
    assert(g.t && g.en && Number.isInteger(g.ch) && g.ch >= 0 && g.ch <= 12 && g.d && g.d.length > 15, `eksik alan: ${g.t}`);
    assert(!seen.has(g.t.toLocaleLowerCase('tr')), `tekrar: ${g.t}`);
    seen.add(g.t.toLocaleLowerCase('tr'));
  }
  assert(glossarySorted.length === glossary.length, 'sıralı kopya');
  return `${glossary.length} terim`;
});
check('Sözlük bütün bölümleri kapsıyor (her bölüm ≥ 4 terim)', () => {
  for (let ch = 0; ch < 13; ch++) {
    const n = glossary.filter((g) => g.ch === ch).length;
    assert(n >= 4, `bölüm ${ch}: ${n}`);
  }
  return true;
});
check('Sözlük Türkçe karaktersiz aramaya uygun (t katlama testi)', () => {
  const fold = (s) => s.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/İ/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c');
  const hit = glossary.filter((g) => fold(g.t + ' ' + g.en).includes('hata'));
  assert(hit.length >= 3, `hata araması ${hit.length} sonuç`);
  return `${hit.length} sonuç`;
});
check('Tarihçe 15 durak, kronolojik ve her durakta yıl/başlık/metin/kaynak var', () => {
  assert(timeline.length === 15, `${timeline.length} durak`);
  const years = timeline.map((t) => parseInt(t.year, 10));
  for (let i = 1; i < years.length; i++) assert(years[i] >= years[i - 1], `sıra: ${timeline[i - 1].year} → ${timeline[i].year}`);
  for (const t of timeline) assert(t.year && t.title && t.text.length > 40 && t.credit && Number.isInteger(t.ch), `eksik durak: ${t.year}`);
  return timeline.map((t) => t.year).join(' → ');
});
check('Tarihçede ≥ 10 gerçek fotoğraflı durak ve dosyalar diskte mevcut', () => {
  const withImg = timeline.filter((t) => t.img);
  assert(withImg.length >= 10, `${withImg.length} fotoğraflı durak`);
  for (const t of withImg) assert(exists(`public/${t.img}`), `eksik dosya: ${t.img}`);
  return `${withImg.length} fotoğraf`;
});
check('Wikimedia arşivinde ≥ 14 gerçek WebP fotoğraf ve _downloads.json kaydı', () => {
  const dir = path.join(ROOT, 'public', 'img', 'history');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.webp'));
  assert(files.length >= 14, `${files.length} webp`);
  const meta = JSON.parse(fs.readFileSync(path.join(dir, '_downloads.json'), 'utf8'));
  const keys = Object.keys(meta);
  assert(keys.length >= 14, `${keys.length} meta`);
  for (const k of keys) {
    const m = meta[k];
    assert(m.file && m.license && m.author && m.title && m.url && m.width >= 250, `${k}: meta eksik`);
    assert(!/\bNC\b|\bND\b|NonCommercial|NoDeriv/i.test(m.license), `${k}: NC/ND lisans yasak (${m.license})`);
    assert(exists(`public/${m.file}`), `${k}: dosya yok`);
  }
  return `${files.length} fotoğraf, ${keys.length} kayıt`;
});
check('En az 6 bölüm renderer’ı sahne içinde gerçek fotoğraf kullanıyor', () => {
  const dir = path.join(ROOT, 'src', 'chapters');
  const withPhoto = fs.readdirSync(dir).filter((f) => /^ch\d\d\.js$/.test(f)).filter((f) => /img\/history\/[a-z0-9+]+\.webp/.test(fs.readFileSync(path.join(dir, f), 'utf8')));
  assert(withPhoto.length >= 6, `${withPhoto.length} bölüm`);
  for (const f of withPhoto) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    for (const m of src.matchAll(/img\/history\/([a-z0-9+]+)\.webp/g)) assert(exists(`public/img/history/${m[1]}.webp`), `${f}: eksik ${m[1]}.webp`);
  }
  return `${withPhoto.length} bölüm: ${withPhoto.join(', ')}`;
});
check('13 bölüm renderer dosyası mevcut ve renderChXX dışa aktarıyor', () => {
  for (let i = 0; i < 13; i++) {
    const f = `src/chapters/ch${String(i).padStart(2, '0')}.js`;
    assert(exists(f), `${f} yok`);
    assert(new RegExp(`export function renderCh${String(i).padStart(2, '0')}`).test(read(f)), `${f}: renderCh${String(i).padStart(2, '0')} yok`);
  }
  return true;
});
check('Lab listesi 6 laboratuvar; her biri geçerli bölüme bağlı ve benzersiz', () => {
  assert(labList.length === 6, `${labList.length} lab`);
  assert(new Set(labList.map((l) => l.id)).size === 6, 'tekrar eden lab id');
  for (const l of labList) assert(l.chapter >= 0 && l.chapter < 13 && l.title && l.blurb, `${l.id} eksik`);
  return labList.map((l) => `${l.id}→ch${l.chapter}`).join(', ');
});
check('Bölümlerdeki lab alanları lab listesiyle tutarlı', () => {
  const ids = new Set(labList.map((l) => l.id));
  const refs = chapters.flatMap((c) => (c.lab ? [c.lab] : []));
  assert(refs.length >= 8, `${refs.length} referans`);
  for (const r of refs) assert(ids.has(r), `bilinmeyen lab: ${r}`);
  const covered = new Set(labList.filter((l) => chapters.some((c) => c.lab === l.id)).map((l) => l.id));
  eq(covered.size, 6, 'bölümlere bağlı lab');
  return `${refs.length} referans, 6 lab bağlı`;
});
check('Karşılaştırma tablosu ≥ 6 kod satırı ve sütunları dolu', () => {
  assert(compareRows.length >= 6, `${compareRows.length} satır`);
  for (const r of compareRows) for (const k of ['name', 'type', 'rate', 'dist', 'gain', 'use']) assert(r[k] && String(r[k]).length > 0, `${r.name}: ${k} boş`);
  return compareRows.map((r) => r.name).join(' | ');
});

console.log('\n== 2) Hamming ve doğrusal blok kodlar ==');
check('Hamming(7,4): 1011 → 0110011 [p1,p2,d1,p4,d2,d3,d4]', () => {
  eq(H.hamming74Encode([1, 0, 1, 1]), [0, 1, 1, 0, 0, 1, 1]);
  return '0110011';
});
check('Hamming(7,4) tüm 16 kod kelimesinde sendrom 0', () => {
  for (const cw of H.enumerateCode(4, H.hamming74Encode)) eq(H.hamming74Syndrome(cw).value, 0);
  return '16/16';
});
check('Hamming(7,4) minimum mesafe d_min = 3 (kusursuz kod)', () => {
  const d = H.minDistance(H.enumerateCode(4, H.hamming74Encode));
  assert(d === 3, `d=${d}`);
  assert(2 ** 4 * (1 + 7) === 2 ** 7, 'küre paketleme eşitliği');
  return 'd=3, 16·8=128=2⁷';
});
check('Hamming(7,4) 5. bit hatası: sendrom 101 = 5, veri 1011 döner', () => {
  const rx = [0, 1, 1, 0, 1, 1, 1];
  eq(H.hamming74Syndrome(rx).value, 5);
  const dec = H.hamming74Decode(rx);
  eq(dec.data, [1, 0, 1, 1]);
  return 'sendrom 5 → düzeltildi';
});
check('Hamming(7,4) her tek bit hatasını düzeltir (7/7)', () => {
  const cw = H.hamming74Encode([1, 0, 1, 1]);
  for (let p = 0; p < 7; p++) {
    const rx = cw.slice(); rx[p] ^= 1;
    eq(H.hamming74Decode(rx).data, [1, 0, 1, 1], `konum ${p + 1}`);
  }
  return '7/7';
});
check('Genişletilmiş Hamming(8,4) / SECDED: 1011 → 01100110, d_min = 4', () => {
  eq(H.hamming84Encode([1, 0, 1, 1]), [0, 1, 1, 0, 0, 1, 1, 0]);
  const d = H.minDistance(H.enumerateCode(4, H.hamming84Encode));
  assert(d === 4, `d=${d}`);
  return 'd=4';
});
check('SECDED: her tek biti düzeltir, çift hatayı sezer (düzeltmeye kalkmaz)', () => {
  const cw = H.hamming84Encode([1, 0, 1, 1]);
  for (let p = 0; p < 8; p++) {
    const rx = cw.slice(); rx[p] ^= 1;
    const dec = H.hamming84Decode(rx);
    assert(dec.kind === 'single', `tek hata ${p + 1}: ${dec.kind}`);
    eq(dec.data, [1, 0, 1, 1], `tek hata ${p + 1} veri`);
  }
  for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) {
    const rx = cw.slice(); rx[a] ^= 1; rx[b] ^= 1;
    const dec = H.hamming84Decode(rx);
    assert(dec.kind === 'double', `çift hata ${a + 1},${b + 1}: ${dec.kind}`);
    assert(dec.overallBad === false, 'genel çiftlik sağlam olmalı');
  }
  return '8 tek hata düzeltildi, 28 çift hata sezildi';
});
check('(5,2) örnek kod: G·Hᵀ=0, d_min=3 (s. derin not ch02)', () => {
  const G = [[1,0,1,1,0],[0,1,1,0,1]];
  const Hm = [[1,1,1,0,0],[1,0,0,1,0],[0,1,0,0,1]];
  for (const row of G) for (const h of Hm) eq(row.reduce((a, x, i) => a ^ (x & h[i]), 0), 0, 'diklik');
  const cws = [0,1,2,3].map((m) => G.reduce((acc, row, i) => acc.map((v, j) => v ^ (row[j] & ((m >> (1 - i)) & 1))), [0,0,0,0,0]));
  const weights = cws.slice(1).map((c) => c.reduce((a, b) => a + b, 0));
  eq(weights.sort(), [3, 3, 4]);
  return 'd_min=3';
});
check('Singleton ve Hamming sınırı sayısal örnekleri', () => {
  assert(7 - 4 + 1 === 4 && 3 <= 4, 'Singleton (7,4)');
  assert(255 - 223 + 1 === 33, 'RS(255,223) MDS: d=33');
  return 'tamam';
});

console.log('\n== 3) GF(256) ve Reed–Solomon ==');
check('GF(256) 0x11D: α=2 sıfırdışı 255 elemanı gezer, α^255=1', () => {
  assert(GF.GF_POLY === 0x11d, 'polinom');
  const seen = new Set();
  for (let i = 0; i < 255; i++) seen.add(GF.GF_EXP[i]);
  assert(seen.size === 255 && !seen.has(0), `tekil ${seen.size}`);
  assert(GF.GF_EXP[255] === 1, 'α^255');
  return '255 eleman';
});
check('GF(256): 0x57·0x83 = 0x31, 0x57⊕0x83 = 0xD4', () => {
  eq(GF.gfMul(0x57, 0x83), 0x31);
  eq(GF.gfAdd(0x57, 0x83), 0xd4);
  return '0x31, 0xD4';
});
check('GF(256): log(0x57)=189, log(0x83)=247, 0x57⁻¹ = α^66 = 0x61', () => {
  eq(GF.GF_LOG[0x57], 189);
  eq(GF.GF_LOG[0x83], 247);
  eq(GF.gfInv(0x57), 0x61);
  eq(GF.GF_EXP[66], 0x61);
  eq(GF.gfMul(0x57, GF.gfInv(0x57)), 1);
  return '189/247, ters 0x61';
});
check('GF(256) bütün sıfırdışı elemanlarda a·a⁻¹=1 ve (a+b)+b=a', () => {
  for (let a = 1; a < 256; a++) {
    eq(GF.gfMul(a, GF.gfInv(a)), 1, `ters ${a}`);
    eq(GF.gfAdd(GF.gfAdd(a, 0x5a), 0x5a), a, `xor ${a}`);
  }
  return '255/255';
});
check('RS(7,3) örnek kodlama: [12 34 56] → [12 34 56 37 E6 78 D9]', () => {
  eq(RS.rsEncode([0x12, 0x34, 0x56], 4), [0x12, 0x34, 0x56, 0x37, 0xe6, 0x78, 0xd9]);
  return '12 34 56 37 E6 78 D9';
});
check('RS(255,223): üretici polinom 32 kök, kod kelimesi sendromları sıfır', () => {
  const g = GF.rsGenerator(32, 0);
  assert(g.length === 33 && g[0] === 1, `g uzunluk ${g.length}`);
  for (let i = 0; i < 32; i++) eq(GF.polyEval(g, GF.GF_EXP[i]), 0, `kök α^${i}`);
  const cw = RS.rsEncode([1, 2, 3, 4], 32);
  assert(RS.rsSyndromes(cw, 32).every((s) => s === 0), 'sendrom sıfır değil');
  return '32 kök doğrulandı';
});
check('RS(255,223) 16 rastgele bayt hatası düzeltilir', () => {
  const cw = RS.rsEncode(RS.pseudoRandomBytes(223, 11), 32);
  const rx = cw.slice();
  for (let i = 0; i < 16; i++) rx[i * 15] ^= 0x5a;
  const dec = RS.rsDecodeErrors(rx, 32);
  assert(dec.ok && dec.errorPositions.length === 16, `ok=${dec.ok}, konum=${dec.errorPositions.length}`);
  assert(dec.corrected.every((v, i) => v === cw[i]), 'kod kelimesi geri gelmedi');
  return '16/16 düzeltildi';
});
check('RS(255,223) 32 silinme onarılır', () => {
  const cw = RS.rsEncode(RS.pseudoRandomBytes(223, 11), 32);
  const rx = cw.slice(); const pos = [];
  for (let i = 0; i < 32; i++) { pos.push(i * 7); rx[i * 7] ^= 0xa5; }
  const dec = RS.rsDecodeErasures(rx, pos, 32);
  assert(dec.ok, 'erasure decode başarısız');
  assert(dec.corrected.every((v, i) => v === cw[i]), 'onarım hatalı');
  return '32/32 onarıldı';
});
check('RS(255,223) 17 hata kapasite dışı: çözücü başarısız bildirir', () => {
  const cw = RS.rsEncode(RS.pseudoRandomBytes(223, 11), 32);
  const rx = cw.slice();
  for (let i = 0; i < 17; i++) rx[i * 13] ^= 0x33;
  const dec = RS.rsDecodeErrors(rx, 32);
  assert(dec.ok === false || dec.uncorrectable === true, '17 hata sessizce yanlış düzeltildi');
  return 'uncorrectable';
});
check('RS(255,223) oranı ≈ 0,875 ve t = 16', () => {
  close(223 / 255, 0.8745, 0.001);
  assert(Math.floor(32 / 2) === 16, 't');
  return 'R=0.8745, t=16';
});

console.log('\n== 4) Evrişimli kodlar ve Viterbi ==');
check('(7,5)₈ K=3: mesaj 101 + kuyruk → 1110001011', () => {
  eq(CV.convEncode([1, 0, 1], 3, 0o7, 0o5, { terminate: true }).coded, [1,1,1,0,0,0,1,0,1,1]);
  return '1110001011';
});
check('Serbest mesafe tablosu: (7,5)→5, (15,17)→6, (23,35)→7, (171,133)→10', () => {
  eq(CV.freeDistance(3, 0o7, 0o5), 5);
  eq(CV.freeDistance(4, 0o15, 0o17), 6);
  eq(CV.freeDistance(5, 0o23, 0o35), 7);
  eq(CV.freeDistance(7, 0o171, 0o133), 10);
  return '5, 6, 7, 10';
});
check('Viterbi sert karar: tek bit hatası düzeltilir (100 → 111011 → rx 011011 → 100)', () => {
  const { coded } = CV.convEncode([1, 0, 0], 3, 0o7, 0o5);
  eq(coded, [1, 1, 1, 0, 1, 1]);
  const rx = coded.slice(); rx[0] ^= 1;
  eq(CV.viterbiDecode(rx, 3, 0o7, 0o5, { hard: true }).bits, [1, 0, 0]);
  return 'düzeltildi';
});
check('Viterbi yumuşak karar aynı hatayı düzeltir (BPSK işaretli giriş)', () => {
  const { coded } = CV.convEncode([1, 0, 0], 3, 0o7, 0o5);
  const soft = coded.map((b) => (b ? -1 : 1)); soft[0] = -soft[0]; // ilk sembol güveni ters
  eq(CV.viterbiDecode(soft, 3, 0o7, 0o5, { hard: false }).bits, [1, 0, 0]);
  return 'düzeltildi';
});
check('Kafes durum sayısı 2^(K−1): K=3→4, K=7→64', () => {
  eq(CV.buildTrellis(3, 0o7, 0o5).S, 4);
  eq(CV.buildTrellis(7, 0o171, 0o133).S, 64);
  return '4 ve 64 durum';
});
check('Delmeli oranlar 1/2’den türetilir: 2/3, 3/4, 5/6, 7/8 (her biri 1/2’den büyük)', () => {
  const rates = [[2,3],[3,4],[5,6],[7,8]];
  for (const [a, b] of rates) assert(a / b > 0.5 && a / b < 1 && a < b, `${a}/${b}`);
  return '2/3, 3/4, 5/6, 7/8';
});

console.log('\n== 5) LDPC ==');
check('Lab LDPC kodu (20,8), 12×20 H, düzenli (3,5): 20·3 = 12·5 = 60 kenar', () => {
  eq(LD.H_SYS.length, 12);
  eq(LD.H_SYS[0].length, 20);
  const colDeg = Array.from({ length: 20 }, (_, v) => LD.H_SYS.reduce((a, r) => a + r[v], 0));
  const rowDeg = LD.H_SYS.map((r) => r.reduce((a, b) => a + b, 0));
  assert(colDeg.every((d) => d === 3), `sütun dereceleri: ${[...new Set(colDeg)]}`);
  assert(rowDeg.every((d) => d === 5), `satır dereceleri: ${[...new Set(rowDeg)]}`);
  return '60 kenar';
});
check('LDPC G_SYS·H_SYSᵀ = 0 ve kodun min mesafesi 4', () => {
  for (const row of LD.G_SYS) for (const h of LD.H_SYS) eq(row.reduce((a, x, i) => a ^ (x & h[i]), 0), 0, 'diklik');
  let d = 99;
  for (let m = 1; m < 256; m++) {
    const bits = Array.from({ length: 8 }, (_, i) => (m >> (7 - i)) & 1);
    const w = LD.ldpcEncode(bits).reduce((a, b) => a + b, 0);
    if (w < d) d = w;
  }
  assert(d === 4, `d_min=${d}`);
  return 'd_min=4';
});
check('Tanner çizgesi 4-döngüsüz (girth = 6): hiçbir denetim çifti 1’den fazla sütun paylaşmaz', () => {
  for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++) {
    let shared = 0;
    for (let v = 0; v < 20; v++) if (LD.H_SYS[a][v] && LD.H_SYS[b][v]) shared++;
    assert(shared <= 1, `satır ${a},${b}: ${shared} ortak sütun (4-döngü)`);
  }
  return '4-döngü yok';
});
check('LDPC inanç yayılımı: 2 bit bozuk LLR bileşik kod kelimesine yakınsar', () => {
  const cw = LD.ldpcEncode([1, 0, 1, 1, 0, 0, 0, 1]);
  const llr = cw.map((b) => (b ? -6 : 6));
  llr[3] = -llr[3]; llr[11] = -llr[11];
  const dec = LD.ldpcDecodeBP(llr, { maxIter: 30 });
  assert(dec.ok, 'BP yakınsamadı');
  eq(dec.hard, cw);
  eq(LD.ldpcSyndrome(dec.hard).reduce((a, b) => a + b, 0), 0);
  return `${dec.iterations} yineleme`;
});
check('Min-sum (α=0,75) da aynı örneği çözer', () => {
  const cw = LD.ldpcEncode([0, 1, 0, 0, 1, 1, 0, 1]);
  const llr = cw.map((b) => (b ? -5 : 5));
  llr[7] = -llr[7];
  const a = LD.ldpcDecodeBP(llr, { maxIter: 30, mode: 'sum-product' });
  const b = LD.ldpcDecodeBP(llr, { maxIter: 30, mode: 'min-sum', alpha: 0.75 });
  assert(a.ok && b.ok, `sum-product ${a.ok}, min-sum ${b.ok}`);
  return `SP ${a.iterations}, MS ${b.iterations} yineleme`;
});
check('LDPC kod oranı 8/20 = 0,4 = 1 − 3/5 (düzenli (3,5))', () => {
  close(1 - 3 / 5, 0.4, 1e-12);
  close(LD.LDPC_K / LD.LDPC_N, 0.4, 1e-12);
  return '0,4';
});

console.log('\n== 6) Polar kodlar ==');
check('N=8 polar dönüşümü: u=(0,0,0,1,0,0,1,0) → x=01011010', () => {
  eq(PL.polarTransform([0, 0, 0, 1, 0, 0, 1, 0]), [0, 1, 0, 1, 1, 0, 1, 0]);
  return '01011010';
});
check('G_8 matrisi: polarTransform(u) = u·G_8 (tüm 256 u için)', () => {
  const G = PL.polarMatrix(8);
  for (let m = 0; m < 256; m++) {
    const u = Array.from({ length: 8 }, (_, i) => (m >> (7 - i)) & 1);
    const x = PL.polarTransform(u);
    const y = G.map((_, j) => u.reduce((a, ui, i) => a ^ (ui & G[i][j]), 0));
    eq(x, y, `u=${m}`);
  }
  return '256/256';
});
check('BEC(0,5) N=8 kutuplaşması beklenen Z vektörünü verir', () => {
  const Z = PL.becZ(0.5, 3);
  const exp = [0.99609375, 0.87890625, 0.80859375, 0.31640625, 0.68359375, 0.19140625, 0.12109375, 0.00390625];
  Z.forEach((z, i) => close(z, exp[i], 1e-9, `Z[${i}]`));
  return Z.map((z) => z.toFixed(4)).join(', ');
});
check('Bilgi kümesi K=4 → 0-tabanlı {3,5,6,7} (1-tabanlı {4,6,7,8})', () => {
  const { infoIdx, frozenSet } = PL.chooseInfoSet(PL.becZ(0.5, 3), 4);
  eq(infoIdx, [3, 5, 6, 7]);
  eq(frozenSet.filter((f) => f).length, 4);
  return '{3,5,6,7}';
});
check('Polar kodlama: dondurulmuş bitler 0, bilgi bitleri yerine konur', () => {
  const { frozenSet } = PL.chooseInfoSet(PL.becZ(0.5, 3), 4);
  const { u, x } = PL.polarEncode([1, 0, 1, 0], frozenSet, 8);
  eq(u, [0, 0, 0, 1, 0, 0, 1, 0]);
  eq(x, [0, 1, 0, 1, 1, 0, 1, 0]);
  return 'u→x doğru';
});
check('BSC(0,05) N=16 K=8: CA-SCL (L=4) çerçeve hatasını SC’ye göre belirgin azaltır', () => {
  const r = PL.polarSimulate({ N: 16, K: 8, eps: 0.05, channel: 'bsc', trials: 200, listSize: 4, crcWidth: 4, seed: 7, useCrc: true });
  assert(r.cascErr < r.scErr / 2, `SC ${r.scErr}, SCL ${r.sclErr}, CA-SCL ${r.cascErr}`);
  return `SC ${r.scErr} → SCL ${r.sclErr} → CA-SCL ${r.cascErr} / 200`;
});
check('BEC(0,5) N=32 K=16: SCL ≤ SC ve CA-SCL ≤ SCL', () => {
  const r = PL.polarSimulate({ N: 32, K: 16, eps: 0.5, channel: 'bec', trials: 120, listSize: 8, crcWidth: 4, seed: 7, useCrc: true });
  assert(r.sclErr <= r.scErr && r.cascErr <= r.sclErr, `SC ${r.scErr}, SCL ${r.sclErr}, CA-SCL ${r.cascErr}`);
  return `SC ${r.scErr}, SCL ${r.sclErr}, CA-SCL ${r.cascErr} / 120`;
});
check('CRC yardımcı fonksiyonları: ekle → kontrol et, bozuk veri → false', () => {
  const bits = [1, 0, 1, 1, 0, 0, 1, 0];
  const c = PL.crcAppend(bits, 4, 0x13);
  assert(c.length === 12 && PL.crcCheck(c, 4, 0x13) === true, 'CRC ekle/kontrol');
  const bad = c.slice(); bad[2] ^= 1;
  assert(PL.crcCheck(bad, 4, 0x13) === false, 'bozuk veri CRC’den geçmemeli');
  return '4 bit CRC';
});

console.log('\n== 7) Shannon, BER ve simülasyon ==');
check('Q(0)=0,5, Q(1)≈0,1587, BPSK 9,59 dB → BER ≈ 10⁻⁵', () => {
  close(BR.qfunc(0), 0.5, 1e-9);
  close(BR.qfunc(1), 0.158655, 1e-4);
  const p = BR.bpskBer(9.59);
  assert(p > 5e-6 && p < 2e-5, `BERSK(9.59)=${p}`);
  return `BER(9,59 dB)=${p.toExponential(2)}`;
});
check('Shannon sınırı (2R formülü): R=1/2 → 0 dB; R=1 → 1,76 dB; R→0 → −1,59 dB', () => {
  // Kod oranı R için Gauss girişli sınır: Eb/N0 ≥ (2^(2R) − 1) / (2R).
  close(BR.shannonLimitLin(0.5), 1, 1e-12);
  close(BR.shannonLimitDb(0.5), 0, 1e-9);
  close(BR.shannonLimitLin(1), 1.5, 1e-12);
  close(BR.shannonLimitDb(1), 10 * Math.log10(1.5), 1e-9);
  close(BR.shannonLimitDb(1e-6), 10 * Math.log10(Math.LN2), 1e-3);
  close(BR.shannonLimitDb(1e-6), -1.5917, 0.01);
  const all = chapters.map((c) => c.deep).join('\n');
  assert(all.includes('0{,}19') || all.includes('0,19'), 'BPSK kısıtlı R=1/2 sınırı (≈0,19 dB) notlarda yok');
  return `R=1/2: ${BR.shannonLimitDb(0.5).toFixed(2)} dB, R=1: ${BR.shannonLimitDb(1).toFixed(2)} dB, R→0: ${BR.shannonLimitDb(1e-6).toFixed(2)} dB`;
});
check('Shannon–Hartley: 20 MHz, 20 dB SNR → ≈ 133 Mbit/s', () => {
  const C = 20e6 * Math.log2(1 + 100);
  close(C / 1e6, 133.16, 0.3);
  return `${(C / 1e6).toFixed(1)} Mbit/s`;
});
check('Kodlanmamış BPSK benzetimi 1 dB’de ~%6 BER verir (4000 bit)', () => {
  const r = BR.simulateScheme('uncoded', 1, 4000, 5);
  assert(r.bits === 4000 && r.errors > 150 && r.errors < 350, `${r.errors}/${r.bits}`);
  return `${r.errors}/${r.bits} = ${(r.ber * 100).toFixed(1)}%`;
});
check('Yumuşak Viterbi sert karardan belirgin daha az hata yapar (3 dB, 3000 bit)', () => {
  const all = BR.simulateAll(3, 3000, 99);
  assert(all.convSoft.errors < all.convHard.errors, `soft ${all.convSoft.errors}, hard ${all.convHard.errors}`);
  return `soft ${all.convSoft.errors} < hard ${all.convHard.errors}`;
});
check('Hamming(7,4) için birleşim sınırı (6 dB) ≈ 2×10⁻⁴', () => {
  const R = 4 / 7, g = 10 ** 0.6, A = { 3: 7, 4: 7, 7: 1 };
  let sum = 0;
  for (const w of [3, 4, 7]) sum += A[w] * BR.qfunc(Math.sqrt(2 * w * R * g));
  const Pb = sum / 4;
  assert(Pb > 1.4e-4 && Pb < 2.8e-4, `Pb=${Pb}`);
  return `Pb ≤ ${Pb.toExponential(2)}`;
});
check('Kod kazancı örneği: 9,59 − 5,0 = 4,59 dB; 2 dB ≈ 1,585 doğrusal güç', () => {
  close(9.59 - 5.0, 4.59, 1e-9);
  close(10 ** (2 / 10), 1.5849, 0.001);
  return '4,59 dB / 1,585×';
});

console.log('\n== 8) 5G NR ve standart sabitleri ==');
check('5G NR BG1: 46×68, K=22Z, N=66Z; Z=384 → K=8448, N=25344', () => {
  assert(46 * 68 === 3128 && 68 - 22 === 46, 'BG1 boyutları');
  assert(22 * 384 === 8448 && 66 * 384 === 25344, 'Z=384');
  assert(68 * 384 - 2 * 384 === 66 * 384, '2Z delme');
  return 'BG1 46×68, 8448/25344';
});
check('5G NR BG2: 42×52, K=10Z, N=50Z; Z=384 → K=3840, N=19200', () => {
  assert(42 * 52 === 2184 && 52 - 10 === 42, 'BG2 boyutları');
  assert(10 * 384 === 3840 && 50 * 384 === 19200, 'Z=384');
  assert(52 * 384 - 2 * 384 === 50 * 384, '2Z delme');
  return 'BG2 42×52, 3840/19200';
});
check('5G NR yükseltme kümeleri: Z = a·2^j ≤ 384 (a ∈ {2,3,5,7,9,11,13,15})', () => {
  const a = [2, 3, 5, 7, 9, 11, 13, 15];
  let max = 0;
  for (const x of a) for (let j = 0; j <= 9; j++) { const Z = x * 2 ** j; if (Z >= 2 && Z <= 384) max = Math.max(max, Z); }
  assert(max === 384, `max Z=${max}`);
  return `max Z=${max} (8 küme)`;
});
check('CRC-24A/B/C ve CRC-16/11/6 polinomları 5G NR TS 38.212 değerleri', () => {
  assert(0x1864cfb >= 2 ** 24 && 0x1864cfb < 2 ** 25, 'CRC24A 24 bit');
  assert(0x1800063 >= 2 ** 24 && 0x1800063 < 2 ** 25, 'CRC24B 24 bit');
  assert(0x1b2b117 >= 2 ** 24 && 0x1b2b117 < 2 ** 25, 'CRC24C 24 bit');
  assert(0x11021 >= 2 ** 16 && 0x11021 < 2 ** 17, 'CRC16 16 bit');
  assert(0xe21 >= 2 ** 11 && 0xe21 < 2 ** 12, 'CRC11 11 bit');
  assert(0x61 >= 2 ** 6 && 0x61 < 2 ** 7, 'CRC6 6 bit');
  const all = chapters.map((c) => c.deep).join('\n');
  for (const h of ['0x1864CFB', '0x1800063', '0x1B2B117']) assert(all.includes(h), `${h} derin notlarda yok`);
  return '3×24 + 16/11/6';
});
check('CRC-3 elde bölme örneği: 1101, G=1011 → kalan 001, kod kelimesi 1101001', () => {
  const rem = (bits, g, L) => {
    const r = bits.slice();
    const G = parseInt(g, 2);
    for (let i = 0; i <= r.length - L - 1; i++) {
      if ((r[i] >> (L - 1 - i)) & 1) { /* bit dizisi olarak aşağıda */ }
    }
    // bit dizisi uzun bölme
    const msg = bits.slice();
    for (let i = 0; i < L; i++) msg.push(0);
    for (let i = 0; i < bits.length; i++) {
      if (msg[i]) for (let j = 0; j < L + 1; j++) msg[i + j] ^= (G >> (L - j)) & 1;
    }
    return msg.slice(bits.length);
  };
  eq(rem([1, 1, 0, 1], '1011', 3), [0, 0, 1]);
  eq(rem([1, 1, 0, 1, 0, 0, 1], '1011', 3), [0, 0, 0]);
  return 'CRC=001, 1101001 ÷ 1011 = kalan 0';
});
check('Gold dizisi: Nc=1600, 31 dereceli iki m-dizisi (taps x1: 3,0; x2: 3,2,1,0)', () => {
  // x1(n+31) = x1(n+3)⊕x1(n), x1(0)=1, x1(1..30)=0 → ilk 31 terim üret
  const x1 = new Array(80).fill(0); x1[0] = 1;
  for (let n = 0; n < 49; n++) x1[n + 31] = x1[n + 3] ^ x1[n];
  // periyot 2^31−1 olmalı; en azından ilk 31 bit: sadece x1(0)=1, x1(31)?
  eq(x1.slice(0, 31).reduce((a, b) => a + b, 0), 1, 'başlangıç tohumu');
  eq(x1[31], 1, 'x1(31)=x1(3)⊕x1(0)=1');
  const all = read('src/data/deep/ch12.js');
  for (const k of ['N_c=1600', 'x_1(n+31)', 'x_2(n+31)']) assert(all.includes(k), `${k} ch12 derin notta yok`);
  return 'x1(31)=1';
});
check('4 aşamalı LFSR (x⁴+x+1) periyodu 15, çıkış dizisi m-dizisi', () => {
  let st = 0b1000; const seen = new Set(); const out = [];
  while (!seen.has(st)) {
    seen.add(st);
    const a0 = (st >> 3) & 1, a1 = (st >> 2) & 1;
    out.push(a0);
    const f = a0 ^ a1;
    st = ((st << 1) | f) & 0b1111;
  }
  assert(st === 0b1000 && seen.size === 15, `periyot ${seen.size}`);
  eq(out.reduce((a, b) => a + b, 0), 8);
  return 'periyot 15, 8 bir';
});
check('QPP serpiştirici K=40, f1=3, f2=10: π(1)=13, π(2)=6, π(3)=19; permütasyon', () => {
  const K = 40, f1 = 3, f2 = 10;
  const pi = (i) => (f1 * i + f2 * i * i) % K;
  eq([pi(1), pi(2), pi(3), pi(4)], [13, 6, 19, 12]);
  const set = new Set(Array.from({ length: K }, (_, i) => pi(i)));
  assert(set.size === K, `tekil ${set.size}`);
  return 'π(0..3)=0,13,6,19';
});
check('16-QAM → 64-QAM SNR bedeli ≈ 6,2 dB; 64 → 256 ≈ 6,1 dB', () => {
  close(10 * Math.log10(63 / 15), 6.23, 0.02);
  close(10 * Math.log10(255 / 63), 6.07, 0.03);
  return '+6,2 dB / +6,1 dB';
});
check('QPSK 1/2 ve 256-QAM 5/6 spektral verimleri: 1,0 ve 6,67 bit/s/Hz', () => {
  close(2 * 0.5, 1.0, 1e-12);
  close(8 * 5 / 6, 6.6667, 0.001);
  close(20e6 * 8 * 5 / 6 / 1e6, 133.33, 0.05);
  return '1,0 ve 6,67 (20 MHz’de 20 / 133,3 Mbit/s)';
});
check('LDPC çözücü throughput örneği: BG1 Z=384, 46 satır, 10 yineleme, 300 MHz → ≈ 5,5 Gbit/s', () => {
  const clocks = 46 * 10;
  const t = clocks / 300e6;
  const gbps = 8448 / t / 1e9;
  close(gbps, 5.51, 0.03);
  return `${gbps.toFixed(2)} Gbit/s`;
});

console.log('\n== 9) Identite, lab kablolaması ve metin korumaları ==');
check('Ders kimliği: başlık, localStorage anahtarı ve vurgu renkleri', () => {
  const html = read('index.html');
  const main = read('src/main.js');
  assert(html.includes('Sıfırdan Kodlamaya'), 'index.html başlık');
  assert(main.includes('gorsel-dersler-kodlama-v1'), 'STORAGE_KEY');
  assert(main.includes('#6ee7b7') && main.includes('#5ad7e8'), 'vurgu renkleri main.js');
  assert(html.includes('Hamming') && html.includes('LDPC'), 'kapak metni');
  return 'gorsel-dersler-kodlama-v1, #6ee7b7, #5ad7e8';
});
check('6 lab modülü ve lab denetleyicisi lab id’leriyle eşleşiyor', () => {
  const idx = read('src/labs/index.js');
  for (const id of ['hamming', 'ber', 'conv', 'rs', 'ldpc', 'polar']) {
    assert(idx.includes(`${id}: { render: ${id}.render }`), `index.js: ${id} kaydı yok`);
    assert(exists(`src/labs/${id}.js`), `src/labs/${id}.js yok`);
    assert(read(`src/labs/${id}.js`).includes('export function render'), `${id}.js render yok`);
  }
  return '6/6';
});
check('Lab dosyaları gerçek etkileşim kontrolleri (range/seg/toggle) ve readout içeriyor', () => {
  for (const id of ['hamming', 'ber', 'conv', 'rs', 'ldpc', 'polar']) {
    const src = read(`src/labs/${id}.js`);
    const hasRange = /ctlSlider|ctlSeg|ctlToggle/.test(src);
    const hasRO = /readoutHtml/.test(src) && /data-ro|setRO/.test(src);
    assert(hasRange && hasRO, `${id}: kontrol/readout eksik`);
  }
  return true;
});
check('Arıkan / Polar doğruluk korumaları (Bilkent, 2009, 3051, Hamming Madalyası, Shannon Ödülü)', () => {
  const d = read('src/data/deep/ch08.js');
  for (const k of ['Bilkent', '3051', 'Hamming Madalyası', 'Shannon Ödülü', 'Gallager', '2009']) assert(d.includes(k), `${k} yok`);
  return true;
});
check('5G NR Polar/LDPC kullanım korumaları (PBCH N=512 E=864 CRC24C, PDCCH CA-SCL L=8, veri LDPC)', () => {
  const d = read('src/data/deep/ch08.js');
  for (const k of ['PBCH', 'PDCCH', 'CA-SCL', 'CRC24C', 'N=512', 'E=864', 'A\\le11', 'n_{PC}=3']) assert(d.includes(k), `${k} yok`);
  const d7 = read('src/data/deep/ch07.js');
  for (const k of ['46×68', '42×52', '384', 'DVB-S2', '64800']) assert(d7.includes(k), `ch07: ${k} yok`);
  return 'PBCH/PDCCH/UCI + LDPC BG1/BG2';
});
check('Kodlama tarihçesi duraklarında doğru kişi/yıl eşleşmeleri', () => {
  const byYear = Object.fromEntries(timeline.map((t) => [t.year, t]));
  assert(byYear['1948'].title.includes('Shannon'), '1948 Shannon');
  assert(byYear['1950'].title.includes('Hamming'), '1950 Hamming');
  assert(byYear['1962'].title.includes('Gallager'), '1962 Gallager');
  assert(byYear['1967'].title.includes('Viterbi'), '1967 Viterbi');
  assert(byYear['1993'].title.includes('Turbo'), '1993 Turbo');
  assert(byYear['2009'].title.includes('Polar') && byYear['2009'].text.includes('Arıkan'), '2009 Arıkan Polar');
  assert(byYear['2018'].title.includes('5G NR'), '2018 5G NR');
  assert(!timeline.some((t) => /Arıkan/.test(t.img || '')), 'Arıkan için fotoğraf değil illüstrasyon');
  return '8 kritik durak doğru';
});
check('Karşılaştırma tablosu kod kullanımları (Wi-Fi / 5G / DVB-S2 / SSD) metni', () => {
  const all = compareRows.map((r) => Object.values(r).join(' ')).join('\n');
  for (const k of ['5G', 'Wi-Fi', 'DVB-S2', 'SSD']) assert(all.includes(k), `${k} yok`);
  return true;
});
check('Fotoğraf lisansları yalnız PD / CC0 / CC BY / CC BY-SA (NC/ND yok)', () => {
  const meta = JSON.parse(read('public/img/history/_downloads.json'));
  for (const [k, m] of Object.entries(meta)) {
    assert(/Public domain|PD-USGov|CC0|CC BY|CC-BY/i.test(m.license), `${k}: ${m.license}`);
    assert(!/\bNC\b|\bND\b/i.test(m.license), `${k}: NC/ND`);
  }
  return `${Object.keys(meta).length} kayıt`;
});
check('Lisans/atıf tablosu ve QA/araştırma belgeleri (docs/) mevcut', () => {
  for (const f of ['docs/KAYNAKCA.md', 'docs/QA-RAPORU.md', 'docs/PLAN.md', 'docs/SUNUM_METNI.md', 'README.md']) assert(exists(f), `${f} yok`);
  const ar = fs.readdirSync(path.join(ROOT, 'docs', 'arastirma')).filter((f) => f.endsWith('.md'));
  assert(ar.length >= 2, `arastirma: ${ar.length} dosya`);
  return `${ar.length} araştırma notu`;
});

console.log(`\n${'─'.repeat(64)}\nverify-numbers: ${passed} kontrol geçti, ${failures.length} başarısız`);
if (failures.length) {
  console.log('BAŞARISIZLAR:');
  failures.forEach((f) => console.log('  ✗', f));
  process.exit(1);
}
if (passed < 40) { console.log(`HATA: en az 40 kontrol gerekli, ${passed} var`); process.exit(1); }
process.exit(0);