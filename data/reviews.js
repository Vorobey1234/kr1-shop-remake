// Отзывы хранятся на сервере в оперативной памяти.
// Раньше форма отзыва на about.html только показывала сообщение об отправке
// в браузере, теперь отзыв уходит на POST /api/reviews и сохраняется на сервере.

let reviews = [];

function validateReview(body) {
  const values = {
    name: String(body.name || '').trim(),
    rating: Number(body.rating) || 0,
    text: String(body.text || '').trim()
  };

  const errors = {};
  if (values.name.length < 2) errors.name = 'Введите имя (минимум 2 символа).';
  if (values.rating < 1 || values.rating > 5) errors.rating = 'Выберите оценку от 1 до 5.';
  if (values.text.length < 10) errors.text = 'Напишите отзыв (минимум 10 символов).';

  return { values, errors };
}

function addReview(values) {
  const review = {
    id: reviews.length + 1,
    createdAt: Date.now(),
    name: values.name,
    rating: values.rating,
    text: values.text
  };
  reviews.push(review);
  return review;
}

function allReviews() {
  return reviews.slice().reverse();
}

module.exports = { validateReview, addReview, allReviews };
