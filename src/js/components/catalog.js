import { formatPrice, products } from './catalog-data.js';

const grid = document.querySelector('#product-grid');
const status = document.querySelector('#catalog-status');
const searchInput = document.querySelector('#site-search-input');
const sortSelect = document.querySelector('#catalog-sort');
const filterButtons = [...document.querySelectorAll('[data-brand]')];
let activeBrand = 'all';

const getProductGroup = (product) => ['Logitech', 'Razer', 'Pulsar'].includes(product.brand) ? product.brand : 'Другие';

const createSpecification = (label, value) => `
  <div class="product-card__spec">
    <span>${label}</span>
    <strong>${value}</strong>
  </div>`;

const setExpanded = (card, isExpanded) => {
  const button = card.querySelector('.product-card__summary-toggle');
  const details = card.querySelector('.product-card__details');
  card.classList.toggle('is-expanded', isExpanded);
  button.setAttribute('aria-expanded', String(isExpanded));
  details.setAttribute('aria-hidden', String(!isExpanded));
};

const createCard = (product) => {
  const detailsId = `${product.id}-details`;
  const card = document.createElement('article');
  card.className = 'product-card';
  card.dataset.brand = getProductGroup(product);
  card.innerHTML = `
    <div class="product-card__visual">
      <div class="product-card__image-stage">
        <img class="product-card__image" src="${product.views.center}" width="360" height="260" loading="lazy" alt="${product.brand} ${product.name}, ${product.color}">
      </div>
      <div class="product-card__zones" role="group" aria-label="Ракурс мыши">
        <button class="product-card__zone" type="button" data-view="left" aria-label="Левый ракурс">
        </button>
        <button class="product-card__zone is-active" type="button" data-view="center" aria-label="Центральный ракурс">
        </button>
        <button class="product-card__zone" type="button" data-view="right" aria-label="Правый ракурс">
        </button>
      </div>
    </div>
    <div class="product-card__summary">
      <button class="product-card__summary-toggle" type="button" aria-expanded="false" aria-controls="${detailsId}">
        <span class="product-card__identity">
          <span class="product-card__meta">${product.brand}</span>
          <span class="product-card__title">${product.name}</span>
          <span class="product-card__color">${product.color}</span>
        </span>
        <span class="product-card__price-block">
          <strong class="product-card__price">${formatPrice(product.price)}</strong>
          <span class="product-card__expand" aria-hidden="true">+</span>
        </span>
      </button>
      <button class="product-card__add btn-reset" type="button" data-product-id="${product.id}" aria-pressed="false" aria-label="Добавить ${product.name} в корзину" title="Добавить в корзину">
        <img src="img/shopping-cart.svg" width="18" height="18" alt="">
      </button>
    </div>
    <div class="product-card__details" id="${detailsId}" aria-hidden="true">
      <p class="product-card__details-heading">Характеристики</p>
      <div class="product-card__specs">
        ${createSpecification('Вес', product.weight)}
        ${createSpecification('Сенсор', product.sensor)}
        ${createSpecification('Макс. DPI', product.dpi)}
        ${createSpecification('Подключение', product.connection)}
        ${createSpecification('Автономность', product.battery)}
        ${createSpecification('Цвет', product.color)}
      </div>
    </div>`;

  const visual = card.querySelector('.product-card__visual');
  const image = card.querySelector('.product-card__image');
  const zones = [...card.querySelectorAll('.product-card__zone')];

  const setView = (view) => {
    image.src = product.views[view];
    image.alt = `${product.brand} ${product.name}, ${product.color}, ${view} ракурс`;
    zones.forEach((zone) => zone.classList.toggle('is-active', zone.dataset.view === view));
  };

  Object.values(product.views).forEach((src) => {
    const preload = new Image();
    preload.src = src;
  });

  zones.forEach((zone) => {
    zone.addEventListener('pointerenter', () => setView(zone.dataset.view));
    zone.addEventListener('focus', () => setView(zone.dataset.view));
    zone.addEventListener('click', () => setView(zone.dataset.view));
  });

  visual.addEventListener('pointerleave', () => {
    if (!visual.contains(document.activeElement)) setView('center');
  });

  card.querySelector('.product-card__summary-toggle').addEventListener('click', () => {
    setExpanded(card, !card.classList.contains('is-expanded'));
  });

  card.querySelector('.product-card__add').addEventListener('click', (event) => {
    event.stopPropagation();
    document.dispatchEvent(new CustomEvent('flick:cart-add', { detail: product }));
  });

  return card;
};

const getVisibleProducts = () => {
  const query = searchInput?.value.trim().toLowerCase() || '';
  const sorted = products.filter((product) => {
    const haystack = `${product.brand} ${product.name} ${product.color} ${product.sensor}`.toLowerCase();
    return haystack.includes(query) && (activeBrand === 'all' || getProductGroup(product) === activeBrand);
  });

  if (sortSelect?.value === 'cheap') sorted.sort((a, b) => a.price - b.price);
  if (sortSelect?.value === 'light') sorted.sort((a, b) => parseInt(a.weight, 10) - parseInt(b.weight, 10));
  return sorted;
};

const updateCartButtons = (event) => {
  const cartProductIds = new Set(event.detail.items.map(({ product }) => product.id));

  document.querySelectorAll('.product-card__add').forEach((button) => {
    const isAdded = cartProductIds.has(button.dataset.productId);
    const productName = button.closest('.product-card')?.querySelector('.product-card__title')?.textContent.trim();
    button.classList.toggle('is-added', isAdded);
    button.setAttribute('aria-pressed', String(isAdded));
    button.setAttribute('aria-label', isAdded ? `${productName} уже в корзине` : `Добавить ${productName} в корзину`);
  });
};

const renderCatalog = () => {
  const visibleProducts = getVisibleProducts();
  grid.replaceChildren(...visibleProducts.map(createCard));
  status.textContent = visibleProducts.length ? `${visibleProducts.length} ${visibleProducts.length === 1 ? 'модель' : 'моделей'} в подборке` : 'По этому запросу ничего не нашли';

  if (!visibleProducts.length) {
    const empty = document.createElement('p');
    empty.className = 'catalog-empty';
    empty.textContent = 'Попробуй изменить запрос или выбрать другой бренд.';
    grid.append(empty);
  }
};

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeBrand = button.dataset.brand;
    filterButtons.forEach((filterButton) => filterButton.classList.toggle('catalog-filter--active', filterButton === button));
    renderCatalog();
  });
});

searchInput?.addEventListener('input', renderCatalog);
sortSelect?.addEventListener('change', renderCatalog);
document.addEventListener('flick:cart-updated', updateCartButtons);
renderCatalog();
