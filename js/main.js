import { getCategories, getProducts } from './data.js';

const safePath = value => typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') && !value.startsWith('/\\') ? value : '#';

function makeMessage(text, type = 'empty-message') {
  const node = document.createElement('p');
  node.className = type;
  node.textContent = text;
  return node;
}

function renderCategories(items) {
  const root = document.querySelector('#category-list');
  if (!root) return;
  root.replaceChildren();
  const categories = items.filter(item => item && item.active === true && typeof item.name === 'string' && typeof item.description === 'string');
  if (!categories.length) return root.append(makeMessage('Pronto compartiremos nuevas categorías.'));
  categories.forEach(category => {
    const link = document.createElement('a');
    link.className = 'category-card';
    link.href = safePath(category.href);
    link.setAttribute('aria-label', `${category.name}: ${category.description}`);
    const copy = document.createElement('div'); copy.className = 'category-copy';
    const title = document.createElement('h3'); title.textContent = category.name;
    const description = document.createElement('p'); description.textContent = category.description;
    const go = document.createElement('span'); go.className = 'category-go'; go.textContent = 'Explorar →';
    copy.append(title, description, go);
    const visual = document.createElement('span'); visual.className = 'category-visual';
    const image = document.createElement('img'); image.src = safePath(category.image); image.alt = ''; image.width = 180; image.height = 220; image.loading = 'lazy';
    visual.append(image); link.append(copy, visual); root.append(link);
  });
}

function renderProducts(items) {
  const root = document.querySelector('#product-list');
  if (!root) return;
  root.replaceChildren();
  const products = items.filter(item => item && item.featured === true && typeof item.title === 'string' && typeof item.description === 'string').slice(0, 4);
  if (!products.length) return root.append(makeMessage('Aún no hay recomendaciones publicadas. Vuelve pronto.'));
  products.forEach(product => {
    const article = document.createElement('article'); article.className = 'product-card';
    const art = document.createElement('div'); art.className = 'product-art';
    const image = document.createElement('img'); image.src = safePath(product.image); image.alt = ''; image.width = 360; image.height = 250; image.loading = 'lazy';
    art.append(image);
    if (product.demo === true) { const badge = document.createElement('span'); badge.className = 'demo-badge'; badge.textContent = 'Ejemplo'; art.append(badge); }
    const copy = document.createElement('div'); copy.className = 'product-copy';
    const category = document.createElement('p'); category.className = 'product-label'; category.textContent = typeof product.categoryId === 'string' ? product.categoryId.replaceAll('-', ' ') : 'Recomendación';
    const title = document.createElement('h3'); title.textContent = product.title;
    const description = document.createElement('p'); description.textContent = product.description;
    const status = document.createElement('span'); status.className = 'product-placeholder';
    status.textContent = product.demo === true ? 'Vista de demostración' : (typeof product.price === 'number' && product.price > 0 ? new Intl.NumberFormat('es-MX', { style: 'currency', currency: product.currency || 'MXN' }).format(product.price) : 'Detalles próximamente');
    copy.append(category, title, description, status); article.append(art, copy); root.append(article);
  });
}

function setupMenu() {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (!button || !nav) return;
  const close = () => { button.setAttribute('aria-expanded', 'false'); button.setAttribute('aria-label', 'Abrir menú'); nav.dataset.open = 'false'; };
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open)); button.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú'); nav.dataset.open = String(open);
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 700) close(); });
}

async function loadSection(loader, selector, render, label) {
  const root = document.querySelector(selector);
  if (!root) return;
  try { render(await loader()); }
  catch (error) { console.error(error); root.replaceChildren(makeMessage(`No pudimos cargar ${label}. Intenta recargar la página.`, 'error-message')); }
}

setupMenu();
loadSection(getCategories, '#category-list', renderCategories, 'las categorías');
loadSection(getProducts, '#product-list', renderProducts, 'las recomendaciones');
