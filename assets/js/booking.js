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
  if (price) {
    const priceText = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(service.price);
    if (service.duration) {
      price.textContent = `${priceText} • ${service.duration} минут`;
    } else {
      price.textContent = priceText;
    }
  }

  // Заполняем временные слоты
  const timeSelect = document.querySelector('#time');
  if (timeSelect && service.timeSlots) {
    timeSelect.innerHTML = '<option value="">Выберите время</option>' + 
      service.timeSlots.map(slot => `<option value="${slot}">${slot}</option>`).join('');
  }

  const form = document.querySelector('[data-booking-form]');
  const feedback = document.querySelector('[data-booking-feedback]');
  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const date = form.date.value;
    const time = form.time.value;
    const phone = form.phone.value;
    const notes = form.notes.value;

    if (!date || !time || !phone) {
      feedback.textContent = 'Пожалуйста, заполните все обязательные поля.';
      feedback.classList.remove('hidden');
      feedback.classList.remove('success-message');
      return;
    }

    feedback.textContent = `Заявка отправлена! Мы свяжемся с вами по телефону ${phone} для подтверждения записи на ${date} в ${time}.`;
    feedback.classList.remove('hidden');
    feedback.classList.add('success-message');
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', renderBooking);
