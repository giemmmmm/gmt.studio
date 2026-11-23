/* ==========================================================
   GMT. studio — tito.type
   Animazioni: GSAP + ScrollTrigger, smooth scroll: Lenis
   ========================================================== */
(() => {
  const PROJECTS = window.PROJECTS || [];
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';

  /* ---------- split del testo in lettere / parole ---------- */
  function split(el, mode = el.dataset.split || 'chars') {
    if (el.dataset.splitDone) return $$(mode === 'words' ? '.word' : '.char', el);
    const text = el.textContent;
    el.setAttribute('aria-label', text.trim());
    el.textContent = '';
    const words = text.split(/(\s+)/);
    words.forEach(w => {
      if (/^\s+$/.test(w)) { el.append(document.createTextNode(w.replace(/\s/g, ' '))); return; }
      const mask = document.createElement('span');
      mask.className = 'mask';
      mask.setAttribute('aria-hidden', 'true');
      if (mode === 'words') {
        const s = document.createElement('span'); s.className = 'word'; s.textContent = w; mask.append(s);
      } else {
        [...w].forEach(c => { const s = document.createElement('span'); s.className = 'char'; s.textContent = c; mask.append(s); });
      }
      el.append(mask);
    });
    el.dataset.splitDone = '1';
    return $$(mode === 'words' ? '.word' : '.char', el);
  }

  /* ---------- builder immagini ---------- */
  function media(item, extra = '') {
    const box = document.createElement('div');
    box.className = `media ${extra}`;
    if (item.frame) box.classList.add('media--frame');
    if (item.fill) box.classList.add('media--fill');
    if (item.inset) {
      box.classList.add('media--inset');
      const inner = document.createElement('div');
      inner.className = 'media';
      inner.style.width = item.inset.w + '%';
      inner.append(img(item.src, item.inset.crop));
      box.append(inner);
      return box;
    }
    box.append(item.video ? video(item.video, item.src) : img(item.src, item.crop));
    return box;
  }
  /* video in loop: muto, inline, parte solo quando è visibile */
  const videoObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => entries.forEach(e => {
        const v = e.target;
        if (e.isIntersecting) { if (v.preload !== 'auto') { v.preload = 'auto'; } v.play().catch(() => {}); }
        else v.pause();
      }), { rootMargin: '200px 0px' })
    : null;
  function video(src, poster) {
    const v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    v.preload = 'metadata';
    if (poster) v.poster = poster;
    v.src = src;
    v.dataset.parallax = '';
    if (videoObserver) videoObserver.observe(v); else { v.autoplay = true; }
    return v;
  }
  function img(src, crop) {
    const i = new Image();
    i.src = src; i.alt = ''; i.loading = 'eager'; i.decoding = 'async';
    i.dataset.parallax = '';
    if (crop) i.classList.add('crop');
    if (crop) Object.assign(i.style, { width: crop.w + '%', height: crop.h + '%', left: crop.l + '%', top: crop.t + '%' });
    return i;
  }

  /* ---------- card dei progetti in home ---------- */
  const list = $('#projects-list');
  PROJECTS.forEach((p, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card';
    card.dataset.id = p.id;
    card.setAttribute('aria-label', `Apri il progetto ${p.title}`);
    const c = p.card;
    card.style.setProperty('--gap', c.gap);
    if (c.pair) {
      const pair = document.createElement('div');
      pair.className = 'card__pair';
      c.pair.forEach(it => {
        const m = media(it);
        m.style.left = `calc(${it.x} * var(--u))`;
        m.style.width = `calc(${it.w} * var(--u))`;
        m.dataset.reveal = '';
        pair.append(m);
      });
      card.append(pair);
    } else {
      const m = media(c.media, 'card__media');
      m.style.setProperty('--x', c.x);
      m.dataset.reveal = '';
      card.append(m);
    }
    const row = document.createElement('div');
    row.className = 'meta-row';
    row.style.setProperty('--mx', c.mx);
    row.style.setProperty('--mgap', c.mgap);
    row.innerHTML =
      `<span style="--x:0"><span class="gmt">GMT</span>.studio</span>` +
      `<img class="dot" style="--x:384" src="assets/img/dot.png" width="22" height="22" alt="">` +
      `<span class="center" style="--x:785">${p.title}</span>` +
      `<span style="--x:1164">${p.year}</span>`;
    card.append(row);
    list.append(card);
  });

  /* ---------- precarica le immagini dei pannelli (così aprendo un progetto è già tutto pronto) ---------- */
  const preloaded = new Set();
  function preloadProject(p) {
    p.blocks.forEach(b => [b, ...(b.items || [])].forEach(it => {
      if (!it.src || preloaded.has(it.src)) return;
      preloaded.add(it.src);
      const i = new Image(); i.src = it.src;
      if (i.decode) i.decode().catch(() => {});   // decodifica in anticipo: niente "buco" alla prima vista
    }));
  }
  const idle = window.requestIdleCallback || (fn => setTimeout(fn, 1500));
  window.addEventListener('load', () => idle(() => PROJECTS.forEach(preloadProject)));
  $$('.card').forEach(c => c.addEventListener('pointerenter', () => preloadProject(PROJECTS.find(p => p.id === c.dataset.id)), { once: true }));

  /* ==========================================================
     Senza GSAP (CDN bloccato): sito comunque funzionante
     ========================================================== */
  if (!hasGsap) {
    document.body.classList.remove('is-loading');
    $('.loader')?.remove();
    initPanel(null);
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!reduced && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
    // ancore interne (#projects ecc.) con scroll morbido
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length > 1 && $(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -40, duration: 1.6 }); }
    }));
  }

  /* ==========================================================
     PRELOADER + INTRO
     ========================================================== */
  const loader = $('.loader');
  const heroChars = split($('.hero__title'));
  const claimWords = split($('.hero__claim'), 'words');
  const navItems = $$('.nav__item');

  function intro() {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from(heroChars, { yPercent: 110, rotate: 6, duration: 1.4, stagger: 0.045 })
      .from(claimWords, { yPercent: 110, duration: 1.1, stagger: 0.08 }, '-=1.0')
      .from(navItems, { y: -20, opacity: 0, duration: 1, stagger: 0.1 }, '-=1.0')
      .fromTo('.hero__media', { clipPath: 'inset(100% 0% 0% 0%)', y: 60 }, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1.6, ease: 'expo.inOut' }, '-=1.2');
    return tl;
  }

  if (reduced) {
    loader.remove();
    document.body.classList.remove('is-loading');
  } else {
    const lChars = split($('.loader__word'));
    const count = $('.loader__count span');
    const counter = { v: 0 };
    const tl = gsap.timeline();
    tl.from(lChars, { yPercent: 110, duration: 1, stagger: 0.05, ease: 'expo.out' })
      .to(counter, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => { count.textContent = Math.round(counter.v); } }, 0)
      .to(lChars, { yPercent: -110, duration: 0.7, stagger: 0.03, ease: 'expo.in' }, '+=0.15')
      .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, '-=0.25')
      .add(() => {
        loader.remove();
        document.body.classList.remove('is-loading');
        lenis?.start();
        openFromUrl();
      })
      .add(intro(), '-=0.75');
  }

  /* ==========================================================
     SCROLL
     Nessun contenuto della home resta nascosto in attesa dello scroll:
     immagini, titoli e testi sono già visibili. L'unica animazione
     d'ingresso è quella all'apertura del sito (preloader + hero).
     ========================================================== */

  /* ==========================================================
     CURSORE "apri"
     ========================================================== */
  const cursor = $('.cursor');
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced) {
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.18, ease: 'power3' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.18, ease: 'power3' });
    document.documentElement.classList.add('has-cursor');
    window.addEventListener('mousemove', e => { xTo(e.clientX); yTo(e.clientY); cursor.classList.add('is-visible'); });
    window.addEventListener('mousedown', () => cursor.classList.add('is-down'));
    window.addEventListener('mouseup', () => cursor.classList.remove('is-down'));
    document.addEventListener('mouseleave', () => cursor.classList.remove('is-visible'));
    document.addEventListener('mouseover', e => {
      const card = e.target.closest('.card');
      const link = !card && e.target.closest('a, button');
      cursor.classList.toggle('is-hover', !!card);
      cursor.classList.toggle('is-link', !!link);
    });
  } else {
    cursor.style.display = 'none';
  }

  /* ==========================================================
     PANNELLO
     ========================================================== */
  initPanel(lenis);

  function initPanel(lenis) {
    const panel = $('#panel');
    const scroller = $('.panel__scroll', panel);
    const title = $('.panel__title', panel);
    const body = $('.panel__body', panel);
    const closeBtn = $('.panel__close', panel);
    const brand = $('.brand--panel', panel);
    const curtain = $('.panel__curtain', panel);
    const animate = hasGsap && !reduced;
    let current = null;
    let lastFocus = null;
    let triggers = [];
    let busy = false;

    function render(p) {
      title.textContent = p.title;
      title.style.setProperty('--cx', p.titleX || 0);
      delete title.dataset.splitDone;
      body.innerHTML = '';
      p.blocks.forEach(b => {
        let el;
        if (b.type === 'text') {
          el = document.createElement('div'); el.className = 'p-block p-text';
          el.innerHTML = b.lines.map(l => `<p>${l}</p>`).join('');
          el.style.setProperty('--cx', p.textX || 0);
        } else if (b.type === 'label') {
          el = document.createElement('h3'); el.className = 'p-label'; el.textContent = b.text;
          el.style.setProperty('--fs', b.fs || 45);
        } else if (b.type === 'pair') {
          el = document.createElement('div'); el.className = 'p-block p-pair';
          b.items.forEach(it => el.append(media(it)));
        } else {
          el = media(b, 'p-block');
          el.style.height = `calc(${b.h} * var(--u))`;
          el.style.setProperty('--ratio', `${b.w} / ${b.h}`);
          el.style.setProperty('--cx', b.cx || 0);
        }
        if (b.w) el.style.setProperty('--w', b.w);
        el.style.setProperty('--gap', b.gap);
        body.append(el);
      });
      brand.style.setProperty('--gap', p.footer || 149);
      brand.style.setProperty('--cx', p.brandX || 0);
      $$('img', body).forEach(i => { i.loading = 'eager'; i.decoding = 'sync'; });
    }

    function panelAnimations() {
      triggers.forEach(t => t.kill()); triggers = [];
      if (!animate) return;
      // Animazione solo all'apertura, sui blocchi già visibili nella prima schermata.
      // Tutto il resto del pannello è subito visibile: scorrendo non resta mai niente nascosto.
      const firstScreen = $$('.panel__body > *', panel).filter(el => el.offsetTop < window.innerHeight);
      gsap.fromTo(firstScreen,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.12, ease: 'expo.out', delay: 0.35, clearProps: 'transform,opacity' });
    }

    function open(id, { push = true } = {}) {
      const p = PROJECTS.find(x => x.id === id);
      if (!p || busy) return;
      const switching = !!current;
      lastFocus = switching ? lastFocus : document.activeElement;
      current = p;
      if (push) history.pushState({ panel: id }, '', `#/${id}`);
      document.body.classList.add('panel-open');
      lenis?.stop();
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');

      if (!animate) {
        render(p);
        scroller.style.clipPath = 'none';
        closeBtn.style.opacity = 1; closeBtn.style.transform = 'none';
        scroller.scrollTop = 0;
        closeBtn.focus({ preventScroll: true });
        return;
      }

      busy = true;
      const tl = gsap.timeline({ onComplete: () => { busy = false; } });
      if (switching) {
        // transizione verso il progetto successivo
        tl.to(curtain, { yPercent: 0, duration: 0.8, ease: 'expo.inOut', onStart: () => gsap.set(curtain, { yPercent: 100, zIndex: 2 }) });
      } else {
        gsap.set(curtain, { yPercent: 100, zIndex: 0 });
        gsap.set(scroller, { clipPath: 'inset(100% 0% 0% 0%)' });
        tl.to(curtain, { yPercent: 0, duration: 0.9, ease: 'expo.inOut' });
      }
      tl.add(() => {
        render(p);
        scroller.scrollTop = 0;
        ScrollTrigger.refresh();
        panelAnimations();
      });
      if (switching) {
        tl.to(curtain, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' });
      } else {
        tl.to(scroller, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut' }, '-=0.35');
      }
      tl.add(() => {
        const chars = split(title);
        gsap.from(chars, { yPercent: 115, rotate: 8, duration: 1.3, stagger: 0.05, ease: 'expo.out' });
      }, '-=0.6');
      tl.to(closeBtn, { opacity: 1, scale: 1, rotate: 0, duration: 0.8, ease: 'back.out(2)', onComplete: () => closeBtn.focus({ preventScroll: true }) }, '-=0.5');
    }

    function close({ fromHistory = false } = {}) {
      if (!current || busy) return;
      if (!fromHistory && history.state?.panel) { history.back(); return; } // popstate chiama close()
      if (!fromHistory) history.replaceState(null, '', location.pathname + location.search);
      const done = () => {
        panel.classList.remove('is-open');
        panel.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('panel-open');
        triggers.forEach(t => t.kill()); triggers = [];
        current = null; busy = false;
        lenis?.start();
        lastFocus?.focus?.({ preventScroll: true });
      };
      if (!animate) { done(); return; }
      busy = true;
      gsap.timeline({ onComplete: done })
        .to(closeBtn, { opacity: 0, scale: 0.5, rotate: -90, duration: 0.4, ease: 'expo.in' })
        .to(scroller, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut' }, '-=0.2')
        .set(curtain, { yPercent: 100, zIndex: 0 });
    }

    // eventi
    $$('.card').forEach(c => c.addEventListener('click', () => open(c.dataset.id)));
    closeBtn.addEventListener('click', () => close());
    document.addEventListener('keydown', e => {
      if (!current) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { // focus trap
        const f = $$('button, a[href]', panel).filter(x => x.offsetParent !== null);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('popstate', e => {
      const id = e.state?.panel || idFromHash();
      if (id) open(id, { push: false });
      else if (current) close({ fromHistory: true });
    });

    function idFromHash() { const m = location.hash.match(/^#\/(.+)$/); return m ? m[1] : null; }
    window.openFromUrl = () => {
      const id = idFromHash();
      if (id && PROJECTS.some(p => p.id === id)) {
        history.replaceState(null, '', location.pathname + location.search);
        open(id);
      }
    };
    if (!hasGsap || reduced) window.openFromUrl();
  }

  function openFromUrl() { window.openFromUrl?.(); }
})();
