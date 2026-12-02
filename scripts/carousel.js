/**
 * Shared carousel helper (the source's glide behaviour, lifted from
 * stardust/prototypes/canon.js): bullets and arrows move the track by one slide over
 * 0.4s ease, bullets mirror the index, optional autoplay with the source's pause/play
 * toggle, paused on hover, off under prefers-reduced-motion.
 *
 * Blocks build their own DOM and pass the elements in, so their class names stay theirs:
 *
 *   import initCarousel from '../../scripts/carousel.js';
 *   const carousel = initCarousel({
 *     root, track, slides, bullets, prev, next, delay: 6000, controls,
 *   });
 *   carousel.go(2);
 *
 * @param {object} options
 * @param {Element} options.root the carousel element (hover host, gets `.paused`)
 * @param {Element} options.track the element translated on the x axis
 * @param {Element[]} options.slides the real slides (no clones), in order
 * @param {Element[]} [options.bullets] one control per slide; hidden ones are not counted
 * @param {Element} [options.prev] previous-slide control
 * @param {Element} [options.next] next-slide control
 * @param {number} [options.delay] autoplay delay in ms (the source's data-cmp-delay); 0 = off
 * @param {Element} [options.controls] where the pause/play toggle is appended (autoplay only)
 * @param {string} [options.activeClass] class toggled on the active slide and bullet
 * @param {Function} [options.onChange] called with the new index after each move
 * @returns {{go: Function, stop: Function, start: Function, index: Function}}
 */
export default function initCarousel({
  root,
  track,
  slides,
  bullets = [],
  prev = null,
  next = null,
  delay = 0,
  controls = null,
  activeClass = 'is-active',
  onChange = null,
}) {
  let index = 0;
  let timer = null;
  let paused = false;

  const baseX = () => {
    track.style.transition = 'none';
    track.style.transform = '';
    const t = getComputedStyle(track).transform;
    return t && t !== 'none' ? new DOMMatrixReadOnly(t).m41 : 0;
  };

  const go = (i) => {
    if (!slides.length) return;
    const visible = bullets.filter((b) => b.offsetParent !== null).length || slides.length;
    index = ((i % visible) + visible) % visible;
    const x = baseX() - (slides[index].offsetLeft - slides[0].offsetLeft);
    requestAnimationFrame(() => {
      track.style.transition = 'transform .4s ease';
      track.style.transform = index ? `translateX(${x}px)` : '';
    });
    slides.forEach((s, j) => s.classList.toggle(activeClass, j === index));
    bullets.forEach((b, j) => {
      b.classList.toggle(activeClass, j === index);
      if (j === index) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
    if (onChange) onChange(index);
  };

  const stop = () => {
    clearInterval(timer);
    timer = null;
  };

  const start = () => {
    stop();
    if (delay && !paused) timer = setInterval(() => go(index + 1), delay);
  };

  bullets.forEach((b, j) => b.addEventListener('click', () => {
    go(j);
    start();
  }));
  if (prev) prev.addEventListener('click', () => go(index - 1));
  if (next) next.addEventListener('click', () => go(index + 1));

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (delay && !reduced) {
    if (controls) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pause-button';
      btn.setAttribute('aria-label', 'Pause');
      const icon = document.createElement('span');
      icon.className = 'icon icon-pause';
      icon.setAttribute('aria-hidden', 'true');
      btn.append(icon);
      btn.addEventListener('click', () => {
        paused = !paused;
        btn.setAttribute('aria-label', paused ? 'Play' : 'Pause');
        icon.className = `icon ${paused ? 'icon-play' : 'icon-pause'}`;
        root.classList.toggle('paused', paused);
        if (paused) stop();
        else start();
      });
      controls.append(' ', btn);
    }
    if (window.matchMedia('(hover: hover)').matches) {
      root.addEventListener('mouseenter', stop);
      root.addEventListener('mouseleave', start);
    }
    start();
  }

  slides.forEach((s, j) => s.classList.toggle(activeClass, j === 0));
  bullets.forEach((b, j) => b.classList.toggle(activeClass, j === 0));

  return {
    go,
    stop,
    start,
    index: () => index,
  };
}
