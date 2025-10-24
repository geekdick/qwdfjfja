function handleLoginSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const email = form.email.value.trim();
  const password = form.password.value;

  const user = findUserByEmail(email);
  const errorContainer = document.querySelector('[data-login-error]');
  if (!errorContainer) return;

  if (!user || user.password !== password) {
    errorContainer.textContent = 'Неверная почта или пароль.';
    errorContainer.classList.remove('hidden');
    return;
  }

  setCurrentUserEmail(user.email);
  errorContainer.classList.add('hidden');

  const params = new URLSearchParams(window.location.search);
  const redirect = params.get('redirect');
  if (redirect === 'booking') {
    const service = params.get('service');
    window.location.href = service ? `booking.html?service=${service}` : 'index.html';
    return;
  }

  window.location.href = 'profile.html';
}

document.addEventListener('DOMContentLoaded', () => {
  const existingUser = getCurrentUser();
  if (existingUser) {
    window.location.replace('profile.html');
    return;
  }

  const form = document.querySelector('[data-login-form]');
  if (form) {
    form.addEventListener('submit', handleLoginSubmit);
  }
});
