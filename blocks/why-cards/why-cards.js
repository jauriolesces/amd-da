/**
 * why-cards — "Why AMD": a centred section head (eyebrow, display h2, subheadline), a row of
 * text cards and a CTA. The section's background art is authored here and hoisted to the
 * section (absolutely placed behind every block of it), as the source's bg-top container does.
 *
 * Authoring rows (classified by content, never by position):
 *   - art: a row holding only a picture — the section background
 *   - head: the row with the h2 — the paragraph before it is the eyebrow, the one after it
 *     the subheadline
 *   - cards: one row per card holding an h3 — h3 title, body paragraph(s)
 *   - CTA: a row with a link paragraph (bold link = teal-border button; :angle-right: icon)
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

// presentation refinement: the source sets the display face on an inner span
function innerSpan(node, className) {
  if (node.firstElementChild && node.firstElementChild.classList.contains(className)
    && node.childNodes.length === 1) return node;
  const span = el('span', className);
  span.append(...node.childNodes);
  node.append(span);
  return node;
}

function divider(variant) {
  return el('div', variant ? `divider divider-${variant}` : 'divider');
}

function buildHead(row, titleSpan) {
  const h2 = row.querySelector('h2, h1, h3');
  const ps = [...row.querySelectorAll('p')];
  // eslint-disable-next-line no-bitwise
  const before = (p) => h2 && (p.compareDocumentPosition(h2) & Node.DOCUMENT_POSITION_FOLLOWING);
  const head = el('div', 'text text-center section-head');
  ps.filter(before).forEach((p) => head.append(wrapNode(p, 'head-eyebrow')));
  if (h2) head.append(wrapNode(innerSpan(h2, titleSpan), 'head-title'));
  const subs = ps.filter((p) => !before(p));
  return { head, subs };
}

export default function decorate(block) {
  const rows = [...block.children];
  let art = null;
  let headRow = null;
  const cards = [];
  const ctas = [];
  rows.forEach((row) => {
    if (row.querySelector('h3')) cards.push(row);
    else if (!headRow && row.querySelector('h1, h2')) headRow = row;
    else if (row.querySelector('a')) ctas.push(...row.querySelectorAll('p'));
    else if (!art && row.querySelector('picture')) art = row.querySelector('picture');
  });

  const container = el('div', 'container-lg why-cards-inner');
  container.append(divider('small'));
  if (headRow) {
    const { head, subs } = buildHead(headRow, 'expressive');
    container.append(head);
    if (subs.length) {
      const subRow = el('div', 'row row-center');
      const col = el('div', 'col-xl-7');
      const text = el('div', 'text text-center');
      subs.forEach((p) => text.append(wrapNode(innerSpan(p, 'subheadline'), 'head-sub')));
      col.append(text);
      subRow.append(col);
      container.append(subRow);
    }
  }
  container.append(divider('small'));

  const grid = el('div', 'row why-row');
  cards.forEach((row) => {
    const col = el('div', 'why-col');
    const card = el('div', 'why-card text');
    const h3 = row.querySelector('h3');
    const next = [...row.querySelectorAll('p, ul, ol')];
    card.append(wrapNode(innerSpan(h3, 'expressive-small'), 'why-card-title'));
    next.forEach((p) => card.append(p));
    col.append(card);
    grid.append(col);
  });
  container.append(grid);

  if (ctas.length) {
    container.append(divider());
    const btns = el('div', 'btn-row btn-row-center');
    btns.append(...ctas);
    container.append(btns);
  }
  container.append(divider('large'), divider('large'));

  block.replaceChildren(container);

  const section = block.closest('.section');
  if (art && section) {
    section.querySelectorAll(':scope > .why-cards-bg').forEach((old) => old.remove());
    section.prepend(wrapNode(art, 'why-cards-bg'));
  } else if (art) {
    block.prepend(wrapNode(art, 'why-cards-bg'));
  }
}
