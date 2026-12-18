/* ==========================================================================
   Görsel Dersler — Öğrenim Hub'ı etkileşim katmanı
   Bağımlılık yok; veri data.js içindeki window.HUB nesnesinden gelir.
   ========================================================================== */
(() => {
  "use strict";

  const HUB = window.HUB;
  if (!HUB) return;

  document.documentElement.classList.add("js");

  /* ---------- Ek dersler: courses.generated.js (build ile üretilir) ---------- */
  if (Array.isArray(window.HUB_EXTRA) && window.HUB_EXTRA.length) {
    const seen = new Set(HUB.courses.map((c) => c.id));
    window.HUB_EXTRA.forEach((c, i) => {
      if (!c || !c.id || seen.has(c.id)) return;
      seen.add(c.id);
      const order = Number(c.order) || HUB.courses.length + i + 1;
      if (!c.num) c.num = String(order).padStart(2, "0");
      HUB.courses.push(c);
    });
  }
  HUB.courses.sort((a, b) => String(a.num || "").localeCompare(String(b.num || ""), "tr"));

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const courseById = new Map(HUB.courses.map((c) => [c.id, c]));
  const trackList = Array.isArray(HUB.tracks) ? HUB.tracks : [];
  const trackById = new Map(trackList.map((t) => [t.id, t]));

  /* ---------- Yardımcılar ---------- */
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  const TR_FOLD = { ı: "i", i: "i", ş: "s", ğ: "g", ü: "u", ö: "o", ç: "c", â: "a", î: "i", û: "u" };
  const fold = (s) =>
    String(s)
      .toLocaleLowerCase("tr")
      .replace(/[ıişğüöçâîû]/g, (ch) => TR_FOLD[ch] || ch);

  const tokenize = (q) => fold(q).trim().split(/\s+/).filter(Boolean);
  const matchesAll = (hay, toks) => toks.every((t) => hay.includes(t));

  const fmtNum = (n) => Number(n || 0).toLocaleString("tr-TR");
  const fmtClock = (sec) => {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const ss = s % 60;
    return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}` : `${m}:${String(ss).padStart(2, "0")}`;
  };
  const fmtLong = (sec) => {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    const h = Math.floor(s / 3600);
    const m = Math.round((s % 3600) / 60);
    if (h > 0) return m > 0 ? `${h} sa ${m} dk` : `${h} sa`;
    return `${m} dk`;
  };

  function computeTotals() {
    const t = { courses: HUB.courses.length, chapters: 0, scenes: 0, audioSec: 0, labs: 0, questions: 0, terms: 0, audioCourses: 0 };
    HUB.courses.forEach((c) => {
      const m = c.metrics || {};
      t.chapters += Number(m.chapters) || 0;
      t.scenes += Number(m.scenes) || 0;
      t.audioSec += Number(m.audioSec) || 0;
      t.labs += Number(m.labs) || 0;
      t.questions += Number(m.questions) || 0;
      t.terms += Number(m.terms) || 0;
      if ((Number(m.audioSec) || 0) > 0) t.audioCourses += 1;
    });
    return t;
  }

  const icon = (name, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  /* ---------- Ders başına arama samanlığı ---------- */
  HUB.courses.forEach((c) => {
    const trk = trackById.get(c.track);
    const parts = [
      c.name,
      c.short,
      c.fullTitle,
      c.title1,
      c.title2,
      c.category,
      c.chip,
      c.track || "",
      trk ? `${trk.short} ${trk.name}` : "",
      c.kicker,
      c.desc,
      c.blurb,
      c.badge,
      ...(c.features || []),
      ...(c.cardStats || []).flatMap((s) => [s.v, s.l]),
      ...(c.modalStats || []).flatMap((s) => [s.v, s.l]),
      ...(c.learn || []),
      ...(c.labs || []),
      ...(c.extras || []).flatMap((e) => [e.k, e.v]),
      ...(c.chapters || []).flatMap((ch) => [ch.n, ch.t, ch.meta || "", ch.sub || "", ch.lab || ""]),
      c.keywords || "",
    ];
    c.hay = fold(parts.join(" "));
  });

  /* ---------- Dinamik vitrin sayıları (tüm derslerden hesaplanır) ---------- */
  function applyDynamicCopy() {
    const t = computeTotals();
    $$("[data-total-courses]").forEach((el) => (el.textContent = fmtNum(t.courses)));
    const statMap = {
      courses: t.courses,
      chapters: t.chapters,
      scenes: t.scenes,
      labs: t.labs,
      questions: t.questions,
      terms: t.terms,
    };
    Object.entries(statMap).forEach(([key, value]) => {
      $$(`[data-stat="${key}"]`).forEach((el) => {
        el.dataset.count = String(value);
        el.textContent = fmtNum(value);
      });
    });
    $$('[data-stat="audio"]').forEach((el) => {
      el.textContent = fmtClock(t.audioSec);
      el.removeAttribute("data-count");
    });
    $$("[data-stat-fill]").forEach((el) => {
      const key = el.dataset.statFill;
      if (key in statMap) el.textContent = fmtNum(statMap[key]);
    });
  }

  /* ---------- Hub durumu (localStorage) ---------- */
  const STORE_KEY = "gorsel-dersler-hub-v1";
  let state = { visited: {}, last: null };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        if (parsed.visited && typeof parsed.visited === "object") state.visited = parsed.visited;
        if (parsed.last && typeof parsed.last === "object" && courseById.has(parsed.last.id)) state.last = parsed.last;
      }
    } catch (_) {
      /* gizli mod / bozuk kayıt: bellekte devam */
    }
  }
  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (_) {
      /* depolama kapalıysa sessizce geç */
    }
  }
  function timeAgo(ts) {
    const diff = Math.max(0, Date.now() - Number(ts || 0));
    const min = Math.floor(diff / 60000);
    if (min < 1) return "az önce";
    if (min < 60) return `${min} dk önce`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr} sa önce`;
    const day = Math.floor(hr / 24);
    return day === 1 ? "dün" : `${day} gün önce`;
  }

  /* ---------- Render: yörünge düğmeleri ---------- */
  const ORBIT_POS = {
    gigabit: { x: "23.1%", y: "23.1%" },
    aga: { x: "76.9%", y: "23.1%" },
    radar: { x: "23.1%", y: "76.9%" },
    aviyonik: { x: "76.9%", y: "76.9%" },
  };

  function renderOrbitChips() {
    const host = $("#orbit-chips");
    if (!host) return;
    // Yörünge haritası çekirdek dört dersi gösterir; tüm kütüphane kartlarda listelenir.
    host.innerHTML = Object.keys(ORBIT_POS)
      .map((id) => courseById.get(id))
      .filter(Boolean)
      .map((c) => {
        const pos = ORBIT_POS[c.id];
        return `<button class="orbit-chip" type="button" data-open-course="${c.id}" style="--a:${c.accent};--x:${pos.x};--y:${pos.y}" aria-label="${esc(
          c.name
        )} — ders dosyasını aç">
          <span class="oc-ic">${icon(c.icon)}</span>
          <span class="oc-txt"><strong>${esc(c.short)}</strong><small>${esc(c.chip)} · ${c.audio ? "Sesli" : "Atölye"}</small></span>
        </button>`;
      })
      .join("");
  }

  /* ---------- Render: ders kartları ---------- */
  function cardTemplate(c) {
    return `<article class="course-card" data-id="${c.id}" style="--a:${c.accent};--g1:${c.grad[0]};--g2:${c.grad[1]}">
      <button class="card-media" type="button" data-open-course="${c.id}" aria-label="${esc(c.name)} ders dosyasını aç" tabindex="-1">
        <img src="${c.cover}" alt="${esc(c.coverAlt)}" width="1200" height="675" loading="lazy" decoding="async" />
        <span class="media-badges">
          <span class="pill pill-num">DERS ${c.num}</span>
          <span class="pill">${icon(c.audio ? "volume" : "grid")}${esc(c.badge)}</span>
        </span>
        <span class="media-visited">${icon("check")} Ziyaret edildi</span>
      </button>
      <div class="card-body">
        <div>
          <p class="card-kicker">${esc(c.kicker)}</p>
          <h3 class="card-title">
            <button class="title-btn" type="button" data-open-course="${c.id}" aria-label="${esc(c.name)} ders dosyasını aç">
              <span class="line t1">${esc(c.title1)}</span>
              <span class="line t2">${esc(c.title2)}</span>
            </button>
          </h3>
        </div>
        <p class="card-blurb">${esc(c.blurb)}</p>
        <div class="card-tags">${c.features.map((f, i) => `<span class="tag${i === 0 ? " hi" : ""}">${esc(f)}</span>`).join("")}</div>
        <div class="card-stats">${c.cardStats
          .map((s) => `<div class="cs"><span class="cs-v">${esc(s.v)}</span><span class="cs-l">${esc(s.l)}</span></div>`)
          .join("")}</div>
        <div class="card-actions">
          <a class="btn-card" href="${c.url}" target="_blank" rel="noopener" data-visit="${c.id}" aria-label="${esc(
            c.name
          )} canlı sitesini yeni sekmede aç">Derse Başla ${icon("arrow-up-right")}</a>
          <button class="btn-outline" type="button" data-open-course="${c.id}">İçeriği Gör</button>
          <a class="repo-btn" href="${c.repo}" target="_blank" rel="noopener" aria-label="${esc(
            c.name
          )} GitHub reposu (yeni sekme)" title="GitHub reposu">${icon("github")}</a>
        </div>
      </div>
    </article>`;
  }

  function renderCards() {
    const grid = $("#course-grid");
    if (!grid) return;
    grid.innerHTML = HUB.courses.map(cardTemplate).join("");
  }

  /* ---------- Render: öğrenim yolu ---------- */
  function renderPath() {
    const grid = $("#path-grid");
    if (!grid) return;
    const line = `<div class="path-line" aria-hidden="true"></div>`;
    const steps = HUB.path
      .map((step) => {
        const c = courseById.get(step.course);
        if (!c) return "";
        const meta = c.cardStats
          .slice(0, 3)
          .map((s) => `${s.v} ${s.l === "sesli anlatım" ? "ses" : s.l}`)
          .join(" · ");
        return `<div class="path-step" style="--a:${c.accent}">
          <div class="path-node" aria-hidden="true">${c.num}</div>
          <div class="path-card">
            <span class="path-tag">${esc(step.tag)} · ADIM ${c.num}</span>
            <h3>${esc(step.heading)}</h3>
            <span class="path-course">${icon(c.icon)}${esc(c.name)}</span>
            <p>${esc(step.text)}</p>
            <div class="path-meta">${esc(meta)}</div>
            <div class="path-actions">
              <button class="path-open" type="button" data-open-course="${c.id}">Dersi aç ${icon("arrow-right")}</button>
              <a class="path-go" href="${c.url}" target="_blank" rel="noopener" data-visit="${c.id}" aria-label="${esc(
                c.name
              )} canlı sitesini aç (yeni sekme)" title="Canlı siteye git">${icon("arrow-up-right")}</a>
            </div>
          </div>
        </div>`;
      })
      .join("");
    grid.innerHTML = line + steps;
  }

  /* ---------- Render: ortak dil kartları (sayılar kütüphaneden gelir) ---------- */
  function renderFeatures() {
    const grid = $("#features-grid");
    if (!grid) return;
    const t = computeTotals();
    const dyn = {
      volume: {
        text: `${t.audioCourses} sesli derste toplam ${fmtLong(t.audioSec)} Türkçe nöral anlatım, kelime bazlı karaoke altyazı, hız ve CC denetimi. ${fmtNum(
          t.scenes
        )} özel çizilmiş canvas sahne eşliğinde akar.`,
        stat: `${fmtLong(t.audioSec)} anlatım · ${fmtNum(t.scenes)} sahne`,
      },
      grid: {
        text: `${fmtNum(
          t.labs
        )} interaktif laboratuvar doğrudan tarayıcıda çalışır: harmonik sentezden krimp kusur dedektifine, alt ağ hesaplamadan radar denklemine kadar.`,
        stat: `${fmtNum(t.labs)} lab · kurulum yok`,
      },
      book: {
        text: `KaTeX'li derinleşme notları, ${fmtNum(t.terms)} terimlik sözlük, ${fmtNum(
          t.questions
        )} açıklamalı soru, komut föyleri ve görselli tarihçeler her dersin içinde.`,
        stat: `${fmtNum(t.terms)} terim · ${fmtNum(t.questions)} soru`,
      },
    };
    grid.innerHTML = HUB.features
      .map((f) => {
        const d = dyn[f.icon] || {};
        const text = d.text || f.text;
        const stat = d.stat || f.stat;
        return `<article class="feature-card" style="--a:${f.accent}">
          <span class="feature-icon">${icon(f.icon)}</span>
          <span class="feature-label">${esc(f.label)}</span>
          <h3>${esc(f.title)}</h3>
          <p>${esc(text)}</p>
          <div class="feature-stat">${esc(stat)}</div>
        </article>`;
      })
      .join("");
  }

  /* ---------- Render: alt bilgi bağlantıları ---------- */
  function renderFooter() {
    const courses = $("#footer-courses");
    const repos = $("#footer-repos");
    if (courses) {
      courses.innerHTML = HUB.courses
        .map(
          (c) => `<li><a class="footer-course-link" href="${c.url}" target="_blank" rel="noopener" data-visit="${c.id}" style="--a:${c.accent}">
            <span class="dot"></span>${esc(c.name)}${icon("arrow-up-right")}</a></li>`
        )
        .join("");
    }
    if (repos) {
      repos.innerHTML = [
        `<li><a href="${HUB.brand.repo}" target="_blank" rel="noopener">gorsel-dersler <span style="color:var(--dim)">· monorepo</span></a></li>`,
        `<li><a href="${HUB.brand.repo}/tree/main/courses" target="_blank" rel="noopener">courses/ <span style="color:var(--dim)">· tüm dersler</span></a></li>`,
        `<li><a href="${HUB.brand.repo}/blob/main/docs/KURS-URETIM-STANDARDI.md" target="_blank" rel="noopener">Üretim standardı <span style="color:var(--dim)">· rehber</span></a></li>`,
        `<li><a href="${HUB.brand.repo}/blob/main/README.md" target="_blank" rel="noopener">README <span style="color:var(--dim)">· yapı &amp; katkı</span></a></li>`,
      ].join("");
    }
  }

  /* ---------- Ziyaret durumu ve "kaldığın yer" ---------- */
  function updateVisitedUI() {
    $$(".course-card").forEach((el) => el.classList.toggle("is-visited", Boolean(state.visited[el.dataset.id])));
    const slot = $("#resume-slot");
    if (!slot) return;
    if (state.last && courseById.has(state.last.id)) {
      const c = courseById.get(state.last.id);
      slot.hidden = false;
      slot.innerHTML = `<a class="resume-chip" href="${c.url}" target="_blank" rel="noopener" data-visit="${c.id}" style="--a:${c.accent}">
        <span class="rc-dot">${icon("play")}</span>
        <span>Kaldığın yer: <strong>${esc(c.name)}</strong></span>
        <span class="rc-meta">${esc(timeAgo(state.last.at))} · Devam et</span>
        ${icon("arrow-up-right", "ic rc-arrow")}
      </a>`;
    } else {
      slot.hidden = true;
      slot.innerHTML = "";
    }
  }

  function markVisited(id) {
    if (!courseById.has(id)) return;
    state.visited[id] = Date.now();
    state.last = { id, at: Date.now() };
    saveState();
    updateVisitedUI();
  }

  /* ---------- Görünürlük animasyonları ---------- */
  function initReveal() {
    const els = $$("[data-reveal]");
    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => {
      if (el.dataset.rd) el.style.setProperty("--rd", `${el.dataset.rd}ms`);
      io.observe(el);
    });
  }

  function stagger(selector, step = 80) {
    $$(selector).forEach((el, i) => {
      el.setAttribute("data-reveal", "");
      el.dataset.rd = String(i * step);
    });
  }

  function initCountUp() {
    const counters = $$("[data-count]");
    if (!counters.length) return;
    const run = (el) => {
      const target = Number(el.dataset.count);
      if (reduceMotion.matches || !Number.isFinite(target)) {
        el.textContent = Number.isFinite(target) ? target.toLocaleString("tr-TR") : el.textContent;
        return;
      }
      const dur = 1200;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString("tr-TR");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (!("IntersectionObserver" in window)) {
      counters.forEach((el) => (el.textContent = Number(el.dataset.count).toLocaleString("tr-TR")));
      return;
    }
    counters.forEach((el) => (el.textContent = "0"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((el) => io.observe(el));
  }

  /* ---------- Kütüphane filtre + arama ---------- */
  const filterState = { filter: "all", query: "" };

  function renderFilterChips() {
    const host = $("#filter-chips");
    if (!host) return;
    const counts = new Map();
    HUB.courses.forEach((c) => counts.set(c.track, (counts.get(c.track) || 0) + 1));
    const known = trackList.filter((t) => counts.get(t.id) > 0);
    const extra = [...counts.keys()]
      .filter((id) => !trackById.has(id))
      .map((id) => ({ id, short: String(id || "Diğer"), name: String(id || "Diğer") }));
    const list = [...known, ...extra];
    host.innerHTML = [
      `<button class="chip is-active" type="button" data-filter="all" aria-pressed="true" title="Tüm dersler">Tümü <span>${fmtNum(
        HUB.courses.length
      )}</span></button>`,
      ...list.map(
        (t) =>
          `<button class="chip" type="button" data-filter="${esc(t.id)}" aria-pressed="false" title="${esc(
            t.name
          )}">${esc(t.short)} <span>${fmtNum(counts.get(t.id))}</span></button>`
      ),
    ].join("");
  }

  function initCatalog() {
    renderFilterChips();
    const chips = $$(".filter-chips .chip");
    const search = $("#catalog-search");
    const clear = $("#clear-search");
    const count = $("#catalog-count");
    const empty = $("#catalog-empty");
    const cards = $$(".course-card");

    function apply() {
      const toks = tokenize(filterState.query);
      let visible = 0;
      cards.forEach((el) => {
        const c = courseById.get(el.dataset.id);
        const okFilter = filterState.filter === "all" || c.track === filterState.filter;
        const okQuery = matchesAll(c.hay, toks);
        const show = okFilter && okQuery;
        el.classList.toggle("is-hidden", !show);
        if (show) visible += 1;
      });
      count.textContent = `${visible} ders gösteriliyor${filterState.query.trim() ? ` · “${filterState.query.trim()}”` : ""}`;
      empty.hidden = visible !== 0;
      clear.hidden = filterState.query.length === 0;
    }

    function resetAll() {
      filterState.filter = "all";
      filterState.query = "";
      search.value = "";
      chips.forEach((ch) => {
        const on = ch.dataset.filter === "all";
        ch.classList.toggle("is-active", on);
        ch.setAttribute("aria-pressed", String(on));
      });
      apply();
    }

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        filterState.filter = chip.dataset.filter;
        chips.forEach((ch) => {
          const on = ch === chip;
          ch.classList.toggle("is-active", on);
          ch.setAttribute("aria-pressed", String(on));
        });
        apply();
      });
    });

    let t = 0;
    search.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        filterState.query = search.value;
        apply();
      }, 60);
    });
    // Anında temizleme hissi için ekstra senkron (debounce yalnızca yazarken)
    clear.addEventListener("click", () => {
      filterState.query = "";
      search.value = "";
      apply();
      search.focus();
    });
    $("#empty-clear").addEventListener("click", resetAll);
  }

  /* ---------- Ders dosyası (modal) ---------- */
  const courseDialog = $("#course-dialog");
  const modalCard = $("#modal-card");
  const paletteDialog = $("#palette-dialog");
  const paletteInput = $("#palette-input");
  const paletteResults = $("#palette-results");

  function syncBodyLock() {
    document.documentElement.classList.toggle("modal-open", Boolean(courseDialog.open || paletteDialog.open));
  }

  function modalTemplate(c) {
    const chapterRows = c.chapters
      .map(
        (ch) => `<div class="chapter-row" data-ch="${ch.n}">
          <span class="ch-n">${ch.n}</span>
          <div>
            <div class="ch-title">${esc(ch.t)}</div>
            ${ch.sub ? `<div class="ch-sub">${esc(ch.sub)}</div>` : ""}
          </div>
          <div class="ch-right">
            <span class="ch-meta">${esc(ch.meta)}</span>
            ${ch.lab ? `<span class="ch-lab">${esc(ch.lab)}</span>` : ""}
          </div>
        </div>`
      )
      .join("");

    const learn = c.learn.map((x) => `<li>${esc(x)}</li>`).join("");
    const extras = c.extras
      .map((e) => `<div class="extra"><span class="ex-k">${esc(e.k)}</span><span class="ex-v">${esc(e.v)}</span></div>`)
      .join("");
    const labs = c.labs
      .map(
        (l, i) => `<div class="lab-item"><span class="lab-n">${String(i + 1).padStart(2, "0")}</span><span>${esc(l)}</span></div>`
      )
      .join("");
    const stats = c.modalStats.map((s) => `<div class="mstat"><b>${esc(s.v)}</b><span>${esc(s.l)}</span></div>`).join("");

    return `<button class="modal-close" type="button" aria-label="Ders dosyasını kapat">${icon("x")}</button>
      <div class="modal-scroll">
        <div class="modal-top">
          <span class="pill pill-num">DERS ${c.num} / ${String(HUB.courses.length).padStart(2, "0")}</span>
          <span class="pill">${esc(c.category)}</span>
          <span class="pill">${icon(c.audio ? "volume" : "grid")}${esc(c.badge)}</span>
        </div>
        <p class="modal-kicker">${esc(c.kicker)}</p>
        <h2 class="modal-title" id="modal-title"><span class="line m1">${esc(c.title1)}</span><span class="line m2">${esc(c.title2)}</span></h2>
        <p class="modal-desc">${esc(c.desc)}</p>
        <div class="modal-stats">${stats}</div>
        <div class="modal-cols">
          <section aria-label="Neler öğrenilir?">
            <h3 class="block-title">Neler öğrenilir? <span>· ${c.learn.length} başlık</span></h3>
            <ul class="learn-list">${learn}</ul>
          </section>
          <section aria-label="Ansiklopedi ve kaynaklar">
            <h3 class="block-title">Ansiklopedi &amp; kaynaklar</h3>
            <div class="extras">${extras}</div>
          </section>
        </div>
        <section class="modal-block" aria-label="Laboratuvarlar">
          <h3 class="block-title">Laboratuvarlar <span>· ${c.labs.length} interaktif lab</span></h3>
          <div class="lab-grid">${labs}</div>
        </section>
        <section class="modal-block" aria-label="İçerik haritası">
          <h3 class="block-title">İçerik haritası <span>· ${c.chapters.length} bölüm</span></h3>
          <div class="chapter-list">${chapterRows}</div>
        </section>
      </div>
      <div class="modal-bar">
        <span class="modal-bar-note">Canlı site yeni sekmede açılır · GitHub Pages</span>
        <a class="btn-accent" href="${c.url}" target="_blank" rel="noopener" data-visit="${c.id}">Derse Başla ${icon("arrow-up-right")}</a>
        <a class="btn-outline" href="${c.repo}" target="_blank" rel="noopener">${icon("github")} GitHub</a>
        <button class="btn-outline" type="button" data-copy-link>${icon("copy")} Bağlantıyı kopyala</button>
      </div>`;
  }

  function courseShareUrl(c) {
    const base = HUB.brand.site.endsWith("/") ? HUB.brand.site : `${HUB.brand.site}/`;
    return `${base}#ders/${c.id}`;
  }

  function setHash(hash) {
    try {
      if (hash) {
        history.replaceState(null, "", hash);
      } else {
        history.replaceState(null, "", location.href.split("#")[0]);
      }
    } catch (_) {
      /* file:// gibi kısıtlı ortamlarda adres çubuğunu güncellemeden devam et */
    }
  }

  function openCourse(id, opts = {}) {
    const c = courseById.get(id);
    if (!c) return;
    if (paletteDialog.open) paletteDialog.close();
    modalCard.style.setProperty("--a", c.accent);
    modalCard.style.setProperty("--g1", c.grad[0]);
    modalCard.style.setProperty("--g2", c.grad[1]);
    modalCard.innerHTML = modalTemplate(c);
    if (!courseDialog.open) courseDialog.showModal();
    syncBodyLock();
    setHash(`#ders/${c.id}`);

    const scroll = $(".modal-scroll", modalCard);
    scroll.scrollTop = 0;

    $(".modal-close", modalCard).addEventListener("click", closeCourse);
    $("[data-copy-link]", modalCard).addEventListener("click", () => copyText(courseShareUrl(c)));

    if (opts.chapter != null) {
      const row = modalCard.querySelector(`.chapter-row[data-ch="${opts.chapter}"]`);
      if (row) {
        requestAnimationFrame(() => {
          const top = Math.max(0, row.offsetTop - 140);
          scroll.scrollTo({ top, behavior: reduceMotion.matches ? "auto" : "smooth" });
          row.classList.remove("flash");
          void row.offsetWidth;
          row.classList.add("flash");
        });
      }
    }
  }

  function closeCourse() {
    if (courseDialog.open) courseDialog.close();
  }

  courseDialog.addEventListener("close", () => {
    syncBodyLock();
    if (/^#ders\//.test(location.hash)) setHash("");
  });
  courseDialog.addEventListener("click", (e) => {
    if (e.target === courseDialog) closeCourse();
  });

  /* ---------- Pano + bildirim ---------- */
  let toastTimer = 0;
  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.innerHTML = `${icon("check")}<span>${esc(msg)}</span>`;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
  }

  function copyText(text) {
    const fallback = () => {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
      } catch (_) {
        return false;
      }
    };
    const done = (ok) => toast(ok ? "Bağlantı kopyalandı" : "Kopyalanamadı — adres çubuğundan kopyalayabilirsin");
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => done(true), () => done(fallback()));
    } else {
      done(fallback());
    }
  }

  /* ---------- Komut paleti ---------- */
  const paletteIndex = [];
  HUB.courses.forEach((c) => {
    paletteIndex.push({
      type: "course",
      course: c,
      label: c.name,
      sub: `${c.category} · ${c.num} · ${c.cardStats[0].v} ${c.cardStats[0].l}`,
      icon: c.icon,
      hay: fold(`${c.name} ${c.category} ${c.chip} ${c.blurb} ${c.keywords || ""}`),
    });
    c.chapters.forEach((ch) => {
      paletteIndex.push({
        type: "chapter",
        course: c,
        label: ch.t,
        sub: `Bölüm ${ch.n} · ${c.name}${ch.lab ? ` · Lab: ${ch.lab}` : ""}`,
        icon: "book",
        chapter: ch.n,
        hay: fold(`${ch.t} ${ch.sub || ""} ${ch.lab || ""} ${ch.meta || ""} bölüm ${ch.n} ${c.name}`),
      });
    });
    c.labs.forEach((lab, i) => {
      paletteIndex.push({
        type: "lab",
        course: c,
        label: lab,
        sub: `Laboratuvar ${String(i + 1).padStart(2, "0")} · ${c.name}`,
        icon: "grid",
        hay: fold(`${lab} laboratuvar lab ${c.name} ${c.chip}`),
      });
    });
  });

  const PALETTE_GROUPS = [
    { type: "course", label: "Dersler" },
    { type: "chapter", label: "Bölümler" },
    { type: "lab", label: "Laboratuvarlar" },
  ];
  let paletteActive = 0;
  let paletteFlat = [];

  function paletteSearch(q) {
    const toks = tokenize(q);
    const score = (it, labelF) => {
      if (!toks.length) return 0;
      if (labelF.startsWith(toks[0])) return 0;
      if (labelF.includes(toks[0])) return 1;
      return 2;
    };
    const pool = paletteIndex
      .map((it) => {
        const labelF = fold(it.label);
        if (toks.length && !matchesAll(it.hay, toks)) return null;
        return { it, s: score(it, labelF) };
      })
      .filter(Boolean);
    const order = { course: 0, chapter: 1, lab: 2 };
    pool.sort((a, b) => order[a.it.type] - order[b.it.type] || a.s - b.s);
    return pool.slice(0, 18).map((x) => x.it);
  }

  function renderPalette() {
    const q = paletteInput.value;
    const results = paletteSearch(q);
    paletteFlat = results;
    paletteActive = 0;
    if (!results.length) {
      paletteResults.innerHTML = `<div class="palette-empty"><strong>Sonuç bulunamadı</strong>“${esc(
        q.trim()
      )}” ile eşleşen ders, bölüm ya da laboratuvar yok. Farklı bir kelime dene.</div>`;
      return;
    }
    let html = "";
    let idx = 0;
    PALETTE_GROUPS.forEach((g) => {
      const items = results.filter((r) => r.type === g.type);
      if (!items.length) return;
      html += `<div class="palette-group-label">${g.label} <span style="opacity:.6">· ${items.length}</span></div>`;
      items.forEach((it) => {
        const i = idx;
        html += `<button class="palette-item${i === 0 ? " is-active" : ""}" type="button" role="option" aria-selected="${i === 0}" data-palette-i="${i}" data-open-course="${
          it.course.id
        }"${it.chapter != null ? ` data-chapter="${it.chapter}"` : ""} style="--a:${it.course.accent}">
          <span class="pi-dot">${icon(it.icon)}</span>
          <span class="pi-main"><span class="pi-label">${esc(it.label)}</span><span class="pi-sub">${esc(it.sub)}</span></span>
          <span class="pi-enter">AÇ ↵</span>
        </button>`;
        idx += 1;
      });
    });
    paletteResults.innerHTML = html;
  }

  function setPaletteActive(next) {
    if (!paletteFlat.length) return;
    paletteActive = (next + paletteFlat.length) % paletteFlat.length;
    $$(".palette-item", paletteResults).forEach((el) => {
      const on = Number(el.dataset.paletteI) === paletteActive;
      el.classList.toggle("is-active", on);
      el.setAttribute("aria-selected", String(on));
      if (on) el.scrollIntoView({ block: "nearest" });
    });
  }

  function openPalette() {
    if (courseDialog.open) return;
    if (!paletteDialog.open) paletteDialog.showModal();
    syncBodyLock();
    paletteInput.value = "";
    renderPalette();
    requestAnimationFrame(() => paletteInput.focus());
  }
  function closePalette() {
    if (paletteDialog.open) paletteDialog.close();
  }

  paletteInput.addEventListener("input", renderPalette);
  paletteInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setPaletteActive(paletteActive + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setPaletteActive(paletteActive - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const it = paletteFlat[paletteActive];
      if (it) {
        closePalette();
        openCourse(it.course.id, { chapter: it.chapter ?? null });
      }
    }
  });
  paletteResults.addEventListener("mousemove", (e) => {
    const item = e.target.closest(".palette-item");
    if (!item) return;
    const i = Number(item.dataset.paletteI);
    if (i !== paletteActive) setPaletteActive(i);
  });
  paletteDialog.addEventListener("close", syncBodyLock);
  paletteDialog.addEventListener("click", (e) => {
    if (e.target === paletteDialog) closePalette();
  });

  /* ---------- Global olaylar ---------- */
  document.addEventListener("click", (e) => {
    const openEl = e.target.closest("[data-open-course]");
    if (openEl) {
      if (paletteDialog.open) closePalette();
      const chapter = openEl.dataset.chapter;
      openCourse(openEl.dataset.openCourse, { chapter: chapter != null ? chapter : null });
      return;
    }
    const visitEl = e.target.closest("[data-visit]");
    if (visitEl) markVisited(visitEl.dataset.visit);
  });

  $$("[data-open-search]").forEach((btn) =>
    btn.addEventListener("click", () => {
      if (!courseDialog.open) openPalette();
    })
  );

  document.addEventListener("keydown", (e) => {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && !e.altKey && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (courseDialog.open) return;
      if (paletteDialog.open) {
        paletteInput.focus();
        paletteInput.select();
      } else {
        openPalette();
      }
      return;
    }
    if (e.key === "/" && !mod && !e.altKey) {
      const t = e.target;
      const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if (!typing && !courseDialog.open && !paletteDialog.open) {
        e.preventDefault();
        openPalette();
      }
    }
  });

  const resetBtn = $("#reset-hub");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state = { visited: {}, last: null };
      try {
        localStorage.removeItem(STORE_KEY);
      } catch (_) {
        /* yoksay */
      }
      updateVisitedUI();
      toast("Hub geçmişi sıfırlandı");
    });
  }

  function handleInitialHash() {
    const m = location.hash.match(/^#ders\/([a-z0-9-]+)$/i);
    if (m && courseById.has(m[1])) openCourse(m[1]);
  }

  /* ---------- Başlık durumu + bölüm vurgusu ---------- */
  function initHeader() {
    const header = $("#site-header");
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const links = $$(".main-nav a");
    const clear = () => links.forEach((a) => a.classList.remove("is-active"));
    if (!("IntersectionObserver" in window)) return;
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          if (id === "top") {
            clear();
            return;
          }
          links.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === id));
        });
      },
      { rootMargin: "-42% 0px -50% 0px", threshold: 0 }
    );
    ["top", "dersler", "yol", "nasil"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------- Kapak: yörünge tuvali ---------- */
  function initOrbit() {
    const orbit = $("#orbit");
    const canvas = $("#orbit-canvas");
    if (!orbit || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const ACCENTS = ["#5ad7e8", "#6d9bff", "#5be38f", "#f6b64e"];
    const nodes = [
      { x: 0.231, y: 0.231, color: "#5ad7e8" }, // Gigabit'e — sol üst
      { x: 0.769, y: 0.231, color: "#6d9bff" }, // Ağ'a — sağ üst
      { x: 0.769, y: 0.769, color: "#f6b64e" }, // Telden Göreve — sağ alt
      { x: 0.231, y: 0.769, color: "#5be38f" }, // Radara — sol alt
    ];
    const particles = Array.from({ length: 42 }, (_, i) => {
      const r = (n) => {
        const v = Math.sin((i + 1) * n * 12.9898) * 43758.5453;
        return v - Math.floor(v);
      };
      return {
        x: 0.08 + r(1) * 0.84,
        y: 0.08 + r(2) * 0.84,
        rad: 0.7 + r(3) * 1.5,
        phase: r(4) * Math.PI * 2,
        speed: 0.25 + r(5) * 0.55,
        drift: 0.006 + r(6) * 0.014,
        alpha: 0.1 + r(7) * 0.26,
        tint: i % 7 === 0 ? ACCENTS[i % 4] : "#cfe0ff",
      };
    });

    let size = 560;
    let dpr = 1;
    let visible = true;
    let raf = 0;
    let start = performance.now();

    function hexToRgba(hex, a) {
      const h = hex.replace("#", "");
      const n = parseInt(h.length === 3 ? h.split("").map((x) => x + x).join("") : h, 16);
      return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
    }

    function resize() {
      const rect = orbit.getBoundingClientRect();
      size = Math.max(240, Math.round(rect.width || 560));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(time) {
      const S = size;
      const cx = S / 2;
      const cy = S / 2;
      const r1 = Math.hypot(0.269, 0.269) * S; // düğümlerin oturduğu ana yörünge
      ctx.clearRect(0, 0, S, S);

      /* Halkalar */
      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(148,178,255,0.16)";
      ctx.beginPath();
      ctx.arc(cx, cy, r1, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(148,178,255,0.2)";
      ctx.beginPath();
      ctx.arc(cx, cy, r1 + 7, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(148,178,255,0.15)";
      ctx.setLineDash([2, 8]);
      ctx.lineDashOffset = -time * 7;
      ctx.beginPath();
      ctx.arc(cx, cy, S * 0.272, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = "rgba(148,178,255,0.11)";
      ctx.beginPath();
      ctx.arc(cx, cy, S * 0.468, 0, Math.PI * 2);
      ctx.stroke();

      /* Kadran çentikleri */
      const rTick = S * 0.468;
      for (let i = 0; i < 72; i += 1) {
        const a = (i / 72) * Math.PI * 2 + time * 0.02;
        const major = i % 6 === 0;
        const len = major ? 7 : 3;
        ctx.strokeStyle = major ? "rgba(148,178,255,0.3)" : "rgba(148,178,255,0.14)";
        ctx.lineWidth = major ? 1.2 : 1;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * (rTick + 3), cy + Math.sin(a) * (rTick + 3));
        ctx.lineTo(cx + Math.cos(a) * (rTick + 3 + len), cy + Math.sin(a) * (rTick + 3 + len));
        ctx.stroke();
      }
      ctx.restore();

      /* Merkezden düğümlere bağlantı çizgileri + akan sinyal */
      nodes.forEach((n, k) => {
        const nx = n.x * S;
        const ny = n.y * S;
        const g = ctx.createLinearGradient(cx, cy, nx, ny);
        g.addColorStop(0, hexToRgba(n.color, 0));
        g.addColorStop(0.5, hexToRgba(n.color, 0.16));
        g.addColorStop(1, hexToRgba(n.color, 0.5));
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nx, ny);
        ctx.stroke();

        const p = ((time * 0.24 + k * 0.25) % 1 + 1) % 1;
        if (p > 0.14) {
          const px = cx + (nx - cx) * p;
          const py = cy + (ny - cy) * p;
          const fade = Math.sin(Math.PI * Math.min(1, (p - 0.14) / 0.86)) * 0.9 + 0.1;
          ctx.save();
          ctx.shadowColor = n.color;
          ctx.shadowBlur = 14;
          ctx.fillStyle = hexToRgba(n.color, 0.92 * fade);
          ctx.beginPath();
          ctx.arc(px, py, S * 0.0058 + 1.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      /* Ana yörüngede dönen renkli kuyruklar */
      const segs = 18;
      ACCENTS.forEach((color, k) => {
        const head = time * 0.2 + k * (Math.PI / 2) + 0.35;
        const span = 0.62;
        for (let i = 0; i < segs; i += 1) {
          const a0 = head - span * (1 - i / segs);
          const a1 = head - span * (1 - (i + 1) / segs);
          const alpha = Math.pow((i + 1) / segs, 2) * 0.55;
          ctx.strokeStyle = hexToRgba(color, alpha);
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, r1, a0, a1);
          ctx.stroke();
        }
        ctx.save();
        ctx.shadowColor = color;
        ctx.shadowBlur = 16;
        ctx.fillStyle = hexToRgba(color, 0.95);
        ctx.beginPath();
        ctx.arc(cx + Math.cos(head) * r1, cy + Math.sin(head) * r1, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      /* Düğüm hâleleri (çiplerin arkasında) */
      nodes.forEach((n, k) => {
        const nx = n.x * S;
        const ny = n.y * S;
        const pulse = 0.5 + 0.5 * Math.sin(time * 1.5 + k * 1.7);
        const hr = S * 0.085 + pulse * S * 0.022;
        const glow = ctx.createRadialGradient(nx, ny, 0, nx, ny, hr * 2.1);
        glow.addColorStop(0, hexToRgba(n.color, 0.22));
        glow.addColorStop(0.55, hexToRgba(n.color, 0.08));
        glow.addColorStop(1, hexToRgba(n.color, 0));
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(nx, ny, hr * 2.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = hexToRgba(n.color, 0.34 * (1 - pulse * 0.55));
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(nx, ny, hr + pulse * S * 0.018, 0, Math.PI * 2);
        ctx.stroke();
      });

      /* Serbest parçacıklar */
      particles.forEach((p) => {
        const px = (p.x + Math.sin(time * p.speed + p.phase) * p.drift) * S;
        const py = (p.y + Math.cos(time * p.speed * 0.8 + p.phase * 1.4) * p.drift) * S;
        const tw = 0.65 + 0.35 * Math.sin(time * 0.9 + p.phase * 3.1);
        ctx.fillStyle = hexToRgba(p.tint, p.alpha * tw);
        ctx.beginPath();
        ctx.arc(px, py, p.rad, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function frame(now) {
      if (!visible) {
        raf = 0;
        return;
      }
      draw((now - start) / 1000);
      raf = requestAnimationFrame(frame);
    }

    function play() {
      if (reduceMotion.matches) return;
      if (!raf && visible) raf = requestAnimationFrame(frame);
    }
    function stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    resize();
    draw(0);
    if (reduceMotion.matches) {
      draw(0);
    } else {
      play();
    }

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => {
        resize();
        draw(raf ? (performance.now() - start) / 1000 : 0);
      });
      ro.observe(orbit);
    } else {
      window.addEventListener("resize", () => {
        resize();
        draw(0);
      });
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
          if (visible) play();
          else stop();
        },
        { threshold: 0.02 }
      );
      io.observe(orbit);
    }
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else if (visible) play();
    });
    if (reduceMotion.addEventListener) {
      reduceMotion.addEventListener("change", () => {
        if (reduceMotion.matches) {
          stop();
          draw(0);
        } else {
          play();
        }
      });
    }
  }

  /* ---------- Kapak: dalga tuvali ---------- */
  function initWaves() {
    const canvas = $("#hero-waves");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const hero = canvas.parentElement;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let start = performance.now();
    let grad = null;

    const layers = [
      { amp: 0.15, len: 0.85, speed: 0.5, y: 0.6, alpha: 0.5, lw: 1.7, glow: 9 },
      { amp: 0.1, len: 0.52, speed: -0.36, y: 0.69, alpha: 0.28, lw: 1.25, glow: 0 },
      { amp: 0.19, len: 1.3, speed: 0.26, y: 0.78, alpha: 0.16, lw: 1.15, glow: 0 },
    ];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(300, Math.round(rect.width));
      h = Math.max(120, Math.round(rect.height));
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "#f6b64e");
      grad.addColorStop(0.42, "#5ad7e8");
      grad.addColorStop(0.75, "#6d9bff");
      grad.addColorStop(1, "#5be38f");
    }

    function draw(time) {
      if (!w || !h || !grad) return;
      ctx.clearRect(0, 0, w, h);
      layers.forEach((L, li) => {
        ctx.beginPath();
        const step = Math.max(5, Math.round(w / 220));
        for (let x = 0; x <= w; x += step) {
          const u = x / w;
          const env = Math.pow(Math.sin(Math.PI * u), 0.8);
          const primary = Math.sin(u * Math.PI * 2 * L.len + time * L.speed + li * 1.25) * L.amp * env;
          const ripple = Math.sin(u * Math.PI * 2 * L.len * 2.35 - time * L.speed * 0.7 + li) * L.amp * 0.22 * env;
          const y = h * L.y + (primary + ripple) * h;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.globalAlpha = L.alpha;
        ctx.lineWidth = L.lw;
        if (L.glow) {
          ctx.shadowColor = "rgba(90,215,232,0.7)";
          ctx.shadowBlur = L.glow;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      });
    }

    function frame(now) {
      if (!visible) {
        raf = 0;
        return;
      }
      draw((now - start) / 1000);
      raf = requestAnimationFrame(frame);
    }
    function play() {
      if (reduceMotion.matches) return;
      if (!raf && visible) raf = requestAnimationFrame(frame);
    }
    function stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    resize();
    draw(0);
    play();

    if ("ResizeObserver" in window) {
      new ResizeObserver(() => {
        resize();
        draw(raf ? (performance.now() - start) / 1000 : 0);
      }).observe(canvas);
    } else {
      window.addEventListener("resize", () => {
        resize();
        draw(0);
      });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
          if (visible) play();
          else stop();
        },
        { threshold: 0.02 }
      ).observe(hero);
    }
    if (reduceMotion.addEventListener) {
      reduceMotion.addEventListener("change", () => {
        if (reduceMotion.matches) {
          stop();
          draw(0);
        } else {
          play();
        }
      });
    }
  }

  /* ---------- Başlat ---------- */
  function init() {
    loadState();
    applyDynamicCopy();
    renderOrbitChips();
    renderCards();
    renderPath();
    renderFeatures();
    renderFooter();
    stagger(".course-card", 70);
    stagger(".path-step", 90);
    stagger(".feature-card", 80);
    initReveal();
    initCountUp();
    initCatalog();
    updateVisitedUI();
    initHeader();
    initOrbit();
    initWaves();
    handleInitialHash();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
