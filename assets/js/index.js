function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);
}

function renderServices() {
  const list = document.querySelector('[data-services]');
  if (!list) return;

  list.innerHTML = SERVICES.map((service) => `
    <article class="service-card">
      <div class="service-meta">
        <span class="badge">${service.category}</span>
        <span>${formatPrice(service.price)}</span>
        ${service.duration ? `<span>${service.duration} мин</span>` : ''}
      </div>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      ${service.timeSlots ? `
        <div class="time-slots">
          <h4>Доступное время:</h4>
          <div class="time-slots-list">
            ${service.timeSlots.map(slot => `<span class="time-slot">${slot}</span>`).join('')}
          </div>
        </div>
      ` : ''}
      <button class="button-primary" data-book-service="${service.id}">Записаться</button>
    </article>
  `).join('');
}

function handleBookClick(event) {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const serviceId = target.getAttribute('data-book-service');
  if (!serviceId) return;

  const currentUser = getCurrentUser();
  if (!currentUser) {
    const params = new URLSearchParams({ redirect: 'booking', service: serviceId });
    window.location.href = `login.html?${params.toString()}`;
    return;
  }

  window.location.href = `booking.html?service=${serviceId}`;
}

document.addEventListener('DOMContentLoaded', () => {
  renderServices();
  document.body.addEventListener('click', handleBookClick);
});
