import { formatPrice, products } from './catalog-data.js';

const cartButton = document.querySelector('.header-cart');
const cartPanel = document.querySelector('#cart-panel');
const cartItems = document.querySelector('.cart-panel__items');
const emptyState = document.querySelector('.cart-panel__empty');
const totalElement = document.querySelector('.cart-panel__total strong');
const closeButton = document.querySelector('.cart-panel__close');
const checkoutLink = document.querySelector('.cart-panel__checkout');
const storageKey = 'flick-cart';

if (cartButton && cartPanel && cartItems && emptyState && totalElement) {
  let storedCart = [];

  try {
    storedCart = JSON.parse(localStorage.getItem(storageKey) || '[]');
  } catch {
    storedCart = [];
  }

  let cart = Array.isArray(storedCart) ? storedCart.filter((item) => item?.id && item.quantity > 0) : [];

  const getCartProducts = () => cart
    .map((item) => ({
      product: products.find((product) => product.id === item.id),
      quantity: item.quantity
    }))
    .filter((item) => item.product);

  const getTotalQuantity = () => cart.reduce((total, item) => total + item.quantity, 0);

  const saveCart = () => {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  };

  const setPanelOpen = (isOpen) => {
    cartPanel.hidden = !isOpen;
    cartButton.setAttribute('aria-expanded', String(isOpen));
  };

  const createCartItem = ({ product, quantity }) => {
    const item = document.createElement('li');
    item.className = 'cart-panel__item';
    item.innerHTML = `
      <img src="${product.views.center}" width="44" height="44" alt="${product.brand} ${product.name}">
      <span class="cart-panel__item-info">
        <strong>${product.name}</strong>
        <span>${quantity} × ${formatPrice(product.price)}</span>
      </span>
      <button class="cart-panel__remove btn-reset" type="button" data-cart-remove="${product.id}" aria-label="Удалить ${product.name}" title="Удалить">×</button>`;
    return item;
  };

  const renderCart = () => {
    const items = getCartProducts();
    const quantity = getTotalQuantity();
    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    cartButton.querySelector('.header-cart__count').textContent = quantity;
    cartButton.setAttribute('aria-label', `Корзина, ${quantity} товаров`);
    cartItems.replaceChildren(...items.map(createCartItem));
    emptyState.hidden = items.length > 0;
    totalElement.textContent = formatPrice(total);
    if (checkoutLink) checkoutLink.hidden = items.length === 0;
    document.dispatchEvent(new CustomEvent('flick:cart-updated', { detail: { items } }));
  };

  document.addEventListener('flick:cart-add', (event) => {
    const product = event.detail;
    const item = cart.find((cartItem) => cartItem.id === product.id);

    if (item) {
      item.quantity += 1;
    } else {
      cart.push({ id: product.id, quantity: 1 });
    }

    saveCart();
    renderCart();
    setPanelOpen(true);
  });

  cartItems.addEventListener('click', (event) => {
    event.stopPropagation();
    const removeButton = event.target.closest('[data-cart-remove]');
    if (!removeButton) return;

    cart = cart.filter((item) => item.id !== removeButton.dataset.cartRemove);
    saveCart();
    renderCart();
  });

  cartButton.addEventListener('click', () => {
    setPanelOpen(cartPanel.hidden);
  });

  closeButton?.addEventListener('click', () => setPanelOpen(false));
  checkoutLink?.addEventListener('click', () => setPanelOpen(false));

  document.addEventListener('click', (event) => {
    if (!cartPanel.hidden && !cartPanel.contains(event.target) && !cartButton.contains(event.target)) {
      setPanelOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setPanelOpen(false);
  });

  renderCart();
}
