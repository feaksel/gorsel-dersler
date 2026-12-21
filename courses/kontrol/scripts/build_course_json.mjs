// course.json'u bölüm verileri, sözlük, lab listesi ve ses manifestinden üretir.
// Kullanım: node scripts/build_course_json.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { labList } from '../src/data/labs.js';
import { timeline } from '../src/data/timeline.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const manifestPath = path.join(ROOT, 'public', 'audio', 'manifest.json');
let manifest = { scenes: {} };
try { manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')); } catch { /* yok */ }

const estimate = (text) => Math.max(12, Math.round(((text || '').trim().split(/\s+/).length / 2.05 + 2.2) * 10) / 10);
const fmtT = (sec) => {
  const s = Math.max(0, Math.round(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
const hasAllAudio = chapters.every((ch) => ch.scenes.every((sc) => manifest.scenes?.[sc.id]?.duration > 1));

let totalSec = 0;
const chapterRows = chapters.map((ch) => {
  const sec = ch.scenes.reduce((a, sc) => a + (manifest.scenes?.[sc.id]?.duration || estimate(sc.narration)), 0);
  totalSec += sec;
  const chapterLab = ch.lab ? labList.find((l) => l.id === ch.lab) : null;
  const row = {
    n: ch.number,
    t: ch.title,
    meta: `${ch.scenes.length} sahne · ${fmtT(sec)}`,
  };
  if (chapterLab) row.lab = chapterLab.title;
  return row;
});

const totalMinLabel = fmtT(totalSec);
const terms = glossary.length;
const photoCount = timeline.filter((t) => t.img).length;
const photosOnDisk = fs.readdirSync(path.join(ROOT, 'public', 'img', 'history')).filter((f) => f.endsWith('.webp')).length;

const course = {
  order: 9,
  title1: 'SIFIRDAN',
  title2: 'KONTROLE',
  name: 'Sıfırdan Kontrole',
  short: 'Kontrole',
  fullTitle: "Sıfırdan Kontrole — Kök Yer Eğrisinden PID'e",
  category: 'Kontrol Sistemleri',
  track: 'temel',
  kicker: "KÖK YER EĞRİSİNDEN PID'E · KONTROL SİSTEMLERİ",
  desc: 'Bir termostatın aç-kapa mantığından gimbal stabilize ve otonom uçuşa: sistem modelleme, Laplace, kök yer eğrisi, Bode/Nyquist, PID ayarı, durum uzayı ve gözlemciler. Kararlılığı canlı grafiklerle görerek tasarla.',
  blurb: "Kök yer eğrisinden PID'e, durum uzayından Kalman'a: sistemleri modelle, kararlılığı gör, kontrolü tasarla.",
  badge: 'SESLİ SUNUM',
  audio: true,
  icon: 'sliders',
  accent: '#b48cff',
  accent2: '#5ad7e8',
  grad: ['#d8c4ff', '#9670f0'],
  coverSource: 'hub/cover.webp',
  coverAlt: "Sıfırdan Kontrole kapak görseli: s-düzleminde kök yer eğrisi dalları, kutuplar, ±jω geçişi ve altta canlı basamak cevabı eğrisi",
  features: ['Sesli anlatım', 'Karaoke altyazı', '6 lab', 'KaTeX derinleşme'],
  cardStats: [
    { v: String(TOTAL_CHAPTERS), l: 'bölüm' },
    { v: String(TOTAL_SCENES), l: 'sahne' },
    { v: totalMinLabel, l: 'sesli anlatım' },
    { v: String(labList.length), l: 'lab' },
  ],
  modalStats: [
    { v: String(TOTAL_CHAPTERS), l: 'bölüm' },
    { v: String(TOTAL_SCENES), l: 'sahne' },
    { v: totalMinLabel, l: 'sesli anlatım' },
    { v: String(labList.length), l: 'lab' },
    { v: String(chapters.reduce((a, c) => a + c.quiz.length, 0)), l: 'soru' },
    { v: String(terms), l: 'terim' },
  ],
  learn: [
    'Fiziksel sistemleri transfer fonksiyonu ve durum uzayına modellemek',
    'Kararlılığı zaman cevabı, kök yer eğrisi, Bode ve Nyquist ile değerlendirmek',
    'PID ve ileri PID yapılarını (filtre, anti-windup, feed-forward, kaskad) tasarlamak',
    'Durum geri besleme, kutup atama, LQR ve gözlemci/Kalman kestirimi kurmak',
    'Gimbal, quadrotor ve güdüm gibi gerçek sistemlerde kontrol döngüsü ayarlamak',
  ],
  labs: labList.map((l) => l.title),
  extras: [
    { k: 'Derinleşme', v: "13 bölüm · KaTeX'li notlar" },
    { k: 'Mini test', v: '26 açıklamalı soru' },
    { k: 'Sözlük', v: `${terms} terimlik sözlük` },
    { k: 'Tarihçe', v: `${timeline.length} duraklı görselli zaman çizelgesi` },
    { k: 'Anlatım', v: `~${Math.round(totalSec / 60)} dk Türkçe nöral ses · kelime bazlı altyazı` },
    { k: 'Arşiv', v: `Wikimedia Commons'tan ${photosOnDisk} gerçek fotoğraf` },
  ],
  chapters: chapterRows,
  keywords: 'kontrol kontrol sistemleri pid kok yer egrisi bode nyquist kararlilik durum uzayi gozlemci kalman gimbal quadrotor otopilot',
  metrics: {
    chapters: TOTAL_CHAPTERS,
    scenes: TOTAL_SCENES,
    audioSec: Math.round(totalSec),
    labs: labList.length,
    questions: chapters.reduce((a, c) => a + c.quiz.length, 0),
    terms,
  },
};

fs.writeFileSync(path.join(ROOT, 'course.json'), JSON.stringify(course, null, 2) + '\n', 'utf8');
console.log(`[course.json] yazıldı · ${TOTAL_CHAPTERS} bölüm · ${TOTAL_SCENES} sahne · ${fmtT(totalSec)} (${Math.round(totalSec)} sn) · audio ${hasAllAudio ? 'TAM' : 'KISMİ (tahmin)'} · ${terms} terim · ${photosOnDisk} foto (tarihçede ${photoCount})`);
