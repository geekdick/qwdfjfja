function renderBooking() {
  const user = getCurrentUser();
  if (!user) {
    const params = new URLSearchParams({ redirect: 'booking' });
    window.location.replace(`login.html?${params.toString()}`);
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const serviceId = params.get('service');
  const service = serviceId ? findServiceById(serviceId) : null;

  if (!service) {
    document.querySelector('[data-booking-container]').innerHTML = '<p>Услуга не найдена.</p>';
    return;
  }

  const title = document.querySelector('[data-booking-title]');
  const description = document.querySelector('[data-booking-description]');
  const price = document.querySelector('[data-booking-price]');

  if (title) title.textContent = service.title;
  if (description) description.textContent = service.description;
  if (price) price.textContent = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(service.price);

  const form = document.querySelector('[data-booking-form]');
  const feedback = document.querySelector('[data-booking-feedback]');
  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const date = form.date.value;
    const time = form.time.value;

    if (!date || !time) {
      feedback.textContent = 'Пожалуйста, выберите дату и время.';
      feedback.classList.remove('hidden');
      feedback.classList.remove('success-message');
      return;
    }

    const safeRandomId = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : `b_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const booking = {
      id: safeRandomId,
      userEmail: user.email,
      serviceId: service.id,
      serviceTitle: service.title,
      servicePrice: service.price,
      date,
      time,
      createdAt: new Date().toISOString(),
    };
    addBooking(booking);

    feedback.textContent = `Заявка отправлена! Мы свяжемся с вами для подтверждения ${date} в ${time}.`;
    feedback.classList.remove('hidden');
    feedback.classList.add('success-message');
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', renderBooking);
