// ===========================================================================
// TELDEN GÖREVE — Uygulama denetleyicisi
// Kapak, oynatıcı, zaman çizelgesi, altyazı, çekmeceler, test, sözlük, saha rehberi, tarihçe
// ===========================================================================
import '@fontsource-variable/space-grotesk/index.css';
import '@fontsource-variable/manrope/index.css';
import '@fontsource-variable/jetbrains-mono/index.css';
import 'katex/dist/katex.min.css';
import './styles.css';
import renderMathInElement from 'katex/contrib/auto-render';

import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from './data/chapters.js';
import { glossarySorted } from './data/glossary.js';
import { timeline } from './data/timeline.js';
import { checklists, standards } from './data/fieldguide.js';
import { labList, labById } from './data/labs.js';
import { createEnv, renderFrame, estimateDuration } from './engine/stage.js';
import { preloadHistoryImages, onImageLoad } from './engine/draw.js';
import { drawCover } from './engine/cover.js';
import { buildCaptions } from './engine/captions.js';
import { hydrateIcons, icon } from './ui/icons.js';
import { createLabController } from './labs/index.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pad2 = (n) => String(n).padStart(2, '0');
const assetUrl = (p) => `${import.meta.env.BASE_URL || '/'}${String(p || '').replace(/^\//, '')}`;
const formatTime = (sec) => {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`;
};
const escapeHtml = (str) => String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const STORAGE_KEY = 'telden-goreve-v1';
const SPEEDS = [0.75, 1, 1.25, 1.5, 1.75];
const RENDER_SCALE = 1.5;

// ---------------------------------------------------------------------------
// DOM referansları
// ---------------------------------------------------------------------------
const els = {
  app: $('#app'), cover: $('#cover'), coverCanvas: $('#cover-canvas'), cinema: $('#cinema'),
  metaChapters: $('#meta-chapters'), metaScenes: $('#meta-scenes'), metaDuration: $('#meta-duration'),
  coverResume: $('#cover-resume'), coverResumeText: $('#cover-resume-text'),
  btnStart: $('#btn-start'), btnBrowse: $('#btn-browse'),
  topbar: $('.topbar'), btnChapters: $('#btn-chapters'), btnLab: $('#btn-lab'), btnEncy: $('#btn-ency'), brandHome: $('#brand-home'),
  stageWrap: $('.stage-wrap'), stageFrame: $('#stage-frame'), stageCanvas: $('#stage-canvas'),
  captions: $('#captions'), announce: $('#chapter-announce'), annNo: $('#ann-no'), annKicker: $('#ann-kicker'), annTitle: $('#ann-title'), annSub: $('#ann-sub'),
  endCard: $('#end-card'), toast: $('#stage-toast'),
  timeline: $('#timeline'), tlTrack: $('#tl-track'), tlTip: $('#tl-tip'),
  btnPrev: $('#btn-prev'), btnPlay: $('#btn-play'), playIcon: $('#play-icon'), btnNext: $('#btn-next'),
  nowScene: $('#now-scene'), nowTitle: $('#now-title'), timeLabel: $('#time-label'),
  btnSpeed: $('#btn-speed'), btnCc: $('#btn-cc'), btnMute: $('#btn-mute'), muteIcon: $('#mute-icon'), btnDeep: $('#btn-deep'), btnFull: $('#btn-full'),
  scrim: $('#scrim'), sidebar: $('#sidebar'), sidebarSummary: $('#sidebar-summary'), sidebarList: $('#sidebar-list'), btnResetProgress: $('#btn-reset-progress'),
  encyclopedia: $('#encyclopedia'), encyKicker: $('#ency-kicker'), encyTitle: $('#ency-title'), encyBody: $('#ency-body'), encyTabs: $$('.ency-tab'),
  labOverlay: $('#lab-overlay'), labNav: $('#lab-nav'), labMain: $('#lab-main'), labTopTitle: $('#lab-top-title'), labOpenChapter: $('#lab-open-chapter'),
  labClose: $('#lab-close'), srStatus: $('#sr-status'), labBrand: $('.lab-brand'),
};

// ---------------------------------------------------------------------------
// Tercihler / ilerleme
// ---------------------------------------------------------------------------
function loadPrefs() {
  const base = { resume: null, completed: {}, quiz: {}, fieldChecks: {}, speed: 1, cc: true, muted: false, lastLab: null };
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (raw && typeof raw === 'object') return { ...base, ...raw, completed: raw.completed || {}, quiz: raw.quiz || {}, fieldChecks: raw.fieldChecks || {} };
  } catch { /* yoksay */ }
  return base;
}
const prefs = loadPrefs();
if (!SPEEDS.includes(Number(prefs.speed))) prefs.speed = 1;
prefs.quiz = prefs.quiz || {};
Object.keys(prefs.quiz).forEach((k) => { if (!Array.isArray(prefs.quiz[k])) prefs.quiz[k] = []; });

function savePrefs() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); } catch { /* kota vs. */ }
}

// ---------------------------------------------------------------------------
// Durum
// ---------------------------------------------------------------------------
const state = {
  coverOpen: true,
  chapterIndex: 0, sceneIndex: 0, time: 0, duration: 30, clock: 0,
  playing: false, ended: false, sceneEnding: false, timerMode: false,
  speed: Number(prefs.speed) || 1, cc: prefs.cc !== false, muted: !!prefs.muted,
  drawer: null, encyTab: 'deep', glossQuery: '', glossCh: 'all', fieldOpen: 'design',
  words: null, captions: null, segments: [],
  pendingSeek: null, audioReady: false, loadToken: 0, prefetch: null,
  ignoreAudio: false, lastTick: 0, dirty: true, forceRender: true, needResumePulse: false,
  dragWasPlaying: false, dragging: false, dragRaf: 0, dragTarget: null,
  playAttempt: 0,
  announceTimer: null, advanceTimer: null, toastTimer: null,
  lastLabId: prefs.lastLab || null,
  quizScroll: 0,
};

let manifest = { scenes: {} };
const durations = {}; // chapterId → [sn, ...]
let wordsByScene = {};
let totalNarrationSeconds = 0;

const audio = new Audio();
audio.preload = 'auto';
audio.id = 'narration-audio';
document.body.appendChild(audio);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function computeDurations() {
  totalNarrationSeconds = 0;
  for (const ch of chapters) {
    durations[ch.id] = ch.scenes.map((sc) => {
      const entry = manifest.scenes[sc.id];
      const dur = entry && entry.duration > 1 ? entry.duration : estimateDuration(sc.narration);
      if (entry && Array.isArray(entry.words)) wordsByScene[sc.id] = entry.words;
      return Math.round(dur * 1000) / 1000;
    });
    totalNarrationSeconds += chapterDuration(ch.id);
  }
}
function sceneDuration(chId, sceneIndex) { return durations[chId]?.[sceneIndex] || 30; }
function chapterDuration(chId) { return (durations[chId] || []).reduce((a, b) => a + b, 0); }
function totalMinutesLabel() {
  const mins = Math.round(totalNarrationSeconds / 60);
  return `≈ ${mins} dk`;
}

// ---------------------------------------------------------------------------
// Tema, başlık, ses
// ---------------------------------------------------------------------------
function applyTheme(ch) {
  const root = document.documentElement.style;
  root.setProperty('--accent', ch.accent || '#f6b64e');
  root.setProperty('--accent2', ch.accent2 || '#5ad7e8');
}

function showToast(msg, ms = 2800) {
  if (!els.toast) return;
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => els.toast.classList.remove('show'), ms);
}

function updateCoverMeta() {
  els.metaChapters.textContent = String(TOTAL_CHAPTERS);
  els.metaScenes.textContent = String(TOTAL_SCENES);
  els.metaDuration.textContent = totalMinutesLabel();
  const r = prefs.resume;
  const hasResume = !!(r && chapters[r.chapterIndex] && (r.chapterIndex > 0 || r.sceneIndex > 0 || (r.time || 0) > 5 || Object.keys(prefs.completed || {}).length));
  if (hasResume) {
    const ch = chapters[r.chapterIndex];
    const sc = ch.scenes[clamp(r.sceneIndex || 0, 0, ch.scenes.length - 1)];
    els.coverResume.hidden = false;
    els.coverResumeText.textContent = `Kaldığın yerden devam et: Bölüm ${ch.number} · ${sc.title}`;
  } else {
    els.coverResume.hidden = true;
  }
}

function buildTimeline() {
  const ch = chapters[state.chapterIndex];
  els.tlTrack.innerHTML = ch.scenes.map((sc, i) => `<div class="tl-seg" data-scene="${i}" style="--w:${sceneDuration(ch.id, i)}"><div class="tl-seg-fill"></div></div>`).join('');
  state.segments = $$('.tl-seg', els.tlTrack);
  if (!els.tlHead) {
    els.tlHead = document.createElement('div');
    els.tlHead.className = 'tl-head';
    els.tlHead.id = 'tl-head';
    els.timeline.appendChild(els.tlHead);
  }
}
function updateTimelineActive() {
  state.segments.forEach((seg, i) => seg.classList.toggle('active', i === state.sceneIndex));
}
function updateTimelineFill() {
  const segs = state.segments;
  if (!segs.length) return;
  const frac = state.ended ? 1 : clamp(state.time / Math.max(0.001, state.duration), 0, 1);
  for (let i = 0; i < segs.length; i++) {
    const f = segs[i].firstElementChild;
    const w = i < state.sceneIndex ? 100 : i === state.sceneIndex ? frac * 100 : 0;
    if (f) f.style.width = `${w.toFixed(2)}%`;
  }
  const cur = segs[state.sceneIndex];
  if (cur && els.tlHead) {
    els.tlHead.style.left = `${cur.offsetLeft + cur.offsetWidth * frac}px`;
  }
}

function updateNowPlaying() {
  const ch = chapters[state.chapterIndex];
  const sc = ch.scenes[state.sceneIndex];
  els.nowScene.textContent = `BÖLÜM ${ch.number} · SAHNE ${state.sceneIndex + 1} / ${ch.scenes.length}`;
  els.nowTitle.textContent = sc.title;
  const elapsedChapter = (durations[ch.id] || []).slice(0, state.sceneIndex).reduce((a, b) => a + b, 0) + state.time;
  els.timeLabel.textContent = `${formatTime(elapsedChapter)} / ${formatTime(chapterDuration(ch.id))}`;
  els.timeline.setAttribute('aria-valuenow', String(Math.round((elapsedChapter / Math.max(1, chapterDuration(ch.id))) * 100)));
}

function updatePlayUI() {
  els.playIcon.innerHTML = icon(state.playing ? 'pause' : 'play', 20);
  els.btnPlay.setAttribute('aria-label', state.playing ? 'Duraklat' : 'Oynat');
  els.btnPlay.title = state.playing ? 'Duraklat (Boşluk)' : 'Oynat (Boşluk)';
  els.btnPlay.classList.toggle('pulse', !state.playing && state.needResumePulse && !state.coverOpen);
}
function updateCcUI() {
  els.btnCc.classList.toggle('on', state.cc);
  els.btnCc.classList.toggle('off', !state.cc);
  els.captions.classList.toggle('off', !state.cc);
}
function updateMuteUI() {
  els.muteIcon.innerHTML = icon(state.muted ? 'volumeX' : 'volume', 17);
  els.btnMute.setAttribute('aria-label', state.muted ? 'Sesi aç' : 'Sesi kapat');
  els.btnMute.title = state.muted ? 'Sesi aç (M)' : 'Sesi kapat (M)';
  els.btnMute.classList.toggle('off', state.muted);
}
function updateSpeedUI() {
  els.btnSpeed.textContent = `${state.speed}×`;
  audio.playbackRate = state.speed;
}
function updateFullscreenUI() {
  const ic = $('#btn-full [data-icon]');
  if (ic) ic.innerHTML = icon(document.fullscreenElement ? 'minimize' : 'expand', 17);
}

// ---------------------------------------------------------------------------
// Sahne yükleme ve oynatma
// ---------------------------------------------------------------------------
function markCompleted(sceneId) {
  if (!sceneId || prefs.completed[sceneId]) return;
  prefs.completed[sceneId] = true;
  savePrefs();
}
function persistResume() {
  if (state.coverOpen) return;
  prefs.resume = {
    chapterIndex: state.chapterIndex, sceneIndex: state.sceneIndex,
    time: Math.round((state.ended ? 0 : state.time) * 10) / 10,
  };
  savePrefs();
}

function hideEndCard() {
  els.endCard.classList.remove('show');
  els.endCard.setAttribute('aria-hidden', 'true');
}
function hideChapterAnnounce() {
  clearTimeout(state.announceTimer); state.announceTimer = null;
  els.announce.classList.remove('show');
  els.announce.setAttribute('aria-hidden', 'true');
}
function showChapterAnnounce(ch) {
  clearTimeout(state.announceTimer);
  els.annNo.textContent = ch.number;
  els.annKicker.textContent = `BÖLÜM ${ch.number} · ${ch.label || 'BÖLÜM'}`;
  els.annTitle.textContent = ch.title;
  els.annSub.textContent = ch.subtitle || '';
  els.announce.classList.add('show');
  els.announce.setAttribute('aria-hidden', 'false');
  state.announceTimer = setTimeout(() => {
    els.announce.classList.remove('show');
    els.announce.setAttribute('aria-hidden', 'true');
  }, 2050);
}

function fallbackToTimer(message) {
  if (state.timerMode) return;
  state.timerMode = true;
  state.audioReady = true;
  state.pendingSeek = null;
  if (message) showToast(message, 3200);
}

function prefetchNext(chId, sceneIndex) {
  state.prefetch = null;
  const ch = chapters[chId];
  let nextCh = chId, nextSc = sceneIndex + 1;
  if (nextSc >= ch.scenes.length) { nextCh = chId + 1; nextSc = 0; }
  if (nextCh >= chapters.length) return;
  const entry = manifest.scenes[chapters[nextCh].scenes[nextSc].id];
  if (!entry) return;
  try {
    const a = new Audio();
    a.preload = 'auto';
    a.src = assetUrl(entry.file || `audio/${chapters[nextCh].scenes[nextSc].id}.mp3`);
    state.prefetch = a;
  } catch { /* önemsiz */ }
}

function loadScene(ci, si, opts = {}) {
  const { autoplay = false, seek = 0, announce = false } = opts;
  clearTimeout(state.advanceTimer); state.advanceTimer = null;
  const prevCh = state.chapterIndex, prevSc = state.sceneIndex;
  const prevChapter = chapters[prevCh];
  ci = clamp(Number(ci) || 0, 0, TOTAL_CHAPTERS - 1);
  const ch = chapters[ci];
  si = clamp(Number(si) || 0, 0, ch.scenes.length - 1);
  const chapterChanged = ci !== prevCh;
  const changed = chapterChanged || si !== prevSc;

  state.chapterIndex = ci; state.sceneIndex = si;
  state.ended = false; state.sceneEnding = false; state.playing = false;
  state.playAttempt++;
  state.duration = sceneDuration(ci, si);
  state.time = clamp(seek, 0, Math.max(0, state.duration - 0.04));
  state.pendingSeek = state.time > 0.02 ? state.time : null;
  state.needResumePulse = false;

  applyTheme(ch);
  hideEndCard();
  if (chapterChanged || !state.segments || state.segments.length !== ch.scenes.length) buildTimeline();
  updateTimelineActive();

  const sc = ch.scenes[si];
  const entry = manifest.scenes[sc.id];
  state.words = wordsByScene[sc.id] || null;
  state.timerMode = !entry;
  state.audioReady = !entry;

  // Ses yükle
  const token = ++state.loadToken;
  state.ignoreAudio = true;
  audio.pause();
  if (entry) {
    audio.src = assetUrl(entry.file || `audio/${sc.id}.mp3`);
    audio.load();
    audio.playbackRate = state.speed;
    audio.muted = state.muted;
    state.words = Array.isArray(entry.words) ? entry.words : state.words;
  } else {
    audio.removeAttribute('src');
  }
  state.ignoreAudio = false;

  // Altyazı
  state.captions = buildCaptions(els.captions, { narration: sc.narration, words: state.words, duration: state.duration });

  // Arayüz
  updateNowPlaying(); updatePlayUI(); updateCcUI(); updateMuteUI(); updateSpeedUI(); updateTimelineFill(); updateCaptions();
  if (chapterChanged && state.drawer === 'sidebar') renderSidebar();
  if (chapterChanged && state.drawer === 'ency' && !['glossary', 'timeline', 'field'].includes(state.encyTab)) renderEncyclopedia();
  if (announce) showChapterAnnounce(ch); else hideChapterAnnounce();

  prefetchNext(ci, si);
  persistResume();
  state.dirty = true; state.forceRender = true; state.dragWasPlaying = false;

  if (autoplay) {
    play();
  } else {
    if (!state.timerMode) { try { audio.pause(); } catch { /* */ } }
    updatePlayUI();
  }
  return { token };
}

function updateCaptions() {
  if (state.captions && state.cc) state.captions.update(state.time);
}

async function play() {
  if (state.coverOpen || state.drawer) return;
  if (state.ended) { togglePlay(); return; }
  if (state.playing) return;
  state.needResumePulse = false;
  if (state.timerMode) {
    const attempt0 = ++state.playAttempt;
    state.playing = true; state.lastTick = performance.now(); state.forceRender = true;
    updatePlayUI(); return;
  }
  const attempt = ++state.playAttempt;
  try {
    audio.playbackRate = state.speed;
    audio.muted = state.muted;
    if (state.pendingSeek != null && audio.readyState >= 1) {
      try { audio.currentTime = state.pendingSeek; } catch { /* */ }
      state.pendingSeek = null;
    }
    await audio.play();
    // Bu arada duraklatma, sahne değişimi ya da çekmece açıldıysa isteği iptal et
    if (attempt !== state.playAttempt || state.coverOpen || state.drawer || state.ended) {
      try { audio.pause(); } catch { /* */ }
      return;
    }
    state.playing = true; state.audioReady = true; state.forceRender = true;
    updatePlayUI();
  } catch (err) {
    if (attempt !== state.playAttempt || (err && (err.name === 'AbortError' || err.name === 'NotAllowedError'))) {
      if (err && err.name === 'NotAllowedError' && attempt === state.playAttempt) {
        state.playing = false; updatePlayUI(); showToast('Sesi başlatmak için oynat düğmesine basın');
      }
      return;
    }
    // Ses dosyası yok / çalınamıyor → sessiz zamanlayıcı ile devam et
    fallbackToTimer('Ses yüklenemedi — sessiz oynatıma geçildi');
    state.playing = true; state.lastTick = performance.now(); state.forceRender = true; updatePlayUI();
  }
}

function pause(opts = {}) {
  const { save = true, pulse = false } = opts;
  state.playAttempt++;
  if (state.timerMode) {
    // timer modunda süre zaten state.time içinde
  } else {
    try {
      if (audio.readyState > 0 && !state.ended) state.time = clamp(audio.currentTime || 0, 0, state.duration);
    } catch { /* */ }
    try { audio.pause(); } catch { /* */ }
  }
  state.playing = false;
  if (pulse) state.needResumePulse = true;
  updatePlayUI();
  state.dirty = true;
  if (save) { persistResume(); }
}

function togglePlay() {
  if (state.coverOpen) return;
  if (state.playing) { pause({ pulse: false }); return; }
  if (state.ended) {
    const isLast = state.chapterIndex >= TOTAL_CHAPTERS - 1;
    if (isLast) loadScene(state.chapterIndex, 0, { autoplay: true, announce: true });
    else loadScene(state.chapterIndex + 1, 0, { autoplay: true, announce: true });
    return;
  }
  play();
}

function seek(t, opts = {}) {
  const target = clamp(Number(t) || 0, 0, Math.max(0, state.duration - 0.02));
  if (state.ended) {
    state.ended = false; hideEndCard();
    if (state.playing) state.playing = false;
  }
  state.time = target;
  if (state.timerMode) {
    // doğrudan state.time
  } else if (audio.readyState >= 1) {
    try { audio.currentTime = target; state.pendingSeek = null; } catch { state.pendingSeek = target; }
  } else {
    state.pendingSeek = target;
  }
  state.dirty = true; state.forceRender = true;
  updateNowPlaying(); updateCaptions(); updateTimelineFill();
  if (!opts.noSave) persistResume();
}

function finishChapter() {
  clearTimeout(state.advanceTimer); state.advanceTimer = null;
  const ch = chapters[state.chapterIndex];
  const sc = ch.scenes[state.sceneIndex];
  markCompleted(sc.id);
  state.playing = false;
  state.ended = true;
  state.sceneEnding = false;
  state.time = state.duration;
  try { audio.pause(); } catch { /* */ }
  showEndCard();
  updatePlayUI(); updateNowPlaying(); updateCaptions(); updateTimelineFill();
  persistResume(); state.dirty = true; state.forceRender = true;
}

function handleSceneEnded() {
  if (state.sceneEnding) return;
  state.sceneEnding = true;
  const ch = chapters[state.chapterIndex];
  const sc = ch.scenes[state.sceneIndex];
  markCompleted(sc.id);
  state.playing = false;
  state.time = state.duration;
  if (state.sceneIndex < ch.scenes.length - 1) {
    updateTimelineFill();
    state.advanceTimer = setTimeout(() => {
      state.sceneEnding = false;
      loadScene(state.chapterIndex, state.sceneIndex + 1, { autoplay: true, announce: false });
    }, 220);
  } else {
    finishChapter();
  }
}

function prevScene() {
  if (state.coverOpen) return;
  if (state.ended) {
    state.ended = false; hideEndCard(); seek(0); return;
  }
  const wasPlaying = state.playing;
  if (state.sceneIndex > 0) {
    loadScene(state.chapterIndex, state.sceneIndex - 1, { autoplay: wasPlaying, announce: false });
  } else {
    seek(0);
    if (wasPlaying) play();
  }
}
function nextScene() {
  if (state.coverOpen) return;
  if (state.ended) {
    if (state.chapterIndex < TOTAL_CHAPTERS - 1) loadScene(state.chapterIndex + 1, 0, { autoplay: true, announce: true });
    else loadScene(0, 0, { autoplay: true, announce: true });
    return;
  }
  const ch = chapters[state.chapterIndex];
  if (state.sceneIndex < ch.scenes.length - 1) {
    const wasPlaying = state.playing;
    const t = state.time;
    if (t >= state.duration - 0.15 && wasPlaying) markCompleted(ch.scenes[state.sceneIndex].id);
    loadScene(state.chapterIndex, state.sceneIndex + 1, { autoplay: wasPlaying, announce: false });
  } else {
    // Son sahnedeyken ileri: bölümü tamamla
    if (state.playing || state.time >= state.duration - 0.2) markCompleted(ch.scenes[state.sceneIndex].id);
    state.time = state.duration;
    finishChapter();
  }
}

function goToChapter(ci, opts = {}) {
  const { autoplay = true, seekTo = 0, announce = true } = opts;
  if (state.coverOpen) return;
  closeDrawer();
  loadScene(ci, 0, { autoplay, seek: seekTo, announce });
}

// ---------------------------------------------------------------------------
// Zaman çizelgesi etkileşimi
// ---------------------------------------------------------------------------
let timelineHoverBound = false;
function bindTimeline() {
  if (timelineHoverBound) return;
  timelineHoverBound = true;
  const ch = () => chapters[state.chapterIndex];

  const sceneAtX = (clientX) => {
    const segs = state.segments;
    if (!segs.length) return { scene: 0, frac: 0 };
    const curCh = ch();
    for (let i = 0; i < segs.length; i++) {
      const r = segs[i].getBoundingClientRect();
      if (clientX <= r.right + 2 || i === segs.length - 1) {
        const frac = clamp((clientX - r.left) / Math.max(1, r.width), 0, 1);
        return { scene: i, frac, time: sceneDuration(curCh.id, i) * frac, rect: r };
      }
    }
    return { scene: segs.length - 1, frac: 1, time: 0 };
  };
  const updateTip = (clientX, target) => {
    const curCh = ch();
    const ti = target.scene;
    const tt = target.time != null ? target.time : sceneDuration(curCh.id, ti) * target.frac;
    els.tlTip.innerHTML = `<b>${pad2(ti + 1)}</b>${escapeHtml(curCh.scenes[ti].title)} · ${formatTime(tt)}`;
    const tlRect = els.timeline.getBoundingClientRect();
    const x = clamp(clientX - tlRect.left, 100, tlRect.width - 100);
    els.tlTip.style.left = `${x}px`;
  };
  const applyTarget = (target, autoplayAfter = false) => {
    const curCh = ch();
    const dur = sceneDuration(curCh.id, target.scene);
    const t = target.time != null ? target.time : clamp(target.frac * dur, 0, Math.max(0, dur - 0.02));
    if (target.scene !== state.sceneIndex) {
      loadScene(state.chapterIndex, target.scene, { autoplay: false, seek: t, announce: false });
    } else {
      if (state.ended) { state.ended = false; hideEndCard(); }
      seek(t, { noSave: true });
    }
    if (autoplayAfter) play();
  };

  els.timeline.addEventListener('pointerdown', (e) => {
    if (state.coverOpen) return;
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    state.dragWasPlaying = state.playing && !state.ended;
    if (state.playing) pause({ save: false, pulse: false });
    state.dragging = true;
    els.timeline.classList.add('dragging');
    try { els.timeline.setPointerCapture(e.pointerId); } catch { /* */ }
    const target = sceneAtX(e.clientX);
    state.dragTarget = target;
    updateTip(e.clientX, target);
    applyTarget(target);
    // Sürükleme sırasında tekrar tekrar yükleme yapmamak için RAF kullan
    if (!state.dragRaf) {
      const step = () => {
        state.dragRaf = 0;
        if (!state.dragging || !state.dragTarget) return;
        applyTarget(state.dragTarget);
        state.dragRaf = requestAnimationFrame(step);
      };
      state.dragRaf = requestAnimationFrame(step);
    }
  });
  els.timeline.addEventListener('pointermove', (e) => {
    if (state.coverOpen) return;
    const target = sceneAtX(e.clientX);
    updateTip(e.clientX, target);
    if (state.dragging) state.dragTarget = target;
  });
  const endDrag = (e) => {
    if (!state.dragging) return;
    state.dragging = false;
    els.timeline.classList.remove('dragging');
    if (state.dragRaf) { cancelAnimationFrame(state.dragRaf); state.dragRaf = 0; }
    if (state.dragTarget) applyTarget(state.dragTarget);
    state.dragTarget = null;
    try { els.timeline.releasePointerCapture(e.pointerId); } catch { /* */ }
    persistResume();
    if (state.dragWasPlaying) { state.dragWasPlaying = false; play(); }
  };
  els.timeline.addEventListener('pointerup', endDrag);
  els.timeline.addEventListener('pointercancel', endDrag);
  els.timeline.addEventListener('pointerleave', () => { if (!state.dragging) els.tlTip.style.opacity = ''; });
  els.timeline.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault(); e.stopPropagation();
      const delta = e.key === 'ArrowLeft' ? -2 : 2;
      const curCh = ch();
      const targetScene = state.sceneIndex;
      if (delta > 0 && state.sceneIndex < curCh.scenes.length - 1 && state.time >= state.duration - 0.5) {
        loadScene(state.chapterIndex, state.sceneIndex + 1, { autoplay: false, announce: false });
      } else if (delta < 0 && state.time <= 0.5 && state.sceneIndex > 0) {
        const prev = state.sceneIndex - 1;
        loadScene(state.chapterIndex, prev, { autoplay: false, seek: sceneDuration(curCh.id, prev) - 1, announce: false });
      } else {
        seek(state.time + delta);
      }
    }
  });
}

// ---------------------------------------------------------------------------
// Kapak
// ---------------------------------------------------------------------------
function drawCoverFrame(now) {
  const t = (now - coverStart) / 1000;
  drawCover(els.coverCanvas, t, { accent: '#f6b64e', accent2: '#5ad7e8', reduced: reducedMotion });
}
let coverStart = performance.now();

function entryFromCover(ci, si, opts = {}) {
  state.coverOpen = false;
  state.needResumePulse = false;
  els.cover.classList.add('hidden');
  document.body.classList.remove('cover-open');
  els.app.dataset.cover = 'false';
  els.cinema.setAttribute('aria-hidden', 'false');
  loadScene(ci, si, opts);
}

function startJourney() {
  entryFromCover(0, 0, { autoplay: true, announce: true });
}
function browseChapters() {
  const r = prefs.resume;
  const has = !!(r && chapters[r.chapterIndex]);
  if (has) entryFromCover(r.chapterIndex, r.sceneIndex || 0, { autoplay: false, announce: false, seek: r.time || 0 });
  else entryFromCover(0, 0, { autoplay: false, announce: false });
  openDrawer('sidebar');
}
function resumeJourney() {
  const r = prefs.resume;
  if (!r || !chapters[r.chapterIndex]) { startJourney(); return; }
  entryFromCover(r.chapterIndex, r.sceneIndex || 0, { autoplay: true, announce: true, seek: r.time || 0 });
}

function showCover() {
  if (state.coverOpen) return;
  if (state.playing) pause({ save: false, pulse: false });
  persistResume();
  closeDrawer();
  if (labCtl && labCtl.isOpen()) labCtl.close();
  hideEndCard();
  state.ended = false; state.playing = false; state.needResumePulse = false;
  state.coverOpen = true;
  coverStart = performance.now();
  els.cover.classList.remove('hidden');
  document.body.classList.add('cover-open');
  els.app.dataset.cover = 'true';
  els.cinema.setAttribute('aria-hidden', 'true');
  updateCoverMeta(); updatePlayUI();
}

// ---------------------------------------------------------------------------
// Çekmeceler
// ---------------------------------------------------------------------------
let lastFocusBeforeDrawer = null;
function trapFocus(e, container) {
  if (e.code !== 'Tab' || !container) return;
  const items = [...container.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
    .filter((el) => el.offsetParent !== null || el === document.activeElement);
  if (!items.length) return;
  const first = items[0], last = items[items.length - 1];
  const active = document.activeElement;
  if (e.shiftKey) {
    if (active === first || !container.contains(active)) { e.preventDefault(); last.focus(); }
  } else if (active === last || !container.contains(active)) { e.preventDefault(); first.focus(); }
}
function openDrawer(name, tab) {
  if (state.coverOpen && name !== 'sidebar') return;
  if (name === 'ency' && state.coverOpen) return;
  if (!state.drawer && document.activeElement && document.activeElement !== document.body) lastFocusBeforeDrawer = document.activeElement;
  closeDrawer(true);
  if (state.playing) pause({ save: true, pulse: true });
  else state.needResumePulse = false;
  state.drawer = name;
  if (name === 'ency') {
    if (tab) state.encyTab = tab;
    els.encyclopedia.classList.add('open'); els.encyclopedia.setAttribute('aria-hidden', 'false');
    renderEncyclopedia();
  } else {
    els.sidebar.classList.add('open'); els.sidebar.setAttribute('aria-hidden', 'false');
    renderSidebar();
  }
  els.scrim.classList.add('open'); els.scrim.setAttribute('aria-hidden', 'false');
  updatePlayUI();
  const focusEl = name === 'sidebar' ? $('.drawer-close', els.sidebar) : $('.drawer-close', els.encyclopedia);
  setTimeout(() => { try { focusEl?.focus({ preventScroll: true }); } catch { /* */ } }, 60);
}
function closeDrawer(silent = false) {
  if (!state.drawer && !silent) { /* yine de sınıfları temizle */ }
  const had = state.drawer;
  state.drawer = null;
  els.sidebar.classList.remove('open'); els.sidebar.setAttribute('aria-hidden', 'true');
  els.encyclopedia.classList.remove('open'); els.encyclopedia.setAttribute('aria-hidden', 'true');
  els.scrim.classList.remove('open'); els.scrim.setAttribute('aria-hidden', 'true');
  if (had && !silent) { updatePlayUI(); }
  if (had && !silent) state.needResumePulse = !state.playing && !state.ended;
  if (had && !silent && lastFocusBeforeDrawer && lastFocusBeforeDrawer.isConnected) {
    try { lastFocusBeforeDrawer.focus({ preventScroll: true }); } catch { /* */ }
  }
  if (!silent) lastFocusBeforeDrawer = null;
  updatePlayUI();
}

function buildEndCardHtml(ch) {
  const idx = ch.id;
  const isLast = idx === chapters.length - 1;
  const next = isLast ? null : chapters[idx + 1];
  const qAnswers = prefs.quiz[ch.id] || [];
  const qDone = qAnswers.filter((a) => a !== undefined && a !== null && a >= 0).length;
  const quizLabel = qDone >= ch.quiz.length ? `Mini test: ${qAnswers.filter((a, i) => a === ch.quiz[i].answer).length}/${ch.quiz.length} doğru` : 'Mini test: 2 soru';
  const labForChapter = ch.lab ? labById[ch.lab] : null;
  const labName = labForChapter ? labForChapter.title : (next?.lab ? labById[next.lab]?.title : 'Laboratuvarlar');
  if (!isLast) {
    return `
      <div class="end-panel">
        <span class="end-kicker">BÖLÜM ${ch.number} TAMAMLANDI</span>
        <h3 class="end-title">Sıradaki durak: ${escapeHtml(next.title)}</h3>
        <p class="end-lead">${escapeHtml(next.subtitle || '')}</p>
        <div class="end-stats">
          <span class="end-stat"><strong>${formatTime(chapterDuration(ch.id))}</strong> anlatı</span>
          <span class="end-stat"><strong>${ch.scenes.length}</strong> sahne</span>
          <span class="end-stat"><strong>${escapeHtml(quizLabel)}</strong></span>
          <span class="end-stat">Laboratuvar: <strong>${escapeHtml(labName)}</strong></span>
        </div>
        <div class="end-actions">
          <button class="btn primary" data-end-action="next" title="Bölüm ${next.number}: ${escapeHtml(next.title)}">Sonraki Bölüm ${icon('arrowRight', 16)}</button>
          <button class="btn ghost" data-end-action="deep">${icon('bookOpen', 15)} Derinleşme</button>
          <button class="btn ghost" data-end-action="quiz">Mini Test</button>
          <button class="btn ghost" data-end-action="replay">${icon('rotate', 14)} Tekrar İzle</button>
        </div>
      </div>`;
  }
  return `
    <div class="end-panel">
      <span class="end-kicker">YOLCULUK TAMAMLANDI</span>
      <h3 class="end-title">Telden Göreve — görev tamamlandı</h3>
      <p class="end-lead">Tek bir telin fiziğinden 38999 konnektörlerin insert düzenine, krimpin kesitinden MIL-STD-1553’e, EWIS’ten piroteknik güvenlik ilkelerine uzanan zinciri tamamladınız. Şimdi laboratuvarlarla ve saha kontrol listeleriyle öğrendiklerinizi pratiğe taşıyın.</p>
      <div class="end-stats">
        <span class="end-stat"><strong>${TOTAL_CHAPTERS}</strong> bölüm</span>
        <span class="end-stat"><strong>${TOTAL_SCENES}</strong> sahne</span>
        <span class="end-stat"><strong>${totalMinutesLabel()}</strong> sesli anlatım</span>
        <span class="end-stat"><strong>6</strong> laboratuvar</span>
      </div>
      <div class="end-actions">
        <button class="btn primary" data-end-action="restart">${icon('rotate', 15)} Yolculuğu Yeniden Başlat</button>
        <button class="btn ghost" data-end-action="labs">${icon('flask', 15)} Laboratuvara Git</button>
        <button class="btn ghost" data-end-action="deep">${icon('bookOpen', 15)} Derinleşme</button>
        <button class="btn ghost" data-end-action="cover">Kapağa Dön</button>
      </div>
    </div>`;
}

function showEndCard() {
  const ch = chapters[state.chapterIndex];
  els.endCard.innerHTML = buildEndCardHtml(ch);
  els.endCard.classList.add('show');
  els.endCard.setAttribute('aria-hidden', 'false');
  els.endCard.scrollTop = 0;
}

function renderSidebar() {
  const doneTotal = Object.values(prefs.completed).filter(Boolean).length;
  const pct = TOTAL_SCENES ? Math.round((clamp(doneTotal, 0, TOTAL_SCENES) / TOTAL_SCENES) * 100) : 0;
  els.sidebarSummary.innerHTML = `
    <div class="ss-top"><span>${doneTotal} / ${TOTAL_SCENES} sahne tamamlandı</span><strong>%${pct}</strong></div>
    <div class="ss-bar"><i style="width:${pct}%"></i></div>`;
  const currentCh = chapters[state.chapterIndex];
  els.sidebarList.innerHTML = chapters.map((ch) => {
    const done = ch.scenes.filter((s) => prefs.completed[s.id]).length;
    const p = Math.round((done / ch.scenes.length) * 100);
    const active = ch.id === currentCh.id && !state.coverOpen;
    return `
      <button class="ch-card ${active ? 'active' : ''}" data-chapter="${ch.id}" title="${escapeHtml(ch.title)} — ${formatTime(chapterDuration(ch.id))}">
        <span class="ch-num">${ch.number}</span>
        <span class="ch-main">
          <span class="ch-label">${escapeHtml(ch.label || '')}</span>
          <span class="ch-title">${escapeHtml(ch.title)}</span>
          <span class="ch-sub">${escapeHtml(ch.subtitle || '')}</span>
        </span>
        <span class="ch-side">
          <span class="ch-dur">${formatTime(chapterDuration(ch.id))}</span>
          <span class="ch-check ${done === ch.scenes.length ? '' : 'empty'}" aria-label="${done === ch.scenes.length ? 'Tamamlandı' : 'Devam ediyor'}">${icon('check', 11, 2.6)}</span>
        </span>
        <span class="ch-prog" aria-hidden="true"><i style="width:${p}%"></i></span>
      </button>`;
  }).join('');
  els.sidebar.querySelectorAll('.ch-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ci = Number(btn.dataset.chapter);
      goToChapter(ci, { autoplay: true, announce: true });
    });
  });
}

// --- Ansiklopedi sekmeleri ---
function typesetMath(root) {
  try {
    renderMathInElement(root, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
      ],
      throwOnError: false,
      strict: 'ignore',
      ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option'],
    });
  } catch (err) { console.warn('KaTeX render hatası:', err); }
}

function renderEncyclopedia() {
  const ch = chapters[state.chapterIndex];
  state.encyTab = state.encyTab || 'deep';
  els.encyTabs.forEach((t) => t.classList.toggle('active', t.dataset.tab === state.encyTab));
  els.encyTabs.forEach((t) => t.setAttribute('aria-selected', t.dataset.tab === state.encyTab ? 'true' : 'false'));
  els.encyBody.setAttribute('aria-labelledby', `ency-tab-${state.encyTab}`);
  const body = els.encyBody;
  if (state.encyTab === 'deep') {
    els.encyKicker.textContent = `BÖLÜM ${ch.number} · ${ch.label || 'DERİNLEŞME'}`;
    els.encyTitle.textContent = ch.title;
    body.innerHTML = `<div class="deep"><p class="deep-lead">BÖLÜM ${ch.number} · DERİNLEŞME NOTLARI</p>${ch.deep || '<p>Bu bölüm için ek not bulunmuyor.</p>'}</div>`;
    typesetMath(body);
    body.scrollTop = 0;
    if (labById[ch.lab]) els.encyKicker.textContent = `BÖLÜM ${ch.number} · ${ch.label || 'DERİNLEŞME'}`;
  } else if (state.encyTab === 'quiz') {
    els.encyKicker.textContent = `BÖLÜM ${ch.number} · ${ch.label || 'MİNİ TEST'}`;
    els.encyTitle.textContent = 'Mini Test';
    renderQuiz(ch);
  } else if (state.encyTab === 'glossary') {
    els.encyKicker.textContent = 'ANSİKLOPEDİ · TERİM SÖZLÜĞÜ';
    els.encyTitle.textContent = 'Sözlük';
    renderGlossary();
  } else if (state.encyTab === 'field') {
    els.encyKicker.textContent = 'SAHA REHBERİ · KONTROL LİSTELERİ';
    els.encyTitle.textContent = 'Saha Rehberi';
    renderFieldGuide();
  } else {
    els.encyKicker.textContent = 'ANSİKLOPEDİ · ZAMAN TÜNELİ';
    els.encyTitle.textContent = 'Tarihçe';
    renderTimeline();
  }
}

function renderQuiz(ch) {
  const qs = ch.quiz || [];
  let answers = prefs.quiz[ch.id];
  if (!Array.isArray(answers)) answers = qs.map(() => -1);
  while (answers.length < qs.length) answers.push(-1);
  prefs.quiz[ch.id] = answers;
  let correct = 0, answeredCount = 0;
  answers.forEach((a, i) => { if (a >= 0) { answeredCount++; if (a === qs[i].answer) correct++; } });
  const letters = ['A', 'B', 'C', 'D', 'E'];
  const body = els.encyBody;
  const items = qs.map((q, qi) => {
    const sel = answers[qi];
    const answered = sel >= 0;
    const opts = q.options.map((opt, oi) => {
      let cls = 'quiz-opt';
      if (answered) { if (oi === q.answer) cls += ' correct'; else if (oi === sel) cls += ' wrong'; }
      return `<button class="${cls}" data-quiz-q="${qi}" data-quiz-opt="${oi}" ${answered ? 'disabled' : ''}><span class="opt-key">${letters[oi]}</span><span>${escapeHtml(opt)}</span></button>`;
    }).join('');
    const explain = answered
      ? `<div class="quiz-exp" role="status"><strong>${sel === q.answer ? 'Doğru.' : `Doğru cevap: ${letters[q.answer]}.`}</strong> ${escapeHtml(q.explain || '')}</div>`
      : '';
    return `<div class="quiz-q"><span class="q-no">SORU ${pad2(qi + 1)} / ${pad2(qs.length)}</span><h3>${escapeHtml(q.q)}</h3>${opts}${explain}</div>`;
  }).join('');
  const allDone = answeredCount === qs.length && qs.length > 0;
  const foot = allDone
    ? `<div class="quiz-foot"><span class="quiz-note">${correct === qs.length ? 'Harika — bölümü tamamen kavradınız.' : 'Açıklamaları okuyup tekrar deneyebilirsiniz.'}</span><button class="btn ghost small quiz-reset">${icon('rotate', 13)} Tekrar dene</button></div>`
    : `<div class="quiz-foot"><span class="quiz-note">Seçim yaptığınızda doğru cevap ve açıklama anında görünür.</span></div>`;
  body.innerHTML = `
    <div class="deep-lead">BÖLÜM ${ch.number} · BİLGİ KONTROLÜ</div>
    <div class="quiz-head"><p>Bu bölümün iki sorusu; her seçim anında değerlendirilir ve kaydedilir.</p><span class="quiz-score">SKOR ${correct} / ${qs.length}</span></div>
    ${items}${foot}`;
  body.scrollTop = state.quizScroll || 0;
}

function renderGlossary() {
  const body = els.encyBody;
  const chips = [`<button class="g-chip ${state.glossCh === 'all' ? 'active' : ''}" data-gch="all">Tümü</button>`]
    .concat(chapters.map((c) => `<button class="g-chip ${String(state.glossCh) === String(c.id) ? 'active' : ''}" data-gch="${c.id}" title="${escapeHtml(c.title)}">${c.number}</button>`)).join('');
  body.innerHTML = `
    <div class="gloss-search"><span data-icon="search" data-size="16"></span><input id="gloss-input" type="search" placeholder="Terim, İngilizce karşılık veya tanım ara…" autocomplete="off" spellcheck="false" value="${escapeHtml(state.glossQuery)}" aria-label="Sözlükte ara" /></div>
    <div class="gloss-chips" id="gloss-chips">${chips}</div>
    <div id="gloss-list"></div>`;
  hydrateIcons(body);
  const input = $('#gloss-input', body);
  input.addEventListener('input', () => { state.glossQuery = input.value; renderGlossList(); });
  $('#gloss-chips', body).addEventListener('click', (e) => {
    const chip = e.target.closest('.g-chip'); if (!chip) return;
    state.glossCh = chip.dataset.gch;
    $$('.g-chip', body).forEach((c) => c.classList.toggle('active', c.dataset.gch === state.glossCh));
    renderGlossList();
  });
  renderGlossList();
  body.scrollTop = 0;
}
function renderGlossList() {
  const list = $('#gloss-list', els.encyBody);
  if (!list) return;
  const q = state.glossQuery.trim().toLocaleLowerCase('tr-TR');
  const chFilter = state.glossCh === 'all' ? null : Number(state.glossCh);
  const rows = glossarySorted.filter((g) => {
    if (chFilter !== null && g.ch !== chFilter) return false;
    if (!q) return true;
    return `${g.t} ${g.en} ${g.d}`.toLocaleLowerCase('tr-TR').includes(q);
  });
  list.innerHTML = `<div class="gloss-count">${rows.length} terim${q ? ` · “${escapeHtml(state.glossQuery.trim())}”` : ''}</div>` + (rows.length
    ? rows.map((g) => `<div class="gloss-item"><div class="gloss-term"><strong>${escapeHtml(g.t)}</strong><span class="gloss-en">${escapeHtml(g.en)}</span><span class="gloss-ch">B${pad2(g.ch)}</span></div><p class="gloss-def">${escapeHtml(g.d)}</p></div>`).join('')
    : `<div class="gloss-empty">Aramanızla eşleşen terim bulunamadı. Farklı bir sözcük deneyin veya “Tümü”nü seçin.</div>`);
}

function fieldCheckKey(clId, idx) { return `${clId}:${idx}`; }
function fieldChecked(clId, idx) { return !!(prefs.fieldChecks && prefs.fieldChecks[fieldCheckKey(clId, idx)]); }
function renderFieldGuide() {
  const body = els.encyBody;
  const current = checklists.find((c) => c.id === state.fieldOpen) || checklists[0];
  const checks = prefs.fieldChecks || (prefs.fieldChecks = {});
  const totalAll = checklists.reduce((a, c) => a + c.items.length, 0);
  const doneAll = checklists.reduce((a, c) => a + c.items.filter((_, i) => checks[fieldCheckKey(c.id, i)]).length, 0);
  const doneCur = current.items.filter((_, i) => checks[fieldCheckKey(current.id, i)]).length;
  const pctCur = Math.round((doneCur / current.items.length) * 100);
  const tabs = checklists.map((c) => {
    const d = c.items.filter((_, i) => checks[fieldCheckKey(c.id, i)]).length;
    return `<button class="field-tab-btn ${c.id === current.id ? 'active' : ''}" data-field-open="${c.id}"><span>${escapeHtml(c.title)}</span><small>${d}/${c.items.length}</small></button>`;
  }).join('');
  const items = current.items.map((it, i) => {
    const key = fieldCheckKey(current.id, i);
    const on = !!checks[key];
    return `<label class="field-item ${on ? 'done' : ''}"><input type="checkbox" class="field-check" data-field-key="${key}" ${on ? 'checked' : ''} /><span class="field-box" aria-hidden="true">${icon('check', 12, 2.6)}</span><span class="field-text">${escapeHtml(it)}</span></label>`;
  }).join('');
  const stdRows = standards.map(([name, desc, area, url]) => `<tr><td><a class="std-link" href="${url}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)} ${icon('external', 11)}</a></td><td>${escapeHtml(desc)}</td><td><span class="std-area">${escapeHtml(area)}</span></td></tr>`).join('');
  body.innerHTML = `
    <div class="deep-lead">SAHA REHBERİ · 5 KAPI, 40 KONTROL MADDESİ, 18 STANDART</div>
    <p class="field-intro">Kontrol listeleri tarayıcınızda saklanır. Bir projeye başlarken ilgili kapıyı açın, maddeleri işaretleyin; proje sonunda sıfırlayıp yeniden kullanın. Toplam ilerleme: <strong>${doneAll} / ${totalAll}</strong>.</p>
    <div class="field-tabs" role="tablist" aria-label="Kontrol listeleri">${tabs}</div>
    <div class="field-card">
      <div class="field-card-head">
        <div><span class="field-tag">${escapeHtml(current.tag)}</span><h3>${escapeHtml(current.title)}</h3><p>${escapeHtml(current.intro)}</p></div>
        <button class="btn ghost small field-reset" data-field-reset="${current.id}" title="Bu listeyi sıfırla">${icon('rotate', 13)} Sıfırla</button>
      </div>
      <div class="field-progress"><div class="ss-bar"><i style="width:${pctCur}%"></i></div><span>${doneCur} / ${current.items.length} tamamlandı</span></div>
      <div class="field-items">${items}</div>
    </div>
    <h3 class="field-std-title">Standartlar ve kaynak haritası</h3>
    <table class="std-table"><thead><tr><th>Standart</th><th>Kapsam</th><th>Alan</th></tr></thead><tbody>${stdRows}</tbody></table>
  `;
  hydrateIcons(body);
  body.querySelectorAll('.field-tab-btn').forEach((btn) => btn.addEventListener('click', () => {
    state.fieldOpen = btn.dataset.fieldOpen; renderFieldGuide();
  }));
  body.querySelectorAll('.field-check').forEach((chk) => chk.addEventListener('change', () => {
    const key = chk.dataset.fieldKey;
    if (chk.checked) prefs.fieldChecks[key] = true; else delete prefs.fieldChecks[key];
    savePrefs(); renderFieldGuide();
  }));
  body.querySelectorAll('.field-reset').forEach((btn) => btn.addEventListener('click', () => {
    const id = btn.dataset.fieldReset;
    Object.keys(prefs.fieldChecks).forEach((k) => { if (k.startsWith(`${id}:`)) delete prefs.fieldChecks[k]; });
    savePrefs(); renderFieldGuide();
  }));
  body.scrollTop = 0;
}

function renderTimeline() {
  els.encyBody.innerHTML = `
    <div class="deep-lead">1903 → 2026 · KABLAJIN KISA TARİHİ</div>
    ${timeline.map((it) => `
      <div class="tl-item">
        <figure class="tl-figure ${it.img ? '' : 'noimg'}">
          ${it.img ? `<img src="${assetUrl(it.img)}" alt="${escapeHtml(it.title)}" loading="lazy" onerror="this.remove(); this.parentElement.classList.add('noimg');" />` : ''}
          <span class="tl-bigyear">${escapeHtml(it.year)}</span>
        </figure>
        <div>
          <span class="tl-year">${escapeHtml(it.year)}</span>
          <div class="tl-title">${escapeHtml(it.title)}</div>
          <p class="tl-text">${escapeHtml(it.text)}</p>
          <div class="tl-credit">${escapeHtml(it.credit)}</div>
        </div>
      </div>`).join('')}`;
  els.encyBody.scrollTop = 0;
}

// ---------------------------------------------------------------------------
// Laboratuvar denetleyicisi
// ---------------------------------------------------------------------------
let labCtl = null;
let lastFocusBeforeLab = null;
function initLabs() {
  labCtl = createLabController({
    overlay: els.labOverlay, nav: els.labNav, main: els.labMain, topTitle: els.labTopTitle,
    openChapterBtn: els.labOpenChapter, closeBtn: els.labClose,
    onClose: () => {
      document.body.classList.remove('lab-open');
      state.needResumePulse = !state.playing && !state.ended && !state.coverOpen;
      updatePlayUI();
      if (lastFocusBeforeLab && lastFocusBeforeLab.isConnected && !state.coverOpen) {
        try { lastFocusBeforeLab.focus({ preventScroll: true }); } catch { /* */ }
      }
      lastFocusBeforeLab = null;
    },
    onLabChange: (id) => { state.lastLabId = id; prefs.lastLab = id; savePrefs(); },
    onGoChapter: (chapterIndex) => {
      if (state.coverOpen) { entryFromCover(chapterIndex, 0, { autoplay: true, announce: true }); return; }
      loadScene(chapterIndex, 0, { autoplay: true, announce: true });
    },
  });
}
function openLab(id) {
  if (!labCtl) return;
  const ae = document.activeElement;
  if (!labCtl.isOpen() && ae && ae !== document.body && !ae.closest('.drawer') && !ae.closest('#lab-overlay')) lastFocusBeforeLab = ae;
  const ch = chapters[state.chapterIndex];
  let target = id || (ch.lab && labById[ch.lab] ? ch.lab : null) || state.lastLabId || labList[0].id;
  if (!labById[target]) target = labList[0].id;
  if (state.drawer) closeDrawer(true);
  if (state.playing) pause({ save: true, pulse: false });
  labCtl.open(target);
  document.body.classList.add('lab-open');
}
function closeLab() {
  if (labCtl && labCtl.isOpen()) labCtl.close();
}

// ---------------------------------------------------------------------------
// Klavye
// ---------------------------------------------------------------------------
function onKeyDown(e) {
  const tag = (e.target && e.target.tagName) || '';
  const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable);
  if (state.coverOpen) {
    if (e.code === 'Escape') return;
    if ((e.code === 'Enter' || e.code === 'Space') && !(e.target && e.target.closest && e.target.closest('button'))) { e.preventDefault(); startJourney(); }
    return;
  }
  if (labCtl && labCtl.isOpen()) {
    if (e.code === 'Tab') { trapFocus(e, els.labOverlay); return; }
    if (e.code === 'Escape') { e.preventDefault(); closeLab(); }
    return;
  }
  if (isTyping) return;
  if (state.drawer) {
    if (e.code === 'Tab') { trapFocus(e, state.drawer === 'sidebar' ? els.sidebar : els.encyclopedia); return; }
    if (e.code === 'Escape') { e.preventDefault(); closeDrawer(); }
    return;
  }
  if (e.code === 'Space') {
    // Odak bir düğme/bağlantı/sekme üzerindeyse Space o öğeyi etkinleştirmeli; global oynat/duraklat çalmasın
    const onControl = e.target && e.target.closest && e.target.closest('button, a, input, select, textarea, summary, [role="button"], [role="tab"], [role="slider"], [contenteditable="true"]');
    if (onControl) return;
    e.preventDefault();
    togglePlay();
  } else if (e.code === 'ArrowRight') {
    if (e.shiftKey) { e.preventDefault(); nextScene(); } else { e.preventDefault(); seek(state.time + 5); }
  } else if (e.code === 'ArrowLeft') {
    if (e.shiftKey) { e.preventDefault(); prevScene(); } else { e.preventDefault(); seek(state.time - 5); }
  } else if (e.code === 'KeyN') {
    e.preventDefault(); nextScene();
  } else if (e.code === 'KeyC') {
    e.preventDefault(); toggleCc();
  } else if (e.code === 'KeyM') {
    e.preventDefault(); toggleMute();
  } else if (e.code === 'KeyS') {
    e.preventDefault(); cycleSpeed();
  } else if (e.code === 'KeyD') {
    e.preventDefault(); openDrawer('ency', 'deep');
  } else if (e.code === 'KeyB') {
    e.preventDefault(); openDrawer('sidebar');
  } else if (e.code === 'KeyL') {
    e.preventDefault(); openLab();
  } else if (e.code === 'KeyF') {
    e.preventDefault(); toggleFullscreen();
  } else if (e.code === 'Escape') {
    if (state.ended) { /* end card açık; kapatma yok */ }
  }
}

function toggleCc() {
  state.cc = !state.cc; prefs.cc = state.cc; savePrefs(); updateCcUI();
  if (state.cc) updateCaptions();
  showToast(state.cc ? 'Altyazılar açık' : 'Altyazılar kapalı', 1400);
}
function toggleMute() {
  state.muted = !state.muted; audio.muted = state.muted; prefs.muted = state.muted; savePrefs(); updateMuteUI();
  showToast(state.muted ? 'Ses kapatıldı' : 'Ses açıldı', 1400);
}
function cycleSpeed() {
  const i = SPEEDS.indexOf(Number(state.speed));
  state.speed = SPEEDS[(i + 1) % SPEEDS.length];
  prefs.speed = state.speed; savePrefs(); updateSpeedUI();
  showToast(`Oynatma hızı: ${state.speed}×`, 1300);
}
function toggleFullscreen() {
  try {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.();
  } catch { /* */ }
}

// ---------------------------------------------------------------------------
// Olay dinleyicileri
// ---------------------------------------------------------------------------
function bindEvents() {
  els.btnStart.addEventListener('click', startJourney);
  els.btnBrowse.addEventListener('click', browseChapters);
  els.coverResume.addEventListener('click', resumeJourney);
  els.brandHome.addEventListener('click', showCover);

  els.btnChapters.addEventListener('click', () => { if (state.drawer === 'sidebar') closeDrawer(); else openDrawer('sidebar'); });
  els.btnEncy.addEventListener('click', () => { if (state.drawer === 'ency' && state.encyTab === 'deep') closeDrawer(); else openDrawer('ency', 'deep'); });
  els.btnLab.addEventListener('click', () => openLab());
  els.btnDeep.addEventListener('click', () => { if (state.drawer === 'ency' && state.encyTab === 'deep') closeDrawer(); else openDrawer('ency', 'deep'); });

  els.scrim.addEventListener('click', () => closeDrawer());
  $$('[data-close-drawer]').forEach((b) => b.addEventListener('click', () => closeDrawer()));
  els.btnResetProgress.addEventListener('click', () => {
    if (!window.confirm('Tüm izleme ilerlemesi, test sonuçları ve saha kontrol listeleri sıfırlanacak. Emin misiniz?')) return;
    prefs.completed = {}; prefs.quiz = {}; prefs.fieldChecks = {}; prefs.resume = null; savePrefs();
    renderSidebar(); updateCoverMeta(); showToast('İlerleme sıfırlandı', 1800);
  });

  els.encyTabs.forEach((t) => t.addEventListener('click', () => {
    state.encyTab = t.dataset.tab; state.quizScroll = 0; renderEncyclopedia();
  }));
  els.encyBody.addEventListener('scroll', () => {
    if (state.encyTab === 'quiz') state.quizScroll = els.encyBody.scrollTop;
  }, { passive: true });
  els.encyBody.addEventListener('click', (e) => {
    const opt = e.target.closest('.quiz-opt');
    if (opt && !opt.disabled) {
      const qi = Number(opt.dataset.quizQ), oi = Number(opt.dataset.quizOpt);
      const ch = chapters[state.chapterIndex];
      const answers = prefs.quiz[ch.id] || (prefs.quiz[ch.id] = ch.quiz.map(() => -1));
      if (answers[qi] === undefined || answers[qi] < 0) {
        answers[qi] = oi;
        state.quizScroll = els.encyBody.scrollTop;
        savePrefs(); renderQuiz(ch);
      }
      return;
    }
    const reset = e.target.closest('.quiz-reset');
    if (reset) {
      const ch = chapters[state.chapterIndex];
      prefs.quiz[ch.id] = ch.quiz.map(() => -1);
      state.quizScroll = 0; savePrefs(); renderQuiz(ch);
    }
  });

  els.btnPlay.addEventListener('click', togglePlay);
  els.btnPrev.addEventListener('click', prevScene);
  els.btnNext.addEventListener('click', nextScene);
  els.btnSpeed.addEventListener('click', cycleSpeed);
  els.btnCc.addEventListener('click', toggleCc);
  els.btnMute.addEventListener('click', toggleMute);
  els.btnFull.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', updateFullscreenUI);

  els.endCard.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-end-action]'); if (!btn) return;
    const action = btn.dataset.endAction;
    const idx = state.chapterIndex;
    if (action === 'next') {
      if (idx < TOTAL_CHAPTERS - 1) loadScene(idx + 1, 0, { autoplay: true, announce: true });
      else loadScene(0, 0, { autoplay: true, announce: true });
    } else if (action === 'deep') openDrawer('ency', 'deep');
    else if (action === 'quiz') openDrawer('ency', 'quiz');
    else if (action === 'replay') loadScene(idx, 0, { autoplay: true, announce: false });
    else if (action === 'restart') loadScene(0, 0, { autoplay: true, announce: true });
    else if (action === 'labs') openLab(labList[0].id);
    else if (action === 'cover') showCover();
  });

  window.addEventListener('keydown', onKeyDown);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (state.playing) pause({ pulse: false }); }
  });
  window.addEventListener('beforeunload', () => { persistResume(); });
  window.addEventListener('resize', () => { state.dirty = true; state.forceRender = true; });
}

function bindAudio() {
  audio.addEventListener('loadedmetadata', () => {
    state.audioReady = true;
    if (state.pendingSeek != null) {
      const t = clamp(state.pendingSeek, 0, Math.max(0, state.duration - 0.02));
      try { audio.currentTime = t; } catch { /* */ }
      state.pendingSeek = null;
    }
  });
  audio.addEventListener('ended', () => {
    if (state.ignoreAudio || state.timerMode || state.coverOpen || state.drawer) return;
    if (state.sceneEnding) return;
    handleSceneEnded();
  });
  audio.addEventListener('error', () => {
    if (state.ignoreAudio || state.timerMode || !audio.getAttribute('src')) return;
    fallbackToTimer(state.playing ? 'Ses dosyası yüklenemedi — sessiz oynatıma geçildi' : null);
    if (state.playing) { state.lastTick = performance.now(); state.forceRender = true; }
  });
}

// ---------------------------------------------------------------------------
// Sahne çizimi & ana döngü
// ---------------------------------------------------------------------------
const stageCtx = els.stageCanvas.getContext('2d');
els.stageCanvas.width = 1600 * RENDER_SCALE;
els.stageCanvas.height = 900 * RENDER_SCALE;
let lastRenderError = '';

function drawStage(now) {
  const ctx = stageCtx;
  ctx.setTransform(RENDER_SCALE, 0, 0, RENDER_SCALE, 0, 0);
  ctx.clearRect(0, 0, 1600, 900);
  const ch = chapters[state.chapterIndex];
  const env = createEnv(ctx, {
    chapter: ch, chapterIndex: state.chapterIndex, chapterCount: TOTAL_CHAPTERS,
    sceneIndex: state.sceneIndex, sceneCount: ch.scenes.length,
    t: state.time, dur: state.duration, clock: state.clock, reducedMotion,
  });
  try {
    renderFrame(ctx, env);
    lastRenderError = '';
  } catch (err) {
    const msg = String(err && err.stack || err);
    if (msg !== lastRenderError) { console.error('Sahne çizim hatası:', err); lastRenderError = msg; }
    // Basit yedek ekran
    D_backdropFallback(ctx, ch);
  }
}
function D_backdropFallback(ctx, ch) {
  ctx.fillStyle = '#060a13'; ctx.fillRect(0, 0, 1600, 900);
  ctx.fillStyle = '#f5f8fd'; ctx.font = '600 44px "Space Grotesk Variable", sans-serif';
  ctx.fillText(ch.title, 80, 112);
  ctx.fillStyle = 'rgba(220,232,246,0.65)'; ctx.font = '500 22px "Manrope Variable", sans-serif';
  ctx.fillText('Bu sahnenin görseli yüklenirken bir sorun oluştu; anlatı ve altyazılar devam ediyor.', 80, 170);
}

function tick(now) {
  if (state.coverOpen) {
    drawCoverFrame(now);
    state.lastTick = now;
    requestAnimationFrame(tick);
    return;
  }
  const dt = Math.min(0.1, Math.max(0, (now - (state.lastTick || now)) / 1000));
  state.lastTick = now;
  state.clock += dt;

  if (state.playing) {
    if (state.timerMode) {
      state.time += dt * state.speed;
      if (state.time >= state.duration) {
        if (!state.sceneEnding) { state.time = state.duration; handleSceneEnded(); }
      }
    } else {
      const ct = audio.currentTime || 0;
      if (Number.isFinite(ct)) state.time = Math.min(state.duration, ct);
    }
    state.forceRender = true;
  }

  if (state.playing || state.dirty || state.forceRender) {
    drawStage(now);
    state.dirty = false; state.forceRender = false;
    updateCaptions();
    updateTimelineFill();
    updateNowPlaying();
  }
  requestAnimationFrame(tick);
}

// ---------------------------------------------------------------------------
// Başlatma
// ---------------------------------------------------------------------------
async function init() {
  hydrateIcons(document);
  bindEvents();
  bindAudio();
  bindTimeline();

  // Manifest (ses + kelime zamanlamaları)
  try {
    const res = await fetch(assetUrl('audio/manifest.json'), { cache: 'no-store' });
    if (res.ok) manifest = await res.json();
  } catch (err) { console.warn('Ses manifesti yüklenemedi; tahmini sürelerle devam edilecek.', err); }
  if (!manifest || !manifest.scenes) manifest = { scenes: {} };
  computeDurations();
  updateCoverMeta();

  // Başlangıç tercihleri
  state.speed = Number(prefs.speed) || 1;
  state.cc = prefs.cc !== false;
  state.muted = !!prefs.muted;
  audio.muted = state.muted;
  updateCcUI(); updateMuteUI(); updateSpeedUI(); updateFullscreenUI();

  // Arka planda sinema sahnesini hazırla (kapak açıkken)
  const r = prefs.resume && chapters[prefs.resume.chapterIndex] ? prefs.resume : null;
  const startCh = r ? clamp(r.chapterIndex, 0, TOTAL_CHAPTERS - 1) : 0;
  const startSc = r ? clamp(r.sceneIndex || 0, 0, chapters[startCh].scenes.length - 1) : 0;
  const startT = r ? clamp(r.time || 0, 0, Math.max(0, sceneDuration(startCh, startSc) - 0.1)) : 0;
  // Prefs'i bozmadan yükle: persistResume kapak açıkken çalışmaz
  loadScene(startCh, startSc, { autoplay: false, announce: false, seek: startT });
  // loadScene kapak açıkken resume'u değiştirmez; ancak state'i başlangıç sahnesine getirir.

  initLabs();
  updatePlayUI();

  // Fontlar hazır olunca yeniden çiz
  try { await document.fonts.ready; } catch { /* */ }
  state.dirty = true; state.forceRender = true;
  if (document.fonts && document.fonts.load) {
    Promise.all([
      document.fonts.load('600 48px "Space Grotesk Variable"'),
      document.fonts.load('500 20px "Manrope Variable"'),
      document.fonts.load('600 14px "JetBrains Mono Variable"'),
    ]).then(() => { state.dirty = true; state.forceRender = true; }).catch(() => {});
  }

  const imagesReady = preloadHistoryImages().then(() => { state.dirty = true; state.forceRender = true; }).catch(() => {});
  onImageLoad(() => { state.dirty = true; state.forceRender = true; });

  // Test / QA kancası
  window.__app = {
    state, prefs, chapters, manifest, durations, imagesReady,
    loadScene, play, pause, seek, togglePlay, nextScene, prevScene, goToChapter,
    openDrawer, closeDrawer, openLab, closeLab, showCover, startJourney, toggleCc, toggleMute, cycleSpeed,
    renderEncyclopedia, renderSidebar, renderFieldGuide, finishChapter, getLabCtl: () => labCtl,
    currentChapter: () => chapters[state.chapterIndex],
    currentScene: () => chapters[state.chapterIndex].scenes[state.sceneIndex],
    totalNarrationSeconds: () => totalNarrationSeconds,
  };

  coverStart = performance.now();
  state.lastTick = performance.now();
  requestAnimationFrame(tick);
}

init().catch((err) => {
  console.error('Uygulama başlatma hatası:', err);
  const c = document.createElement('div');
  c.style.cssText = 'position:fixed;inset:0;z-index:999;background:#05070d;color:#fff;display:flex;align-items:center;justify-content:center;padding:30px;font-family:sans-serif;text-align:center';
  c.textContent = 'Uygulama başlatılamadı. Lütfen sayfayı yenileyin. ' + (err && err.message ? err.message : '');
  document.body.appendChild(c);
});
