/**
 * feature-cards — a fixed-parallax content section: a centred head (eyebrow, impact heading,
 * optional subheadline), an optional figure and a grid of feature cards. With no cards the
 * section renders as a two-column split: the text beside its image.
 *
 * Authoring rows (classified by content, never by position):
 *   - head row: eyebrow paragraph, h2 heading(s) (<em> = teal accent, <strong> = bold),
 *     subheadline / body paragraphs, an optional list
 *   - figure row: picture(s) only — the first shows from 992px, the second below it
 *   - card rows: one card per h4 (or h3/h5): optional icon paragraph (:cloud:) or picture,
 *     eyebrow paragraph, heading, body, CTA (**link**)
 *
 * The grid follows the cards: icon or image cards pair up from 768px; text and icon cards run
 * three across from 992px; image cards stay two across (5/12 each from 1200px).
 *
 * @variants card cell 2: stack (default none) — the CTA keeps the source's stacked spacing
 * @ew-exempt metadata — the card variant cell is never displayed
 */

const VARIANTS = ['stack'];
const CARD_HEADING = 'h3, h4, h5, h6';

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

const text = (el) => (el ? el.textContent.trim() : '');
const isMedia = (el) => el.matches('picture, img') || Boolean(el.querySelector('picture, img'));
const isIcon = (el) => el.matches('p') && Boolean(el.querySelector('.icon')) && !text(el);
const isCta = (el) => el.matches('p') && Boolean(el.querySelector('a'))
  && text(el) === text(el.querySelector('a'))
  && Boolean(el.querySelector('strong, em, .button'));

/* flatten one cell: expand a <p> the runtime folded a picture and its siblings into */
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

/* presentational chevron after a CTA label (the source's angle-right icon) */
function addChevron(a) {
  if (a.querySelector('.icon')) return;
  const icon = document.createElement('span');
  icon.className = 'icon icon-angle-right';
  icon.setAttribute('aria-hidden', 'true');
  a.append(' ', icon);
}

function buildBg() {
  const bg = document.createElement('div');
  bg.className = 'feature-cards-bg';
  bg.setAttribute('aria-hidden', 'true');
  return bg;
}

function buildCard(nodes, variant) {
  // `feature-card`: the source's unit class, read by the gate's repeated-unit geometry
  const card = div('feature-cards-card feature-card');
  if (variant) card.classList.add(`feature-cards-card-${variant}`);
  const heading = nodes.find((n) => n.matches(CARD_HEADING));
  const icon = nodes.find(isIcon);
  const media = nodes.find((n) => n !== icon && isMedia(n));
  const ctas = nodes.filter((n) => n !== heading && isCta(n));
  const before = [];
  const after = [];
  nodes.forEach((n) => {
    if (n === heading || n === icon || n === media || ctas.includes(n)) return;
    if (!text(n) && !isMedia(n)) return;
    // eslint-disable-next-line no-bitwise
    if (heading && (n.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING)) {
      before.push(n);
    } else after.push(n);
  });
  if (icon) card.append(wrapNode(icon, 'feature-cards-icon'));
  if (media) card.append(wrapNode(media, 'feature-cards-image'));
  const body = div('feature-cards-text');
  if (before.length) body.append(div('feature-cards-eyebrow', ...before));
  if (heading) body.append(wrapNode(heading, 'feature-cards-title'));
  if (after.length) body.append(div('feature-cards-body', ...after));
  card.append(body);
  if (ctas.length) {
    ctas.forEach((p) => p.querySelectorAll('a').forEach(addChevron));
    card.append(div('feature-cards-cta', ...ctas));
  }
  return { card, kind: (media && 'image') || (icon && 'icon') || 'text' };
}

/* split a card row on its headings; an icon, an image or a paragraph right before a heading
   opens the next card, everything else after a heading stays with it */
function segmentCards(nodes) {
  const groups = [];
  let current = null;
  let pending = [];
  nodes.forEach((n, i) => {
    const next = nodes[i + 1];
    const opensNext = isIcon(n) || isMedia(n) || Boolean(next && next.matches(CARD_HEADING));
    if (n.matches(CARD_HEADING)) {
      current = [...pending, n];
      pending = [];
      groups.push(current);
    } else if (current && !opensNext && !pending.length) {
      current.push(n);
    } else {
      pending.push(n);
    }
  });
  if (pending.length) {
    if (current) current.push(...pending);
    else groups.push(pending);
  }
  return groups;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .container-lg')) return;
  const headNodes = [];
  const figure = [];
  const cards = [];

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const isVariant = (c) => VARIANTS.includes(text(c).toLowerCase())
      && !c.querySelector('a, picture, img, h1, h2, h3, h4, h5, h6');
    const variantCell = cells.length > 1 ? cells.find(isVariant) : null;
    const variant = variantCell ? text(variantCell).toLowerCase() : '';
    const nodes = cells.filter((c) => c !== variantCell).flatMap(cellNodes);
    if (!nodes.length) return;
    if (nodes.some((n) => n.matches(CARD_HEADING)) && !nodes.some((n) => n.matches('h1, h2'))) {
      segmentCards(nodes).forEach((group) => cards.push(buildCard(group, variant)));
    } else if (nodes.every((n) => isMedia(n) && !text(n))) {
      figure.push(...nodes);
    } else {
      headNodes.push(...nodes);
    }
  });

  const heading = headNodes.find((n) => n.matches('h1, h2, h3'));
  const firstHeading = heading ? headNodes.indexOf(heading) : 0;
  const eyebrow = headNodes.slice(0, firstHeading).filter((n) => text(n));
  const rest = headNodes.slice(firstHeading);
  const titles = [];
  while (rest.length && rest[0].matches('h1, h2, h3')) titles.push(rest.shift());
  const restText = rest.filter((n) => text(n) || isMedia(n));

  const container = div('container-lg');
  const head = div('feature-cards-head');
  if (eyebrow.length) head.append(div('feature-cards-eyebrow', ...eyebrow));
  if (titles.length) head.append(div('feature-cards-heading', ...titles));

  if (!cards.length) {
    // split: text beside its image
    block.classList.add('feature-cards-split');
    if (restText.length) head.append(div('feature-cards-copy', ...restText));
    const row = div('feature-cards-row', div('feature-cards-col', head));
    if (figure.length) row.append(div('feature-cards-col', div('feature-cards-media', ...figure)));
    container.append(row);
  } else {
    container.append(div('feature-cards-row feature-cards-row-head', head));
    if (figure.length) {
      const fig = div('feature-cards-figure');
      fig.append(wrapNode(figure[0], 'feature-cards-figure-wide'));
      if (figure[1]) fig.append(wrapNode(figure[1], 'feature-cards-figure-narrow'));
      figure.slice(2).forEach((f) => fig.append(f));
      container.append(div('feature-cards-row', fig), div('divider'));
    }
    const kinds = cards.map((c) => c.kind);
    const kind = (kinds.includes('image') && 'image') || (kinds.includes('icon') && 'icon') || 'text';
    block.classList.add(`feature-cards-${kind}`);
    if (restText.length) {
      const sub = div('feature-cards-sub', ...restText);
      const divider = div(kind === 'image' ? 'divider-small' : 'divider');
      container.append(div('feature-cards-row', div('feature-cards-subcol', sub, divider)));
    }
    const grid = div('feature-cards-grid');
    cards.forEach(({ card }) => grid.append(div('feature-cards-col', card)));
    container.append(grid);
    if (figure.length) container.append(div('divider'));
  }

  block.replaceChildren(buildBg(), container);
}
