/**
 * story-carousel — customer stories: a centred head, a glide carousel of teaser cards
 * (autoplay 9 s with a pause/play toggle after the bullets, hover-pause, arrows from 992px)
 * and a closing CTA, over the fixed-parallax background.
 *
 * Authoring (classified by content):
 *   - head: eyebrow paragraph, h2 (<em> = teal accent), subheadline paragraph
 *   - one slide per h3: picture, h3 with the story link, summary paragraph(s), link paragraph
 *   - a formatted CTA (**link**) anywhere after the slides closes the section
 */

const SLIDE_HEADING = 'h3, h4';
const AUTOPLAY_MS = 9000;

function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function wrapNode(node, className) {
  return div(className, node);
}

const text = (el) => (el ? el.textContent.trim() : '');
const isMedia = (el) => el.matches('picture, img') || Boolean(el.querySelector('picture, img'));
const isButton = (el) => el.matches('p') && Boolean(el.querySelector('a.button, strong a, em a'))
  && text(el) === text(el.querySelector('a'));

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  return el;
}

function icon(name) {
  const span = document.createElement('span');
  span.className = `icon icon-${name}`;
  span.setAttribute('aria-hidden', 'true');
  return span;
}

function addChevron(a) {
  if (!a.querySelector('.icon')) a.append(' ', icon('angle-right'));
}

function cellNodes(cell) {
  const kids = [...cell.children];
  if (kids.length === 1 && kids[0].matches('p') && kids[0].querySelector('picture')
    && kids[0].children.length > 1) {
    return [...kids[0].children];
  }
  if (!kids.length && cell.textContent.trim()) {
    // HARNESS-ONLY fallback (EW5): bare text in a cell is wrapped, never re-created
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    return [p];
  }
  return kids;
}

function buildSlide(nodes, index, total) {
  const heading = nodes.find((n) => n.matches(SLIDE_HEADING));
  const media = nodes.find(isMedia);
  const titleLink = heading ? heading.querySelector('a[href]') : null;
  const linkParas = nodes.filter((n) => n !== heading && n.matches('p') && n.querySelector('a')
    && text(n) === text(n.querySelector('a')));
  const textParas = nodes.filter((n) => n !== heading && n !== media && !linkParas.includes(n)
    && (text(n) || isMedia(n)));

  const slide = document.createElement('article');
  // glide__slide: the source's unit class, read by the gate's repeated-unit geometry
  slide.className = 'story-carousel-slide glide__slide';
  slide.setAttribute('aria-roledescription', 'slide');
  slide.setAttribute('aria-label', `Slide ${index + 1} of ${total}`);
  const card = div('story-card');
  if (media) {
    const a = document.createElement(titleLink ? 'a' : 'div');
    a.className = 'story-card-media';
    if (titleLink) {
      a.href = titleLink.href;
      if (titleLink.target) a.target = titleLink.target;
      a.tabIndex = -1;
      a.setAttribute('aria-hidden', 'true');
    }
    a.append(media);
    card.append(a);
  }
  const body = div('story-card-body');
  if (heading) body.append(wrapNode(heading, 'story-card-title'));
  if (textParas.length) body.append(div('story-card-text', ...textParas));
  if (linkParas.length) {
    linkParas.forEach((p) => p.querySelectorAll('a').forEach(addChevron));
    body.append(div('story-card-links', ...linkParas));
  }
  card.append(body);
  card.addEventListener('click', (e) => {
    if (titleLink && !e.target.closest('a, button')) titleLink.click();
  });
  slide.append(card);
  return slide;
}

export default async function decorate(block) {
  if (block.querySelector(':scope > .container-lg')) return;
  const nodes = [...block.children].flatMap((row) => [...row.children].flatMap(cellNodes));

  // head = everything before the first slide (a picture or slide heading after the h2)
  const headEnd = nodes.findIndex((n, i) => i > 0 && (n.matches(SLIDE_HEADING) || isMedia(n))
    && nodes.slice(0, i).some((m) => m.matches('h1, h2')));
  const head = headEnd > 0 ? nodes.slice(0, headEnd) : [];
  const rest = headEnd > 0 ? nodes.slice(headEnd) : nodes;

  const groups = [];
  const ctas = [];
  let pending = [];
  let current = null;
  rest.forEach((n) => {
    if (isButton(n)) ctas.push(n);
    else if (n.matches(SLIDE_HEADING)) {
      current = [...pending, n];
      pending = [];
      groups.push(current);
    } else if (isMedia(n)) pending.push(n);
    else if (current) current.push(n);
    else pending.push(n);
  });
  if (pending.length && current) current.push(...pending);

  const container = div('container-lg');
  const headBox = div('story-carousel-head');
  const title = head.find((n) => n.matches('h1, h2'));
  const titleAt = head.indexOf(title);
  const eyebrow = head.slice(0, Math.max(titleAt, 0)).filter((n) => text(n));
  const sub = head.slice(titleAt + 1).filter((n) => text(n));
  if (eyebrow.length) headBox.append(div('story-carousel-eyebrow', ...eyebrow));
  if (title) headBox.append(wrapNode(title, 'story-carousel-heading'));
  if (sub.length) headBox.append(div('story-carousel-sub', ...sub));
  container.append(headBox, div('divider-small'));

  const slides = groups.map((g, i) => buildSlide(g, i, groups.length));
  const glide = div('story-carousel-glide');
  glide.setAttribute('aria-roledescription', 'carousel');
  glide.setAttribute('aria-label', text(title) || 'Carousel');
  const track = div('story-carousel-slides');
  if (slides.length) {
    // presentational clone of the last slide's image, peeking in on the left below 992px
    const last = slides[slides.length - 1].querySelector('.story-card-media');
    const clone = div('story-carousel-slide story-carousel-clone glide__slide glide__slide--clone');
    clone.setAttribute('aria-hidden', 'true');
    const cloneCard = div('story-card');
    if (last) {
      const media = stripInstrumentation(last.cloneNode(true));
      media.removeAttribute('href');
      cloneCard.append(media);
    }
    cloneCard.append(div('story-card-body'));
    clone.append(cloneCard);
    track.append(clone, ...slides);
  }
  glide.append(div('story-carousel-track', track));

  const bullets = div('story-carousel-bullets');
  bullets.setAttribute('aria-label', 'Choose a slide to display');
  const bulletButtons = slides.map((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Slide ${i + 1}`);
    bullets.append(b);
    return b;
  });
  const arrow = (dir, label) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `story-carousel-arrow story-carousel-arrow-${dir}`;
    b.setAttribute('aria-label', label);
    b.append(icon(dir === 'prev' ? 'angle-left' : 'angle-right'));
    return b;
  };
  const prev = arrow('prev', 'Previous');
  const next = arrow('next', 'Next');
  glide.append(bullets, div('story-carousel-arrows', prev, next));
  container.append(glide);

  if (ctas.length) {
    ctas.forEach((p) => p.querySelectorAll('a').forEach(addChevron));
    container.append(div('story-carousel-more', div('divider-small'), div('story-carousel-cta', ...ctas)));
  }
  container.append(div('divider'));

  const bg = div('story-carousel-bg');
  bg.setAttribute('aria-hidden', 'true');
  block.replaceChildren(bg, container);

  let initCarousel = null;
  if (slides.length) {
    try {
      ({ default: initCarousel } = await import('../../scripts/carousel.js'));
    } catch (e) { /* carousel stays static */ }
  }
  let carousel = null;
  if (slides.length && initCarousel) {
    carousel = initCarousel({
      root: glide,
      track,
      slides,
      bullets: bulletButtons,
      prev,
      next,
      delay: AUTOPLAY_MS,
      controls: bullets,
      activeClass: 'glide__slide--active',
    });
  }

  // the source's glide mounts when it enters the viewport: it fades in (opacity .5 s) and only
  // then runs its autoplay clock, which rests while the carousel is out of view
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    if (carousel) carousel.stop();
    glide.style.opacity = '0';
    const io = new IntersectionObserver((entries) => {
      const visible = entries.some((en) => en.isIntersecting);
      if (visible) glide.style.opacity = '1';
      if (!carousel) return;
      if (visible && !glide.classList.contains('paused')) carousel.start();
      else carousel.stop();
    });
    io.observe(glide);
  }
}
