// docs/SUNUM_METNI.md üretir: tüm sahnelerin anlatım metinleri + quizler (manifest süreleriyle).
// Kullanım: node scripts/export-sunum.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters } from '../src/data/chapters.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const manifestPath = path.join(root, 'public', 'audio', 'manifest.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : { scenes: {} };
const fmtTime = (sec) => { const s = Math.round(sec); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };

let md = '# Sıfırdan SDR\'a — Sunum Metni\n\n';
md += '> Bu dosya `src/data/chapters/*.js` içeriğinden otomatik üretilir (`node scripts/export-sunum.mjs`). Seslendirme metinleri ve mini test sorularının tamamını içerir.\n\n';
let totalSec = 0;
for (const ch of chapters) {
  const dur = ch.scenes.reduce((a, sc) => a + (manifest.scenes[sc.id]?.duration || 0), 0);
  totalSec += dur;
  md += `## Bölüm ${ch.number} — ${ch.title}\n\n`;
  md += `*${ch.subtitle}*\n\n`;
  ch.scenes.forEach((sc, i) => {
    const d = manifest.scenes[sc.id]?.duration;
    md += `### ${ch.number} · Sahne ${i + 1} — ${sc.title}${d ? ` (${fmtTime(d)})` : ''}\n\n`;
    md += `**Anlatım (${sc.narration.trim().split(/\s+/).length} kelime):** ${sc.narration.trim()}\n\n`;
  });
  md += `### Mini Test — Bölüm ${ch.number}\n\n`;
  ch.quiz.forEach((q, qi) => {
    md += `**S${qi + 1}. ${q.q}**\n\n`;
    q.options.forEach((o, oi) => { md += `- ${String.fromCharCode(65 + oi)}) ${o}${oi === q.answer ? ' **(doğru)**' : ''}\n`; });
    md += `\n*Çözüm:* ${q.explain}\n\n`;
  });
}
md += `---\n\nToplam seslendirme süresi: ${fmtTime(totalSec)} (${totalSec.toFixed(0)} sn) · 57 sahne · 26 soru.\n`;
fs.writeFileSync(path.join(root, 'docs', 'SUNUM_METNI.md'), md, 'utf8');
console.log(`[sunum] docs/SUNUM_METNI.md yazıldı: ${md.length} karakter, toplam süre ${fmtTime(totalSec)}`);
