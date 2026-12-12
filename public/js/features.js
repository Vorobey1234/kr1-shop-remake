// =====================================================================
// Новые фишки магазина (работают в браузере поверх данных с Express):
//   1. Сравнение товаров (до 3 штук) — плавающая панель + таблица
//   2. Конфигуратор ПК с проверкой совместимости — configurator.html
//   3. Умный поиск: подсказки с подсветкой в каталоге
//   4. Калькулятор рассрочки со слайдерами на странице товара
// Файл подключается после js/main.js и использует его функции:
// PRODUCTS, t(), formatPrice(), productName(), escapeHtml(), addToCart().
// main.js не меняется, поэтому ссылки на его строки остаются прежними.
// =====================================================================

// ---------- Тексты RU / EN ----------
Object.assign(I18N.ru, {
  'nav.configurator': 'Конфигуратор',
  'compare.add': 'Сравнить', 'compare.remove': 'В сравнении',
  'compare.title': 'Сравнение товаров', 'compare.open': 'Сравнить',
  'compare.clear': 'Очистить', 'compare.close': 'Закрыть',
  'compare.count': 'Сравнение: {count} из 3',
  'compare.limit': 'Можно сравнить не больше 3 товаров',
  'compare.needTwo': 'Добавьте ещё товар, чтобы сравнить',
  'compare.price': 'Цена', 'compare.rating': 'Рейтинг', 'compare.votes': 'Оценок',
  'compare.category': 'Категория', 'compare.best': 'лучшее значение',
  'compare.removeOne': 'Убрать из сравнения',
  'search.all': 'Показать все результаты ({count})', 'search.none': 'Ничего не нашлось',
  'loan.eyebrow': 'Рассрочка', 'loan.title': 'Калькулятор рассрочки',
  'loan.note': 'До 6 месяцев — без переплаты. Дольше — 14,9% годовых.',
  'loan.term': 'Срок', 'loan.months': 'мес.', 'loan.down': 'Первый взнос',
  'loan.monthly': 'Ежемесячный платёж', 'loan.downSum': 'Первый взнос',
  'loan.over': 'Переплата', 'loan.total': 'Итого', 'loan.noOver': 'без переплаты',
  'loan.legendDown': 'Взнос', 'loan.legendBody': 'Тело рассрочки', 'loan.legendOver': 'Переплата',
  'loan.chart': 'Сколько выплачено по месяцам', 'loan.apply': 'Оставить заявку на рассрочку',
  'cfg.eyebrow': 'Сборка своими руками', 'cfg.title': 'Конфигуратор ПК',
  'cfg.note': 'Выбирайте комплектующие по шагам — несовместимые варианты станут серыми, а мы посчитаем цену и нужную мощность блока питания.',
  'cfg.summary': 'Ваша сборка', 'cfg.total': 'Итого', 'cfg.power': 'Энергопотребление',
  'cfg.psuNeed': 'Рекомендуемый БП', 'cfg.empty': 'не выбрано',
  'cfg.toCart': 'Добавить всё в корзину', 'cfg.reset': 'Сбросить',
  'cfg.added': 'Сборка добавлена в корзину', 'cfg.unselect': 'Убрать',
  'cfg.okAll': 'Все детали совместимы', 'cfg.pickMore': 'Выберите хотя бы процессор и материнскую плату',
  'cfg.socket': 'Сокет процессора и материнской платы совпадает',
  'cfg.socketBad': 'Сокет {cpu} не подходит к плате с сокетом {mb}',
  'cfg.ram': 'Тип памяти поддерживается платой', 'cfg.ramBad': 'Плата не поддерживает память {type}',
  'cfg.psu': 'Мощности блока питания хватает', 'cfg.psuBad': 'Блоку питания {have} Вт не хватает мощности: нужно от {need} Вт',
  'cfg.step.cpu': 'Процессор', 'cfg.step.motherboard': 'Материнская плата', 'cfg.step.ram': 'Оперативная память',
  'cfg.step.gpu': 'Видеокарта', 'cfg.step.storage': 'Накопитель', 'cfg.step.psu': 'Блок питания', 'cfg.step.case': 'Корпус',
  'cfg.whyDisabled': 'Несовместимо: ', 'cfg.watts': 'Вт'
});
Object.assign(I18N.en, {
  'nav.configurator': 'PC builder',
  'compare.add': 'Compare', 'compare.remove': 'In comparison',
  'compare.title': 'Product comparison', 'compare.open': 'Compare',
  'compare.clear': 'Clear', 'compare.close': 'Close',
  'compare.count': 'Comparing: {count} of 3',
  'compare.limit': 'You can compare up to 3 products',
  'compare.needTwo': 'Add one more product to compare',
  'compare.price': 'Price', 'compare.rating': 'Rating', 'compare.votes': 'Reviews',
  'compare.category': 'Category', 'compare.best': 'best value',
  'compare.removeOne': 'Remove from comparison',
  'search.all': 'Show all results ({count})', 'search.none': 'Nothing found',
  'loan.eyebrow': 'Installments', 'loan.title': 'Installment calculator',
  'loan.note': 'Up to 6 months — no extra cost. Longer — 14.9% per year.',
  'loan.term': 'Term', 'loan.months': 'mo.', 'loan.down': 'Down payment',
  'loan.monthly': 'Monthly payment', 'loan.downSum': 'Down payment',
  'loan.over': 'Extra cost', 'loan.total': 'Total', 'loan.noOver': 'no extra cost',
  'loan.legendDown': 'Down payment', 'loan.legendBody': 'Principal', 'loan.legendOver': 'Extra cost',
  'loan.chart': 'Paid so far, by month', 'loan.apply': 'Request installments',
  'cfg.eyebrow': 'Build it yourself', 'cfg.title': 'PC builder',
  'cfg.note': 'Pick parts step by step — incompatible options turn grey, and we total the price and the PSU wattage you need.',
  'cfg.summary': 'Your build', 'cfg.total': 'Total', 'cfg.power': 'Power draw',
  'cfg.psuNeed': 'Recommended PSU', 'cfg.empty': 'not selected',
  'cfg.toCart': 'Add everything to cart', 'cfg.reset': 'Reset',
  'cfg.added': 'Build added to cart', 'cfg.unselect': 'Remove',
  'cfg.okAll': 'All parts are compatible', 'cfg.pickMore': 'Pick at least a CPU and a motherboard',
  'cfg.socket': 'CPU and motherboard sockets match',
  'cfg.socketBad': 'A {cpu} CPU does not fit a {mb} motherboard',
  'cfg.ram': 'Memory type is supported', 'cfg.ramBad': 'The motherboard does not support {type}',
  'cfg.psu': 'The PSU has enough power', 'cfg.psuBad': 'A {have} W PSU is not enough: {need} W or more needed',
  'cfg.step.cpu': 'CPU', 'cfg.step.motherboard': 'Motherboard', 'cfg.step.ram': 'Memory',
  'cfg.step.gpu': 'Graphics card', 'cfg.step.storage': 'Storage', 'cfg.step.psu': 'Power supply', 'cfg.step.case': 'Case',
  'cfg.whyDisabled': 'Incompatible: ', 'cfg.watts': 'W'
});
TITLES.ru.configurator = 'Конфигуратор ПК — ЖЕЛЕЗО.МАРКЕТ';
TITLES.en.configurator = 'PC builder — ZHELEZO.MARKET';

// Общие помощники: чтение/запись localStorage без падений и подстановка {переменных}
function readStore(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value === null || value === undefined ? fallback : value;
  } catch (e) { return fallback; }
}
function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* приватный режим */ }
}
const tv = (key, vars) => Object.keys(vars || {}).reduce(
  (text, name) => text.split('{' + name + '}').join(vars[name]), t(key));
const productsLoaded = () => Array.isArray(PRODUCTS) && PRODUCTS.length > 0;
const findById = (id) => PRODUCTS.find((p) => p.id === Number(id)) || null;
const thumbOf = (p) => (p.image ? p.image.slice(0, p.image.lastIndexOf('.')) + '-400.webp' : '');
// Первое число из строки характеристики: «14 800 / 13 400 МБ/с» → 14800, «до 5.4 ГГц» → 5.4
function specNumber(value) {
  const text = String(value || '').replace(/^до\s+|^up to\s+/i, '');
  if (!/^\d/.test(text)) return null;
  const match = text.match(/^\d[\d\s]*(?:[.,]\d+)?/);
  return match ? Number(match[0].replace(/\s/g, '').replace(',', '.')) : null;
}

// Ссылка «Конфигуратор» в шапке и подвале (переводится вместе с остальным меню)
function translateFeatureNav() {
  document.querySelectorAll('a[href="configurator.html"][data-nav-configurator]').forEach((link) => {
    link.textContent = t('nav.configurator');
  });
}

// =====================================================================
// 1. Сравнение товаров
// =====================================================================

const COMPARE_KEY = 'zm_compare';
const COMPARE_LIMIT = 3;
// Для этих характеристик лучше меньшее значение, для остальных — большее
const LOWER_IS_BETTER = ['TDP', 'Рекомендуемый БП'];
const COMPARE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 20V10M12 20V4M18 20v-7"/></svg>';

function readCompare() {
  const list = readStore(COMPARE_KEY, []);
  return Array.isArray(list) ? list.map(Number).filter((id, i, arr) => arr.indexOf(id) === i).slice(0, COMPARE_LIMIT) : [];
}

function toggleCompare(id) {
  const list = readCompare();
  const numeric = Number(id);
  if (list.includes(numeric)) {
    writeStore(COMPARE_KEY, list.filter((x) => x !== numeric));
  } else if (list.length >= COMPARE_LIMIT) {
    flashCompareBar(t('compare.limit'));
    return;
  } else {
    writeStore(COMPARE_KEY, list.concat(numeric));
  }
  syncCompareUi();
}

// Кнопка «Сравнить» добавляется на каждую карточку товара, где бы та ни появилась
function decorateCards(root) {
  (root || document).querySelectorAll('.product-card').forEach((card) => {
    if (card.querySelector('[data-compare-toggle]')) return;
    const cartButton = card.querySelector('[data-add-to-cart]');
    const image = card.querySelector('.product-card__image');
    if (!cartButton || !image) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'compare-toggle';
    button.dataset.compareToggle = cartButton.dataset.addToCart;
    button.innerHTML = COMPARE_ICON;
    image.appendChild(button);
  });
  syncCompareUi();
}

function ensureCompareBar() {
  let bar = document.getElementById('compare-bar');
  if (bar) return bar;
  bar = document.createElement('div');
  bar.id = 'compare-bar';
  bar.className = 'compare-bar';
  bar.setAttribute('role', 'region');
  bar.hidden = true;
  document.body.appendChild(bar);
  return bar;
}

function renderCompareBar() {
  if (!productsLoaded()) return;
  const bar = ensureCompareBar();
  const items = readCompare().map(findById).filter(Boolean);
  bar.hidden = items.length === 0;
  bar.setAttribute('aria-label', t('compare.title'));
  if (!items.length) return;
  const slots = items.map((p) =>
    '<li class="compare-bar__item">' +
    (p.image ? '<img src="' + thumbOf(p) + '" alt="" width="44" height="33">' : '') +
    '<span class="compare-bar__name">' + escapeHtml(productName(p)) + '</span>' +
    '<button class="compare-bar__remove" type="button" data-compare-toggle="' + p.id + '" aria-label="' +
    t('compare.removeOne') + '" title="' + t('compare.removeOne') + '">×</button></li>').join('');
  bar.innerHTML =
    '<p class="compare-bar__count">' + tv('compare.count', { count: items.length }) + '</p>' +
    '<ul class="compare-bar__list">' + slots + '</ul>' +
    '<p class="compare-bar__flash" aria-live="polite"></p>' +
    '<div class="compare-bar__actions">' +
    '<button class="button button--sm button--ghost" type="button" data-compare-clear>' + t('compare.clear') + '</button>' +
    '<button class="button button--sm button--primary" type="button" data-compare-open' +
    (items.length < 2 ? ' disabled title="' + t('compare.needTwo') + '"' : '') + '>' + t('compare.open') + '</button>' +
    '</div>';
}

function flashCompareBar(text) {
  renderCompareBar();
  const flash = document.querySelector('.compare-bar__flash');
  if (!flash) return;
  flash.textContent = text;
  flash.classList.add('compare-bar__flash--visible');
  window.clearTimeout(flashCompareBar.timer);
  flashCompareBar.timer = window.setTimeout(() => flash.classList.remove('compare-bar__flash--visible'), 2400);
}

function syncCompareUi() {
  const list = readCompare();
  document.querySelectorAll('[data-compare-toggle]').forEach((button) => {
    if (button.classList.contains('compare-bar__remove')) return;
    const active = list.includes(Number(button.dataset.compareToggle));
    button.classList.toggle('compare-toggle--active', active);
    button.setAttribute('aria-pressed', String(active));
    const label = t(active ? 'compare.remove' : 'compare.add');
    const text = button.querySelector('.compare-button__label');
    if (text) text.textContent = label;
    else { button.setAttribute('aria-label', label); button.setAttribute('title', label); }
  });
  renderCompareBar();
  const dialog = document.getElementById('compare-dialog');
  if (dialog && dialog.open) {
    if (list.length < 2) dialog.close();
    else renderCompareTable();
  }
}

function ensureCompareDialog() {
  let dialog = document.getElementById('compare-dialog');
  if (dialog) return dialog;
  dialog = document.createElement('dialog');
  dialog.id = 'compare-dialog';
  dialog.className = 'compare-dialog';
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  document.body.appendChild(dialog);
  return dialog;
}

// Лучшее значение в строке: индексы товаров с максимумом (или минимумом)
function bestIndexes(values, lowerIsBetter) {
  const numbers = values.map((v) => (typeof v === 'number' ? v : null));
  const present = numbers.filter((n) => n !== null);
  if (present.length < 2 || present.every((n) => n === present[0])) return [];
  const target = lowerIsBetter ? Math.min.apply(null, present) : Math.max.apply(null, present);
  return numbers.map((n, i) => (n === target ? i : -1)).filter((i) => i >= 0);
}

function renderCompareTable() {
  const dialog = ensureCompareDialog();
  const items = readCompare().map(findById).filter(Boolean);
  const row = (label, cells, best) => '<tr><th scope="row">' + label + '</th>' + cells.map((cell, i) =>
    '<td' + (best.includes(i) ? ' class="compare-best" title="' + t('compare.best') + '"' : '') + '>' + cell + '</td>').join('') + '</tr>';

  const rows = [];
  rows.push(row(t('compare.category'), items.map((p) => escapeHtml(categoryName(p.category))), []));
  rows.push(row(t('compare.price'), items.map((p) => formatPrice(p.price)), bestIndexes(items.map((p) => p.price), true)));
  rows.push(row(t('compare.rating'), items.map((p) => '★ ' + p.rating.toFixed(1)), bestIndexes(items.map((p) => p.rating), false)));
  rows.push(row(t('compare.votes'), items.map((p) => String(p.votes)), bestIndexes(items.map((p) => p.votes), false)));

  const specKeys = [];
  items.forEach((p) => Object.keys(p.specs).forEach((key) => { if (!specKeys.includes(key)) specKeys.push(key); }));
  specKeys.forEach((key) => {
    const raw = items.map((p) => p.specs[key]);
    const shared = raw.filter((v) => v !== undefined).length >= 2;
    const best = shared ? bestIndexes(raw.map(specNumber), LOWER_IS_BETTER.includes(key)) : [];
    rows.push(row(escapeHtml(specLabel(key)), raw.map((v) => (v === undefined ? '—' : escapeHtml(translateValue(v)))), best));
  });

  const heads = items.map((p) =>
    '<th scope="col"><div class="compare-head">' +
    (p.image ? '<img src="' + thumbOf(p) + '" alt="" width="120" height="90">' : '') +
    '<a href="product.html?id=' + p.id + '">' + escapeHtml(productName(p)) + '</a>' +
    '<div class="compare-head__actions">' +
    '<button class="button button--sm button--cart" type="button" data-add-to-cart="' + p.id + '">' + t('product.cart') + '</button>' +
    '<button class="compare-bar__remove" type="button" data-compare-toggle="' + p.id + '" aria-label="' + t('compare.removeOne') + '" title="' + t('compare.removeOne') + '">×</button>' +
    '</div></div></th>').join('');

  dialog.innerHTML =
    '<div class="compare-dialog__wrapper">' +
    '<div class="compare-dialog__head"><h2 class="compare-dialog__title">' + t('compare.title') + '</h2>' +
    '<button class="icon-button" type="button" data-compare-close aria-label="' + t('compare.close') + '">×</button></div>' +
    '<p class="compare-dialog__legend"><span class="compare-best compare-dialog__swatch"></span> — ' + t('compare.best') + '</p>' +
    '<div class="compare-dialog__scroll"><table class="compare-table"><thead><tr><th></th>' + heads + '</tr></thead>' +
    '<tbody>' + rows.join('') + '</tbody></table></div></div>';
}

function openCompareDialog() {
  if (readCompare().length < 2) return;
  const dialog = ensureCompareDialog();
  renderCompareTable();
  if (!dialog.open) dialog.showModal();
}

document.addEventListener('click', (event) => {
  const toggle = event.target.closest('[data-compare-toggle]');
  if (toggle) { event.preventDefault(); toggleCompare(toggle.dataset.compareToggle); return; }
  if (event.target.closest('[data-compare-open]')) { openCompareDialog(); return; }
  if (event.target.closest('[data-compare-close]')) { ensureCompareDialog().close(); return; }
  if (event.target.closest('[data-compare-clear]')) { writeStore(COMPARE_KEY, []); syncCompareUi(); }
});

// Кнопка «Сравнить» рядом с «В избранное» на странице товара
function decorateProductPage() {
  const favButton = document.getElementById('product-fav-button');
  if (!favButton || document.getElementById('product-compare-button')) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'product-compare-button';
  button.className = 'button button--lg compare-button';
  button.innerHTML = COMPARE_ICON + '<span class="compare-button__label"></span>';
  favButton.insertAdjacentElement('afterend', button);
}
function syncProductCompareButton() {
  const button = document.getElementById('product-compare-button');
  const id = new URLSearchParams(window.location.search).get('id');
  if (button && id) { button.dataset.compareToggle = String(Number(id)); syncCompareUi(); }
}

// Новые карточки появляются при каждой фильтрации — следим за ними
if ('MutationObserver' in window) {
  new MutationObserver((mutations) => {
    if (mutations.some((m) => Array.from(m.addedNodes).some((n) => n.nodeType === 1 &&
      (n.classList.contains('product-card') || n.querySelector && n.querySelector('.product-card'))))) {
      decorateCards(document);
    }
  }).observe(document.body, { childList: true, subtree: true });
}

// =====================================================================
// 2. Конфигуратор ПК с проверкой совместимости
// =====================================================================

const CONFIG_KEY = 'zm_configurator';
const CONFIG_STEPS = ['cpu', 'motherboard', 'ram', 'gpu', 'storage', 'psu', 'case'];
// Потребление видеокарт (Вт, по данным производителей) и остальных деталей
const GPU_POWER = { 4: 145, 5: 250, 6: 360, 7: 304 };
const BASE_POWER = 60;
const configRoot = document.getElementById('configurator');

const socketOf = (p) => (p && p.specs['Сокет']) || null;
const ramTypeOf = (p) => (p && p.specs['Тип']) || null;
const wattsOf = (value) => specNumber(value) || 0;
const gpuPower = (p) => (GPU_POWER[p.id] || Math.round(wattsOf(p.specs['Рекомендуемый БП']) * 0.4));

function readConfig() {
  const saved = readStore(CONFIG_KEY, {});
  const config = {};
  CONFIG_STEPS.forEach((step) => {
    const product = findById(saved && saved[step]);
    if (product && product.category === step) config[step] = product;
  });
  return config;
}
function saveConfig(config) {
  const plain = {};
  Object.keys(config).forEach((step) => { if (config[step]) plain[step] = config[step].id; });
  writeStore(CONFIG_KEY, plain);
}

// Энергопотребление и рекомендуемый блок питания (запас 40%, кратно 50 Вт)
function powerBudget(config) {
  const cpu = config.cpu ? wattsOf(config.cpu.specs['TDP']) : 0;
  const gpu = config.gpu ? gpuPower(config.gpu) : 0;
  const draw = cpu + gpu + BASE_POWER;
  const byDraw = Math.ceil(draw * 1.4 / 50) * 50;
  const byGpu = config.gpu ? wattsOf(config.gpu.specs['Рекомендуемый БП']) : 0;
  return { draw, need: Math.max(byDraw, byGpu, 450) };
}

// Валидатор: почему вариант нельзя поставить в текущую сборку (или null, если можно)
function incompatibility(product, config) {
  const others = Object.assign({}, config, { [product.category]: product });
  if (product.category === 'cpu' && config.motherboard && socketOf(product) !== socketOf(config.motherboard)) {
    return tv('cfg.socketBad', { cpu: socketOf(product), mb: socketOf(config.motherboard) });
  }
  if (product.category === 'motherboard' && config.cpu && socketOf(product) !== socketOf(config.cpu)) {
    return tv('cfg.socketBad', { cpu: socketOf(config.cpu), mb: socketOf(product) });
  }
  const board = others.motherboard;
  const ram = others.ram;
  if ((product.category === 'ram' || product.category === 'motherboard') && board && ram &&
      !String(board.specs['Память'] || '').includes(ramTypeOf(ram))) {
    return tv('cfg.ramBad', { type: ramTypeOf(ram) });
  }
  if (product.category === 'psu' || ((product.category === 'gpu' || product.category === 'cpu') && config.psu)) {
    const psu = others.psu;
    const need = powerBudget(others).need;
    if (psu && wattsOf(psu.specs['Мощность']) < need) {
      return tv('cfg.psuBad', { have: wattsOf(psu.specs['Мощность']), need });
    }
  }
  return null;
}

function compatibilityChecks(config) {
  const checks = [];
  if (config.cpu && config.motherboard) {
    const ok = socketOf(config.cpu) === socketOf(config.motherboard);
    checks.push({ ok, text: ok ? t('cfg.socket') : tv('cfg.socketBad', { cpu: socketOf(config.cpu), mb: socketOf(config.motherboard) }) });
  }
  if (config.ram && config.motherboard) {
    const ok = String(config.motherboard.specs['Память'] || '').includes(ramTypeOf(config.ram));
    checks.push({ ok, text: ok ? t('cfg.ram') : tv('cfg.ramBad', { type: ramTypeOf(config.ram) }) });
  }
  if (config.psu) {
    const need = powerBudget(config).need;
    const have = wattsOf(config.psu.specs['Мощность']);
    checks.push({ ok: have >= need, text: have >= need ? t('cfg.psu') + ' (' + have + ' / ' + need + ' ' + t('cfg.watts') + ')' : tv('cfg.psuBad', { have, need }) });
  }
  return checks;
}

function renderConfigurator() {
  if (!configRoot || !productsLoaded()) return;
  const config = readConfig();
  const steps = CONFIG_STEPS.map((step, index) => {
    const options = PRODUCTS.filter((p) => p.category === step).map((p) => {
      const reason = config[step] && config[step].id === p.id ? null : incompatibility(p, config);
      const selected = Boolean(config[step] && config[step].id === p.id);
      const keySpecs = Object.values(p.specs).slice(0, 2).map((v) => escapeHtml(translateValue(v))).join(' · ');
      return '<label class="cfg-option' + (selected ? ' cfg-option--selected' : '') + (reason ? ' cfg-option--disabled' : '') + '"' +
        (reason ? ' title="' + escapeHtml(t('cfg.whyDisabled') + reason) + '"' : '') + '>' +
        '<input type="radio" name="cfg-' + step + '" value="' + p.id + '"' + (selected ? ' checked' : '') + (reason ? ' disabled' : '') + '>' +
        (p.image ? '<img class="cfg-option__img" src="' + thumbOf(p) + '" alt="" width="72" height="54" loading="lazy">' : '') +
        '<span class="cfg-option__body"><span class="cfg-option__name">' + escapeHtml(productName(p)) + '</span>' +
        '<span class="cfg-option__specs">' + keySpecs + '</span>' +
        (reason ? '<span class="cfg-option__reason">' + escapeHtml(reason) + '</span>' : '') + '</span>' +
        '<span class="cfg-option__price">' + formatPrice(p.price) + '</span></label>';
    }).join('');
    return '<fieldset class="cfg-step' + (config[step] ? ' cfg-step--done' : '') + '">' +
      '<legend class="cfg-step__title"><span class="cfg-step__num">' + (index + 1) + '</span>' + t('cfg.step.' + step) + '</legend>' +
      '<div class="cfg-step__options">' + options + '</div></fieldset>';
  }).join('');

  const chosen = CONFIG_STEPS.filter((step) => config[step]);
  const total = chosen.reduce((sum, step) => sum + config[step].price, 0);
  const budget = powerBudget(config);
  const checks = compatibilityChecks(config);
  const allOk = checks.length > 0 && checks.every((c) => c.ok) && config.cpu && config.motherboard;
  const lines = CONFIG_STEPS.map((step) => '<li class="cfg-summary__line"><span class="cfg-summary__step">' + t('cfg.step.' + step) + '</span>' +
    (config[step]
      ? '<span class="cfg-summary__pick">' + escapeHtml(productName(config[step])) + '</span><span class="cfg-summary__price">' + formatPrice(config[step].price) + '</span>' +
        '<button class="cfg-summary__remove" type="button" data-cfg-unselect="' + step + '" aria-label="' + t('cfg.unselect') + '" title="' + t('cfg.unselect') + '">×</button>'
      : '<span class="cfg-summary__pick cfg-summary__pick--empty">' + t('cfg.empty') + '</span>') + '</li>').join('');
  const checkList = checks.map((c) => '<li class="cfg-check ' + (c.ok ? 'cfg-check--ok' : 'cfg-check--bad') + '">' + (c.ok ? '✓ ' : '✗ ') + escapeHtml(c.text) + '</li>').join('');
  const psuPercent = config.psu ? Math.min(100, Math.round(budget.draw / wattsOf(config.psu.specs['Мощность']) * 100)) : Math.min(100, Math.round(budget.draw / budget.need * 100));

  configRoot.innerHTML =
    '<div class="cfg-steps">' + steps + '</div>' +
    '<aside class="cfg-summary" aria-live="polite">' +
    '<h2 class="cfg-summary__title">' + t('cfg.summary') + '</h2>' +
    '<ul class="cfg-summary__list">' + lines + '</ul>' +
    '<div class="cfg-summary__meter"><div class="cfg-summary__meter-row"><span>' + t('cfg.power') + '</span><strong>~' + budget.draw + ' ' + t('cfg.watts') + '</strong></div>' +
    '<div class="cfg-meter" role="img" aria-label="' + psuPercent + '%"><span style="width:' + psuPercent + '%"></span></div>' +
    '<div class="cfg-summary__meter-row"><span>' + t('cfg.psuNeed') + '</span><strong>' + budget.need + ' ' + t('cfg.watts') + '</strong></div></div>' +
    '<ul class="cfg-checks">' + (checkList || '<li class="cfg-check">' + t('cfg.pickMore') + '</li>') +
    (allOk ? '<li class="cfg-check cfg-check--ok cfg-check--all">' + t('cfg.okAll') + '</li>' : '') + '</ul>' +
    '<p class="cfg-summary__total"><span>' + t('cfg.total') + '</span><strong>' + formatPrice(total) + '</strong></p>' +
    '<div class="cfg-summary__actions">' +
    '<button class="button button--primary button--full" type="button" data-cfg-cart' + (chosen.length ? '' : ' disabled') + '>' + t('cfg.toCart') + '</button>' +
    '<button class="button button--ghost button--full" type="button" data-cfg-reset' + (chosen.length ? '' : ' disabled') + '>' + t('cfg.reset') + '</button>' +
    '</div><p class="cfg-summary__added" role="status"></p></aside>';
}

if (configRoot) {
  configRoot.addEventListener('change', (event) => {
    const input = event.target;
    if (!input.name || input.name.indexOf('cfg-') !== 0) return;
    const config = readConfig();
    const product = findById(input.value);
    if (product && !incompatibility(product, config)) config[product.category] = product;
    saveConfig(config);
    renderConfigurator();
  });
  configRoot.addEventListener('click', (event) => {
    const unselect = event.target.closest('[data-cfg-unselect]');
    if (unselect) {
      const config = readConfig();
      delete config[unselect.dataset.cfgUnselect];
      saveConfig(config);
      renderConfigurator();
      return;
    }
    if (event.target.closest('[data-cfg-reset]')) { saveConfig({}); renderConfigurator(); return; }
    if (event.target.closest('[data-cfg-cart]')) {
      const config = readConfig();
      CONFIG_STEPS.forEach((step) => { if (config[step]) addToCart(config[step].id); });
      const status = configRoot.querySelector('.cfg-summary__added');
      if (status) {
        status.innerHTML = t('cfg.added') + ' · <a href="account.html#cart-calculator">' + t('cart.toAccount') + '</a>';
      }
    }
  });
}

// =====================================================================
// 3. Умный поиск: подсказки во время ввода
// =====================================================================

const SUGGEST_LIMIT = 6;
const searchInput = document.getElementById('catalog-search');
const suggestState = { active: -1, items: [] };

function suggestHaystack(p) {
  return [p.name, p.nameEn, p.brand, categoryName(p.category)].concat(Object.values(p.specs)).join(' ').toLowerCase();
}

// Подсветка совпадений: экранируем текст по кускам и оборачиваем найденное в <mark>
function highlight(text, query) {
  const source = String(text);
  const lower = source.toLowerCase();
  const q = query.toLowerCase();
  if (!q) return escapeHtml(source);
  let result = '';
  let from = 0;
  let at = lower.indexOf(q);
  while (at !== -1) {
    result += escapeHtml(source.slice(from, at)) + '<mark>' + escapeHtml(source.slice(at, at + q.length)) + '</mark>';
    from = at + q.length;
    at = lower.indexOf(q, from);
  }
  return result + escapeHtml(source.slice(from));
}

function ensureSuggestBox() {
  let box = document.getElementById('search-suggest');
  if (box || !searchInput) return box;
  const wrapper = searchInput.closest('.catalog-search') || searchInput.parentElement;
  wrapper.classList.add('catalog-search--suggest');
  box = document.createElement('div');
  box.id = 'search-suggest';
  box.className = 'search-suggest';
  box.setAttribute('role', 'listbox');
  box.hidden = true;
  wrapper.appendChild(box);
  searchInput.setAttribute('role', 'combobox');
  searchInput.setAttribute('aria-controls', 'search-suggest');
  searchInput.setAttribute('aria-autocomplete', 'list');
  searchInput.setAttribute('aria-expanded', 'false');
  searchInput.setAttribute('autocomplete', 'off');
  return box;
}

function closeSuggest() {
  const box = document.getElementById('search-suggest');
  if (box) box.hidden = true;
  if (searchInput) searchInput.setAttribute('aria-expanded', 'false');
  suggestState.active = -1;
}

function renderSuggest() {
  const box = ensureSuggestBox();
  if (!box || !productsLoaded()) return;
  const query = searchInput.value.trim();
  if (!query) { closeSuggest(); return; }
  const words = query.toLowerCase().split(/\s+/);
  const matches = PRODUCTS.filter((p) => {
    const hay = suggestHaystack(p);
    return words.every((w) => hay.includes(w));
  });
  // Сначала товары, у которых совпало название
  matches.sort((a, b) => Number(productName(b).toLowerCase().includes(words[0])) - Number(productName(a).toLowerCase().includes(words[0])));
  suggestState.items = matches.slice(0, SUGGEST_LIMIT);
  suggestState.active = -1;
  box.innerHTML = suggestState.items.length
    ? suggestState.items.map((p, i) =>
      '<a class="search-suggest__item" role="option" id="suggest-' + i + '" href="product.html?id=' + p.id + '">' +
      (p.image ? '<img src="' + thumbOf(p) + '" alt="" width="48" height="36">' : '<span></span>') +
      '<span class="search-suggest__text"><span class="search-suggest__name">' + highlight(productName(p), words[0]) + '</span>' +
      '<span class="search-suggest__meta">' + escapeHtml(categoryName(p.category)) + ' · ' + highlight(p.brand, words[0]) + '</span></span>' +
      '<span class="search-suggest__price">' + formatPrice(p.price) + '</span></a>').join('') +
      '<button class="search-suggest__all" type="button" data-suggest-all>' + tv('search.all', { count: matches.length }) + '</button>'
    : '<p class="search-suggest__empty">' + t('search.none') + '</p>';
  box.hidden = false;
  searchInput.setAttribute('aria-expanded', 'true');
}

function moveSuggest(step) {
  const links = document.querySelectorAll('.search-suggest__item');
  if (!links.length) return;
  suggestState.active = (suggestState.active + step + links.length) % links.length;
  links.forEach((link, i) => link.classList.toggle('search-suggest__item--active', i === suggestState.active));
  searchInput.setAttribute('aria-activedescendant', 'suggest-' + suggestState.active);
}

if (searchInput) {
  // Подсказки рисуем в следующем кадре, чтобы ввод не тормозил (аналог useDeferredValue)
  searchInput.addEventListener('input', () => {
    window.cancelAnimationFrame(renderSuggest.frame);
    renderSuggest.frame = window.requestAnimationFrame(renderSuggest);
  });
  searchInput.addEventListener('focus', () => { if (searchInput.value.trim()) renderSuggest(); });
  searchInput.addEventListener('keydown', (event) => {
    const box = document.getElementById('search-suggest');
    if (!box || box.hidden) return;
    if (event.key === 'ArrowDown') { event.preventDefault(); moveSuggest(1); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); moveSuggest(-1); }
    else if (event.key === 'Escape') { closeSuggest(); }
    else if (event.key === 'Enter') {
      event.preventDefault();
      const active = document.querySelectorAll('.search-suggest__item')[suggestState.active];
      if (active) window.location.href = active.getAttribute('href');
      else closeSuggest();
    }
  });
  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-suggest-all]')) {
      closeSuggest();
      const grid = document.getElementById('products-grid');
      if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (!event.target.closest('.catalog-search')) closeSuggest();
  });
}

// =====================================================================
// 4. Калькулятор рассрочки на странице товара
// =====================================================================

const LOAN_FREE_MONTHS = 6;   // до 6 месяцев — 0%
const LOAN_RATE = 0.149;      // дальше — 14,9% годовых
const loanRoot = document.getElementById('installment');
const loanState = readStore('zm_loan', { months: 12, downPercent: 20 });

// Аннуитетный платёж: P = S · r / (1 − (1 + r)^−n)
function loanCalc(price, months, downPercent) {
  const down = Math.round(price * downPercent / 100);
  const body = price - down;
  const rate = months <= LOAN_FREE_MONTHS ? 0 : LOAN_RATE / 12;
  const monthly = rate === 0 ? body / months : body * rate / (1 - Math.pow(1 + rate, -months));
  const total = down + monthly * months;
  return { down, body, monthly: Math.round(monthly), total: Math.round(total), over: Math.round(total - price) };
}

function currentProductForLoan() {
  const id = new URLSearchParams(window.location.search).get('id');
  return findById(id);
}

function renderInstallment() {
  if (!loanRoot || !productsLoaded()) return;
  const product = currentProductForLoan();
  if (!product) { loanRoot.hidden = true; return; }
  loanRoot.hidden = false;
  const r = loanCalc(product.price, loanState.months, loanState.downPercent);
  const share = (value) => (value / r.total * 100).toFixed(1) + '%';
  const bars = [];
  for (let month = 0; month <= loanState.months; month += 1) {
    const paid = r.down + r.monthly * month;
    const height = Math.max(4, Math.min(100, paid / r.total * 100));
    bars.push('<span class="loan-chart__bar' + (month === 0 ? ' loan-chart__bar--down' : '') + '" style="height:' + height.toFixed(1) +
      '%" title="' + month + ' ' + t('loan.months') + ': ' + formatPrice(Math.min(paid, r.total)) + '"></span>');
  }

  loanRoot.querySelector('[data-loan-title]').textContent = t('loan.title');
  loanRoot.querySelector('[data-loan-eyebrow]').textContent = t('loan.eyebrow');
  loanRoot.querySelector('[data-loan-note]').textContent = t('loan.note');
  loanRoot.querySelector('[data-loan-body]').innerHTML =
    '<div class="loan-controls">' +
    '<label class="loan-slider"><span class="loan-slider__head"><span>' + t('loan.term') + '</span><strong>' + loanState.months + ' ' + t('loan.months') + '</strong></span>' +
    '<input type="range" min="3" max="24" step="1" value="' + loanState.months + '" data-loan-months aria-label="' + t('loan.term') + '">' +
    '<span class="loan-slider__scale"><span>3</span><span>6</span><span>12</span><span>18</span><span>24</span></span></label>' +
    '<label class="loan-slider"><span class="loan-slider__head"><span>' + t('loan.down') + '</span><strong>' + loanState.downPercent + '%</strong></span>' +
    '<input type="range" min="0" max="50" step="5" value="' + loanState.downPercent + '" data-loan-down aria-label="' + t('loan.down') + '">' +
    '<span class="loan-slider__scale"><span>0%</span><span>25%</span><span>50%</span></span></label>' +
    '</div>' +
    '<div class="loan-result">' +
    '<p class="loan-result__main"><span>' + t('loan.monthly') + '</span><strong>' + formatPrice(r.monthly) + '</strong></p>' +
    '<dl class="loan-result__list">' +
    '<div><dt>' + t('loan.downSum') + '</dt><dd>' + formatPrice(r.down) + '</dd></div>' +
    '<div><dt>' + t('loan.over') + '</dt><dd>' + (r.over > 0 ? formatPrice(r.over) : t('loan.noOver')) + '</dd></div>' +
    '<div><dt>' + t('loan.total') + '</dt><dd>' + formatPrice(r.total) + '</dd></div></dl>' +
    '<div class="loan-split" role="img" aria-label="' + t('loan.legendDown') + ' / ' + t('loan.legendBody') + ' / ' + t('loan.legendOver') + '">' +
    '<span class="loan-split__down" style="width:' + share(r.down) + '"></span>' +
    '<span class="loan-split__body" style="width:' + share(r.body) + '"></span>' +
    '<span class="loan-split__over" style="width:' + share(Math.max(r.over, 0)) + '"></span></div>' +
    '<p class="loan-legend"><span class="loan-legend__down">' + t('loan.legendDown') + '</span><span class="loan-legend__body">' + t('loan.legendBody') + '</span>' +
    (r.over > 0 ? '<span class="loan-legend__over">' + t('loan.legendOver') + '</span>' : '') + '</p>' +
    '<p class="loan-chart__title">' + t('loan.chart') + '</p>' +
    '<div class="loan-chart" aria-hidden="true">' + bars.join('') + '</div>' +
    '<button class="button button--primary" type="button" data-product="' + product.id + '">' + t('loan.apply') + '</button>' +
    '</div>';
}

if (loanRoot) {
  loanRoot.addEventListener('input', (event) => {
    if (event.target.matches('[data-loan-months]')) loanState.months = Number(event.target.value);
    else if (event.target.matches('[data-loan-down]')) loanState.downPercent = Number(event.target.value);
    else return;
    writeStore('zm_loan', loanState);
    const focused = event.target.matches('[data-loan-months]') ? '[data-loan-months]' : '[data-loan-down]';
    renderInstallment();
    const again = loanRoot.querySelector(focused);
    if (again) again.focus();
  });
}

// =====================================================================
// Подключение к жизненному циклу main.js
// =====================================================================

function renderFeatures() {
  translateFeatureNav();
  decorateProductPage();
  syncProductCompareButton();
  decorateCards(document);
  renderConfigurator();
  renderInstallment();
  if (searchInput && document.getElementById('search-suggest') && !document.getElementById('search-suggest').hidden) renderSuggest();
}

// Товары пришли с сервера → рисуем фишки
const originalAfterProductsLoaded = afterProductsLoaded;
afterProductsLoaded = function () {
  originalAfterProductsLoaded();
  renderFeatures();
};

// Смена языка или валюты → перерисовываем тексты и цены
const originalRerenderDynamic = rerenderDynamic;
rerenderDynamic = function () {
  originalRerenderDynamic();
  renderFeatures();
};
const originalApplyI18n = applyI18n;
applyI18n = function () {
  originalApplyI18n();
  translateFeatureNav();
};

// main.js уже перевёл страницу до загрузки этого файла — переводим ещё раз с новыми ключами
applyI18n();
decorateProductPage();
if (productsLoaded()) renderFeatures();
