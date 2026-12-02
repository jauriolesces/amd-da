/**
 * video-hero — the program page's hero: a muted looping background video over an authored
 * poster, a breadcrumb trail and the page's single <h1> with its pre-title and sub-title.
 *
 * Authoring (classified by content, any row order):
 *   - picture: desktop poster (first), mobile poster below 768px (second, optional)
 *   - a link to an .mp4: the background video source (root-relative /media/… path)
 *   - list: breadcrumb (home link may carry an icon, :house:)
 *   - h1: headline; a paragraph before it = pre-title, paragraphs after it = sub-title
 *
 * @ew-exempt video source link — the .mp4 URL is configuration, never displayed
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

const isBefore = (a, b) => Boolean(
  a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING, // eslint-disable-line no-bitwise
);

function buildVideo(media, src) {
  const video = document.createElement('video');
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('preload', 'none');
  video.setAttribute('aria-hidden', 'true');

  const pause = document.createElement('button');
  pause.type = 'button';
  pause.className = 'video-hero-pause';
  pause.setAttribute('aria-label', 'Pause background video');
  const icon = document.createElement('span');
  icon.className = 'icon icon-pause';
  icon.setAttribute('aria-hidden', 'true');
  pause.append(icon);

  media.append(video, pause);
  video.addEventListener('playing', () => media.classList.add('is-playing'));
  pause.addEventListener('click', () => {
    if (video.paused) {
      if (!video.src) video.src = src;
      video.play().catch(() => {});
      pause.setAttribute('aria-label', 'Pause background video');
      icon.className = 'icon icon-pause';
    } else {
      video.pause();
      pause.setAttribute('aria-label', 'Play background video');
      icon.className = 'icon icon-play';
    }
  });

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    video.src = src;
    const p = video.play();
    if (p && p.catch) p.catch(() => {});
  }
}

export default function decorate(block) {
  if (block.querySelector(':scope > .video-hero-media')) return;
  const pictures = [...block.querySelectorAll('picture')];
  block.querySelectorAll('img').forEach((img) => {
    if (!img.closest('picture')) pictures.push(img);
  });
  const videoLink = [...block.querySelectorAll('a[href]')]
    .find((a) => /\.mp4($|[?#])/i.test(a.getAttribute('href')));
  const crumbs = block.querySelector('ul, ol');
  const heading = block.querySelector('h1, h2, h3');
  const paras = [...block.querySelectorAll('p')].filter((p) => !p.closest('ul, ol')
    && !p.querySelector('picture, img')
    && !(videoLink && p.contains(videoLink)));

  const media = document.createElement('div');
  media.className = 'video-hero-media';
  if (pictures[0]) media.append(wrapNode(pictures[0], 'video-hero-poster'));
  if (pictures[1]) media.append(wrapNode(pictures[1], 'video-hero-poster-mobile'));

  const content = document.createElement('div');
  content.className = 'video-hero-content';
  const container = document.createElement('div');
  container.className = 'container-lg';
  content.append(container);

  if (crumbs) {
    const nav = document.createElement('nav');
    nav.className = 'video-hero-breadcrumb';
    nav.setAttribute('aria-label', 'Breadcrumb');
    crumbs.querySelectorAll('a').forEach((a) => {
      if (!a.textContent.trim()) a.setAttribute('aria-label', a.title || 'Home');
    });
    nav.append(crumbs);
    container.append(nav);
  }

  const copy = document.createElement('div');
  copy.className = 'video-hero-copy';
  const pre = heading ? paras.filter((p) => isBefore(p, heading)) : [];
  const sub = paras.filter((p) => !pre.includes(p));
  if (pre.length) {
    const w = document.createElement('div');
    w.className = 'video-hero-pretitle';
    w.append(...pre);
    copy.append(w);
  }
  if (heading) copy.append(wrapNode(heading, 'video-hero-title'));
  if (sub.length) {
    const w = document.createElement('div');
    w.className = 'video-hero-subtitle';
    w.append(...sub);
    copy.append(w);
  }
  const row = document.createElement('div');
  row.className = 'video-hero-row';
  row.append(copy);
  const inner = document.createElement('div');
  inner.className = 'video-hero-inner';
  inner.append(row);
  container.append(inner);

  // leftovers: any other authored element stays visible below the copy
  [...block.querySelectorAll(':scope > div > div > *')].forEach((el) => {
    if (videoLink && el.contains(videoLink)) return;
    if (!el.textContent.trim() && !el.querySelector('picture, img')) return;
    copy.append(el);
  });

  block.replaceChildren(media, content);
  if (videoLink) buildVideo(media, videoLink.getAttribute('href'));
}
