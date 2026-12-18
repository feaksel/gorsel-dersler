import { chapters } from '../src/data/chapters/index.js';
import { labs } from '../src/labs/index.js';
import { glossary, glossaryCategories } from '../src/data/glossary.js';
import { commands, commandPlatforms, commandCategories } from '../src/data/commands.js';
import { sources, sourceGroups } from '../src/data/sources.js';
import { examExtra } from '../src/data/exam-extra.js';

const errors = [];
const warnings = [];
const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);
const assert = (cond, msg) => {
  if (!cond) fail(msg);
};

// ---------------------------------------------------------------- bölümler
assert(chapters.length === 13, `13 bölüm bekleniyordu, ${chapters.length} bulundu`);
const chapterIds = new Set(chapters.map((c) => c.id));
const slugs = new Set();
let totalQuiz = 0;
let totalSections = 0;
let totalWords = 0;
chapters.forEach((c, i) => {
  const prefix = `[${c.id || '?'}]`;
  assert(c.id === `ch${String(i).padStart(2, '0')}`, `${prefix} id sırası hatalı (${c.id})`);
  assert(typeof c.num === 'string' && c.num.length === 2, `${prefix} num alanı hatalı`);
  ['title', 'shortTitle', 'slug', 'kicker', 'lead', 'level', 'accent'].forEach((k) => assert(typeof c[k] === 'string' && c[k].length > 0, `${prefix} ${k} eksik`));
  assert(!slugs.has(c.slug), `${prefix} slug tekrar ediyor: ${c.slug}`);
  slugs.add(c.slug);
  assert(Number.isFinite(c.minutes) && c.minutes >= 20, `${prefix} minutes hatalı`);
  assert(Array.isArray(c.objectives) && c.objectives.length >= 5, `${prefix} en az 5 hedef olmalı`);
  assert(Array.isArray(c.sections) && c.sections.length >= 4, `${prefix} en az 4 bölüm olmalı`);
  assert(Array.isArray(c.takeaways) && c.takeaways.length >= 5, `${prefix} en az 5 çıkarım olmalı`);
  assert(Array.isArray(c.quiz) && c.quiz.length >= 6, `${prefix} en az 6 quiz sorusu olmalı`);
  if (c.quiz.length > 6) totalQuiz += 0; // aşağıda toplanıyor
  totalQuiz += c.quiz.length;
  totalSections += c.sections.length;
  c.sections.forEach((s, si) => {
    assert(typeof s.title === 'string' && s.title.length > 3, `${prefix} section ${si} başlığı eksik`);
    assert(typeof s.html === 'string' && s.html.length > 400, `${prefix} section ${si} içeriği çok kısa (${s.html?.length})`);
    const plain = s.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    totalWords += plain.split(' ').length;
    assert(!/\bTODO\b|lorem ipsum|placeholder/i.test(s.html), `${prefix} section ${si} içinde placeholder metni var`);
  });
  c.quiz.forEach((q, qi) => {
    const qp = `${prefix} quiz ${qi + 1}`;
    assert(typeof q.q === 'string' && q.q.length > 12, `${qp} soru metni kısa`);
    assert(Array.isArray(q.options) && q.options.length >= 2, `${qp} seçenek yok`);
    assert(new Set(q.options).size === q.options.length, `${qp} seçenekler tekrar ediyor`);
    assert(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${qp} cevap indeksi geçersiz`);
    assert(typeof q.explain === 'string' && q.explain.length > 20, `${qp} açıklama kısa`);
  });
  if (c.lab) assert(labs.some((l) => l.id === c.lab), `${prefix} lab referansı bulunamadı: ${c.lab}`);
});

// ---------------------------------------------------------------- laboratuvarlar
assert(labs.length === 12, `12 laboratuvar bekleniyordu, ${labs.length} bulundu`);
const labIds = new Set();
labs.forEach((l) => {
  const p = `[lab:${l.id || '?'}]`;
  assert(typeof l.id === 'string' && l.id.length > 2, `${p} id eksik`);
  assert(!labIds.has(l.id), `${p} id tekrar ediyor`);
  labIds.add(l.id);
  ['num', 'title', 'short', 'desc', 'category', 'difficulty', 'accent', 'icon'].forEach((k) => assert(typeof l[k] === 'string' && l[k].length > 0, `${p} ${k} eksik`));
  assert(Number.isFinite(l.minutes), `${p} minutes eksik`);
  assert(Array.isArray(l.chapters) && l.chapters.length >= 1, `${p} chapters eksik`);
  l.chapters.forEach((cid) => assert(chapterIds.has(cid), `${p} geçersiz bölüm: ${cid}`));
  assert(typeof l.mount === 'function', `${p} mount fonksiyonu yok`);
});
chapters.forEach((c) => {
  if (c.lab) assert(labsFor(c.id).some((l) => l.id === c.lab), `[${c.id}] lab ${c.lab} bu bölüme bağlı değil`);
});
function labsFor(cid) {
  return labs.filter((l) => l.chapters.includes(cid));
}
labs.forEach((l) => {
  assert(l.chapters.some((cid) => chapters.some((c) => c.id === cid)), `[lab:${l.id}] hiçbir geçerli bölüme bağlı değil`);
});

// ---------------------------------------------------------------- final sınavı havuzu
const GROUPS = [
  { id: 'temeller', chapters: ['ch00', 'ch01', 'ch02'], count: 8 },
  { id: 'adresleme', chapters: ['ch03', 'ch04', 'ch05', 'ch06'], count: 14 },
  { id: 'servisler', chapters: ['ch07', 'ch08', 'ch09'], count: 10 },
  { id: 'operasyon', chapters: ['ch10', 'ch11', 'ch12'], count: 8 },
];
const pool = [];
chapters.forEach((c) => c.quiz.forEach((q) => pool.push({ ...q, ch: c.id })));
examExtra.forEach((q) => {
  const p = `[exam-extra:${q.ch}]`;
  assert(chapterIds.has(q.ch), `${p} geçersiz bölüm`);
  assert(Array.isArray(q.options) && q.options.length >= 2, `${p} seçenek yok`);
  assert(new Set(q.options).size === q.options.length, `${p} seçenekler tekrar ediyor`);
  assert(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${p} cevap indeksi geçersiz`);
  assert(typeof q.explain === 'string' && q.explain.length > 20, `${p} açıklama kısa`);
  pool.push(q);
});
const groupSizes = GROUPS.map((g) => {
  const n = pool.filter((q) => g.chapters.includes(q.ch)).length;
  assert(n >= g.count, `[exam] ${g.id} grubunda ${n} soru var, en az ${g.count} gerekli`);
  return `${g.id}:${n}/${g.count}`;
});
assert(pool.length >= 100, `[exam] toplam havuz 100+ olmalı, ${pool.length}`);
assert(GROUPS.reduce((n, g) => n + g.count, 0) === 40, '[exam] toplam soru 40 olmalı');

// ---------------------------------------------------------------- sözlük
assert(glossary.length >= 150, `[glossary] en az 150 terim bekleniyordu, ${glossary.length} bulundu`);
const terms = new Set();
glossary.forEach((g) => {
  assert(typeof g.term === 'string' && g.term.length > 1, '[glossary] terim adı eksik');
  const key = g.term.toLocaleLowerCase('tr-TR');
  assert(!terms.has(key), `[glossary] tekrar eden terim: ${g.term}`);
  terms.add(key);
  ['en', 'def', 'cat', 'ch'].forEach((k) => assert(typeof g[k] === 'string' && g[k].length > 0, `[glossary:${g.term}] ${k} eksik`));
  assert(glossaryCategories.includes(g.cat), `[glossary:${g.term}] bilinmeyen kategori: ${g.cat}`);
  assert(chapterIds.has(g.ch), `[glossary:${g.term}] bilinmeyen bölüm: ${g.ch}`);
  assert(g.def.length > 25, `[glossary:${g.term}] tanım çok kısa`);
});

// ---------------------------------------------------------------- komutlar
assert(commands.length >= 45, `[commands] en az 45 komut bekleniyordu, ${commands.length} bulundu`);
const cmdKeys = new Set();
commands.forEach((c) => {
  const key = `${c.platform}|${c.cmd}`;
  assert(!cmdKeys.has(key), `[commands] tekrar eden komut: ${key}`);
  cmdKeys.add(key);
  assert(commandPlatforms.includes(c.platform), `[commands:${c.cmd}] bilinmeyen platform: ${c.platform}`);
  assert(commandCategories.includes(c.cat), `[commands:${c.cmd}] bilinmeyen kategori: ${c.cat}`);
  assert(['cmd', 'title', 'desc', 'example', 'tip'].every((k) => typeof c[k] === 'string' && c[k].length > 2), `[commands:${c.cmd}] alan eksik`);
});

// ---------------------------------------------------------------- kaynaklar
assert(sources.length >= 30, `[sources] en az 30 kaynak bekleniyordu, ${sources.length} bulundu`);
sources.forEach((s) => {
  assert(sourceGroups.includes(s.group), `[sources] bilinmeyen grup: ${s.group}`);
  assert(/^https:\/\//.test(s.url), `[sources:${s.title}] https URL değil`);
  assert(s.title.length > 5 && s.org.length > 1 && s.note.length > 8, `[sources:${s.title}] alanlar eksik`);
});

// ---------------------------------------------------------------- rapor
const words = totalWords;
console.log('İçerik doğrulama raporu');
console.log('─'.repeat(56));
console.log(`Bölümler        : ${chapters.length}`);
console.log(`Bölüm içeriği   : ${totalSections} alt bölüm · ~${words.toLocaleString('tr-TR')} kelime`);
console.log(`Bölüm quizleri  : ${chapters.reduce((n, c) => n + c.quiz.length, 0)} soru`);
console.log(`Ek soru havuzu  : ${examExtra.length} soru → toplam ${pool.length} soru`);
console.log(`Final sınavı    : 40 soru seçimi (${groupSizes.join(', ')})`);
console.log(`Laboratuvarlar  : ${labs.length}`);
console.log(`Sözlük          : ${glossary.length} terim`);
console.log(`Komut föyü      : ${commands.length} komut`);
console.log(`Kaynakça        : ${sources.length} kaynak`);
if (warnings.length) {
  console.log('\nUyarılar:');
  warnings.forEach((w) => console.log('  ! ' + w));
}
if (errors.length) {
  console.error(`\n${errors.length} HATA:`);
  errors.forEach((e) => console.error('  ✗ ' + e));
  process.exit(1);
}
console.log('\n✓ Tüm içerik kontrolleri geçti.');
