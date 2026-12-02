/**
 * logo-wall — "Leading Businesses Trust AMD": a centred section head, two marquee rows of
 * partner logos (the first drifts right, the second left, 0.5 px per frame; static under
 * prefers-reduced-motion) and a CTA. Source: amd-site animatedImages.
 *
 * Authoring rows (classified by content, never by position):
 *   - head: the row with the h2 — the paragraph before it is the eyebrow, the one after it
 *     the subheadline
 *   - logos: one row per marquee row, one picture (with its alt text) per logo
 *   - CTA: a row with a link paragraph (bold link = teal-border button)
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

function divider(variant) {
  return el('div', variant ? `divider divider-${variant}` : 'divider');
}

function buildHead(row) {
  const h2 = row.querySelector('h2, h1, h3');
  const ps = [...row.querySelectorAll('p')];
  // eslint-disable-next-line no-bitwise
  const before = (p) => h2 && (p.compareDocumentPosition(h2) & Node.DOCUMENT_POSITION_FOLLOWING);
  const head = el('div', 'text text-center section-head');
  ps.filter(before).forEach((p) => head.append(wrapNode(p, 'head-eyebrow')));
  if (h2) {
    innerSpan(innerSpan(h2, 'expressive-reg'), 'expressive');
    head.append(wrapNode(h2, 'head-title'));
  }
  return { head, subs: ps.filter((p) => !before(p)) };
}

function startMarquee(wall, dir) {
  const stage = wall.querySelector('.logo-wall-stage');
  const originals = [...stage.children];
  if (!originals.length) return;
  const itemW = originals[0].offsetWidth || 150;
  const copies = Math.ceil(Math.ceil((wall.offsetWidth || window.innerWidth) / itemW) * 2);
  for (let i = 0; i < copies; i += 1) {
    originals.forEach((li) => {
      const c = stripInstrumentation(li.cloneNode(true));
      c.classList.add('is-clone');
      c.setAttribute('aria-hidden', 'true');
      c.querySelectorAll('img').forEach((img) => {
        img.alt = '';
        img.loading = 'eager';
      });
      stage.append(c);
    });
  }
  const span = () => stage.scrollWidth - stage.offsetWidth;
  let x = dir === 'right' ? -span() : 0;
  stage.style.transform = `translateX(${x}px)`;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const step = () => {
    const s = span();
    if (dir === 'left') {
      x -= 0.5;
      if (Math.abs(x) >= s) x = 0;
    } else {
      x += 0.5;
      if (x >= 0) x = -s;
    }
    stage.style.transform = `translateX(${x}px)`;
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export default function decorate(block) {
  const rows = [...block.children];
  let headRow = null;
  const logoRows = [];
  const ctas = [];
  rows.forEach((row) => {
    if (!headRow && row.querySelector('h1, h2, h3')) headRow = row;
    else if (row.querySelector('picture, img')) logoRows.push(row);
    else if (row.querySelector('a')) ctas.push(...row.querySelectorAll('p'));
  });

  const container = el('div', 'container-lg logo-wall-inner');
  if (headRow) {
    const { head, subs } = buildHead(headRow);
    container.append(head);
    if (subs.length) {
      const subRow = el('div', 'row row-center');
      const col = el('div', 'col-xl-6');
      const text = el('div', 'text text-center');
      subs.forEach((p) => {
        innerSpan(p, 'subheadline');
        text.append(wrapNode(p, 'head-sub'));
      });
      col.append(text);
      subRow.append(col);
      container.append(subRow);
    }
  }
  container.append(divider());

  const walls = el('div', 'logo-walls');
  const marquees = logoRows.map((row, i) => {
    const dir = i % 2 ? 'left' : 'right';
    const wall = el('div', 'logo-wall-row');
    wall.dataset.marquee = dir;
    const outer = el('div', 'logo-wall-outer');
    const stage = el('ul', 'logo-wall-stage');
    row.querySelectorAll('picture, img').forEach((pic) => {
      if (pic.tagName === 'IMG' && pic.closest('picture')) return;
      const li = el('li', 'logo-wall-item');
      li.append(pic);
      stage.append(li);
    });
    outer.append(stage);
    wall.append(outer);
    if (i) walls.append(divider('medium'));
    walls.append(wall);
    return [wall, dir];
  });
  container.append(walls);

  if (ctas.length) {
    container.append(divider());
    const btns = el('div', 'btn-row btn-row-center');
    btns.append(...ctas);
    container.append(btns);
  }
  container.append(divider('large'), divider('large'));
  block.replaceChildren(container);

  const run = () => marquees.forEach(([wall, dir]) => startMarquee(wall, dir));
  if (block.isConnected) requestAnimationFrame(run);
  else run();
}
