/* AMD replica canon behaviour — shared by every archetype prototype (factored out of en-html.js, 2026-11-16).
   Minimal, lifted from the live components' observable behaviour (motion-observe):
   - header: mobile drawer toggle (#nav-icon), mega-menu / icon dropdown open-close on click.
   - footer: mobile accordion on column titles (< 576 px).
   - carousels: bullets / arrows move the track by one slide (glide), 0.4 s ease. */
(() => {
  // ---------- header ----------
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-icon');
  if (toggle) {
    // Bootstrap collapse as observed on live: height 0 -> content height over .35 s, body.noscroll while open
    const drawer = document.getElementById(toggle.getAttribute('aria-controls'));
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('noscroll', open);
      if (open) {
        header.classList.add('is-drawer-open');
        drawer.style.height = '0px';
        requestAnimationFrame(() => { drawer.style.height = `${drawer.scrollHeight}px`; });
        drawer.addEventListener('transitionend', () => { drawer.style.height = ''; }, { once: true });
      } else {
        drawer.style.height = `${drawer.scrollHeight}px`;
        requestAnimationFrame(() => { drawer.style.height = '0px'; });
        drawer.addEventListener('transitionend', () => { header.classList.remove('is-drawer-open'); drawer.style.height = ''; }, { once: true });
      }
    });
  }
  const closeAll = (except) => {
    header.querySelectorAll('[aria-expanded="true"]').forEach((el) => {
      if (el !== except && el !== toggle) el.setAttribute('aria-expanded', 'false');
    });
  };
  header.querySelectorAll('.nav-link.top-level, .icon-item > .dropdown-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const open = btn.getAttribute('aria-expanded') !== 'true';
      closeAll(btn);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  header.querySelectorAll('.mega-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const menu = tab.closest('.mega-menu');
      menu.querySelectorAll('.mega-tab').forEach((t) => { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
      menu.querySelectorAll('.mega-panel').forEach((p) => p.classList.toggle('is-active', p.id === tab.getAttribute('aria-controls')));
    });
  });
  document.addEventListener('click', (e) => { if (!header.contains(e.target)) closeAll(null); });

  // ---------- footer accordion (mobile) ----------
  document.querySelectorAll('.footer-col__title a').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.matchMedia('(min-width: 576px)').matches) return;
      a.closest('.footer-col').classList.toggle('is-open');
    });
  });

  // ---------- carousels (glide: one slide per step, 0.4 s, bullets mirror the index) ----------
  document.querySelectorAll('.glide[data-carousel]').forEach((glide) => {
    const slides = glide.querySelector('.glide__slides');
    const items = Array.from(slides.children).filter((s) => !s.matches('.port-slide--clone, .glide__slide--clone'));
    const bullets = Array.from(glide.querySelectorAll('.glide-bullets button:not(.glide-arrow):not(.pause-button), .hero-bullets button'));
    let index = 0;
    const baseX = () => {
      slides.style.transition = 'none';
      slides.style.transform = '';
      const t = getComputedStyle(slides).transform;
      return t && t !== 'none' ? new DOMMatrixReadOnly(t).m41 : 0;
    };
    const go = (i) => {
      const visible = bullets.filter((b) => b.offsetParent !== null).length || items.length;
      index = ((i % visible) + visible) % visible;
      const x = baseX() - (items[index].offsetLeft - items[0].offsetLeft);
      requestAnimationFrame(() => {
        slides.style.transition = 'transform .4s ease';
        slides.style.transform = index ? `translateX(${x}px)` : '';
      });
      items.forEach((s, j) => s.classList.toggle('glide__slide--active', j === index));
      bullets.forEach((b, j) => {
        b.classList.toggle('is-active', j === index);
        b.classList.toggle('glide__bullet--active', j === index);
      });
    };
    bullets.forEach((b, j) => b.addEventListener('click', () => go(j)));
    const prev = glide.querySelector('.glide-arrow--prev');
    const next = glide.querySelector('.glide-arrow--next');
    if (prev) prev.addEventListener('click', () => go(index - 1));
    if (next) next.addEventListener('click', () => go(index + 1));
    // autoplay (data-autoplay = delay in ms, as the source's data-cmp-delay): advances one slide per delay,
    // pauses on hover, and gets the source's pause/play toggle appended to the bullets
    const delay = Number(glide.dataset.autoplay || 0);
    if (delay && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let timer = null;
      let paused = false;
      const stop = () => { clearInterval(timer); timer = null; };
      const start = () => { stop(); if (!paused) timer = setInterval(() => go(index + 1), delay); };
      const nav = glide.querySelector('.glide-bullets');
      if (nav) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pause-button';
        btn.setAttribute('aria-label', 'Pause');
        btn.innerHTML = '<span class="icon icon-pause" aria-hidden="true"></span>';
        btn.addEventListener('click', () => {
          paused = !paused;
          btn.setAttribute('aria-label', paused ? 'Play' : 'Pause');
          btn.firstElementChild.className = `icon ${paused ? 'icon-play' : 'icon-pause'}`;
          glide.classList.toggle('paused', paused);
          if (paused) stop(); else start();
        });
        nav.append(' ', btn);
      }
      if (window.matchMedia('(hover: hover)').matches) {
        glide.addEventListener('mouseenter', stop);
        glide.addEventListener('mouseleave', start);
      }
      bullets.forEach((b) => b.addEventListener('click', start));
      start();
    }
  });
})();
