/**
 * hero-carousel — the home hero showcase: full-bleed art, display headline, lede, CTA and a
 * row of news cards that glide one card per step below 1200px (bullets, swipe).
 *
 * Authoring rows (classified by content, never by position):
 *   - art: a row holding only pictures — the first is the desktop art, the second (optional)
 *     the mobile art shown below 576px
 *   - lead: the row with the headings — an h1 (the page's SEO title, visually hidden when an
 *     h2 follows it), the h2 display headline (<em> marks the teal emphasis), the lede
 *     paragraph and the CTA as a bold link
 *   - cards: one row per card holding an h3 — picture | h3 title, description, link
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

export default async function decorate(block) {
  const rows = [...block.children];
  const art = [];
  let lead = null;
  const cards = [];
  rows.forEach((row) => {
    if (row.querySelector('h3')) cards.push(row);
    else if (!lead && row.querySelector('h1, h2')) lead = row;
    else art.push(...row.querySelectorAll('picture'));
  });

  const media = el('div', 'hero-media');
  art.slice(0, 2).forEach((pic, i) => {
    media.append(wrapNode(pic, i ? 'hero-media-mobile' : 'hero-media-desktop'));
  });
  if (art.length > 1) media.classList.add('has-mobile');

  const content = el('div', 'hero-content');
  const container = el('div', 'container-lg');
  content.append(container);
  if (lead) {
    const h1 = lead.querySelector('h1');
    const h2 = lead.querySelector('h2');
    const title = h2 || h1;
    if (h1 && h2) container.append(wrapNode(h1, 'hero-seo'));
    const paras = [...lead.querySelectorAll('p')].filter((p) => !p.querySelector('picture'));
    const row = el('div', 'row');
    const text = el('div', 'hero-text');
    if (title) text.append(wrapNode(title, 'hero-title'));
    paras.filter((p) => !p.querySelector('a')).forEach((p) => {
      text.append(wrapNode(p, 'hero-description'));
    });
    const ctas = paras.filter((p) => p.querySelector('a'));
    if (ctas.length) {
      const buttons = el('div', 'hero-buttons');
      ctas.forEach((p) => buttons.append(wrapNode(p, 'hero-button')));
      text.append(buttons);
    }
    const right = el('div', 'hero-right');
    right.setAttribute('aria-hidden', 'true');
    row.append(text, right);
    container.append(row);
  }

  const glide = el('div', 'hero-cards');
  glide.setAttribute('aria-label', 'Additional hero cards');
  const track = el('div', 'hero-cards-track');
  const list = el('ul', 'hero-cards-slides');
  track.append(list);
  glide.append(track);
  const slides = cards.map((row) => {
    const li = el('li', 'hero-cards-slide');
    const card = el('div', 'hero-card');
    card.setAttribute('role', 'group');
    const h3 = row.querySelector('h3');
    card.setAttribute('aria-label', h3.textContent);
    const pic = row.querySelector('picture');
    if (pic) card.append(wrapNode(pic, 'hero-card-media'));
    const body = el('div', 'hero-card-content');
    body.append(wrapNode(h3, 'hero-card-title'));
    const ps = [...row.querySelectorAll('p')].filter((p) => !p.querySelector('picture'));
    ps.filter((p) => !p.querySelector('a')).forEach((p) => body.append(wrapNode(p, 'hero-card-desc')));
    const links = ps.filter((p) => p.querySelector('a'));
    if (links.length) {
      const buttons = el('div', 'hero-card-buttons');
      links.forEach((p) => {
        p.querySelectorAll('a').forEach(externalTarget);
        buttons.append(wrapNode(p, 'card-button'));
      });
      body.append(buttons);
    }
    card.append(body);
    li.append(card);
    list.append(li);
    return li;
  });

  const bullets = el('div', 'hero-bullets');
  bullets.setAttribute('aria-label', 'Choose a slide to display');
  const dots = slides.map((s, i) => {
    const b = el('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Slide ${i + 1}`);
    bullets.append(b);
    return b;
  });
  const rewind = el('button');
  rewind.type = 'button';
  rewind.setAttribute('aria-label', 'Rewind to first slide');
  if (slides.length) bullets.append(rewind);
  glide.append(bullets);
  if (slides.length) content.append(glide);

  block.replaceChildren(media, content);
  // the source's module class, kept as a hook for the replica unit-geometry probe (no styles)
  block.classList.add('heroShowcase');

  const initCarousel = await loadCarousel();
  if (initCarousel && slides.length) {
    const carousel = initCarousel({
      root: glide, track: list, slides, bullets: dots,
    });
    rewind.addEventListener('click', () => carousel.go(0));
    addSwipe(track, carousel);
  }
}
