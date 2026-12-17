const menuButton = document.querySelector('#menu-toggle');
const navigation = document.querySelector('#site-navigation');
const searchForm = document.querySelector('#site-search');
const searchInput = document.querySelector('#site-search-input');

const closeMenu = () => {
  if (!menuButton || !navigation) return;
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('is-menu-open');
};

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('is-menu-open', isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

searchForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' });
  searchInput?.dispatchEvent(new Event('input', { bubbles: true }));
});
