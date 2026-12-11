// Заказы хранятся на сервере в оперативной памяти.
// Раньше заказы записывались в localStorage браузера (js/main.js),
// теперь клиент отправляет их на POST /api/orders и читает через GET /api/orders.

let orders = [];

const PHONE_PATTERN = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
const DELIVERY_VALUES = ['courier', 'pickup', 'cdek'];

function validateOrder(body) {
  const values = {
    name: String(body.name || '').trim(),
    phone: String(body.phone || '').trim(),
    email: String(body.email || '').trim(),
    delivery: body.delivery || '',
    comment: String(body.comment || '').trim(),
    productId: Number(body.productId) || null,
    productName: String(body.productName || '').trim(),
    items: Array.isArray(body.items) ? body.items : null,
    total: Number.isFinite(Number(body.total)) ? Number(body.total) : null,
    promo: body.promo || null
  };

  const errors = {};
  if (values.name.length < 2) errors.name = 'Укажите имя.';
  if (!PHONE_PATTERN.test(values.phone)) errors.phone = 'Формат: +7 (900) 000-00-00.';
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Укажите корректный e-mail.';
  if (!DELIVERY_VALUES.includes(values.delivery)) errors.delivery = 'Выберите способ доставки.';
  if (!values.productId && !values.items) errors.productId = 'Не выбран товар.';
  if (values.items && values.items.length === 0) errors.productId = 'Корзина пуста.';

  return { values, errors };
}

function addOrder(values) {
  const order = {
    num: 'ZM-' + Date.now().toString(36).toUpperCase(),
    createdAt: Date.now(),
    name: values.name,
    phone: values.phone,
    email: values.email,
    delivery: values.delivery,
    comment: values.comment,
    productId: values.productId,
    productName: values.productName,
    items: values.items,
    total: values.total,
    promo: values.promo
  };
  orders.push(order);
  return order;
}

function allOrders() {
  return orders.slice().reverse();
}

module.exports = { validateOrder, addOrder, allOrders };
