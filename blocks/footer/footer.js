import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * AMD common-footer, template-slotted from the gated prototype chrome
 * (stardust/prototypes/canon.css + canon.js): subscribe + social row, link columns that
 * collapse into an accordion below 576px, legal row + copyright, the assistant launcher.
 *
 * Authored /footer document (default content only, sections classified by content):
 * - top: a paragraph with the subscribe link + a ul of social links (`:icon: label`; an item
 *   without a link and with a nested ul is a dropdown)
 * - columns: heading + ul per column
 * - legal: a ul of links + the copyright paragraph
 * - launcher: a paragraph with one icon link (`:comments: label`), fixed bottom right
 *
 * Authored nodes are MOVED into the template slots, never copied.
 * @ew-exempt dropdown and launcher labels ("xtwitter", "Open AMD Assistant", …): kept in a
 *   hidden span and exposed as the control's aria-label, as the source names them
 */

const MOBILE_ACCORDION = window.matchMedia('(width >= 576px)');

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  node.append(...children);
  return node;
}

/** wraps the bare label nodes of an icon link in a visually hidden span */
function hideLabel(host, keep) {
  const nodes = [...host.childNodes]
    .filter((n) => !keep.includes(n) && !n.classList?.contains('icon'));
  if (nodes.length) host.append(el('span', { class: 'sr-only' }, ...nodes));
}

function externalize(a) {
  try {
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin && url.protocol.startsWith('http')) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  } catch { /* keep the link as authored */ }
}

function buildSocial(list) {
  [...list.children].forEach((li) => {
    // the delivery pipeline may wrap a list item's text in <p>: unwrap it (step-6 #98)
    li.querySelectorAll(':scope > p').forEach((p) => p.replaceWith(...p.childNodes));
    const sub = li.querySelector(':scope > ul');
    const link = li.querySelector(':scope > a');
    if (sub && !link) {
      const toggle = el('a', { href: '#', role: 'button', 'aria-expanded': 'false' });
      const icon = li.querySelector(':scope > .icon');
      const label = [...li.childNodes].filter((n) => n !== sub && n !== icon);
      if (icon) toggle.append(icon);
      const name = el('span', { hidden: '' }, ...label);
      toggle.append(name);
      toggle.setAttribute('aria-label', name.textContent.trim());
      li.prepend(toggle);
      li.append(el('div', { class: 'dropdown-menu' }, sub));
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        const open = toggle.getAttribute('aria-expanded') !== 'true';
        toggle.setAttribute('aria-expanded', String(open));
      });
    } else if (link) {
      hideLabel(link, []);
    }
  });
  return el('div', { class: 'social-menu' }, list);
}

function buildTop(wrapper) {
  const p = wrapper.querySelector('p');
  const list = wrapper.querySelector('ul');
  const sub = el('div', { class: 'col-sub' }, el('div', { class: 'footer-subscribe' }));
  if (p) {
    const a = p.querySelector('a');
    if (a) a.append(el('span', {}, ...a.childNodes));
    sub.firstElementChild.append(p);
  }
  const social = el('div', { class: 'col-social' });
  if (list) social.append(buildSocial(list));
  return el('section', { class: 'menu footer-top' }, el('div', { class: 'row' }, sub, social));
}

function buildColumns(wrapper, index) {
  const row = el('div', { class: 'row' }, el('div', { class: 'col-spacer' }));
  let col = null;
  [...wrapper.children].forEach((child) => {
    if (/^H[1-6]$/.test(child.tagName)) {
      const listId = `footer-col-${index}-${row.children.length}`;
      // the heading's nodes move into the accordion trigger, inside the authored heading
      const toggle = el('a', {
        href: '#',
        role: 'button',
        'aria-expanded': 'false',
        'aria-controls': listId,
      }, ...child.childNodes);
      child.append(toggle);
      const title = el('div', { class: 'footer-col-title' }, child);
      const column = el('div', { class: 'footer-col' }, title);
      column.append(el('div', { class: 'footer-col-list', id: listId }));
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        if (MOBILE_ACCORDION.matches) return;
        const open = !column.classList.contains('is-open');
        column.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
      });
      col = column;
      row.append(col);
      return;
    }
    if (!col) {
      col = el('div', { class: 'footer-col' }, el('div', { class: 'footer-col-list' }));
      row.append(col);
    }
    col.querySelector('.footer-col-list').append(child);
  });
  return el('section', { class: 'menu footer-mid', id: 'footer-main-link' }, row);
}

function buildLegal(wrapper) {
  const section = el('section', { class: 'menu footer-bottom' });
  const legal = el('div', { class: 'legal' });
  const copyright = el('div', { class: 'copyright-row' });
  [...wrapper.children].forEach((child) => {
    if (child.tagName === 'UL' || child.tagName === 'OL') legal.append(child);
    else {
      child.append(el('span', { class: 'copyright' }, ...child.childNodes));
      copyright.append(child);
    }
  });
  section.append(legal, copyright);
  return section;
}

function buildLauncher(wrapper) {
  const launcher = el('div', { class: 'chatbot-launcher' });
  const p = wrapper.querySelector('p');
  if (!p) return launcher;
  const a = p.querySelector('a');
  if (a) {
    const name = el('span', { hidden: '' }, ...[...a.childNodes]
      .filter((n) => !n.classList?.contains('icon')));
    a.append(name);
    a.setAttribute('aria-label', name.textContent.trim());
  }
  launcher.append(p);
  return launcher;
}

function classify(section) {
  const wrapper = section.querySelector('.default-content-wrapper') || section;
  if (wrapper.querySelector('h1, h2, h3, h4, h5, h6')) return ['columns', wrapper];
  if (wrapper.querySelector('ul .icon, ol .icon')) return ['top', wrapper];
  if (wrapper.querySelector('ul, ol')) return ['legal', wrapper];
  if (wrapper.querySelector('a')) return ['launcher', wrapper];
  return ['skip', wrapper];
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  // load footer as fragment
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;

  const container = el('div', { class: 'container-lg' });
  const extras = [];
  [...fragment.querySelectorAll(':scope > .section')].forEach((section, i) => {
    const [role, wrapper] = classify(section);
    if (role === 'top') container.append(buildTop(wrapper));
    else if (role === 'columns') container.append(buildColumns(wrapper, i));
    else if (role === 'legal') container.append(buildLegal(wrapper));
    else if (role === 'launcher') extras.push(buildLauncher(wrapper));
  });
  container.querySelectorAll('a[href]').forEach(externalize);

  const root = el('div', { class: 'common-footer', id: 'site-footer' }, container);
  block.replaceChildren(root, ...extras);
}
