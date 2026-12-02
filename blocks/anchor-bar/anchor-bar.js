/**
 * anchor-bar — sticky in-page navigation with scroll-spy (>= 1200px: centred links with a
 * teal underline on the active one; below: an "On this page" drop-down).
 *
 * Authoring: a paragraph with the drop-down label (e.g. "ON THIS PAGE") and a list of
 * in-page links (#id). A target id is an element id, or a section's `id` section-metadata
 * value (the block gives that section the id so the browser's own hash scroll works).
 */

const DESKTOP = '(width >= 1200px)';

function resolveTargets(links) {
  document.querySelectorAll('main .section[data-id]').forEach((section) => {
    if (!section.id && !document.getElementById(section.dataset.id)) {
      section.id = section.dataset.id;
    }
  });
  return links.map((a) => {
    const hash = decodeURIComponent((a.getAttribute('href') || '').split('#')[1] || '');
    return hash ? document.getElementById(hash) : null;
  });
}

function buildMore() {
  const li = document.createElement('li');
  li.className = 'anchor-bar-more';
  const toggle = document.createElement('a');
  toggle.className = 'anchor-bar-more-toggle';
  toggle.href = '#';
  toggle.setAttribute('role', 'button');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-haspopup', 'true');
  toggle.append('More');
  const chevron = document.createElement('span');
  chevron.className = 'icon icon-chevron-down anchor-bar-more-chevron';
  chevron.setAttribute('aria-hidden', 'true');
  toggle.append(chevron);
  const menu = document.createElement('ul');
  menu.className = 'anchor-bar-more-menu';
  li.append(toggle, menu);
  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
  });
  return li;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .anchor-bar-inner')) return;
  const list = block.querySelector('ul, ol');
  const label = [...block.querySelectorAll('p')].find((p) => !p.querySelector('a'));
  if (!list) return;

  const container = document.createElement('div');
  container.className = 'anchor-bar-inner';

  const mobile = document.createElement('div');
  mobile.className = 'anchor-bar-mobile';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'anchor-bar-toggle';
  toggle.setAttribute('aria-label', 'Toggle navigation');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'anchor-bar-menu');
  ['chevron-down open-menu', 'chevron-up close-menu'].forEach((name) => {
    const icon = document.createElement('span');
    icon.className = `icon icon-${name}`;
    icon.setAttribute('aria-hidden', 'true');
    toggle.append(icon);
  });
  mobile.append(toggle);
  if (label) {
    const text = document.createElement('div');
    text.className = 'anchor-bar-text';
    text.append(label);
    mobile.append(text);
    text.addEventListener('click', () => toggle.click());
  }

  const menu = document.createElement('div');
  menu.className = 'anchor-bar-menu';
  menu.id = 'anchor-bar-menu';
  const listWrap = document.createElement('div');
  listWrap.className = 'anchor-bar-list';
  listWrap.append(list);
  menu.append(listWrap);
  container.append(mobile, menu);

  // leftovers: any other authored element stays in the drop-down
  [...block.querySelectorAll(':scope > div > div > *')].forEach((el) => {
    if (el.textContent.trim()) listWrap.append(el);
  });
  block.replaceChildren(container);

  const links = [...list.querySelectorAll('a[href*="#"]')];
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('active', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  links.forEach((a) => a.addEventListener('click', () => setOpen(false)));

  // "More" overflow (>= 1200px): items that do not fit move into a drop-down
  const more = buildMore();
  list.append(more);
  const moreMenu = more.querySelector('.anchor-bar-more-menu');
  const items = [...list.children].filter((li) => li !== more);
  const fit = () => {
    items.forEach((li) => list.insertBefore(li, more));
    more.classList.remove('is-visible');
    if (!window.matchMedia(DESKTOP).matches) return;
    const room = menu.clientWidth;
    for (let i = items.length - 1; i > 0 && list.scrollWidth > room; i -= 1) {
      more.classList.add('is-visible');
      moreMenu.prepend(items[i]);
    }
  };
  fit();
  window.addEventListener('resize', fit);

  let targets = [];
  let ticking = false;
  const spy = () => {
    ticking = false;
    if (!targets.some(Boolean)) targets = resolveTargets(links);
    const stuck = block.getBoundingClientRect().top <= 0 && window.scrollY > 0;
    const offset = block.offsetHeight * 2;
    let current = -1;
    if (stuck) {
      targets.forEach((t, i) => {
        if (t && t.getBoundingClientRect().top <= offset) current = i;
      });
    }
    links.forEach((a, i) => a.classList.toggle('active', i === current));
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(spy);
    }
  }, { passive: true });
  targets = resolveTargets(links);
  spy();
}
