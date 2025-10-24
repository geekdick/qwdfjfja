function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);
}

function renderServices() {
  const list = document.querySelector('[data-services]');
  if (!list) return;

  const services = getAllServices();
  list.innerHTML = services.map((service) => {
    const hasSlots = Array.isArray(service.slots) && service.slots.length > 0;
    const slotPreview = hasSlots
      ? `<div class="slot-chips">${service.slots.slice(0, 3).map((iso) => {
            const d = new Date(iso);
            const dateStr = d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });
            const timeStr = d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
            return `<span class="slot-chip" title="${d.toLocaleString('ru-RU')}">${dateStr} · ${timeStr}</span>`;
          }).join('')}</div>`
      : `<div class="slot-chips"><span class="slot-chip" title="Специалист не добавил слоты">По договоренности</span></div>`;

    return `
    <article class="service-card">
      <div class="service-meta">
        <span class="badge">${service.category}</span>
        <span>${formatPrice(service.price)}</span>
      </div>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      ${slotPreview}
      <button class="button-primary" data-book-service="${service.id}">Записаться</button>
    </article>`;
  }).join('');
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
