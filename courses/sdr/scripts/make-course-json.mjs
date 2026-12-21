// course.json ve kapak istatistiklerini bölüm verisi + ses manifestinden üretir.
// Kullanım: node scripts/make-course-json.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { labList } from '../src/data/labs.js';
import { timeline } from '../src/data/timeline.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const manifestPath = path.join(root, 'public', 'audio', 'manifest.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : { scenes: {} };
const estimate = (text) => {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(12, Math.round((words / 2.05 + 2.2) * 10) / 10);
};
const sceneDur = (sc) => (manifest.scenes[sc.id] && manifest.scenes[sc.id].duration > 1 ? manifest.scenes[sc.id].duration : estimate(sc.narration));
const fmtTime = (sec) => {
  const s = Math.round(sec);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
const totalScenes = chapters.reduce((a, c) => a + c.scenes.length, 0);
const totalAudio = chapters.reduce((a, c) => a + c.scenes.reduce((x, sc) => x + sceneDur(sc), 0), 0);
const totalSec = Math.round(totalAudio);
const minLabel = `≈ ${Math.round(totalAudio / 60)} dk`;
const photoCount = fs.readdirSync(path.join(root, 'public', 'img', 'history')).filter((f) => f.endsWith('.webp')).length;

const cardStats = [
  { v: String(chapters.length), l: 'bölüm' },
  { v: String(totalScenes), l: 'sahne' },
  { v: fmtTime(totalAudio), l: 'sesli anlatım' },
  { v: String(labList.length), l: 'lab' },
];
const modalStats = [
  { v: String(chapters.length), l: 'bölüm' },
  { v: String(totalScenes), l: 'sahne' },
  { v: fmtTime(totalAudio), l: 'sesli anlatım' },
  { v: String(labList.length), l: 'lab' },
  { v: String(chapters.reduce((a, c) => a + c.quiz.length, 0)), l: 'soru' },
  { v: String(glossary.length), l: 'terim' },
];

const course = {
  order: 16,
  title1: 'SIFIRDAN',
  title2: "SDR'A",
  name: "Sıfırdan SDR'a",
  short: "SDR'a",
  fullTitle: "Sıfırdan SDR'a — Antenden Demodülasyona",
  category: 'Yazılım Tanımlı Radyo',
  track: 'haberlesme',
  kicker: 'ANTENDEN DEMODÜLASYONA · YAZILIMLA TANIMLI RADYO',
  desc: "Radyoyu kodla: IQ örneklemeden dijital aşağı çevirmeye, AM/FM'den PSK/QAM/OFDM'e, senkronizasyondan ADS-B ve NOAA APT gibi gerçek sinyallere. Yazılım tanımlı radyonun tüm zincirini spektrum ve waterfall üzerinde canlı izleyerek kur.",
  blurb: 'Radyoyu kodla: IQ örnekleme, DDC, AM/FM’den QAM/OFDM’e, senkronizasyon, ADS-B ve spektrum izleme.',
  badge: 'SESLİ SUNUM',
  audio: true,
  icon: 'radio',
  accent: '#4cc9f0',
  accent2: '#b48cff',
  grad: ['#a5e9fb', '#27b6e3'],
  coverSource: 'hub/cover.webp',
  coverAlt: "Sıfırdan SDR'a kapak görseli: canlı FFT spektrumu, waterfall ve SDR alım zinciri",
  features: ['Sesli anlatım', 'Karaoke altyazı', '6 lab', 'KaTeX derinleşme'],
  cardStats,
  modalStats,
  learn: [
    'IQ temsili, karma sinyaller ve dijital aşağı çevirme zincirini kurmak',
    'Örnekleme, desimasyon ve spektrum/waterfall okumayı uygulamak',
    "AM/FM'den PSK/QAM/OFDM'e demodülasyon ve takımyıldız analizi yapmak",
    'AGC, CFO, zamanlama ve Costas döngüsüyle alıcı senkronizasyonunu çözmek',
    'ADS-B, NOAA APT gibi gerçek sinyalleri çözmek; spektrum izleme ve yön bulma temellerini atmak',
  ],
  labs: labList.map((l) => l.title),
  extras: [
    { k: 'Derinleşme', v: `13 bölüm · KaTeX'li notlar` },
    { k: 'Mini test', v: `${chapters.reduce((a, c) => a + c.quiz.length, 0)} açıklamalı soru` },
    { k: 'Sözlük', v: `${glossary.length} terimlik sözlük` },
    { k: 'Tarihçe', v: `${timeline.length} duraklı görselli zaman çizelgesi` },
    { k: 'Anlatım', v: `${fmtTime(totalAudio)} Türkçe nöral ses · kelime bazlı altyazı` },
    { k: 'Arşiv', v: `Wikimedia Commons'tan ${photoCount} gerçek fotoğraf` },
  ],
  chapters: chapters.map((c) => {
    const dur = c.scenes.reduce((x, sc) => x + sceneDur(sc), 0);
    const row = { n: c.number, t: c.title, meta: `${c.scenes.length} sahne · ${fmtTime(dur)}` };
    if (c.id === 2 || c.id === 10) row.sub = c.subtitle;
    if (c.lab) { const lab = labList.find((l) => l.id === c.lab); if (lab) row.lab = lab.title; }
    return row;
  }),
  keywords: 'sdr yazilim tanimli radyo iq ornekleme ddc demodulasyon qam ofdm ads-b noaa apt waterfall spektrum gnu radio hackrf rtl-sdr usrp',
  metrics: {
    chapters: chapters.length,
    scenes: totalScenes,
    audioSec: totalSec,
    labs: labList.length,
    questions: chapters.reduce((a, c) => a + c.quiz.length, 0),
    terms: glossary.length,
  },
};
// chapters meta satırlarında sub/lab yalnızca bazı bölümlerde olabilir; hepsi geçerli.
fs.writeFileSync(path.join(root, 'course.json'), JSON.stringify(course, null, 2) + '\n', 'utf8');
console.log(`[course.json] ${course.chapters.length} bölüm, ${totalScenes} sahne, ${fmtTime(totalAudio)} (${totalSec} sn), ${glossary.length} terim, ${photoCount} fotoğraf, cardStats: ${cardStats.map((x) => x.v).join(' / ')}`);
