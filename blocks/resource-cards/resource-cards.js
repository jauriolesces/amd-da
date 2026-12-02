/**
 * resource-cards — a centred head (small eyebrow heading + impact sub-heading) and a row of
 * teaser cards (two across from 768px, four from 992px), over the fixed-parallax ground.
 *
 * Authoring (classified by content):
 *   - head: the section heading (h2, shown as an eyebrow) and an h3 (<em> = teal accent)
 *   - one card per row: h3 with the link, description paragraph(s), link paragraph
 *     (in a single flattened cell a new card opens on each linked heading)
 */

function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

const text = (el) => (el ? el.textContent.trim() : '');
const isLinkPara = (el) => el.matches('p') && Boolean(el.querySelector('a'))
  && text(el) === text(el.querySelector('a'));
const isCardHeading = (el) => el.matches('h3, h4, h5, h6') && Boolean(el.querySelector('a'));

function cellNodes(cell) {
  const kids = [...cell.children];
  if (!kids.length && cell.textContent.trim()) {
    // HARNESS-ONLY fallback (EW5): bare text in a cell is wrapped, never re-created
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    return [p];
  }
  return kids;
}

function addChevron(a) {
  if (a.querySelector('.icon')) return;
  const icon = document.createElement('span');
  icon.className = 'icon icon-angle-right';
  icon.setAttribute('aria-hidden', 'true');
  a.append(' ', icon);
}

function buildCard(nodes) {
  const heading = nodes.find(isCardHeading) || nodes.find((n) => n.matches('h3, h4, h5, h6'));
  const titleLink = heading ? heading.querySelector('a[href]') : null;
  const links = nodes.filter((n) => n !== heading && isLinkPara(n));
  const body = nodes.filter((n) => n !== heading && !links.includes(n) && text(n));
  const card = document.createElement('article');
  // res-card / res-row: the source's unit classes, read by the gate's repeated-unit geometry
  card.className = 'resource-cards-card res-card';
  const inner = div('resource-cards-body');
  if (heading) inner.append(div('resource-cards-title', heading));
  if (body.length) inner.append(div('resource-cards-text', ...body));
  if (links.length) {
    links.forEach((p) => p.querySelectorAll('a').forEach(addChevron));
    inner.append(div('resource-cards-links', ...links));
  }
  card.append(inner);
  card.addEventListener('click', (e) => {
    if (titleLink && !e.target.closest('a, button')) titleLink.click();
  });
  return card;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .container-lg')) return;
  const head = [];
  const groups = [];
  [...block.children].forEach((row) => {
    const nodes = [...row.children].flatMap(cellNodes);
    if (!nodes.some(isCardHeading)) {
      head.push(...nodes);
      return;
    }
    let current = null;
    nodes.forEach((n) => {
      if (isCardHeading(n)) {
        current = [n];
        groups.push(current);
      } else if (current) current.push(n);
      else head.push(n);
    });
  });

  const container = div('container-lg');
  const headBox = div('resource-cards-head');
  const headings = head.filter((n) => n.matches('h1, h2, h3, h4, h5, h6'));
  const label = headings.length > 1 ? headings[0] : null;
  if (label) headBox.append(div('resource-cards-label', label));
  const titles = head.filter((n) => n !== label && text(n));
  if (titles.length) headBox.append(div('resource-cards-heading', ...titles));
  const headCol = div('resource-cards-headcol', headBox, div('divider-small'));
  container.append(div('resource-cards-headrow', headCol));

  const grid = div('resource-cards-grid res-row');
  groups.forEach((g) => grid.append(div('resource-cards-col', buildCard(g))));
  container.append(grid, div('divider-large'));

  const bg = div('resource-cards-bg');
  bg.setAttribute('aria-hidden', 'true');
  block.replaceChildren(bg, container);
}
