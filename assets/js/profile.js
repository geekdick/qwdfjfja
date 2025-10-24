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
  const avatar = document.querySelector('[data-profile-avatar]');
  const rolesContainer = document.querySelector('[data-profile-roles]');
  const clientCheckbox = document.querySelector('#roleClient');
  const specialistCheckbox = document.querySelector('#roleSpecialist');

  if (nameField) nameField.textContent = user.fullName;
  if (emailField) emailField.textContent = user.email;
  if (avatar) {
    const url = user.avatarUrl || `https://api.dicebear.com/7.x/thumbs/svg?seed=${encodeURIComponent(user.fullName || 'ProRabota')}`;
    avatar.setAttribute('src', url);
  }
  if (rolesContainer) {
    const roles = [];
    if (user.roles.client) roles.push('Клиент');
    if (user.roles.specialist) roles.push('Специалист');
    rolesContainer.textContent = roles.join(' · ');
  }

  if (clientCheckbox) clientCheckbox.checked = user.roles.client;
  if (specialistCheckbox) specialistCheckbox.checked = user.roles.specialist;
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
}

document.addEventListener('DOMContentLoaded', () => {
  const user = requireAuth();
  if (!user) return;

  renderProfile(user);
  const form = document.querySelector('[data-roles-form]');
  if (form) {
    form.addEventListener('submit', handleRolesSubmit);
  }

  // Обновление аватарки
  const saveAvatarBtn = document.getElementById('saveAvatarBtn');
  const avatarUrlInput = document.getElementById('avatarUrl');
  const fullNameInput = document.getElementById('fullNameInput');
  const saveProfileBtn = document.getElementById('saveProfileBtn');
  if (saveAvatarBtn && avatarUrlInput) {
    saveAvatarBtn.addEventListener('click', () => {
      const url = avatarUrlInput.value.trim();
      if (!url) return;
      const u = getCurrentUser();
      if (!u) return;
      u.avatarUrl = url;
      updateUser(u);
      renderProfile(u);
    });
  }

  if (fullNameInput) {
    fullNameInput.value = user.fullName || '';
  }
  if (saveProfileBtn && fullNameInput) {
    saveProfileBtn.addEventListener('click', () => {
      const name = fullNameInput.value.trim();
      if (!name) return;
      const u = getCurrentUser();
      if (!u) return;
      u.fullName = name;
      updateUser(u);
      renderProfile(u);
      renderAuthControls();
    });
  }

  // Рендер услуг специалиста
  function renderUserServices() {
    const list = document.querySelector('[data-user-services]');
    if (!list) return;
    const all = getAllServices();
    const mine = all.filter((s) => s.ownerEmail === user.email);
    if (mine.length === 0) {
      list.innerHTML = '<p class="text-muted">У вас пока нет услуг. Добавьте первую с помощью формы ниже.</p>';
      return;
    }
    list.innerHTML = mine.map((s) => `
      <article class="service-card">
        <div class="service-meta">
          <span class="badge">${s.category}</span>
          <span>${new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(s.price)}</span>
        </div>
        <h3>${s.title}</h3>
        <p>${s.description || ''}</p>
        <div class="slot-chips">${(s.slots || []).slice(0, 3).map((iso) => {
          const d = new Date(iso);
          return `<span class="slot-chip">${d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' })} · ${d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</span>`;
        }).join('') || '<span class="slot-chip">По договоренности</span>'}</div>
        <div class="form-actions">
          <button type="button" class="button-primary" data-delete-service="${s.id}">Удалить</button>
        </div>
      </article>
    `).join('');
  }

  renderUserServices();

  // Добавление услуги
  const addServiceForm = document.querySelector('[data-add-service-form]');
  if (addServiceForm) {
    addServiceForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const title = form.title.value.trim();
      const category = form.category.value.trim();
      const description = form.description.value.trim();
      const price = form.price.value;
      const slotsRaw = form.slots.value;
      const slots = slotsRaw
        ? slotsRaw.split(';').map((v) => v.trim()).filter(Boolean)
        : [];
      if (!title || !category || !price) return;
      addServiceForCurrentUser({ title, category, description, price, slots });
      form.reset();
      renderUserServices();
      populateSlotServiceSelect();
    });
  }

  // Удаление услуги (делегирование)
  document.body.addEventListener('click', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    const id = t.getAttribute('data-delete-service');
    if (!id) return;
    deleteService(id);
    renderUserServices();
    populateSlotServiceSelect();
  });

  // Добавление отдельного слота
  const addSlotForm = document.querySelector('[data-add-slot-form]');
  function populateSlotServiceSelect() {
    const select = document.getElementById('slotService');
    if (!select) return;
    const all = getAllServices();
    const mine = all.filter((s) => s.ownerEmail === user.email);
    select.innerHTML = '';
    mine.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = s.title;
      select.appendChild(opt);
    });
  }
  populateSlotServiceSelect();

  if (addSlotForm) {
    addSlotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const svc = form.service.value;
      const date = form.date.value;
      const time = form.time.value;
      if (!svc || !date || !time) return;
      addSlotToService(svc, `${date} ${time}`);
      form.reset();
      renderUserServices();
    });
  }

  // Если пользователь пришел сразу после регистрации специалистом — подсветим блок добавления услуги
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('firstService') === '1' && user.roles.specialist) {
    const addForm = document.querySelector('[data-add-service-form]');
    if (addForm) {
      addForm.scrollIntoView({ behavior: 'smooth' });
      addForm.classList.add('highlight');
      setTimeout(() => addForm.classList.remove('highlight'), 2000);
    }
  }
});
