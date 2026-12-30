import {
  I18N,
  escapeHtml,
  pick,
  getThemeIcon,
  renderPortfolio,
  renderProjectModalContent,
} from './render.js';

const state = {
  data: null,
  lang: 'zh',
  theme: 'light',
  activeProjectId: null,
  lightboxIndex: -1,
  lastFocus: null,
};

let toastTimer = null;

function readStorage(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

function showToast(message) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2400);
}

function applyTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  const metaTheme = document.getElementById('meta-theme-color');
  if (metaTheme) {
    metaTheme.setAttribute('content', state.theme === 'light' ? '#f6f8fb' : '#0b0d14');
  }
  const icon = document.getElementById('theme-icon');
  const btn = document.getElementById('theme-toggle');
  if (icon) icon.innerHTML = getThemeIcon(state.theme);
  if (btn) {
    const label = state.theme === 'light' ? I18N[state.lang].themeToDark : I18N[state.lang].themeToLight;
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }
  writeStorage('portfolio_theme', state.theme);
}

function renderChrome() {
  const t = I18N[state.lang];
  const p = state.data?.profile;

  document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
  if (state.data) {
    document.title = pick(state.data.site.title, state.lang);
  }

  const brandName = document.getElementById('brand-name');
  if (brandName && p) brandName.textContent = pick(p.displayName, state.lang);

  const navHtml = t.nav
    .map((item) => `<a class="nav-link" href="#${escapeHtml(item.id)}">${escapeHtml(item.label)}</a>`)
    .join('');
  const desktopNav = document.getElementById('desktop-nav');
  const mobileNav = document.getElementById('mobile-nav');
  if (desktopNav) desktopNav.innerHTML = navHtml;
  if (mobileNav) mobileNav.innerHTML = navHtml;

  const langLabel = document.getElementById('lang-label');
  if (langLabel) langLabel.textContent = t.langSwitch;

  const printLabel = document.getElementById('print-label');
  if (printLabel) printLabel.textContent = t.exportPdf;

  const skip = document.querySelector('.skip-link');
  if (skip) skip.textContent = t.skipToContent;

  const footerInner = document.getElementById('footer-inner');
  if (footerInner) {
    footerInner.innerHTML = `<span>${escapeHtml(t.footerLeft)}</span><span>${escapeHtml(t.footerRight)}</span>`;
  }

  applyTheme(state.theme);
}

function renderAll() {
  if (!state.data) return;
  renderChrome();
  const app = document.getElementById('app');
  if (app) app.innerHTML = renderPortfolio(state.data, state.lang);

  if (state.activeProjectId) {
    populateModal(state.activeProjectId);
  }
}

function getActiveProject() {
  if (!state.data || !state.activeProjectId) return null;
  return state.data.featuredProjects.find((p) => p.id === state.activeProjectId) || null;
}

function populateModal(projectId) {
  const proj = state.data?.featuredProjects.find((p) => p.id === projectId);
  if (!proj) return false;
  const content = renderProjectModalContent(proj, state.lang);
  document.getElementById('modal-meta').innerHTML = content.metaHtml;
  document.getElementById('modal-title').textContent = content.title;
  document.getElementById('modal-body').innerHTML = content.bodyHtml;
  document.getElementById('modal-footer').innerHTML = content.footerHtml;
  return true;
}

function openProjectModal(projectId, triggerEl) {
  if (!populateModal(projectId)) return;
  state.activeProjectId = projectId;
  state.lastFocus = triggerEl || document.activeElement;
  const modal = document.getElementById('project-modal');
  modal.hidden = false;
  document.body.classList.add('modal-open');
  document.getElementById('modal-close').focus();
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (modal.hidden) return;
  modal.hidden = true;
  state.activeProjectId = null;
  document.body.classList.remove('modal-open');
  if (state.lastFocus && typeof state.lastFocus.focus === 'function') {
    state.lastFocus.focus();
  }
  state.lastFocus = null;
}

function openLightbox(index) {
  const proj = getActiveProject();
  if (!proj || !proj.gallery?.length) return;
  const total = proj.gallery.length;
  state.lightboxIndex = ((index % total) + total) % total;
  const item = proj.gallery[state.lightboxIndex];
  const img = document.getElementById('lightbox-img');
  img.src = item.src;
  img.alt = pick(item.caption, state.lang);
  document.getElementById('lightbox-caption').textContent = `${state.lightboxIndex + 1} / ${total} · ${pick(item.caption, state.lang)}`;
  document.getElementById('lightbox').hidden = false;
  document.getElementById('lightbox-close').focus();
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb.hidden) return;
  lb.hidden = true;
  state.lightboxIndex = -1;
}

async function copyEmail(email) {
  const t = I18N[state.lang];
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(email);
    } else {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(`${t.emailCopied}${email}`);
  } catch {
    showToast(email);
  }
}

function bindEvents() {
  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    writeStorage('portfolio_lang', state.lang);
    renderAll();
    if (!document.getElementById('lightbox').hidden && state.lightboxIndex >= 0) {
      openLightbox(state.lightboxIndex);
    }
  });

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('print-btn')?.addEventListener('click', () => {
    window.print();
  });

  const menuBtn = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  menuBtn?.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  mobileNav?.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      mobileNav.classList.remove('is-open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-project]');
    if (openBtn) {
      openProjectModal(openBtn.getAttribute('data-open-project'), openBtn);
      return;
    }

    const copyBtn = e.target.closest('[data-copy-email]');
    if (copyBtn) {
      copyEmail(copyBtn.getAttribute('data-copy-email'));
      return;
    }

    const lbBtn = e.target.closest('[data-lightbox-index]');
    if (lbBtn) {
      openLightbox(Number(lbBtn.getAttribute('data-lightbox-index')));
      return;
    }

    if (e.target.closest('#modal-close') || e.target.closest('#modal-close-footer')) {
      closeProjectModal();
      return;
    }

    if (e.target.id === 'project-modal') {
      closeProjectModal();
      return;
    }

    if (e.target.id === 'lightbox' || e.target.closest('#lightbox-close')) {
      closeLightbox();
      return;
    }

    if (e.target.closest('#lightbox-prev')) {
      openLightbox(state.lightboxIndex - 1);
      return;
    }

    if (e.target.closest('#lightbox-next')) {
      openLightbox(state.lightboxIndex + 1);
    }
  });

  document.addEventListener('keydown', (e) => {
    const lbOpen = !document.getElementById('lightbox').hidden;
    const modalOpen = !document.getElementById('project-modal').hidden;
    if (e.key === 'Escape') {
      if (lbOpen) closeLightbox();
      else if (modalOpen) closeProjectModal();
    } else if (lbOpen && e.key === 'ArrowLeft') {
      openLightbox(state.lightboxIndex - 1);
    } else if (lbOpen && e.key === 'ArrowRight') {
      openLightbox(state.lightboxIndex + 1);
    }
  });
}

async function init() {
  state.theme = readStorage('portfolio_theme', 'light') === 'dark' ? 'dark' : 'light';
  state.lang = readStorage('portfolio_lang', 'zh') === 'en' ? 'en' : 'zh';
  bindEvents();

  try {
    const res = await fetch('./data/portfolio.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.data = await res.json();
    renderAll();
  } catch (err) {
    console.error(err);
    renderChrome();
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = `<div class="container error-state">${escapeHtml(I18N[state.lang].loadError)}</div>`;
    }
  }
}

init();
