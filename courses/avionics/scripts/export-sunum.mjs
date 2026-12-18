// Telden Göreve — anlatı metni + mini test dökümü (docs/SUNUM_METNI.md)
// Çalıştırma: node scripts/export-sunum.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters } from '../src/data/chapters.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'public', 'audio', 'manifest.json'), 'utf8'));
const scenes = manifest.scenes || manifest;
const L = [];
const fmt = (sec) => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, '0')}`;
const sceneKey = (ch, i) => `ch${String(ch).padStart(2, '0')}-s${i + 1}`;

let totalDur = 0, totalScenes = 0, totalQuiz = 0;
for (const c of chapters) for (const [i] of c.scenes.entries()) totalDur += scenes[sceneKey(c.id, i)]?.duration || 0;
for (const c of chapters) { totalScenes += c.scenes.length; totalQuiz += c.quiz.length; }

L.push('# Telden Göreve — Tam Anlatı Metni ve Mini Testler');
L.push('');
L.push(`> Aviyonik, savunma ve uzay için kablaj, konnektör ve harness mühendisliği · **${chapters.length} bölüm · ${totalScenes} sahne · ${totalQuiz} test sorusu · ${fmt(totalDur)} anlatım**`);
L.push('>');
L.push('> Bu dosya `src/data/chapters/*.js` ve `public/audio/manifest.json` kaynaklarından `node scripts/export-sunum.mjs` ile üretilir. Seslendirme metniyle birebir aynıdır; anahtar sözcüklerin okunuş düzeltmeleri `scripts/generate_audio.py` içindedir.');
L.push('');
L.push('## İçindekiler');
L.push('');
for (const c of chapters) {
  let dur = 0;
  c.scenes.forEach((_, i) => { dur += scenes[sceneKey(c.id, i)]?.duration || 0; });
  L.push(`- [Bölüm ${String(c.id).padStart(2, '0')} — ${c.title}](#bölüm-${String(c.id).padStart(2, '0')}--${c.title.toLowerCase().replace(/[^a-z0-9çğıöşü]+/gi, '-').replace(/^-+|-+$/g, '')}) · ${c.scenes.length} sahne · ${fmt(dur)}`);
}
L.push('');
L.push('---');
L.push('');
for (const c of chapters) {
  const num = String(c.id).padStart(2, '0');
  L.push(`## Bölüm ${num} — ${c.title}`);
  L.push('');
  c.scenes.forEach((s, i) => {
    const key = sceneKey(c.id, i);
    const o = scenes[key];
    L.push(`### Sahne ${i + 1} · ${s.title}  \`${fmt(o?.duration || 0)}\``);
    L.push('');
    L.push(s.narration.trim());
    L.push('');
  });
  L.push(`### Mini Test — Bölüm ${num}`);
  L.push('');
  c.quiz.forEach((q, qi) => {
    L.push(`**S${qi + 1}. ${q.q}**`);
    L.push('');
    q.options.forEach((o, oi) => L.push(`- ${oi === q.answer ? '**[Doğru] ' : ''}${String.fromCharCode(65 + oi)}) ${o}${oi === q.answer ? '**' : ''}`));
    L.push('');
    L.push(`> **Açıklama:** ${q.explain}`);
    L.push('');
  });
  L.push('---');
  L.push('');
}
L.push(`_Toplam: ${chapters.length} bölüm, ${totalScenes} sahne, ${totalQuiz} soru, ${fmt(totalDur)} anlatım._`);
L.push('');
fs.writeFileSync(path.join(root, 'docs', 'SUNUM_METNI.md'), L.join('\n'), 'utf8');
console.log(`docs/SUNUM_METNI.md yazıldı (${totalScenes} sahne, ${totalQuiz} soru, ${fmt(totalDur)}).`);
