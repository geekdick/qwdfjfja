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

  // Подстановка слотов если они есть
  const timeSelect = document.getElementById('time');
  const slotContainer = document.querySelector('[data-slot-container]');
  if (timeSelect && slotContainer) {
    timeSelect.innerHTML = '';
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'По договоренности';
    timeSelect.appendChild(placeholder);

    if (Array.isArray(service.slots) && service.slots.length > 0) {
      service.slots.forEach((iso) => {
        const d = new Date(iso);
        const option = document.createElement('option');
        option.value = d.toTimeString().slice(0, 5);
        option.textContent = d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
        option.setAttribute('data-date', d.toISOString().slice(0, 10));
        timeSelect.appendChild(option);
      });
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const date = form.date.value;
    const time = form.time.value;

    if (!date) {
      feedback.textContent = 'Пожалуйста, выберите дату визита.';
      feedback.classList.remove('hidden');
      feedback.classList.remove('success-message');
      return;
    }

    const timeInfo = time ? ` в ${time}` : '';
    feedback.textContent = `Заявка отправлена! Мы свяжемся с вами для подтверждения ${date}${timeInfo}.`;
    feedback.classList.remove('hidden');
    feedback.classList.add('success-message');
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', renderBooking);
