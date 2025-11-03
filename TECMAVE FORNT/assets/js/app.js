
// ===== SISTEMA DE MODO OSCURO GLOBAL =====
class ThemeManager {
  constructor() {
    this.currentTheme = localStorage.getItem('tecmave-theme') || 'light';
    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme);
    this.setupEventListeners();
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('tecmave-theme', theme);

    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      const icon = themeToggle.querySelector('i');
      const text = themeToggle.querySelector('span');

      if (theme === 'dark') {
        icon.className = 'fas fa-sun';
        text.textContent = this.getTranslation('light_mode');
      } else {
        icon.className = 'fas fa-moon';
        text.textContent = this.getTranslation('dark_mode');
      }
    }
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme(this.currentTheme);
  }

  setupEventListeners() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => this.toggleTheme());
    }
  }

  getTranslation(key) {
    const translations = {
      'dark_mode': document.documentElement.lang === 'en' ? 'Dark Mode' : 'Modo Oscuro',
      'light_mode': document.documentElement.lang === 'en' ? 'Light Mode' : 'Modo Claro'
    };
    return translations[key] || key;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.themeManager = new ThemeManager();
});
