function logoutUser() {
  setCurrentUserEmail(null);
  window.location.href = 'index.html';
}

function renderAuthControls() {
  const authContainer = document.querySelector('[data-auth-controls]');
  if (!authContainer) return;

  const user = getCurrentUser();
  if (user) {
    const roles = [];
    if (user.roles.client) roles.push('Клиент');
    if (user.roles.specialist) roles.push('Специалист');
    authContainer.innerHTML = `
      <span class="badge">${roles.join(' · ')}</span>
      <a href="profile.html">Профиль</a>
      <button class="button-primary" type="button" id="logoutButton">Выйти</button>
    `;
    const logoutButton = document.getElementById('logoutButton');
    if (logoutButton) {
      logoutButton.addEventListener('click', logoutUser);
    }
  } else {
    authContainer.innerHTML = `
      <a href="login.html">Войти</a>
      <a class="button-link" href="register.html">Регистрация</a>
    `;
  }
}

document.addEventListener('DOMContentLoaded', renderAuthControls);
