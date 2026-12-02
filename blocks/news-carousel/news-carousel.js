/**
 * news-carousel — "Latest News": a title row with the newsroom link, then a carousel of
 * news cards (4 per view from 992px with arrows; below that one card per step, bullets,
 * swipe) over the section's bottom-aligned background art (source: relatedContentCoveo in
 * container-parsys bg-bottom).
 *
 * Authoring rows (classified by content, never by position):
 *   - art: a row holding only a picture — the section background
 *   - head: the row with the h2 — h2 | link paragraph (italic link = plain button;
 *     :angle-right: icon)
 *   - cards: one row per card holding a linked h4–h6 title — picture | title, summary
 *     paragraph, date paragraph (the last link-free paragraph)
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

function stripInstrumentation(node) {
  node.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  node.removeAttribute('data-prose-index');
  return node;
}

function externalTarget(a) {
  try {
    if (new URL(a.href, window.location.href).origin !== window.location.origin) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  } catch { /* relative or malformed href: leave it */ }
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
  let art = null;
  let headRow = null;
  const cards = [];
  rows.forEach((row) => {
    if (row.querySelector('h4, h5, h6')) cards.push(row);
    else if (!headRow && row.querySelector('h1, h2, h3')) headRow = row;
    else if (!art && row.querySelector('picture')) art = row.querySelector('picture');
  });

  const nodes = [];
  if (art) nodes.push(wrapNode(art, 'news-bg'));
  const container = el('div', 'container-lg news-inner');
  nodes.push(container);

  if (headRow) {
    const head = el('div', 'row news-head');
    const colTitle = el('div', 'col-title');
    const text = el('div', 'text');
    text.append(wrapNode(headRow.querySelector('h1, h2, h3'), 'head-title'));
    colTitle.append(text);
    const colBtn = el('div', 'col-btn');
    const btns = el('div', 'btn-row btn-row-end');
    headRow.querySelectorAll('p').forEach((p) => {
      p.querySelectorAll('a').forEach(externalTarget);
      btns.append(p);
    });
    colBtn.append(btns);
    head.append(colTitle, colBtn);
    container.append(head);
  }

  const glide = el('div', 'news-glide');
  const track = el('div', 'news-track');
  const list = el('ul', 'news-slides');
  track.append(list);
  glide.append(track);
  const slides = cards.map((row) => {
    const li = el('li', 'news-slide');
    const card = el('article', 'news-card');
    const title = row.querySelector('h4, h5, h6');
    const link = title.querySelector('a');
    if (link) externalTarget(link);
    if (link) {
      // the source's card-wide hit link: a presentational copy of the title link (EW4)
      const hit = stripInstrumentation(link.cloneNode(true));
      hit.className = 'news-card-hit';
      hit.removeAttribute('title');
      hit.setAttribute('aria-label', title.textContent);
      const label = el('span', 'visually-hidden');
      label.append(...hit.childNodes);
      hit.append(label);
      card.append(hit);
    }
    const pic = row.querySelector('picture');
    if (pic) {
      const media = el('div', 'news-card-media');
      if (link) {
        const a = el('a');
        a.href = link.href;
        if (link.target) {
          a.target = link.target;
          a.rel = 'noopener';
        }
        a.setAttribute('aria-label', title.textContent);
        a.tabIndex = -1;
        a.append(pic);
        media.append(a);
      } else media.append(pic);
      card.append(media);
    }
    const body = el('div', 'news-card-body');
    body.append(wrapNode(title, 'news-card-title'));
    const ps = [...row.querySelectorAll('p')].filter((p) => !p.querySelector('picture'));
    const date = ps.length > 1 ? ps[ps.length - 1] : null;
    ps.filter((p) => p !== date).forEach((p) => body.append(wrapNode(p, 'news-card-text')));
    if (date) body.append(wrapNode(date, 'news-card-date'));
    card.append(body);
    li.append(card);
    list.append(li);
    return li;
  });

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
  container.append(el('div', 'divider divider-large'));
  block.replaceChildren(...nodes);

  const initCarousel = await loadCarousel();
  if (initCarousel && slides.length) {
    const carousel = initCarousel({
      root: glide, track: list, slides, bullets: dots, prev, next,
    });
    addSwipe(track, carousel);
  }
}
