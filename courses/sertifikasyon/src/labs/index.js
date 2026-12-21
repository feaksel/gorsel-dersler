// Laboratuvar denetleyicisi: sol gezinme, modül yaşam döngüsü, aç/kapa
import { labList, labById } from '../data/labs.js';
import { hydrateIcons } from '../ui/icons.js';
import * as dal from './dal.js';
import * as traceability from './traceability.js';
import * as lifecycle from './lifecycle.js';
import * as do160 from './do160.js';
import * as do254 from './do254.js';
import * as ewis from './ewis.js';

const MODULES = {
  dal: { render: dal.render },
  traceability: { render: traceability.render },
  lifecycle: { render: lifecycle.render },
  do160: { render: do160.render },
  do254: { render: do254.render },
  ewis: { render: ewis.render },
};

export function createLabController(opts) {
  const { overlay, nav, main, topTitle, openChapterBtn, closeBtn, onClose, onLabChange, onGoChapter } = opts;
  let currentId = labList[0].id;
  let active = null;
  let opened = false;

  function renderNav() {
    nav.innerHTML = labList.map((l) => `
      <button class="lab-tab" data-lab="${l.id}" title="${l.title} — Bölüm ${String(l.chapter).padStart(2, '0')}">
        <span class="lt-no">${l.no}</span>
        <span><span class="lt-title">${l.title}</span><span class="lt-ch">BÖLÜM ${String(l.chapter).padStart(2, '0')} · ${l.tag}</span></span>
      </button>`).join('');
  }

  function destroyActive() {
    if (active && typeof active.destroy === 'function') {
      try { active.destroy(); } catch (err) { console.warn('Lab temizleme hatası:', err); }
    }
    active = null;
    main.innerHTML = '';
  }

  function renderCurrent() {
    destroyActive();
    const meta = labById[currentId];
    if (!meta) return;
    topTitle.textContent = meta.title;
    nav.querySelectorAll('.lab-tab').forEach((b) => b.classList.toggle('active', b.dataset.lab === currentId));
    openChapterBtn.dataset.chapter = String(meta.chapter);
    openChapterBtn.title = `Bölüm ${String(meta.chapter).padStart(2, '0')} · ${meta.title} bölümünü aç`;
    const mod = MODULES[currentId];
    try {
      active = mod.render(main, meta) || null;
    } catch (err) {
      console.error('Lab başlatma hatası:', err);
      main.innerHTML = `<div class="lab-head"><div class="lab-head-main"><span class="lab-tag">HATA</span><h2>Laboratuvar yüklenemedi</h2><p>${String(err && err.message || err)}</p></div></div>`;
    }
    hydrateIcons(main);
    const reset = main.querySelector('.lab-reset');
    if (reset) reset.addEventListener('click', () => renderCurrent());
    if (onLabChange) onLabChange(currentId);
    main.scrollTop = 0;
  }

  nav.addEventListener('click', (e) => {
    const btn = e.target.closest('.lab-tab');
    if (!btn) return;
    const id = btn.dataset.lab;
    if (!MODULES[id] || (id === currentId && opened)) return;
    currentId = id;
    renderCurrent();
  });

  closeBtn.addEventListener('click', () => api.close());
  openChapterBtn.addEventListener('click', () => {
    const ch = Number(openChapterBtn.dataset.chapter || 0);
    api.close();
    setTimeout(() => { if (onGoChapter) onGoChapter(ch); }, 40);
  });

  const api = {
    open(id) {
      if (id && MODULES[id]) currentId = id;
      opened = true;
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      renderCurrent();
    },
    close() {
      if (!opened) return;
      opened = false;
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
      destroyActive();
      if (onClose) onClose();
    },
    isOpen: () => opened,
    currentId: () => currentId,
    reload: renderCurrent,
  };

  renderNav();
  return api;
}
