import { storefront } from './content.js';

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function image(src, alt = '') {
  const node = element('img');
  node.src = src;
  node.alt = alt;
  node.loading = 'lazy';
  return node;
}

function link(url, text, className) {
  const node = element('a', className, text);
  node.href = url;
  return node;
}

function markEmpty(node) {
  node.setAttribute('aria-hidden', 'true');
}

const { brand, films } = storefront;
if (brand.name) {
  document.title = brand.name;
  document.querySelector('#page-title').textContent = brand.name;
  const home = link('./', brand.logo ? '' : brand.name);
  if (brand.logo) home.append(image(brand.logo, brand.name));
  document.querySelector('#brand').append(home);
}

function renderFilm(selector, film) {
  const section = document.querySelector(selector);
  const actions = element('div', 'actions');
  if (film.position) section.style.setProperty('--media-position', film.position);
  if (film.src) {
    const video = element('video');
    video.src = film.src;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'metadata';
    if (film.poster) video.poster = film.poster;
    video.setAttribute('aria-hidden', 'true');
    section.append(video);

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const playback = element('button', 'action playback', 'Play background video');
    playback.type = 'button';
    let pausedByVisitor = false;
    let inView = false;

    function updatePlayback() {
      if (inView && !pausedByVisitor && !motion.matches) video.play().catch(() => {});
      else video.pause();
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updatePlayback();
    }, { threshold: .55 });
    observer.observe(section);
    motion.addEventListener('change', updatePlayback);
    playback.addEventListener('click', () => {
      pausedByVisitor = !video.paused;
      if (pausedByVisitor) video.pause();
      else video.play().catch(() => {});
    });
    video.addEventListener('play', () => { playback.textContent = 'Pause background video'; });
    video.addEventListener('pause', () => { playback.textContent = 'Play background video'; });
    section.append(playback);
  } else if (film.poster) {
    const poster = image(film.poster);
    poster.loading = selector === '#opening' ? 'eager' : 'lazy';
    if (selector === '#opening') poster.fetchPriority = 'high';
    section.append(poster);
  }

  const copy = element('div', 'hero-copy');
  if (film.title) copy.append(element('h2', '', film.title));
  if (film.description) copy.append(element('p', '', film.description));
  if (film.url && film.action) actions.append(link(film.url, film.action, 'action'));
  if (film.src) {
    const dialog = element('dialog', 'film-dialog');
    dialog.setAttribute('aria-label', film.title || section.getAttribute('aria-label'));
    const player = element('video');
    player.src = film.src;
    player.controls = true;
    player.playsInline = true;
    player.preload = 'none';
    const close = element('button', 'action', 'Close');
    close.type = 'button';
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => player.pause());
    dialog.append(close, player);
    section.append(dialog);
    const watch = element('button', 'action', 'Watch');
    watch.type = 'button';
    watch.addEventListener('click', () => {
      dialog.showModal();
      player.play().catch(() => {});
    });
    actions.append(watch);
  }
  if (actions.children.length) copy.append(actions);
  if (copy.children.length) section.append(copy);
  if (!section.children.length) markEmpty(section);
}

renderFilm('#opening', films[0]);
renderFilm('#second-campaign', films[1]);

function renderSlots(selector, items, minimum, render) {
  const target = document.querySelector(selector);
  for (let index = 0; index < Math.max(items.length, minimum); index++) {
    target.append(render(items[index] || {}));
  }
}

function feature(item) {
  const panel = item.url ? link(item.url, '', 'feature') : element('article', 'feature');
  if (item.image) panel.append(image(item.image, item.alt));
  if (item.title || item.description || (item.action && item.url)) {
    const copy = element('div', 'feature-copy');
    if (item.title) copy.append(element('h3', '', item.title));
    if (item.description) copy.append(element('p', '', item.description));
    if (item.action && item.url) copy.append(element('p', '', item.action));
    panel.append(copy);
  }
  if (!panel.children.length) markEmpty(panel);
  return panel;
}

function campaign(item) {
  const panel = element('article', 'feature campaign');
  if (item.image) panel.append(image(item.image, item.alt));
  const copy = element('div', 'campaign-copy');
  if (item.collection) copy.append(element('p', 'campaign-collection', item.collection));
  if (item.title) copy.append(element('h3', '', item.title));
  if (item.description) copy.append(element('p', '', item.description));
  if (item.url) {
    const shop = link(item.url, 'Shop', 'campaign-shop');
    if (item.collection) shop.setAttribute('aria-label', 'Shop ' + item.collection);
    copy.append(shop);
  }
  if (copy.children.length) panel.append(copy);
  if (!panel.children.length) markEmpty(panel);
  return panel;
}

function look(item) {
  const frame = item.url ? link(item.url, '', 'look') : element('div', 'look');
  if (item.image) frame.append(image(item.image, item.alt || item.title));
  else if (item.title) frame.textContent = item.title;
  else markEmpty(frame);
  return frame;
}

function product(item) {
  const article = element('article', 'product');
  const content = item.url ? link(item.url) : article;
  const photo = element('div', 'product-image');
  if (item.image) photo.append(image(item.image, item.alt));
  content.append(photo);
  const copy = element('div', 'product-copy');
  if (item.title && brand.name) copy.append(element('p', 'product-brand', brand.name));
  if (item.title) copy.append(element('h3', '', item.title));
  if (item.sizes?.length) copy.append(element('p', '', item.sizes.join(' · ')));
  if (item.price) copy.append(element('p', 'product-price', item.price));
  if (copy.children.length) content.append(copy);
  if (content !== article) article.append(content);
  if (!item.image && !copy.children.length) markEmpty(article);
  return article;
}

const dropCopy = document.querySelector('#drop-copy');
if (storefront.drop.copy) {
  dropCopy.textContent = storefront.drop.copy;
  dropCopy.hidden = false;
}

renderSlots('#campaign-features', storefront.features, 2, campaign);
renderSlots('#drop-looks', storefront.drop.looks, 5, look);
renderSlots('#products', storefront.products, 4, product);
renderSlots('#streetwear-products', storefront.streetwear, 3, product);
const collectionsMenu = document.querySelector('#collections-menu');
function renderCategoryPanels(selector, categories) {
  const container = document.querySelector(selector);
  for (const category of categories) {
    const panel = feature(category);
    panel.id = category.id;
    panel.tabIndex = -1;
    container.append(panel);
  }
}

renderCategoryPanels('#collections', storefront.collections);
renderCategoryPanels('#category-grid', storefront.categories);

for (const { id, title } of storefront.collections) {
  collectionsMenu.append(link('#' + id, title));
}

for (const department of storefront.shopDepartments) {
  const shopLinks = element('div', 'shop-links');
  for (const { title, links } of department.groups) {
    const group = element('div', 'shop-group');
    group.append(element('p', '', title));
    const list = element('ul');
    for (const [label, id] of links) {
      const item = element('li');
      item.append(link('#' + id, label));
      list.append(item);
    }
    group.append(list);
    shopLinks.append(group);
  }
  const shopPromos = element('div', 'shop-promos');
  for (const promo of department.promos) {
    const tile = link('#' + promo.id, '', 'shop-promo');
    tile.append(image(promo.image), element('p', '', promo.title), element('span', '', 'Shop now'));
    shopPromos.append(tile);
  }
  document.querySelector(department.menu).append(shopLinks, shopPromos);
}
renderSlots('#lookbook-rail', storefront.lookbook, 5, look);

const navigation = document.querySelector('#primary');
const mobileMenu = document.querySelector('.mobile-menu');
const menus = [...navigation.querySelectorAll('details')];
const desktopHover = matchMedia('(min-width: 681px) and (hover: hover)');
let hoverTimer;

function closeMenus(except) {
  for (const menu of menus) {
    if (menu !== except) menu.open = false;
  }
}

function setMobileMenu(open) {
  navigation.toggleAttribute('data-open', open);
  mobileMenu.setAttribute('aria-expanded', String(open));
  if (!open) closeMenus();
}

for (const menu of menus) {
  menu.addEventListener('toggle', () => {
    if (menu.open) closeMenus(menu);
  });
  menu.querySelector('summary').addEventListener('pointerenter', (event) => {
    if (!desktopHover.matches || event.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => {
      closeMenus(menu);
      menu.open = true;
    }, 120);
  });
  menu.addEventListener('pointerleave', (event) => {
    if (!desktopHover.matches || event.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    if (!menu.querySelector('.submenu').contains(document.activeElement)) menu.open = false;
  });
}
mobileMenu.addEventListener('click', () => setMobileMenu(!navigation.hasAttribute('data-open')));
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMobileMenu(false);
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.masthead')) setMobileMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
  clearTimeout(hoverTimer);
  const openMenu = menus.find((menu) => menu.open);
  if (openMenu) {
    openMenu.open = false;
    openMenu.querySelector('summary').focus();
  } else if (navigation.hasAttribute('data-open')) {
    setMobileMenu(false);
    mobileMenu.focus();
  }
});

const rail = document.querySelector('#lookbook-rail');
const previous = document.querySelector('.previous');
const next = document.querySelector('.next');

function syncRailControls() {
  previous.disabled = rail.scrollLeft < 2;
  next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
}

function stepRail(direction) {
  const gap = parseFloat(getComputedStyle(rail).columnGap);
  const distance = rail.firstElementChild.getBoundingClientRect().width + gap;
  rail.scrollBy({
    left: distance * direction,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
}

previous.addEventListener('click', () => stepRail(-1));
next.addEventListener('click', () => stepRail(1));
rail.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  stepRail(event.key === 'ArrowLeft' ? -1 : 1);
});
rail.addEventListener('scroll', syncRailControls, { passive: true });
new ResizeObserver(syncRailControls).observe(rail);
syncRailControls();
