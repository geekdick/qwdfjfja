function resetRoleChips() {
  document.querySelectorAll('.role-chip').forEach((chip) => {
    const input = chip.querySelector('input[type="radio"]');
    if (input && input.checked) {
      chip.classList.add('active');
    } else {
      chip.classList.remove('active');
    }
  });
}

function handleRegisterSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fullName = form.fullName.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value;
  const passwordRepeat = form.passwordRepeat.value;
  const role = form.role.value;

  const errorContainer = document.querySelector('[data-register-error]');
  if (!errorContainer) return;

  if (!fullName || !email || !password) {
    errorContainer.textContent = 'Заполните все обязательные поля.';
    errorContainer.classList.remove('hidden');
    return;
  }

  if (password !== passwordRepeat) {
    errorContainer.textContent = 'Пароли не совпадают.';
    errorContainer.classList.remove('hidden');
    return;
  }

  if (findUserByEmail(email)) {
    errorContainer.textContent = 'Пользователь с такой почтой уже существует.';
    errorContainer.classList.remove('hidden');
    return;
  }

  const newUser = {
    fullName,
    email,
    password,
    roles: {
      client: role === 'client',
      specialist: role === 'specialist',
    },
    myServices: []
  };

  const users = loadUsers();
  users.push(newUser);
  saveUsers(users);
  setCurrentUserEmail(newUser.email);
  errorContainer.classList.add('hidden');

  // Если регистрируется как специалист, показываем предложение добавить услугу
  if (role === 'specialist') {
    const addService = confirm('Отлично! Вы зарегистрированы как специалист. Хотите добавить свою первую услугу прямо сейчас?');
    if (addService) {
      // Сохраняем флаг для показа модального окна добавления услуги
      localStorage.setItem('showAddServiceModal', 'true');
    }
  }

  window.location.href = 'profile.html';
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('[data-register-form]');
  if (form) {
    form.addEventListener('submit', handleRegisterSubmit);
  }

  document.querySelectorAll('.role-chip input').forEach((input) => {
    input.addEventListener('change', resetRoleChips);
  });
  resetRoleChips();
});
