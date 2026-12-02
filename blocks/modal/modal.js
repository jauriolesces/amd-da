/**
 * modal — a timed promotional dialog (source: customModal, modal-trigger="delay"): opens about
 * 2 s after DOMContentLoaded; closing it (button, backdrop, Escape) is remembered for 7 days.
 *
 * Authoring (classified by content):
 *   - picture: key art (first), key art below 576px (second, optional)
 *   - a picture next to the text: the logo above the copy
 *   - heading (<em> = teal italic accent), paragraphs, CTA (**link**)
 */

const DELAY_MS = 2000;
const REMEMBER_DAYS = 7;

function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

const text = (el) => (el ? el.textContent.trim() : '');
const isMedia = (el) => el.matches('picture, img') || Boolean(el.querySelector('picture, img'));
const isCta = (el) => el.matches('p') && Boolean(el.querySelector('a'))
  && text(el) === text(el.querySelector('a'));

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

function storageKey(block) {
  const h = block.querySelector('h1, h2, h3, h4, h5, h6');
  const slug = text(h).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `modal-dismissed-${slug || 'modal'}`;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .modal-dialog')) return;
  const key = storageKey(block);
  const art = [];
  const copy = [];
  [...block.children].forEach((row) => {
    const nodes = [...row.children].flatMap(cellNodes);
    const textual = nodes.some((n) => text(n));
    if (!textual && nodes.every(isMedia)) art.push(...nodes);
    else copy.push(...nodes);
  });

  const heading = copy.find((n) => n.matches('h1, h2, h3, h4, h5, h6'));
  const logo = copy.find((n) => isMedia(n) && !text(n));
  const ctas = copy.filter((n) => n !== heading && isCta(n));
  const paras = copy.filter((n) => n !== heading && n !== logo && !ctas.includes(n) && text(n));

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'modal-close';
  close.setAttribute('aria-label', 'Close');
  const x = document.createElement('span');
  x.className = 'icon icon-xmark';
  x.setAttribute('aria-hidden', 'true');
  close.append(x);

  const body = div('modal-body');
  if (art.length) {
    const artBox = div('modal-art', div('modal-art-wide', art[0]));
    if (art[1]) artBox.append(div('modal-art-narrow', art[1]));
    body.append(artBox);
  }
  const copyBox = div('modal-copy');
  if (logo) copyBox.append(div('modal-logo', logo));
  const textBox = div('modal-text');
  if (heading) {
    heading.id = heading.id || `${key}-title`;
    block.setAttribute('aria-labelledby', heading.id);
    textBox.append(div('modal-title', heading));
  }
  if (paras.length) textBox.append(div('modal-sub', ...paras));
  copyBox.append(textBox);
  if (ctas.length) {
    ctas.forEach((p) => p.querySelectorAll('a').forEach((a) => {
      if (a.querySelector('.icon')) return;
      const icon = document.createElement('span');
      icon.className = 'icon icon-angle-right';
      icon.setAttribute('aria-hidden', 'true');
      a.append(' ', icon);
    }));
    copyBox.append(div('modal-cta', ...ctas));
  }
  body.append(div('modal-content', div('modal-spacer'), copyBox));

  const dialog = div('modal-dialog', div('modal-header', close), body);
  block.replaceChildren(dialog);
  block.setAttribute('role', 'dialog');
  block.setAttribute('aria-modal', 'true');
  block.hidden = true;

  const hide = () => {
    block.hidden = true;
    document.body.classList.remove('noscroll');
    try {
      localStorage.setItem(key, String(Date.now() + REMEMBER_DAYS * 864e5));
    } catch (e) { /* storage blocked */ }
  };
  close.addEventListener('click', hide);
  block.addEventListener('click', (e) => {
    if (e.target === block) hide();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !block.hidden) hide();
  });

  let until = 0;
  try {
    until = Number(localStorage.getItem(key)) || 0;
  } catch (e) { /* storage blocked */ }
  if (Date.now() <= until) return;
  const nav = performance.getEntriesByType('navigation')[0];
  const dcl = nav ? nav.domContentLoadedEventEnd : 0;
  const wait = Math.max(0, DELAY_MS - (performance.now() - dcl));
  setTimeout(() => {
    block.hidden = false;
    document.body.classList.add('noscroll');
    close.focus();
  }, wait);
}
