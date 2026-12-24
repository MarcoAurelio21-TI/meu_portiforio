/* =========================================================
   js/main.js — Portfólio Marco.TI (v14)
   Navbar executiva + Sobre/KPIs v12 + Projetos dinâmicos
   ========================================================= */
(() => {
  'use strict';

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsIO = 'IntersectionObserver' in window;

  /* 0. HELPERS */
  const escapeHtml = (str = '') =>
    String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));

  const toastEl = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  const toastIcon = document.getElementById('toast-icon');
  let toastTimer = null;

  const showToast = (msg, type = 'success') => {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = msg;
    toastEl.dataset.type = type;
    if (toastIcon) toastIcon.textContent = type === 'error' ? '!' : '✓';
    toastEl.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 2600);
  };

  const OVERLAY_SELECTOR = '.modal-overlay.open, .preview-overlay.open, .lightbox-overlay.open';
  const lockScroll = () => {
    document.body.style.overflow = 'hidden';
  };
  const unlockScroll = () => {
    if (!document.querySelector(OVERLAY_SELECTOR)) {
      document.body.style.overflow = '';
    }
  };

  let lastFocus = null;
  const restoreFocus = () => {
    if (lastFocus && typeof lastFocus.focus === 'function' && document.contains(lastFocus)) {
      lastFocus.focus({ preventScroll: true });
    }
    lastFocus = null;
  };

  const setInert = (el, value) => {
    if (el && 'inert' in HTMLElement.prototype) el.inert = value;
  };

  /* 1. PROTEÇÃO CONTRA IMAGEM QUEBRADA */
  document
    .querySelectorAll(
      'img:not(#techmail-photo):not([id^="grad-photo-"]):not([id^="timeline-photo-"])'
    )
    .forEach((img) => {
      const markBroken = () => img.classList.add('is-broken');
      if (img.complete && img.naturalWidth === 0) {
        markBroken();
      } else {
        img.addEventListener('error', markBroken, { once: true });
      }
    });

  /* 1.1 BUSCADOR INTELIGENTE DA FOTO PRINCIPAL */
  const techmailPhoto = document.getElementById('techmail-photo');
  if (techmailPhoto) {
    const candidates = [
      'assets/img/foto01.jpg',
      'assets/img/foto01.jpeg',
      'assets/img/foto01.png',
      'assets/img/foto01.webp',
      'assets/img/foto01.JPG',
      'assets/img/foto01.JPEG',
      'assets/img/foto01.PNG',
      'assets/img/Foto01.jpg',
      'assets/img/Foto01.jpeg',
      'assets/img/Foto01.png',
      'assets/img/Foto01.webp',
      'assets/img/Foto01.JPG',
      'assets/img/Foto01.JPEG',
      'assets/img/Foto01.PNG',
      'assts/img/foto01.jpg',
      'assts/img/foto01.jpeg',
      'assts/img/foto01.png',
      'assts/img/foto01.webp',
      'assts/img/Foto01.jpg',
      'assts/img/Foto01.jpeg',
      'assts/img/Foto01.png',
      'assts/img/Foto01.webp',
      'assts/img/Foto01.JPG',
      'assts/img/Foto01.JPEG',
      'assts/img/Foto01.PNG',
      './assets/img/foto01.jpg',
      './assets/img/Foto01.jpg',
      './assts/img/Foto01.jpg'
    ];

    let idx = 0;
    const tryNext = () => {
      if (idx >= candidates.length) {
        techmailPhoto.classList.add('is-broken');
        return;
      }
      techmailPhoto.src = candidates[idx++];
    };

    techmailPhoto.addEventListener('error', tryNext);
    tryNext();
  }

  /* 1.1.1 BUSCADOR INTELIGENTE DAS FOTOS DA EXPERIÊNCIA / GALERIA */
  const buildPhotoCandidates = (baseNames) => {
    const dirs = ['assets/img/', 'assts/img/'];
    const exts = ['jpg', 'jpeg', 'png', 'webp', 'JPG'];
    const out = [];
    for (const dir of dirs) {
      for (const base of baseNames) {
        if (!base) continue;
        const lower = base.toLowerCase();
        const cap = base.charAt(0).toUpperCase() + base.slice(1);
        const names = Array.from(new Set([base, lower, cap]));
        for (const n of names) {
          for (const ext of exts) {
            out.push(`${dir}${n}.${ext}`);
          }
        }
      }
    }
    return Array.from(new Set(out));
  };

  const resolvePhotoSet = (selector, prefix) => {
    document.querySelectorAll(selector).forEach((img) => {
      let baseNames = [];

      const dataCands = img.dataset.candidates;
      if (dataCands) {
        baseNames = baseNames.concat(
          dataCands.split(',').map((s) => s.trim()).filter(Boolean)
        );
      }
      const dataPhoto = img.dataset.photo;
      if (dataPhoto) baseNames.push(dataPhoto.trim());

      const id = img.id || '';
      if (id.startsWith(prefix)) {
        const suffix = id.slice(prefix.length);
        if (suffix) {
          if (/^\d+$/.test(suffix)) {
            const n = Number(suffix);
            const pad = String(n).padStart(2, '0');
            baseNames.push(
              `foto${pad}`,
              `foto${n}`,
              `grad${pad}`,
              `grad${n}`,
              `formatura${pad}`,
              `formatura${n}`
            );
          } else {
            baseNames.push(suffix, `foto-${suffix}`, `foto_${suffix}`, `foto${suffix}`);
          }
        }
      }

      baseNames = Array.from(new Set(baseNames));
      if (!baseNames.length) return;

      const candidates = buildPhotoCandidates(baseNames);
      let idx = 0;

      const showGradFallback = () => {
        const parent = img.closest('.grad-item') || img.parentElement;
        if (!parent) return;
        img.style.display = 'none';
        img.classList.add('is-broken');
        let fb = parent.querySelector('.grad-fallback');
        if (!fb) {
          fb = document.createElement('div');
          fb.className = 'grad-fallback';
          fb.dataset.js = '1';
          const capEl = parent.querySelector('figcaption');
          const label = (capEl && capEl.textContent.trim()) || img.alt || 'Registro';
          fb.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="3"></rect>
              <circle cx="8.5" cy="8.5" r="1.6"></circle>
              <path d="M21 15l-5-5L5 21"></path>
            </svg>
            <span class="grad-fallback-code">IMG // NOT FOUND</span>
            <strong>${escapeHtml(label)}</strong>`;
          parent.appendChild(fb);
        } else {
          fb.style.display = '';
        }
      };

      const onError = () => {
        if (idx >= candidates.length) {
          img.removeEventListener('error', onError);
          if (prefix === 'grad-photo-') {
            showGradFallback();
          } else {
            img.classList.add('is-broken');
            img.style.opacity = '0.25';
          }
          return;
        }
        img.src = candidates[idx++];
      };

      img.addEventListener('error', onError);

      // Se carregar com sucesso, garante que fallback estático fique oculto
      img.addEventListener('load', () => {
        if (img.naturalWidth > 0) {
          const parent = img.closest('.grad-item') || img.parentElement;
          const fb = parent && parent.querySelector('.grad-fallback');
          if (fb) fb.style.display = 'none';
        }
      });

      if (img.complete && img.naturalWidth === 0) onError();
    });
  };

  resolvePhotoSet('[id^="timeline-photo-"]', 'timeline-photo-');
  resolvePhotoSet('[id^="grad-photo-"]', 'grad-photo-');

  /* 2. NAVBAR — MENU MOBILE + SCROLL (compacto / progresso / link ativo) */
  const navbar = document.querySelector('.navbar');
  const menuToggle = document.querySelector('.menu-toggle');
  const navList = document.querySelector('.nav-links');
  const backTop = document.querySelector('.back-to-top');

  const closeMobileMenu = () => {
    if (!navList || !menuToggle) return;
    navList.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  if (menuToggle && navList) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !navList.classList.contains('open');
      navList.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    navList.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeMobileMenu();
    });

    document.addEventListener('click', (e) => {
      if (!navList.classList.contains('open')) return;
      if (e.target.closest('.nav-links') || e.target.closest('.menu-toggle')) return;
      closeMobileMenu();
    });
  }

  const navLinks = Array.from(
    document.querySelectorAll('.nav-links a:not(.btn)[href^="#"]')
  );
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  let scrollTicking = false;
  const onScroll = () => {
    if (scrollTicking) return;
    scrollTicking = true;

    requestAnimationFrame(() => {
      const y = window.scrollY || window.pageYOffset || 0;

      if (navbar) {
        navbar.classList.toggle('is-scrolled', y > 24);
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        navbar.style.setProperty('--scroll-p', p.toFixed(4));
      }

      let currentId = '';
      const probe = y + 150;
      sections.forEach((sec) => {
        const top = sec.getBoundingClientRect().top + y;
        if (probe >= top) currentId = sec.id;
      });

      navLinks.forEach((a) => {
        const active = currentId && a.getAttribute('href') === `#${currentId}`;
        a.classList.toggle('is-active', Boolean(active));
      });

      if (backTop) backTop.classList.toggle('is-visible', y > 420);

      scrollTicking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* 3. REVEAL ON SCROLL */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if (!supportsIO || prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const io = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* 4. COPIAR E-MAIL */
  const copyText = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      /* fallback abaixo */
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  };

  document
    .querySelectorAll('[data-copy], #copy-email, [data-copy-email]')
    .forEach((btn) => {
      btn.addEventListener('click', async () => {
        let text = btn.dataset.copy || '';
        if (!text && btn.dataset.copyEmail) text = btn.dataset.copyEmail;
        if (!text) {
          const sel = btn.dataset.copyTarget;
          const target = sel
            ? document.querySelector(sel)
            : document.querySelector('.email-box-text');
          text = (target && target.textContent ? target.textContent : '').trim();
        }
        if (!text) return;

        const ok = await copyText(text);
        if (ok) {
          btn.classList.add('is-copied');
          showToast('E-mail copiado para a área de transferência!');
          window.setTimeout(() => btn.classList.remove('is-copied'), 1800);
        } else {
          showToast('Não foi possível copiar. Copie manualmente.', 'error');
        }
      });
    });

  /* 5. OVERLAYS (MODAL / PREVIEW / LIGHTBOX) */
  let modalCtx = null;
  const getModal = () => {
    if (modalCtx) return modalCtx;

    let overlay = document.querySelector('.modal-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'modal-overlay';
      overlay.innerHTML = `
        <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <span class="modal-kicker">// ARQUITETURA</span>
          <button type="button" class="modal-close" aria-label="Fechar">×</button>
          <h3 id="modal-title"></h3>
          <div class="modal-body"></div>
        </div>`;
      document.body.appendChild(overlay);
    }

    modalCtx = {
      overlay,
      kicker: overlay.querySelector('.modal-kicker'),
      title: overlay.querySelector('h3'),
      body: overlay.querySelector('.modal-body'),
      close: overlay.querySelector('.modal-close')
    };

    const ctx = modalCtx;
    if (ctx.close) ctx.close.addEventListener('click', closeModal);
    ctx.overlay.addEventListener('click', (e) => {
      if (e.target === ctx.overlay) closeModal();
    });
    setInert(ctx.overlay, true);
    return ctx;
  };

  const openModal = (project, trigger) => {
    if (!project) return;
    const m = getModal();
    lastFocus = trigger || document.activeElement;

    if (m.kicker) {
      const kicker =
        (project.categoriaLabel || 'Arquitetura').toString().toUpperCase();
      m.kicker.textContent = `// ${kicker}`;
    }
    if (m.title) m.title.textContent = project.modalTitle || project.titulo || 'Detalhes';
    if (m.body) {
      m.body.innerHTML =
        project.modalBody ||
        `<p>${escapeHtml(project.descricao || 'Sem descrição disponível.')}</p>`;
    }

    setInert(m.overlay, false);
    m.overlay.classList.add('open');
    lockScroll();
    if (m.close) m.close.focus({ preventScroll: true });
  };

  const closeModal = () => {
    if (!modalCtx || !modalCtx.overlay.classList.contains('open')) return;
    modalCtx.overlay.classList.remove('open');
    setInert(modalCtx.overlay, true);
    unlockScroll();
    restoreFocus();
  };

  let previewCtx = null;
  let previewTimer = null;
  const getPreview = () => {
    if (previewCtx) return previewCtx;

    let overlay = document.querySelector('.preview-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'preview-overlay';
      overlay.innerHTML = `
        <div class="preview-box" role="dialog" aria-modal="true" aria-label="Preview ao vivo">
          <div class="preview-chrome">
            <div class="preview-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="preview-url"></div>
            <div class="preview-actions">
              <a class="preview-open-btn" href="#" target="_blank" rel="noopener noreferrer">Abrir ↗</a>
              <button type="button" class="preview-close" aria-label="Fechar preview">×</button>
            </div>
          </div>
          <div class="preview-frame-wrap">
            <div class="preview-loader"><span class="spinner" aria-hidden="true"></span> Carregando preview…</div>
            <iframe title="Preview do projeto" loading="lazy" referrerpolicy="no-referrer"></iframe>
          </div>
          <div class="preview-foot">
            <span class="preview-hint">Preview ao vivo — interaja com o projeto</span>
            <span class="preview-foot-url"></span>
          </div>
        </div>`;
      document.body.appendChild(overlay);
    }

    previewCtx = {
      overlay,
      iframe: overlay.querySelector('iframe'),
      url: overlay.querySelector('.preview-url'),
      openBtn: overlay.querySelector('.preview-open-btn'),
      close: overlay.querySelector('.preview-close'),
      loader: overlay.querySelector('.preview-loader'),
      footUrl: overlay.querySelector('.preview-foot-url')
    };

    const ctx = previewCtx;
    if (ctx.close) ctx.close.addEventListener('click', closePreview);
    ctx.overlay.addEventListener('click', (e) => {
      if (e.target === ctx.overlay) closePreview();
    });
    if (ctx.iframe) {
      ctx.iframe.addEventListener('load', () => {
        if (
          ctx.iframe.src &&
          ctx.iframe.src !== 'about:blank' &&
          ctx.loader
        ) {
          ctx.loader.classList.add('is-done');
        }
      });
    }
    setInert(ctx.overlay, true);
    return ctx;
  };

  const openPreview = (url, title, trigger) => {
    if (!url) return;
    const c = getPreview();
    lastFocus = trigger || document.activeElement;

    if (c.url) c.url.textContent = url;
    if (c.footUrl) c.footUrl.textContent = url.replace(/^https?:\/\//, '');
    if (c.openBtn) c.openBtn.href = url;
    if (c.loader) c.loader.classList.remove('is-done');
    if (c.iframe) {
      c.iframe.title = title ? `Preview — ${title}` : 'Preview do projeto';
    }

    setInert(c.overlay, false);
    c.overlay.classList.add('open');
    lockScroll();

    if (c.iframe) c.iframe.src = url;

    window.clearTimeout(previewTimer);
    previewTimer = window.setTimeout(() => {
      if (c.loader) c.loader.classList.add('is-done');
    }, 12000);

    if (c.close) c.close.focus({ preventScroll: true });
  };

  const closePreview = () => {
    if (!previewCtx || !previewCtx.overlay.classList.contains('open')) return;
    window.clearTimeout(previewTimer);
    previewCtx.overlay.classList.remove('open');
    setInert(previewCtx.overlay, true);
    if (previewCtx.iframe) previewCtx.iframe.src = 'about:blank';
    if (previewCtx.loader) previewCtx.loader.classList.add('is-done');
    unlockScroll();
    restoreFocus();
  };

  let lightboxCtx = null;
  const getLightbox = () => {
    if (lightboxCtx) return lightboxCtx;

    let overlay = document.querySelector('.lightbox-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'lightbox-overlay';
      overlay.innerHTML = `
        <div class="lightbox-box" role="dialog" aria-modal="true" aria-label="Visualizar imagem">
          <button type="button" class="lightbox-close" aria-label="Fechar imagem">×</button>
          <img alt="">
          <div class="lightbox-caption"></div>
        </div>`;
      document.body.appendChild(overlay);
    }

    lightboxCtx = {
      overlay,
      img: overlay.querySelector('img'),
      caption: overlay.querySelector('.lightbox-caption'),
      close: overlay.querySelector('.lightbox-close')
    };

    const ctx = lightboxCtx;
    if (ctx.close) ctx.close.addEventListener('click', closeLightbox);
    ctx.overlay.addEventListener('click', (e) => {
      if (e.target === ctx.overlay) closeLightbox();
    });
    setInert(ctx.overlay, true);
    return ctx;
  };

  const openLightbox = (src, caption, trigger) => {
    if (!src) return;
    const c = getLightbox();
    lastFocus = trigger || document.activeElement;

    if (c.img) {
      c.img.src = src;
      c.img.alt = caption || 'Foto ampliada';
    }
    if (c.caption) c.caption.textContent = caption || '';

    setInert(c.overlay, false);
    c.overlay.classList.add('open');
    lockScroll();
    if (c.close) c.close.focus({ preventScroll: true });
  };

  const closeLightbox = () => {
    if (!lightboxCtx || !lightboxCtx.overlay.classList.contains('open')) return;
    lightboxCtx.overlay.classList.remove('open');
    setInert(lightboxCtx.overlay, true);
    unlockScroll();
    restoreFocus();
  };

  const closeAllOverlays = () => {
    closeLightbox();
    closePreview();
    closeModal();
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllOverlays();
      closeMobileMenu();
    }
  });

  /* 6. GALERIA DE FORMATURA — LIGHTBOX */
  document.querySelectorAll('.grad-item').forEach((item) => {
    if (!item.hasAttribute('role')) item.setAttribute('role', 'button');
    if (!item.hasAttribute('tabindex')) item.setAttribute('tabindex', '0');

    const open = () => {
      const img = item.querySelector('img');
      if (!img || !img.src || img.classList.contains('is-broken')) return;
      const capEl = item.querySelector('figcaption');
      const caption = (capEl && capEl.textContent.trim()) || img.alt || 'Foto';
      openLightbox(img.src, caption, item);
    };

    item.addEventListener('click', open);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  /* 7. PROJETOS — RENDERIZAÇÃO, FILTROS, SPOTLIGHT, MODAL E PREVIEW */
  const grid = document.querySelector('.projects-grid');
  const filterBar = document.querySelector('.filter-bar');
  const projectsById = new Map();

  const FALLBACK_ICON_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="#00E5FF" stroke-width="1.8"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="8 6 2 12 8 18"></polyline>
      <polyline points="16 6 22 12 16 18"></polyline>
      <line x1="14" y1="4" x2="10" y2="20"></line>
    </svg>`;

  const PROJECT_IMG_DIRS = [
    'assets/img/projects/',
    'assets/img/',
    'assts/img/projects/',
    'assts/img/',
    'assets/img/projetos/',
    'img/'
  ];

  const buildIconCandidates = (file) => {
    if (!file) return [];
    const clean = String(file).trim();
    if (!clean) return [];
    if (/^(https?:)?\/\//.test(clean) || clean.startsWith('data:')) return [clean];

    const names = [clean];
    if (/\s/.test(clean)) {
      names.push(clean.replace(/\s+/g, '_'));
      names.push(clean.replace(/\s+/g, '-'));
    }

    const out = [];
    for (const dir of PROJECT_IMG_DIRS) {
      for (const n of names) out.push(dir + n);
    }
    return Array.from(new Set(out));
  };

  const buildProjectCard = (p, index) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.dataset.category = p.categoria || 'outros';
    card.dataset.id = p.id || `proj-${index}`;
    card.style.setProperty('--i', index);

    const code = String(index + 1).padStart(2, '0');
    const tagsHtml = (p.tags || [])
      .map((t) => `<span>${escapeHtml(t)}</span>`)
      .join('');

    const linkHtml = p.link
      ? `<a class="project-link" href="${escapeHtml(p.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
          p.linkLabel || 'Abrir ↗'
        )}</a>`
      : '';

    const previewHtml = p.link
      ? `<button type="button" class="preview-btn" data-preview="${escapeHtml(
          p.link
        )}" data-title="${escapeHtml(p.titulo || 'Preview')}" title="Abrir preview ao vivo">
           <span class="live-dot" aria-hidden="true"></span>Preview
         </button>`
      : '';

    const modalBtnHtml = p.hasModal
      ? `<button type="button" class="modal-trigger modal-trigger-primary" data-modal="${escapeHtml(
          p.id || ''
        )}"><span aria-hidden="true">&lt;/&gt;</span> ${
          p.link ? 'Arquitetura técnica' : 'Ver arquitetura técnica'
        }</button>`
      : '';

    card.innerHTML = `
      <div class="project-cover">
        <div class="cover-grid" aria-hidden="true"></div>
        <span class="cover-corner tl" aria-hidden="true"></span>
        <span class="cover-corner tr" aria-hidden="true"></span>
        <span class="cover-corner bl" aria-hidden="true"></span>
        <div class="cover-ring" aria-hidden="true"></div>
        <span class="project-index">P-${code}</span>
        <span class="project-code" aria-hidden="true">${code}</span>
        <span class="project-cat-badge">${escapeHtml(
          p.categoriaLabel || p.categoria || 'Projeto'
        )}</span>
        <div class="project-icon-badge">
          <div class="icon-fallback" aria-hidden="true">${FALLBACK_ICON_SVG}</div>
          <img alt="Ícone do projeto ${escapeHtml(p.titulo || '')}" loading="lazy" decoding="async">
        </div>
      </div>
      <div class="project-body">
        <h3>${escapeHtml(p.titulo || 'Projeto')}</h3>
        <p>${escapeHtml(p.descricao || '')}</p>
        <div class="tags">${tagsHtml}</div>
        <div class="project-footer">
          ${previewHtml}
          ${linkHtml}
          ${modalBtnHtml}
        </div>
      </div>`;

    const img = card.querySelector('.project-icon-badge img');
    if (img) {
      if (p.imagem) img.dataset.file = p.imagem;
      else img.classList.add('is-hidden');
    }

    return card;
  };

  const initProjectImages = () => {
    if (!grid) return;
    grid.querySelectorAll('.project-icon-badge img[data-file]').forEach((img) => {
      const candidates = buildIconCandidates(img.dataset.file);
      if (!candidates.length) {
        img.classList.add('is-hidden');
        return;
      }
      let idx = 0;
      const fail = () => {
        if (idx >= candidates.length) {
          img.classList.add('is-hidden');
          img.removeEventListener('error', fail);
          return;
        }
        img.src = candidates[idx++];
      };
      img.addEventListener('error', fail);
      fail();
    });
  };

  const buildFilters = (projects) => {
    if (!filterBar) return;

    const cats = new Map();
    projects.forEach((p) => {
      const key = p.categoria || 'outros';
      if (!cats.has(key)) {
        const label = p.categoriaLabel || key.charAt(0).toUpperCase() + key.slice(1);
        cats.set(key, { label, count: 0 });
      }
      cats.get(key).count += 1;
    });

    const makeBtn = (key, label, count, active) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-btn${active ? ' active' : ''}`;
      btn.dataset.filter = key;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.innerHTML = `${escapeHtml(label)} <span class="filter-count">${count}</span>`;
      return btn;
    };

    filterBar.innerHTML = '';
    filterBar.appendChild(makeBtn('all', 'Todos', projects.length, true));
    cats.forEach((value, key) => {
      filterBar.appendChild(makeBtn(key, value.label, value.count, false));
    });
  };

  const applyFilter = (key) => {
    if (!grid) return;
    grid.classList.add('is-filtering');

    window.setTimeout(
      () => {
        grid.querySelectorAll('.project-card').forEach((card) => {
          const show = key === 'all' || card.dataset.category === key;
          card.classList.toggle('hidden', !show);
        });

        let i = 0;
        grid.querySelectorAll('.project-card:not(.hidden)').forEach((card) => {
          card.style.setProperty('--i', i++);
          card.style.animation = 'none';
          void card.offsetWidth;
          card.style.animation = '';
        });

        grid.classList.remove('is-filtering');
      },
      prefersReducedMotion ? 0 : 170
    );
  };

  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn || btn.classList.contains('active')) return;

      filterBar.querySelectorAll('.filter-btn').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      applyFilter(btn.dataset.filter || 'all');
    });
  }

  const renderProjects = (projects) => {
    if (!grid) return;
    grid.innerHTML = '';
    projectsById.clear();

    projects.forEach((p, i) => {
      if (p.id) projectsById.set(p.id, p);
      grid.appendChild(buildProjectCard(p, i));
    });

    initProjectImages();
    buildFilters(projects);
  };

  if (grid) {
    grid.addEventListener('click', (e) => {
      const modalBtn = e.target.closest('[data-modal]');
      if (modalBtn) {
        const id = modalBtn.dataset.modal;
        const project = projectsById.get(id);
        if (project) openModal(project, modalBtn);
        return;
      }

      const previewBtn = e.target.closest('.preview-btn');
      if (previewBtn) {
        openPreview(
          previewBtn.dataset.preview,
          previewBtn.dataset.title,
          previewBtn
        );
      }
    });

    if (!prefersReducedMotion) {
      grid.addEventListener(
        'pointermove',
        (e) => {
          const card = e.target.closest('.project-card');
          if (!card) return;
          const rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty('--mx', `${x.toFixed(2)}%`);
          card.style.setProperty('--my', `${y.toFixed(2)}%`);
        },
        { passive: true }
      );
    }
  }

  /* 7.1 FALLBACK EMBUTIDO (caso fetch falhe / file://) */
  const FALLBACK_PROJECTS = [
    {
      "id": "rpa-produtos",
      "titulo": "RPA de Cadastro de Produtos",
      "categoria": "automacao",
      "categoriaLabel": "Automação",
      "descricao": "Robô em Python para leitura, validação e cadastro automatizado de produtos com logs e tratamento de exceções.",
      "imagem": "rpa_produtos.png",
      "tags": ["Python", "RPA", "SQL"],
      "link": "https://automarco.github.io/rpa-produtos/",
      "linkLabel": "Ver no GitHub Pages ↗",
      "hasModal": true,
      "modalTitle": "Arquitetura — RPA de Cadastro de Produtos",
      "modalBody": "<p>Automação ponta a ponta para eliminar digitação manual e padronizar a entrada de produtos:</p><ul><li><strong>Entrada:</strong> leitura de planilhas/arquivos em lote com <code>pandas</code> e validação de colunas obrigatórias.</li><li><strong>Regras:</strong> normalização de campos, checagem de duplicidade e validação de tipos antes da carga.</li><li><strong>Persistência:</strong> inserção/atualização em banco via <code>SQL</code> com controle transacional.</li><li><strong>Confiabilidade:</strong> logs estruturados por execução, tratamento de exceções e relatório final de sucesso/erro.</li></ul>"
    },
    {
      "id": "hackman",
      "titulo": "Hackman — Automação & Segurança",
      "categoria": "automacao",
      "categoriaLabel": "Automação",
      "descricao": "Scripts de apoio a rotinas operacionais e validação de dados com foco em produtividade.",
      "imagem": "hackman.png",
      "tags": ["Automação", "Python"],
      "link": "https://automarco.github.io/hackman/",
      "linkLabel": "Ver no GitHub Pages ↗",
      "hasModal": true,
      "modalTitle": "Arquitetura — Hackman Automação & Segurança",
      "modalBody": "<p>Conjunto de scripts utilitários para acelerar rotinas operacionais e conferir integridade de dados:</p><ul><li><strong>Organização modular:</strong> funções independentes para tarefas batch, limpeza e validação.</li><li><strong>Execução segura:</strong> checagem prévia de pré-requisitos e geração de saída auditável.</li><li><strong>Stack:</strong> Python puro, manipulação de arquivos e automação de rotinas repetitivas.</li><li><strong>Uso:</strong> apoio ao time operacional com padronização de processos e redução de erro humano.</li></ul>"
    },
    {
      "id": "meu-perfil",
      "titulo": "Meu Perfil — Portal Web",
      "categoria": "web",
      "categoriaLabel": "Web",
      "descricao": "Página web responsiva para centralizar informações profissionais, links e projetos.",
      "imagem": "Meu_Perfil.png",
      "tags": ["HTML5", "CSS3", "JS"],
      "link": "https://automarco.github.io/meu-perfil/",
      "linkLabel": "Ver no GitHub Pages ↗",
      "hasModal": true,
      "modalTitle": "Arquitetura — Meu Perfil Portal Web",
      "modalBody": "<p>Portal estático e responsivo criado para consolidar presença profissional:</p><ul><li><strong>Estrutura:</strong> HTML5 semântico com seções claras de apresentação, links e contato.</li><li><strong>Estilo:</strong> CSS3 com Grid/Flexbox, breakpoints mobile-first e tipografia legível.</li><li><strong>Interatividade:</strong> JavaScript vanilla para navegação suave e pequenos comportamentos de UI.</li><li><strong>Deploy:</strong> 100% estático, sem build step, hospedado diretamente no GitHub Pages.</li></ul>"
    },
    {
      "id": "aula01",
      "titulo": "Aula 01 — Práticas de TI",
      "categoria": "web",
      "categoriaLabel": "Web",
      "descricao": "Material prático e laboratório introdutório de desenvolvimento web e organização de dados.",
      "imagem": "aula01.png",
      "tags": ["Web", "Estudos"],
      "link": "https://automarco.github.io/aula01/",
      "linkLabel": "Ver no GitHub Pages ↗",
      "hasModal": true,
      "modalTitle": "Arquitetura — Aula 01 Práticas de TI",
      "modalBody": "<p>Laboratório introdutório focado em fundamentos de web e organização de informação:</p><ul><li><strong>Front-end base:</strong> HTML5 semântico, CSS3 responsivo e organização de layout.</li><li><strong>Dados:</strong> estruturação de conteúdo e tabelas para exercícios práticos.</li><li><strong>Objetivo:</strong> consolidar boas práticas de marcação e estilo antes de frameworks.</li><li><strong>Publicação:</strong> página estática no GitHub Pages para consulta rápida.</li></ul>"
    },
    {
      "id": "poema",
      "titulo": "Poema Digital",
      "categoria": "criativo",
      "categoriaLabel": "Criativo",
      "descricao": "Projeto criativo unindo tipografia, layout responsivo e experimentação visual na web.",
      "imagem": "poema.png",
      "tags": ["Criativo", "HTML", "CSS"],
      "link": "https://automarco.github.io/poema/",
      "linkLabel": "Ver no GitHub Pages ↗",
      "hasModal": true,
      "modalTitle": "Arquitetura — Poema Digital",
      "modalBody": "<p>Experimento visual para explorar tipografia e composição na web:</p><ul><li><strong>Tipografia:</strong> hierarquia de fontes, espaçamento e ritmo de leitura.</li><li><strong>Layout:</strong> CSS responsivo com composição adaptável a diferentes telas.</li><li><strong>Minimalismo:</strong> zero dependências externas além de HTML/CSS puro.</li><li><strong>Publicação:</strong> estático e leve, pronto para GitHub Pages.</li></ul>"
    },
    {
      "id": "arquivo-morto",
      "titulo": "Arquivo Morto — Organizador",
      "categoria": "automacao",
      "categoriaLabel": "Automação",
      "descricao": "Solução para classificação e arquivamento automático de arquivos e documentos.",
      "imagem": "arquivo_morto.png",
      "tags": ["Python", "Automação"],
      "link": "https://automarco.github.io/arquivo-morto/",
      "linkLabel": "Ver no GitHub Pages ↗",
      "hasModal": true,
      "modalTitle": "Arquitetura — Arquivo Morto Organizador",
      "modalBody": "<p>Automação de limpeza e organização de diretórios com regras de classificação:</p><ul><li><strong>Varredura:</strong> leitura recursiva de pastas com <code>pathlib</code>/<code>os</code>.</li><li><strong>Classificação:</strong> regras por extensão, data e padrão de nome para separar documentos.</li><li><strong>Ação segura:</strong> movimentação/renomeação controlada com <code>shutil</code> e log de operações.</li><li><strong>Resultado:</strong> redução de bagunça operacional e rastreabilidade do que foi arquivado.</li></ul>"
    },
    {
      "id": "iot-robotica",
      "titulo": "Automação IoT & Robótica",
      "categoria": "automacao",
      "categoriaLabel": "Técnico • Automação",
      "descricao": "Prova de conceito integrando sensores, microcontroladores e automação de baixo custo.",
      "imagem": "Automação IoT (Robotica).png",
      "tags": ["IoT", "Robótica", "Automação"],
      "link": "",
      "hasModal": true,
      "modalTitle": "Arquitetura — Automação IoT & Robótica",
      "modalBody": "<p>Prova de conceito (PoC) de automação física integrando sensores e atuadores com lógica embarcada:</p><ul><li><strong>Hardware:</strong> microcontrolador (ESP32/Arduino), sensores de entrada e módulo de acionamento.</li><li><strong>Firmware:</strong> leitura contínua dos sensores, tratamento de ruído e tomada de decisão local.</li><li><strong>Comunicação:</strong> troca de dados via protocolo leve para monitoramento do estado do sistema.</li><li><strong>Objetivo:</strong> validar automação de baixo custo aplicável a rotinas de monitoramento e controle.</li></ul>"
    },
    {
      "id": "secure-mesh",
      "titulo": "Secure Mesh",
      "categoria": "web",
      "categoriaLabel": "Técnico • Web",
      "descricao": "Estudo de arquitetura de segurança em malha, isolamento de serviços e boas práticas de rede.",
      "imagem": "Secure Mesh.png",
      "tags": ["Segurança", "Arquitetura"],
      "link": "",
      "hasModal": true,
      "modalTitle": "Arquitetura — Secure Mesh",
      "modalBody": "<p>Estudo arquitetural focado em segurança de rede e isolamento de serviços em topologia mesh:</p><ul><li><strong>Topologia:</strong> comunicação em malha com redundância de caminhos entre nós.</li><li><strong>Isolamento:</strong> segmentação de serviços e princípio do menor privilégio entre componentes.</li><li><strong>Boas práticas:</strong> autenticação entre nós, criptografia em trânsito e superfície mínima de ataque.</li><li><strong>Resiliência:</strong> falha de um nó não derruba a comunicação global da malha.</li></ul>"
    },
    {
      "id": "portfolio-marco-aurelio",
      "titulo": "Próprio Portfólio (Marco.TI)",
      "categoria": "web",
      "categoriaLabel": "Web • Arquitetura",
      "descricao": "Este site: HTML5 + CSS3 + JS puro, dark tech, 100% estático e pronto para GitHub Pages.",
      "imagem": "portfolio-marco-aurelio.png",
      "tags": ["HTML5", "CSS3", "JS Puro"],
      "link": "https://automarco.github.io/portfolio-marco-aurelio/",
      "linkLabel": "Abrir Site ↗",
      "hasModal": true,
      "modalTitle": "Arquitetura — Portfólio Marco.TI",
      "modalBody": "<p>Projeto construído sem frameworks, focado em performance e simplicidade de manutenção:</p><ul><li><code>index.html</code>: semântica, acessibilidade e metadados SEO/Open Graph.</li><li><code>css/style.css</code>: tema Dark Tech (<code>#060913</code>) com destaque ciano (<code>#00E5FF</code>).</li><li><code>data/projects.json</code>: fonte dos cards de projetos com filtro dinâmico e fallback em JS.</li><li><code>js/main.js</code>: menu mobile, filtro, spotlight nos cards, modal de arquitetura, preview ao vivo e cópia de e-mail.</li><li>Publicação direta no <strong>GitHub Pages</strong> sem build step.</li></ul>"
    }
  ];

  const loadProjects = async () => {
    if (!grid) return;
    grid.innerHTML = '<div class="projects-loading">Carregando projetos…</div>';

    const urls = ['data/projects.json', 'projects.json', './data/projects.json'];

    for (const url of urls) {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) continue;
        const data = await res.json();
        if (Array.isArray(data) && data.length) {
          renderProjects(data);
          return;
        }
      } catch (_) {
        /* tenta próxima URL */
      }
    }

    renderProjects(FALLBACK_PROJECTS);
  };

  loadProjects();
})();