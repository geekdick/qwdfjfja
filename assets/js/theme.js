(function(){
  const THEME_KEY = 'prorabota_theme';
  function applyTheme(theme){
    document.documentElement.setAttribute('data-theme', theme);
  }
  function loadTheme(){
    try{ return localStorage.getItem(THEME_KEY) || 'light'; }catch(e){ return 'light'; }
  }
  function saveTheme(theme){
    try{ localStorage.setItem(THEME_KEY, theme); }catch(e){}
  }
  function init(){
    const current = loadTheme();
    applyTheme(current);
    const toggle = document.getElementById('themeToggle');
    if (toggle) {
      toggle.checked = current === 'dark';
      toggle.addEventListener('change', ()=>{
        const next = toggle.checked ? 'dark' : 'light';
        applyTheme(next);
        saveTheme(next);
      });
    }
  }
  document.addEventListener('DOMContentLoaded', init);
})();
