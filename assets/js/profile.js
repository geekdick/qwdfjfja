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
  const specialistSection = document.querySelector('[data-specialist-section]');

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
  
  // Показываем/скрываем секцию специалиста
  if (specialistSection) {
    if (user.roles.specialist) {
      specialistSection.classList.remove('hidden');
      renderMyServices(user);
    } else {
      specialistSection.classList.add('hidden');
    }
  }
  
  // Заполняем форму профиля
  const profileForm = document.querySelector('[data-profile-form]');
  if (profileForm) {
    profileForm.fullName.value = user.fullName || '';
    profileForm.email.value = user.email || '';
    profileForm.phone.value = user.phone || '';
  }
}

function renderMyServices(user) {
  const servicesList = document.querySelector('[data-my-services]');
  if (!servicesList) return;
  
  const myServices = user.myServices || [];
  
  if (myServices.length === 0) {
    servicesList.innerHTML = '<p style="color: var(--color-muted); text-align: center; padding: 20px;">У вас пока нет добавленных услуг</p>';
    return;
  }
  
  servicesList.innerHTML = myServices.map(service => `
    <div class="my-service-item">
      <div class="my-service-info">
        <h4>${service.title}</h4>
        <div class="my-service-meta">
          ${service.category} • ${formatPrice(service.price)} • ${service.duration ? service.duration + ' мин' : 'Не указано'}
        </div>
      </div>
      <button class="delete-service-btn" data-service-id="${service.id}">Удалить</button>
    </div>
  `).join('');
}

function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);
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

function handleProfileSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const user = getCurrentUser();
  if (!user) return;

  user.fullName = form.fullName.value.trim();
  user.email = form.email.value.trim();
  user.phone = form.phone.value.trim();

  updateUser(user);
  renderProfile(user);
  renderAuthControls();
  
  // Показываем уведомление
  const feedback = document.querySelector('[data-profile-feedback]');
  if (feedback) {
    feedback.textContent = 'Профиль обновлен.';
    feedback.classList.remove('hidden');
    feedback.classList.add('success-message');
    setTimeout(() => {
      feedback.classList.add('hidden');
    }, 3000);
  }
}

function handleAddService(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const user = getCurrentUser();
  if (!user) return;

  const newService = {
    id: 'service-' + Date.now(),
    title: form.title.value.trim(),
    category: form.category.value,
    description: form.description.value.trim(),
    price: parseInt(form.price.value),
    duration: form.duration.value ? parseInt(form.duration.value) : null,
    timeSlots: form.timeSlots.value ? form.timeSlots.value.split(',').map(s => s.trim()) : null
  };

  if (!user.myServices) {
    user.myServices = [];
  }
  user.myServices.push(newService);
  updateUser(user);
  renderProfile(user);
  
  // Закрываем модальное окно
  document.getElementById('add-service-modal').classList.add('hidden');
  form.reset();
}

function handleDeleteService(event) {
  if (!event.target.classList.contains('delete-service-btn')) return;
  
  const serviceId = event.target.getAttribute('data-service-id');
  const user = getCurrentUser();
  if (!user || !user.myServices) return;

  user.myServices = user.myServices.filter(service => service.id !== serviceId);
  updateUser(user);
  renderProfile(user);
}

function initModals() {
  const helpBtn = document.getElementById('help-btn');
  const helpModal = document.getElementById('help-modal');
  const closeHelp = document.getElementById('close-help');
  
  const addServiceBtn = document.getElementById('add-service-btn');
  const addServiceModal = document.getElementById('add-service-modal');
  const closeAddService = document.getElementById('close-add-service');
  
  if (helpBtn && helpModal) {
    helpBtn.addEventListener('click', () => {
      helpModal.classList.remove('hidden');
    });
  }
  
  if (closeHelp && helpModal) {
    closeHelp.addEventListener('click', () => {
      helpModal.classList.add('hidden');
    });
  }
  
  if (addServiceBtn && addServiceModal) {
    addServiceBtn.addEventListener('click', () => {
      addServiceModal.classList.remove('hidden');
    });
  }
  
  if (closeAddService && addServiceModal) {
    closeAddService.addEventListener('click', () => {
      addServiceModal.classList.add('hidden');
    });
  }
  
  // Закрытие модальных окон по клику вне их
  [helpModal, addServiceModal].forEach(modal => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.add('hidden');
        }
      });
    }
  });
}

function handleAvatarChange() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = document.getElementById('profile-avatar');
        if (img) {
          img.src = e.target.result;
        }
      };
      reader.readAsDataURL(file);
    }
  };
  input.click();
}

document.addEventListener('DOMContentLoaded', () => {
  const user = requireAuth();
  if (!user) return;

  renderProfile(user);
  
  const rolesForm = document.querySelector('[data-roles-form]');
  if (rolesForm) {
    rolesForm.addEventListener('submit', handleRolesSubmit);
  }
  
  const profileForm = document.querySelector('[data-profile-form]');
  if (profileForm) {
    profileForm.addEventListener('submit', handleProfileSubmit);
  }
  
  const addServiceForm = document.getElementById('add-service-form');
  if (addServiceForm) {
    addServiceForm.addEventListener('submit', handleAddService);
  }
  
  const changeAvatarBtn = document.getElementById('change-avatar');
  if (changeAvatarBtn) {
    changeAvatarBtn.addEventListener('click', handleAvatarChange);
  }
  
  // Обработчик удаления услуг
  document.addEventListener('click', handleDeleteService);
  
  initModals();
  
  // Показываем модальное окно добавления услуги для новых специалистов
  if (localStorage.getItem('showAddServiceModal') === 'true' && user.roles.specialist) {
    localStorage.removeItem('showAddServiceModal');
    setTimeout(() => {
      const addServiceModal = document.getElementById('add-service-modal');
      if (addServiceModal) {
        addServiceModal.classList.remove('hidden');
      }
    }, 500);
  }
});
