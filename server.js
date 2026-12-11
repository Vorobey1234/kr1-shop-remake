const path = require('path');

const express = require('express');
const { products, categories, findProduct } = require('./data/products');
const { validateOrder, addOrder, allOrders } = require('./data/orders');
const { validateReview, addReview, allReviews } = require('./data/reviews');

const app = express();
const startedAt = Date.now();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
// Go-модуль корзины лежит в корне репозитория (не трогаем):
// отдаём его содержимое по прежнему пути /wasm/...
app.use('/wasm', express.static(path.join(__dirname, 'wasm')));

// Новая функция Express: логирование всех запросов с кодом ответа и временем.
app.use((req, res, next) => {
  const startedRequestAt = Date.now();
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} — ${res.statusCode} (${Date.now() - startedRequestAt} ms)`);
  });
  next();
});

// Новая функция Express: счётчик просмотров товаров на сервере.
const views = new Map();
const view = (id) => {
  const key = Number(id);
  views.set(key, (views.get(key) || 0) + 1);
};

// ===================== JSON API товаров =====================

// Новая функция Express: список товаров в JSON.
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Данные товара с сервера (перенос из массива PRODUCTS в js/main.js).
// Функция: сервер возвращает и счётчик просмотров этого товара.
app.get('/api/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) {
    res.status(404).json({ error: 'Товар не найден' });
    return;
  }
  view(product.id);
  res.json(Object.assign({}, product, { views: views.get(product.id) || 0 }));
});

// Фильтры, поиск и сортировка каталога (перенос из applyCatalogView в js/main.js).
const PRICE_FILTERS = {
  any: () => true,
  p1: (price) => price < 20000,
  p2: (price) => price >= 20000 && price <= 100000,
  p3: (price) => price > 100000
};

function searchHaystack(product, withSpecs) {
  return [
    product.name,
    product.nameEn,
    product.brand,
    categories[product.category].ru,
    categories[product.category].en,
    Object.keys(product.specs).join(' '),
    withSpecs ? Object.values(product.specs).join(' ') : ''
  ].join(' ').toLowerCase();
}

app.get('/api/catalog', (req, res) => {
  const selectedCategories = String(req.query.category || '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
  const priceKey = PRICE_FILTERS[req.query.price] ? req.query.price : 'any';
  const priceFn = PRICE_FILTERS[priceKey];
  const query = String(req.query.q || '').trim().toLowerCase();

  // Значения характеристик подключаем только если по названию, бренду
  // и категории ничего не нашлось (как было в js/main.js).
  const searchWithSpecs = Boolean(query) &&
    !products.some((product) => searchHaystack(product, false).includes(query));

  let list = products.filter((product) => {
    const categoryOk = selectedCategories.length === 0 || selectedCategories.includes(product.category);
    const priceOk = priceFn(product.price);
    const searchOk = !query || searchHaystack(product, searchWithSpecs).includes(query);
    return categoryOk && priceOk && searchOk;
  });

  const rank = (product) => (product.badge === 'popular' ? 0 : product.badge === 'fast' ? 1 : 2);
  switch (req.query.sort) {
    case 'priceAsc': list = list.slice().sort((a, b) => a.price - b.price); break;
    case 'priceDesc': list = list.slice().sort((a, b) => b.price - a.price); break;
    case 'rating': list = list.slice().sort((a, b) => b.rating - a.rating); break;
    // Функция: сортировка по реальным просмотрам на сервере.
    case 'views': list = list.slice().sort((a, b) => (views.get(b.id) || 0) - (views.get(a.id) || 0)); break;
    default: list = list.slice().sort((a, b) => rank(a) - rank(b));
  }

  res.json({ total: products.length, count: list.length, products: list });
});

// ===================== Заказы (перенос из localStorage) =====================

app.post('/api/orders', (req, res) => {
  const { values, errors } = validateOrder(req.body);
  if (Object.keys(errors).length > 0) {
    res.status(422).json({ ok: false, errors });
    return;
  }
  const order = addOrder(values);
  res.json({ ok: true, order });
});

app.get('/api/orders', (req, res) => {
  res.json(allOrders());
});

// ===================== Отзывы (перенос с about.html) =====================

// Раньше форма отзыва только показывала «спасибо» в браузере,
// теперь отзыв проверяется и сохраняется на сервере.
app.post('/api/reviews', (req, res) => {
  const { values, errors } = validateReview(req.body);
  if (Object.keys(errors).length > 0) {
    res.status(422).json({ ok: false, errors });
    return;
  }
  const review = addReview(values);
  res.json({ ok: true, review });
});

app.get('/api/reviews', (req, res) => {
  res.json(allReviews());
});

// ===================== Страница списка заказов =====================

const DELIVERY_RU = { courier: 'Курьером по Москве', pickup: 'Самовывоз', cdek: 'СДЭК по России' };
const escapeHtml = (value) => String(value == null ? '' : value)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const formatDate = (created) => new Date(created).toLocaleString('ru-RU');

// Новая функция Express: страница всех заказов на сервере.
app.get('/orders', (req, res) => {
  const list = allOrders();
  const rows = list.map((order) => {
    const title = order.items
      ? escapeHtml(order.items[0].name + (order.items.length > 1 ? ` и ещё ${order.items.length - 1}` : ''))
      : escapeHtml(order.productName || '—');
    const price = order.total === null ? '—' : order.total.toLocaleString('ru-RU') + ' ₽';
    return '<tr><td>' + escapeHtml(order.num) + '</td><td>' + formatDate(order.createdAt) + '</td><td>' +
      escapeHtml(order.name) + '</td><td>' + escapeHtml(order.phone) + '</td><td>' + title +
      '</td><td>' + (DELIVERY_RU[order.delivery] || '—') + '</td><td>' + price + '</td></tr>';
  }).join('');

  res.send('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">' +
    '<title>Заказы — ЖЕЛЕЗО.МАРКЕТ</title>' +
    '<link rel="stylesheet" href="/css/style.css"></head><body>' +
    '<main><section class="section"><h1 class="section__title">Заказы на сервере</h1>' +
    '<p>Всего заказов: ' + list.length + '. Данные хранятся в памяти Express-сервера.</p>' +
    (list.length ? '<table class="orders-table"><thead><tr><th>№</th><th>Дата</th><th>Имя</th><th>Телефон</th><th>Товар</th><th>Доставка</th><th>Сумма</th></tr></thead><tbody>' + rows + '</tbody></table>' : '<p>Заказов пока нет. Оформите первый через каталог.</p>') +
    '<p><a class="button" href="/">На главную</a> <a class="button" href="/stats">Статистика сервера</a></p>' +
    '</section></main></body></html>');
});

// ===================== Статистика сервера =====================

// Новая функция Express: страница статистики (просмотры, заказы, время работы).
app.get('/stats', (req, res) => {
  const uptimeSeconds = Math.round((Date.now() - startedAt) / 1000);
  const top = products
    .map((product) => ({ name: product.name, views: views.get(product.id) || 0 }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);
  const rows = top.map((item) => '<tr><td>' + escapeHtml(item.name) + '</td><td>' + item.views + '</td></tr>').join('');

  res.send('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">' +
    '<title>Статистика — ЖЕЛЕЗО.МАРКЕТ</title>' +
    '<link rel="stylesheet" href="/css/style.css"></head><body>' +
    '<main><section class="section"><h1 class="section__title">Статистика сервера</h1>' +
    '<ul><li>Время работы: ' + uptimeSeconds + ' c</li>' +
    '<li>Товаров в каталоге: ' + products.length + '</li>' +
    '<li>Всего заказов: ' + allOrders().length + '</li>' +
    '<li>Всего отзывов: ' + allReviews().length + '</li></ul>' +
    '<h2>Самые просматриваемые товары</h2>' +
    '<table class="orders-table"><thead><tr><th>Товар</th><th>Просмотры</th></tr></thead><tbody>' + rows + '</tbody></table>' +
    '<p><a class="button" href="/">На главную</a> <a class="button" href="/orders">Список заказов</a></p>' +
    '</section></main></body></html>');
});

// Новая функция Express: собственная страница 404.
app.use((req, res) => {
  res.status(404).send('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">' +
    '<title>404 — ЖЕЛЕЗО.МАРКЕТ</title>' +
    '<link rel="stylesheet" href="/css/style.css"></head><body>' +
    '<main><section class="hero"><h1 class="hero__title">404</h1>' +
    '<p class="hero__description">Такой страницы нет. Проверьте адрес или вернитесь на главную.</p>' +
    '<a class="button button--primary" href="/">На главную</a> ' +
    '<a class="button" href="/catalog.html">В каталог</a>' +
    '</section></main></body></html>');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});
