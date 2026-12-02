/**
 * portfolio-carousel — "A Comprehensive AI Portfolio": a centred section head and a teaser
 * card carousel (4 per view from 992px with arrows; below that one card per step with the
 * last card peeking in from the left as a presentational clone; bullets, swipe).
 *
 * Authoring rows (classified by content, never by position):
 *   - head: the row with the h2 — the paragraph before it is the eyebrow, the one after it
 *     the subheadline
 *   - slides: one row per card holding an h3 — picture | h3 title, text, one link paragraph
 *     per product link
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

function el(tag, className) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  return e;
}

function innerSpan(node, className) {
  if (node.firstElementChild && node.firstElementChild.classList.contains(className)
    && node.childNodes.length === 1) return node.firstElementChild;
  const span = el('span', className);
  span.append(...node.childNodes);
  node.append(span);
  return span;
}

function stripInstrumentation(node) {
  node.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  node.removeAttribute('data-prose-index');
  return node;
}

async function loadCarousel() {
  try {
    const base = (window.hlx && window.hlx.codeBasePath) || '';
    const mod = await import(`${base}/scripts/carousel.js`);
    return mod.default;
  } catch {
    return null;
  }
}

function addSwipe(root, carousel) {
  let x0 = null;
  root.addEventListener('pointerdown', (e) => {
    x0 = e.clientX;
  });
  root.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) carousel.go(carousel.index() + (dx < 0 ? 1 : -1));
  });
}

function arrow(dir) {
  const b = el('button', `glide-arrow glide-arrow-${dir}`);
  b.type = 'button';
  b.setAttribute('aria-label', dir === 'prev' ? 'Previous' : 'Next');
  const icon = el('span', `icon icon-angle-${dir === 'prev' ? 'left' : 'right'}`);
  icon.setAttribute('aria-hidden', 'true');
  b.append(icon);
  return b;
}

export default async function decorate(block) {
  const rows = [...block.children];
  let headRow = null;
  const cards = [];
  rows.forEach((row) => {
    if (row.querySelector('h3')) cards.push(row);
    else if (!headRow && row.querySelector('h1, h2')) headRow = row;
  });

  const container = el('div', 'container-lg portfolio-inner');
  if (headRow) {
    const h2 = headRow.querySelector('h2, h1');
    const ps = [...headRow.querySelectorAll('p')];
    // eslint-disable-next-line no-bitwise
    const before = (p) => p.compareDocumentPosition(h2) & Node.DOCUMENT_POSITION_FOLLOWING;
    const head = el('div', 'text text-center section-head');
    ps.filter(before).forEach((p) => head.append(wrapNode(p, 'head-eyebrow')));
    innerSpan(h2, 'expressive-reg');
    head.append(wrapNode(h2, 'head-title'));
    container.append(head);
    const subs = ps.filter((p) => !before(p));
    if (subs.length) {
      const text = el('div', 'text text-center');
      subs.forEach((p) => {
        innerSpan(p, 'subheadline');
        text.append(wrapNode(p, 'head-sub'));
      });
      container.append(text);
    }
  }
  container.append(el('div', 'divider'));

  const glide = el('div', 'port-carousel');
  const track = el('div', 'port-track');
  const list = el('ul', 'port-slides');
  track.append(list);
  glide.append(track);
  const slides = cards.map((row, i) => {
    const li = el('li', 'port-slide');
    const card = el('article', 'port-card');
    card.setAttribute('aria-label', `Slide ${i + 1} of ${cards.length}`);
    const pic = row.querySelector('picture');
    if (pic) card.append(wrapNode(pic, 'port-card-media'));
    const body = el('div', 'port-card-body');
    const copy = el('div', 'port-card-copy');
    copy.append(wrapNode(row.querySelector('h3'), 'port-card-title'));
    const ps = [...row.querySelectorAll('p')].filter((p) => !p.querySelector('picture'));
    ps.filter((p) => !p.querySelector('a')).forEach((p) => copy.append(wrapNode(p, 'port-card-text')));
    const links = el('div', 'port-card-links');
    links.append(...ps.filter((p) => p.querySelector('a')));
    body.append(copy, links);
    card.append(body);
    li.append(card);
    list.append(li);
    return li;
  });
  // presentational clone of the last card, peeking in from the left below 992px
  const last = slides[slides.length - 1];
  if (last) {
    const clone = stripInstrumentation(last.cloneNode(true));
    // port-slide--clone: the source's clone class, a hook for the unit-geometry probe
    clone.className = 'port-slide port-slide-clone port-slide--clone';
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelector('.port-card-body').replaceChildren();
    clone.querySelectorAll('img').forEach((img) => {
      img.alt = '';
    });
    clone.querySelector('.port-card').removeAttribute('aria-label');
    list.prepend(clone);
  }

  const bullets = el('div', 'glide-bullets');
  bullets.setAttribute('aria-label', 'Choose a slide to display');
  const dots = slides.map((s, i) => {
    const b = el('button', 'glide-bullet');
    b.type = 'button';
    b.setAttribute('aria-label', `Slide ${i + 1}`);
    bullets.append(b);
    return b;
  });
  const arrows = el('div', 'glide-arrows');
  const prev = arrow('prev');
  const next = arrow('next');
  arrows.append(prev, next);
  glide.append(bullets, arrows);
  if (slides.length) container.append(glide);
  block.replaceChildren(container);

  const initCarousel = await loadCarousel();
  if (initCarousel && slides.length) {
    const carousel = initCarousel({
      root: glide, track: list, slides, bullets: dots, prev, next,
    });
    addSwipe(track, carousel);
  }
}
