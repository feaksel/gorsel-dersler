// ---------------------------------------------------------------------------
// captions.js — Orijinal metnin noktalama ve yazımını koruyan, TTS kelime
// zamanlamalarıyla senkronize kelime-kelime altyazı üreticisi.
// ---------------------------------------------------------------------------
import { clamp } from './draw.js';

const TR_LOWER = (s) => s.toLocaleLowerCase('tr-TR');

function norm(s) {
  return TR_LOWER(String(s))
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9çğıöşü]/g, '');
}

/** İki normalize token arasındaki benzerlik (0 = eşleşmez). */
function sim(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (a.length >= 4 && b.length >= 4 && (a.startsWith(b) || b.startsWith(a))) return 0.82;
  return 0;
}

/**
 * Sıralı hizalama: dinamik programlama (LCS ağırlıklı) ile anlatım
 * token'larını Whisper kelimelerine eşler. Tek kelime eşleşmelerinin yanında
 * 2–4 ardışık Whisper token'ının birleşimiyle oluşan eşleşmeleri de yakalar
 * (ör. "2080" ↔ "2" ".080", "ADS-B" ↔ "ads" "b", "161,975" ↔ "161" "975").
 */
function matchTokens(tokens, words) {
  const n = tokens.length, m = words.length;
  const tn = tokens.map(norm);
  const wn = words.map((w) => norm(w.w));
  const W = m + 1;
  const dp = new Float32Array((n + 1) * W);
  const bt = new Int8Array((n + 1) * W); // 0: token atla, 1: kelime atla, 2+l: l kelimeyle eşleş
  for (let i = 1; i <= n; i++) {
    const tok = tn[i - 1];
    for (let j = 1; j <= m; j++) {
      let best = dp[(i - 1) * W + j];
      let op = 0;
      const skipW = dp[i * W + (j - 1)];
      if (skipW > best) { best = skipW; op = 1; }
      if (tok) {
        let cat = '';
        for (let l = 1; l <= 4 && l <= j; l++) {
          cat = wn[j - l] + cat;
          if (!cat) continue;
          const s = sim(tok, cat);
          if (s > 0) {
            const cand = dp[(i - 1) * W + (j - l)] + s + 0.01 * (l - 1);
            if (cand > best) { best = cand; op = 2 + l; }
          }
        }
      }
      dp[i * W + j] = best;
      bt[i * W + j] = op;
    }
  }
  // Geri izleme
  const spans = new Array(n).fill(null);
  let i = n, j = m;
  while (i > 0) {
    const op = bt[i * W + j];
    if (op === 0) i--;
    else if (op === 1) j--;
    else if (op >= 3 && j > 0) {
      const l = op - 2;
      spans[i - 1] = [j - l, j - 1];
      i--; j -= l;
    } else i--;
  }
  return spans;
}

/** Hizalama + istatistik: eşleşen token oranı, en büyük interpole boşluk (sn). */
export function alignTokensDetailed(tokens, words, duration) {
  const n = tokens.length;
  const times = new Array(n).fill(null);
  const ends = new Array(n).fill(null);
  const dur = Math.max(0.3, Number(duration) || 0);
  if (!words || !words.length) {
    const step = (dur - 0.25) / Math.max(1, n);
    const timings = tokens.map((_, i) => ({ t: 0.1 + i * step, e: 0.1 + (i + 1) * step }));
    return { timings, matched: 0, total: n, maxGap: dur, ok: true };
  }
  const spans = matchTokens(tokens, words);
  let matched = 0, total = 0;
  for (let i = 0; i < n; i++) {
    if (norm(tokens[i])) total++;
    const sp = spans[i];
    if (!sp) continue;
    const [a, b] = sp;
    if (norm(tokens[i])) matched++;
    times[i] = words[a].t;
    ends[i] = words[b].t + words[b].d;
  }
  // Eşleşmeyen token'ları komşu eşleşmeler arasında doğrusal paylaştır
  let maxGap = 0;
  let i = 0;
  while (i < n) {
    if (times[i] !== null) { i++; continue; }
    let a = i - 1;
    while (a >= 0 && times[a] === null) a--;
    let b = i;
    while (b < n && times[b] === null) b++;
    const start = a >= 0 ? ends[a] : 0.05;
    const end = b < n ? times[b] : Math.max(start + 0.4, dur - 0.15);
    const count = b - a - 1;
    const span = Math.max(0.25, end - start);
    maxGap = Math.max(maxGap, span);
    for (let k = a + 1; k < b; k++) {
      const idx = k - (a + 1);
      times[k] = start + (span * idx) / count;
      ends[k] = start + (span * (idx + 1)) / count;
    }
    i = b;
  }
  // Monotonluk garantisi
  for (let k = 0; k < n; k++) {
    if (k > 0 && times[k] < times[k - 1]) times[k] = times[k - 1];
    if (ends[k] < times[k]) ends[k] = times[k] + 0.08;
  }
  let ok = true;
  for (let k = 0; k < n; k++) {
    if (!Number.isFinite(times[k]) || !Number.isFinite(ends[k]) || ends[k] <= times[k]) { ok = false; break; }
    if (k > 0 && times[k] < times[k - 1] - 1e-6) { ok = false; break; }
  }
  return { timings: tokens.map((_, k) => ({ t: times[k], e: ends[k] })), matched, total, maxGap, ok };
}

/** Orijinal metin token'larını TTS kelime zamanlamalarına hizalar. */
export function alignTokens(tokens, words, duration) {
  return alignTokensDetailed(tokens, words, duration).timings;
}

/** Orijinal token'ları okunabilir altyazı parçalarına böler. */
export function chunkTokens(tokens) {
  const chunks = [];
  let cur = [];
  let len = 0;
  const flush = () => { if (cur.length) { chunks.push(cur); cur = []; len = 0; } };
  for (const tok of tokens) {
    const addLen = tok.length + (cur.length ? 1 : 0);
    if (cur.length && (cur.length >= 10 || len + addLen > 78)) flush();
    cur.push(tok); len += addLen;
    const sentenceEnd = /[.!?…]["'”’)\]]*$/.test(tok);
    const softEnd = /[;:]["'”’)\]]*$/.test(tok);
    const comma = /,["'”’)\]]*$/.test(tok);
    if ((sentenceEnd && cur.length >= 3) || (softEnd && cur.length >= 7) || (comma && cur.length >= 8) || cur.length >= 12) flush();
  }
  flush();
  return chunks;
}

export function buildCaptions(container, { narration, words, duration }) {
  container.innerHTML = '';
  const tokens = String(narration || '').trim().split(/\s+/).filter(Boolean);
  const timed = alignTokens(tokens, words, duration || 30);
  const chunkTokensList = chunkTokens(tokens);

  // Kelimeleri zaman sırasına göre düzleştir
  const flat = [];
  const chunkEls = [];
  let wi = 0;
  for (const chunk of chunkTokensList) {
    const el = document.createElement('div');
    el.className = 'chunk';
    const indices = [];
    for (const tok of chunk) {
      const info = timed[wi] || { t: 0, e: 0.1 };
      const span = document.createElement('span');
      span.className = 'w';
      span.textContent = tok;
      el.appendChild(span);
      if (wi < tokens.length - 1) el.appendChild(document.createTextNode(' '));
      flat.push({ t: info.t, e: info.e, span });
      indices.push(flat.length - 1);
      wi++;
    }
    container.appendChild(el);
    chunkEls.push({ el, first: indices[0], last: indices[indices.length - 1] });
  }

  let curWord = -1;
  let curChunk = -1;
  function update(t) {
    if (!flat.length) return;
    let w = -1;
    // İkili arama: t'den küçük veya eşit başlangıçlı son kelime
    let lo = 0, hi = flat.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (flat[mid].t <= t + 0.06) { w = mid; lo = mid + 1; } else hi = mid - 1;
    }
    if (w < 0) w = 0;
    if (w !== curWord) {
      // Önceki kelimelerin sınıflarını güncelle (yalnızca değişen aralık)
      const from = Math.min(curWord, w) - 1, to = Math.max(curWord, w) + 1;
      for (let k = Math.max(0, from); k <= Math.min(flat.length - 1, to); k++) {
        const f = flat[k];
        f.span.classList.toggle('done', k < w || (k === w && t >= f.e - 0.04));
        f.span.classList.toggle('cur', k === w && t < f.e - 0.04);
      }
      curWord = w;
    } else if (w >= 0) {
      const f = flat[w];
      const isCur = t < f.e - 0.04;
      if (f.span.classList.contains('cur') !== isCur) {
        f.span.classList.toggle('cur', isCur);
        f.span.classList.toggle('done', !isCur);
      }
    }
    // Aktif parça
    let c = 0;
    for (let k = 0; k < chunkEls.length; k++) { if (w >= chunkEls[k].first) c = k; else break; }
    if (c !== curChunk) {
      if (curChunk >= 0) chunkEls[curChunk].el.classList.remove('active');
      chunkEls[c].el.classList.add('active');
      curChunk = c;
    }
  }
  update(0);
  return { update, chunkCount: chunkEls.length, wordCount: flat.length, destroy() { container.innerHTML = ''; } };
}
