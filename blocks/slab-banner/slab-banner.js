/**
 * slab-banner — "Developer Central": full-bleed art whose height sets the slab, with the
 * copy (eyebrow, display h2, subheadline, CTA) over its right half from 1200px and below
 * the art under that (source: container-parsys slab-middle).
 *
 * Authoring rows (classified by content, never by position):
 *   - art: a row holding only a picture
 *   - copy: the row with the h2 — the paragraph before it is the eyebrow, the link-free one
 *     after it the subheadline, a link paragraph the CTA (bold link; :angle-right: icon)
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

export default function decorate(block) {
  const rows = [...block.children];
  let art = null;
  let copyRow = null;
  rows.forEach((row) => {
    if (!copyRow && row.querySelector('h1, h2, h3')) copyRow = row;
    else if (!art && row.querySelector('picture')) art = row.querySelector('picture');
  });

  const nodes = [];
  if (art) nodes.push(wrapNode(art, 'slab-bg'));
  const container = el('div', 'container-lg slab-inner');
  const row = el('div', 'row slab-row');
  const col = el('div', 'slab-col');
  row.append(el('div', 'slab-spacer'), col);
  container.append(row);
  nodes.push(container);

  if (copyRow) {
    const h2 = copyRow.querySelector('h1, h2, h3');
    const ps = [...copyRow.querySelectorAll('p')].filter((p) => !p.querySelector('picture'));
    // eslint-disable-next-line no-bitwise
    const before = (p) => p.compareDocumentPosition(h2) & Node.DOCUMENT_POSITION_FOLLOWING;
    const text = el('div', 'text');
    ps.filter((p) => before(p) && !p.querySelector('a'))
      .forEach((p) => text.append(wrapNode(p, 'head-eyebrow')));
    innerSpan(h2, 'expressive-reg');
    text.append(wrapNode(h2, 'head-title'));
    ps.filter((p) => !before(p) && !p.querySelector('a')).forEach((p) => {
      innerSpan(p, 'subheadline');
      text.append(wrapNode(p, 'head-sub'));
    });
    col.append(text);
    const ctas = ps.filter((p) => p.querySelector('a'));
    if (ctas.length) {
      const btns = el('div', 'btn-row');
      btns.append(...ctas);
      col.append(btns);
    }
  }
  block.replaceChildren(...nodes);
}
