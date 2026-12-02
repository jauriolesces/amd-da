/* en-html prototype behaviour — page-specific only (shared chrome + carousels live in canon.js).
   - animatedImages marquee: rAF, 0.5 px/frame ("speedMedium"), dirRight starts at -(scrollWidth-offsetWidth)
     and moves right, dirLeft starts at 0 and moves left (amd-site clientlib animatedImages). */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- logo marquee ----------
  document.querySelectorAll('.logo-wall').forEach((wall) => {
    const stage = wall.querySelector('.logo-wall__stage');
    const originals = Array.from(stage.children);
    if (!originals.length) return;
    const itemW = originals[0].offsetWidth || 150;
    const copies = Math.ceil(Math.ceil(wall.offsetWidth / itemW) * 2);
    for (let i = 0; i < copies; i += 1) {
      originals.forEach((li) => {
        const c = li.cloneNode(true);
        c.classList.add('is-clone');
        c.setAttribute('aria-hidden', 'true');
        c.querySelector('img').alt = '';
        stage.appendChild(c);
      });
    }
    const span = stage.scrollWidth - stage.offsetWidth;
    const dir = wall.dataset.marquee;
    let x = dir === 'right' ? -span : 0;
    stage.style.transform = `translateX(${x}px)`;
    if (reduce) return;
    const step = () => {
      if (dir === 'left') { x -= 0.5; if (Math.abs(x) >= span) x = 0; } else { x += 0.5; if (x >= 0) x = -span; }
      stage.style.transform = `translateX(${x}px)`;
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

})();
