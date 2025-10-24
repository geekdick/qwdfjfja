function requireAuth() {
  const user = getCurrentUser();
  if (!user) {
    const params = new URLSearchParams({ redirect: 'profile' });
    window.location.replace(`login.html?${params.toString()}`);
    return null;
  }
  return user;
}

function renderProfile(user) {
  const nameField = document.querySelector('[data-profile-name]');
  const emailField = document.querySelector('[data-profile-email]');
  const rolesContainer = document.querySelector('[data-profile-roles]');
  const clientCheckbox = document.querySelector('#roleClient');
  const specialistCheckbox = document.querySelector('#roleSpecialist');

  if (nameField) nameField.textContent = user.fullName;
  if (emailField) emailField.textContent = user.email;
  if (rolesContainer) {
    const roles = [];
    if (user.roles.client) roles.push('Клиент');
    if (user.roles.specialist) roles.push('Специалист');
    rolesContainer.textContent = roles.join(' · ');
  }

  if (clientCheckbox) clientCheckbox.checked = user.roles.client;
  if (specialistCheckbox) specialistCheckbox.checked = user.roles.specialist;
}

function formatPriceLocal(price) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);
}

function renderBookings(user) {
  const container = document.querySelector('[data-profile-bookings]');
  if (!container) return;
  const bookings = findBookingsByUserEmail(user.email);
  if (!bookings || bookings.length === 0) {
    container.innerHTML = '<p class="text-center">Пока нет заявок.</p>';
    return;
  }
  container.innerHTML = bookings.map((b) => `
    <article class="service-card">
      <div class="service-meta">
        <span class="badge">${new Date(b.createdAt).toLocaleDateString('ru-RU')}</span>
        <span>${formatPriceLocal(b.servicePrice)}</span>
      </div>
      <h3>${b.serviceTitle}</h3>
      <p>Визит: ${b.date} в ${b.time}</p>
    </article>
  `).join('');
}

function handleRolesSubmit(event) {
  event.preventDefault();
  const clientCheckbox = document.querySelector('#roleClient');
  const specialistCheckbox = document.querySelector('#roleSpecialist');
  const feedback = document.querySelector('[data-profile-feedback]');

  const hasClient = clientCheckbox.checked;
  const hasSpecialist = specialistCheckbox.checked;

  if (!hasClient && !hasSpecialist) {
    feedback.textContent = 'Нужно оставить хотя бы одну роль.';
    feedback.classList.remove('hidden');
    feedback.classList.remove('success-message');
    return;
  }

  const user = getCurrentUser();
  if (!user) return;

  user.roles.client = hasClient;
  user.roles.specialist = hasSpecialist;
  updateUser(user);

  feedback.textContent = 'Профиль обновлен.';
  feedback.classList.remove('hidden');
  feedback.classList.add('success-message');
  renderProfile(user);
  renderAuthControls();
  renderBookings(user);
}

document.addEventListener('DOMContentLoaded', () => {
  const user = requireAuth();
  if (!user) return;

  renderProfile(user);
  renderBookings(user);
  const form = document.querySelector('[data-roles-form]');
  if (form) {
    form.addEventListener('submit', handleRolesSubmit);
  }
});
