import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * AMD common-header, template-slotted from the gated prototype chrome
 * (stardust/prototypes/canon.css + canon.js): mobile drawer below 1200px, click mega menus
 * with tabs from 1200px, icon dropdowns (account, language, search, cart). Static (scrolls
 * away with the page), as captured in stardust/chrome/header-contract.json.
 *
 * Authored /nav document (default content only, one role per section, classified by content):
 * - brand: a paragraph holding the logo link (`:amd-header-logo:`; the link title is the alt)
 * - mega menu, one section each: h2 = top-level label, h3 = tab, h4 = column heading,
 *   h5 = further heading inside the same column, ul = links (a ul right after a ul starts a
 *   headless column), h6 = heading row under the columns; columns wrap in rows of four
 * - tools: one ul; each li = `:icon: label` plus an optional nested ul (the dropdown)
 *
 * Authored nodes are MOVED into the template slots, never copied.
 * @ew-exempt aria-label "Toggle navigation" / "Language": accessible names of icon-only controls
 * @ew-exempt tool labels ("Signed Out User", "Search", "Shopping Cart"): kept in a hidden span
 *   and exposed as the toggle's aria-label, as the source names these icon-only controls
 */

const DESKTOP = window.matchMedia('(width >= 1200px)');
const COLS_PER_ROW = 4;
const OPEN_SELECTOR = '.nav-link[aria-expanded="true"], .dropdown-toggle[aria-expanded="true"]';

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  node.append(...children);
  return node;
}

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function buildBrand(wrapper) {
  const logo = el('div', { class: 'header-logo' });
  const p = wrapper.querySelector('p') || wrapper.firstElementChild;
  if (!p) return logo;
  const a = p.querySelector('a');
  if (a) a.classList.add('navbar-brand');
  const img = p.querySelector('img');
  if (img) {
    if (a && a.title && !img.alt) img.alt = a.title;
    img.loading = 'eager';
  }
  logo.append(p);
  return logo;
}

function buildPanel(id, tab) {
  return {
    panel: el('div', {
      class: 'mega-panel', id, role: 'tabpanel', 'aria-labelledby': tab.id,
    }),
    cols: [],
    headRows: [],
    col: null,
    prev: null,
  };
}

function finishPanel(state) {
  if (!state) return;
  const body = el('div', { class: 'mega-acc-body' });
  for (let i = 0; i < state.cols.length; i += COLS_PER_ROW) {
    body.append(el('div', { class: 'mega-row' }, ...state.cols.slice(i, i + COLS_PER_ROW)));
  }
  state.headRows.forEach((h) => body.append(el('div', { class: 'mega-row' }, h)));
  state.panel.append(body);
}

function buildMenu(wrapper, index) {
  const h2 = wrapper.querySelector('h2');
  const key = slug(h2.textContent) || `menu-${index}`;
  const menuId = `headerMenu-${key}`;
  const trigger = el('a', {
    class: 'nav-link top-level',
    id: `topNav-tab-${key}`,
    href: '#',
    role: 'button',
    'aria-expanded': 'false',
    'aria-controls': menuId,
  });
  const children = [...wrapper.children];
  // the label's nodes move INTO the trigger, which sits inside the authored heading
  trigger.append(...h2.childNodes, ' ');
  trigger.append(el('span', { class: 'chevron-up-down-icon', 'aria-hidden': 'true' }));
  h2.append(trigger);

  const tabs = el('div', { class: 'mega-tabs', role: 'tablist' });
  const panels = el('div', { class: 'mega-panels' });
  const menu = el('div', { class: 'mega-menu', id: menuId }, tabs, panels);
  let state = null;
  const newCol = () => {
    state.col = el('div', { class: 'mega-col' });
    state.cols.push(state.col);
  };

  children.forEach((child) => {
    if (child === h2) return;
    const tag = child.tagName;
    if (tag === 'H3') {
      finishPanel(state);
      const n = tabs.children.length;
      const tabId = `${menuId}-item-${n}-tab`;
      const panelId = `${menuId}-item-${n}-tabpanel`;
      const tab = el('a', {
        class: 'mega-tab',
        id: tabId,
        href: '#',
        role: 'tab',
        'aria-selected': n === 0 ? 'true' : 'false',
        'aria-controls': panelId,
      });
      tab.append(...child.childNodes, ' ');
      tab.append(el('span', { class: 'chevron-right-icon', 'aria-hidden': 'true' }));
      child.append(tab);
      tabs.append(child);
      state = buildPanel(panelId, tab);
      if (n === 0) {
        tab.classList.add('is-active');
        state.panel.classList.add('is-active');
      }
      panels.append(state.panel);
      return;
    }
    if (!state) {
      menu.prepend(child); // leftovers before the first tab stay visible in the menu
      return;
    }
    if (tag === 'H4') {
      newCol();
      state.col.append(child);
    } else if (tag === 'H6') {
      state.headRows.push(child);
    } else if (tag === 'UL' || tag === 'OL') {
      if (!state.col || state.prev === 'UL' || state.prev === 'OL') newCol();
      state.col.append(child);
    } else {
      if (!state.col) newCol();
      state.col.append(child);
    }
    state.prev = tag;
  });
  finishPanel(state);
  return el('li', { class: 'nav-item' }, h2, menu);
}

function buildTools(wrapper) {
  const icons = el('div', { class: 'header-icons' });
  const list = wrapper.querySelector('ul');
  if (!list) return icons;
  [...list.children].forEach((li) => {
    // the delivery pipeline may wrap a list item's text in <p>: unwrap it (step-6 #98)
    li.querySelectorAll(':scope > p').forEach((p) => p.replaceWith(...p.childNodes));
    const sub = li.querySelector(':scope > ul, :scope > ol');
    const icon = li.querySelector(':scope > .icon');
    const name = icon ? [...icon.classList].find((c) => c.startsWith('icon-')) : '';
    const item = el('div', { class: 'icon-item dropdown' });
    const toggle = el('a', {
      class: 'dropdown-toggle', href: '#', role: 'button', 'aria-expanded': 'false',
    });
    // the authored label names the icon-only control (aria-label) and stays in the DOM, hidden
    const label = el('span', { hidden: '' });
    const dropdown = el('div', { class: 'dropdown-menu' });
    if (name === 'icon-globe') {
      item.classList.add('lang-icon');
      label.className = 'lang-code-badge';
      label.removeAttribute('hidden');
      toggle.setAttribute('aria-label', 'Language');
    } else if (name === 'icon-search') {
      item.classList.add('search-dropdown');
      dropdown.append(el('div', { class: 'header-searchbox' }));
    } else if (name === 'icon-cart') {
      icon.classList.add('icon-wide');
      dropdown.classList.add('cart-menu');
    }
    label.append(...[...li.childNodes].filter((n) => n !== sub && n !== icon));
    if (label.hidden) toggle.setAttribute('aria-label', label.textContent.trim());
    if (icon) toggle.append(icon);
    toggle.append(label);
    if (sub) dropdown.append(sub);
    item.append(toggle, dropdown);
    icons.append(item);
  });
  return icons;
}

function classify(section) {
  const wrapper = section.querySelector('.default-content-wrapper') || section;
  if (wrapper.querySelector('h2')) return ['menu', wrapper];
  if (wrapper.querySelector('ul')) return ['tools', wrapper];
  if (wrapper.querySelector('a, img, picture')) return ['brand', wrapper];
  return ['skip', wrapper];
}

/**
 * Drawer (below 1200px): each panel sits right after its tab, as the source's accordion.
 * Desktop: panels go back to the panel column beside the tab list. Nodes move, never copy.
 */
function layoutMenus(root) {
  root.querySelectorAll('.mega-menu').forEach((menu) => {
    const panels = menu.querySelector('.mega-panels');
    menu.querySelectorAll('.mega-tab').forEach((tab) => {
      const panel = menu.querySelector(`#${tab.getAttribute('aria-controls')}`);
      if (!panel) return;
      if (DESKTOP.matches) panels.append(panel);
      else tab.closest('h3, .mega-tab').after(panel);
      tab.setAttribute('aria-expanded', 'false');
      panel.classList.remove('is-expanded');
    });
  });
}

function setOpen(btn, open) {
  btn.setAttribute('aria-expanded', String(open));
  const item = btn.closest('.nav-item');
  if (item) item.classList.toggle('is-open', open);
}

/**
 * Drawer accordion body, as the source's cmp-headermenu__accordionbody: height 0 <-> content
 * height over .35s ease (the transition itself lives in header.css).
 */
function setPanel(tab, panel, open) {
  tab.setAttribute('aria-expanded', String(open));
  const done = () => {
    panel.style.height = '';
    if (!open) panel.classList.remove('is-expanded');
  };
  if (open) {
    panel.classList.add('is-expanded');
    panel.style.height = '0px';
    const target = panel.scrollHeight;
    requestAnimationFrame(() => {
      panel.style.height = `${target}px`;
    });
  } else {
    panel.style.height = `${panel.offsetHeight}px`;
    requestAnimationFrame(() => {
      panel.style.height = '0px';
    });
  }
  const onEnd = (e) => {
    if (e.target !== panel || e.propertyName !== 'height') return;
    panel.removeEventListener('transitionend', onEnd);
    done();
  };
  panel.addEventListener('transitionend', onEnd);
}

function wire(root) {
  const toggle = root.querySelector('.nav-toggle');
  const drawer = root.querySelector('.nav-collapse');

  const closeAll = (except) => {
    root.querySelectorAll(OPEN_SELECTOR).forEach((btn) => {
      if (btn !== except) setOpen(btn, false);
    });
  };

  // Bootstrap collapse as observed on live: height 0 -> open height over .35s, body.noscroll
  const setDrawer = (open, animate = true) => {
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('noscroll', open);
    if (!animate) {
      root.classList.toggle('is-drawer-open', open);
      drawer.style.height = '';
      return;
    }
    if (open) {
      root.classList.add('is-drawer-open');
      drawer.style.height = '0px';
      const target = Math.max(drawer.scrollHeight, window.innerHeight - drawer.offsetTop);
      requestAnimationFrame(() => {
        drawer.style.height = `${target}px`;
      });
      drawer.addEventListener('transitionend', () => {
        drawer.style.height = '';
      }, { once: true });
    } else {
      drawer.style.height = `${drawer.offsetHeight}px`;
      requestAnimationFrame(() => {
        drawer.style.height = '0px';
      });
      drawer.addEventListener('transitionend', () => {
        root.classList.remove('is-drawer-open');
        drawer.style.height = '';
      }, { once: true });
    }
  };

  toggle.addEventListener('click', () => {
    setDrawer(toggle.getAttribute('aria-expanded') !== 'true');
  });

  root.querySelectorAll('.nav-link.top-level, .icon-item > .dropdown-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const open = btn.getAttribute('aria-expanded') !== 'true';
      closeAll(btn);
      setOpen(btn, open);
    });
  });

  root.querySelectorAll('.mega-tab').forEach((tab) => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      const menu = tab.closest('.mega-menu');
      const panel = menu.querySelector(`#${tab.getAttribute('aria-controls')}`);
      if (!DESKTOP.matches) { // drawer: each tab is an accordion row
        setPanel(tab, panel, tab.getAttribute('aria-expanded') !== 'true');
        return;
      }
      menu.querySelectorAll('.mega-tab').forEach((t) => {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      menu.querySelectorAll('.mega-panel').forEach((p) => {
        p.classList.toggle('is-active', p === panel);
      });
    });
  });

  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) closeAll(null);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = root.querySelector(OPEN_SELECTOR);
    if (open) {
      closeAll(null);
      open.focus();
    } else if (toggle.getAttribute('aria-expanded') === 'true') {
      setDrawer(false);
      toggle.focus();
    }
  });

  DESKTOP.addEventListener('change', () => {
    layoutMenus(root);
    closeAll(null);
    if (toggle.getAttribute('aria-expanded') === 'true') setDrawer(false, false);
  });
}

/**
 * loads and decorates the header, mainly the nav
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  // load nav as fragment
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;

  const navToggle = el(
    'button',
    {
      class: 'nav-toggle',
      id: 'nav-icon',
      type: 'button',
      'aria-label': 'Toggle navigation',
      'aria-expanded': 'false',
      'aria-controls': 'navbarSupportedContent',
    },
    el('span'),
    el('span'),
    el('span'),
  );
  const navMega = el('ul', { class: 'nav-mega' });
  const collapse = el('div', { class: 'nav-collapse', id: 'navbarSupportedContent' }, navMega);
  let logo = el('div', { class: 'header-logo' });
  let icons = el('div', { class: 'header-icons' });

  [...fragment.querySelectorAll(':scope > .section')].forEach((section, i) => {
    const [role, wrapper] = classify(section);
    if (role === 'menu') navMega.append(buildMenu(wrapper, i));
    else if (role === 'tools') icons = buildTools(wrapper);
    else if (role === 'brand') logo = buildBrand(wrapper);
  });

  const root = el(
    'div',
    { class: 'common-header', id: 'site-header' },
    el(
      'nav',
      { class: 'navbar' },
      el('div', { class: 'main-nav' }, navToggle, logo, collapse, icons),
    ),
  );
  block.replaceChildren(root);
  layoutMenus(root);
  wire(root);
}
