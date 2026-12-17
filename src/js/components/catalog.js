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

const createCard = (product) => {
  const detailsId = `${product.id}-details`;
  const card = document.createElement('article');
  card.className = 'product-card';
  card.dataset.brand = getProductGroup(product);
  card.innerHTML = `
    <button class="product-card__summary" type="button" aria-expanded="false" aria-controls="${detailsId}">
      <span class="product-card__image-wrap">
        <img class="product-card__image" src="${product.image}" width="360" height="220" loading="lazy" alt="${product.brand} ${product.name}, ${product.color}">
        <span class="product-card__hint" aria-hidden="true">+</span>
      </span>
      <span class="product-card__body">
        <span class="product-card__meta">${product.brand}</span>
        <span class="product-card__title">${product.name}</span>
        <span class="product-card__price-row">
          <strong class="product-card__price">${formatPrice(product.price)}</strong>
          <span class="product-card__color">${product.color}</span>
        </span>
      </span>
    </button>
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

  card.querySelector('.product-card__summary').addEventListener('click', () => {
    const isExpanded = card.classList.toggle('is-expanded');
    const button = card.querySelector('.product-card__summary');
    const details = card.querySelector('.product-card__details');
    button.setAttribute('aria-expanded', String(isExpanded));
    details.setAttribute('aria-hidden', String(!isExpanded));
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
renderCatalog();
