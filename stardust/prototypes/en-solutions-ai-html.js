/* en-solutions-ai-html prototype behaviour — page-specific only (header, footer and carousels: canon.js).
   Implemented only what motion-observe saw fire on the live page (stardust/replica/motion/en-solutions-ai-html*.json):
   - hero background video: muted loop, started by script from data-src (live: autoplay attr false, playing);
     mobile poster below 768 px (data-mobile-poster).
   - anchor bar: scroll-spy toggles .active on the link of the section under the stuck bar (>= 1200 px underline);
     below 1200 px the "On this page" toggle opens the drop-down (.active on the menu).
   - AI DevDay modal: modal-trigger="delay", dismissal remembered for 7 days (enable-cookie). */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- hero video ----------
  const video = document.querySelector('.ai-hero video[data-src]');
  if (video) {
    if (window.matchMedia('(max-width: 767.98px)').matches && video.dataset.mobilePoster) video.poster = video.dataset.mobilePoster;
    const pause = document.querySelector('.ai-hero .video-pause');
    video.addEventListener('playing', () => video.parentElement.classList.add('is-playing'));
    if (!reduce) {
      video.src = video.dataset.src;
      video.muted = true;
      const p = video.play();
      if (p && p.catch) p.catch(() => {});
    }
    if (pause) {
      pause.addEventListener('click', () => {
        if (video.paused) { if (!video.src) video.src = video.dataset.src; video.play(); pause.setAttribute('aria-label', 'Pause background video'); } else { video.pause(); pause.setAttribute('aria-label', 'Play background video'); }
      });
    }
  }

  // ---------- anchor bar ----------
  const bar = document.querySelector('.anchor-bar');
  if (bar) {
    const toggle = bar.querySelector('.anchor-bar-toggle');
    const menu = bar.querySelector('.anchor-bar-menu');
    const links = Array.from(bar.querySelectorAll('.anchor-bar-link'));
    const targets = links.map((a) => document.getElementById(a.getAttribute('href').slice(1)));
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('active', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    const label = bar.querySelector('.anchor-bar-text');
    if (label) label.addEventListener('click', () => toggle.click());
    links.forEach((a) => a.addEventListener('click', () => setOpen(false)));
    // "More" overflow (>= 1200 px): links that do not fit move into the More drop-down
    const list = bar.querySelector('.anchor-bar-list');
    const more = bar.querySelector('.anchor-bar-more');
    const moreMenu = more && more.querySelector('.anchor-bar-more-menu');
    const moreToggle = more && more.querySelector('.anchor-bar-more-toggle');
    const items = Array.from(list.children).filter((li) => li !== more);
    const fit = () => {
      if (!more) return;
      items.forEach((li) => list.insertBefore(li, more));
      Array.from(moreMenu.children).forEach((li) => li.remove());
      more.classList.remove('is-visible');
      if (!window.matchMedia('(min-width: 1200px)').matches) return;
      const room = menu.clientWidth;
      for (let i = items.length - 1; i > 0 && list.scrollWidth > room; i -= 1) {
        more.classList.add('is-visible');
        const li = document.createElement('li');
        const a = items[i].querySelector('a').cloneNode(true);
        a.className = 'dropdown-item';
        li.append(a);
        moreMenu.prepend(li);
        items[i].remove();
      }
    };
    if (more) {
      moreToggle.addEventListener('click', (e) => { e.preventDefault(); moreToggle.setAttribute('aria-expanded', String(moreToggle.getAttribute('aria-expanded') !== 'true')); });
      fit();
      window.addEventListener('resize', fit);
    }
    let ticking = false;
    const spy = () => {
      ticking = false;
      const stuck = bar.getBoundingClientRect().top <= 0 && window.scrollY > 0;
      const offset = bar.offsetHeight * 2;
      let current = -1;
      if (stuck) targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top <= offset) current = i; });
      links.forEach((a, i) => a.classList.toggle('active', i === current));
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
    spy();
  }

  // ---------- teaser cards: the whole card is clickable (cursor-pointer), via its title link ----------
  document.querySelectorAll('.story-card').forEach((card) => {
    const link = card.querySelector('.story-card__title a');
    if (!link) return;
    card.addEventListener('click', (e) => { if (!e.target.closest('a, button')) link.click(); });
  });
  // ---------- stories carousel: glide mounts when it enters the viewport and fades in (opacity 0 -> 1, .5 s) ----------
  const stories = document.querySelector('.story-carousel');
  if (stories && !reduce && 'IntersectionObserver' in window) {
    stories.style.opacity = '0';
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((en) => en.isIntersecting)) return;
      io.disconnect();
      stories.style.opacity = '1';
    });
    io.observe(stories);
  }

  // ---------- AI DevDay modal (delay trigger, 7-day dismissal) ----------
  const modal = document.getElementById('dev-day-26');
  if (modal) {
    const key = `modal-dismissed-${modal.id}`;
    let dismissedUntil = 0;
    try { dismissedUntil = Number(localStorage.getItem(key)) || 0; } catch (e) { /* storage blocked */ }
    const close = () => {
      modal.hidden = true;
      document.body.classList.remove('noscroll');
      try { localStorage.setItem(key, String(Date.now() + Number(modal.dataset.cookieDays || 7) * 864e5)); } catch (e) { /* storage blocked */ }
    };
    modal.querySelector('.custom-modal__close').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });
    if (Date.now() > dismissedUntil) {
      setTimeout(() => {
        modal.hidden = false;
        document.body.classList.add('noscroll');
        modal.querySelector('.custom-modal__close').focus();
      }, Number(modal.dataset.delay || 2000));
    }
  }
})();
