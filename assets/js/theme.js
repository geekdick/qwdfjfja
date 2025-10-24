// Управление темной темой
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  const themeText = document.querySelector('.theme-text');
  
  if (!themeToggle) return;
  
  // Загружаем сохраненную тему
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeButton(savedTheme, themeIcon, themeText);
  
  // Обработчик переключения темы
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeButton(newTheme, themeIcon, themeText);
  });
}

function updateThemeButton(theme, icon, text) {
  if (theme === 'dark') {
    icon.textContent = '☀️';
    text.textContent = 'Светлая тема';
  } else {
    icon.textContent = '🌙';
    text.textContent = 'Темная тема';
  }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', initTheme);