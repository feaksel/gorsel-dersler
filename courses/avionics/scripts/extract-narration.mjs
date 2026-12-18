// Bölüm verileri -> script/narration.json (TTS üretimi için düz metin listesi)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const out = [];
for (let i = 0; i <= 12; i++) {
  const file = path.join(root, 'src', 'data', 'chapters', `ch${String(i).padStart(2, '0')}.js`);
  const mod = await import(pathToFileURL(file).href);
  const ch = mod.default;
  for (const sc of ch.scenes) {
    out.push({ id: sc.id, chapter: ch.id, title: sc.title, text: sc.narration.replace(/\s+/g, ' ').trim() });
  }
  const w = ch.scenes.reduce((a, s) => a + s.narration.split(/\s+/).length, 0);
  console.log(`  ch${String(ch.id).padStart(2, '0')} ${ch.title}: ${ch.scenes.length} sahne, ${w} kelime (~${Math.round(w / 134)} dk)`);
}
fs.mkdirSync(path.join(root, 'script'), { recursive: true });
fs.writeFileSync(path.join(root, 'script', 'narration.json'), JSON.stringify(out, null, 2), 'utf8');
const totalWords = out.reduce((a, s) => a + s.text.split(/\s+/).length, 0);
console.log(`[extract] ${out.length} sahne, ${totalWords} kelime -> script/narration.json`);
console.log(`Tahmini toplam: ~${Math.round(totalWords / 2.15 / 60)} dakika`);
