// chapters.js → script/narration.json (TTS üretimi için düz metin listesi)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
// Deep içeriklerden bağımsız çalışmak için doğrudan bölüm dosyalarını oku
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const rawDir = path.join(root, 'src', 'data', 'chapters');
const files = fs.readdirSync(rawDir).filter((f) => /^ch\d+\.js$/.test(f)).sort();
const out = [];
const chapterStats = [];
for (const f of files) {
  const mod = await import(new URL(`../src/data/chapters/${f}`, import.meta.url).href);
  const ch = mod.default;
  let words = 0;
  for (const sc of ch.scenes) {
    const text = sc.narration.replace(/\s+/g, ' ').trim();
    out.push({ id: sc.id, chapter: ch.id, title: sc.title, text });
    words += text.split(/\s+/).length;
  }
  chapterStats.push({ ch, words });
}
fs.mkdirSync(path.join(root, 'script'), { recursive: true });
fs.writeFileSync(path.join(root, 'script', 'narration.json'), JSON.stringify(out, null, 2), 'utf8');
const totalWords = out.reduce((a, s) => a + s.text.split(/\s+/).length, 0);
console.log(`[extract] ${out.length} sahne, ${totalWords} kelime → script/narration.json`);
for (const { ch, words } of chapterStats) {
  console.log(`  ch${String(ch.id).padStart(2, '0')} ${ch.title}: ${ch.scenes.length} sahne, ${words} kelime (~${Math.round(words / 2.06)} sn)`);
}
console.log(`Tahmini toplam: ~${Math.round(totalWords / 2.06 / 60)} dakika (${totalWords} kelime)`);
