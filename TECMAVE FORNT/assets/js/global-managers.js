// Managers globales para modo oscuro e idioma
class GlobalThemeManager {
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
        this.updateThemeToggle(theme);
    }

    updateThemeToggle(theme) {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            const text = themeToggle.querySelector('span');

            if (theme === 'dark') {
                icon.className = 'fas fa-sun';
                text.textContent = 'Modo Claro';
            } else {
                icon.className = 'fas fa-moon';
                text.textContent = 'Modo Oscuro';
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
}

class GlobalLanguageManager {
    constructor() {
        this.currentLang = localStorage.getItem('tecmave-language') || 'es';
        this.translations = this.getTranslations();
        this.init();
    }

    getTranslations() {
        return {
            'es': {
                'dark_mode': 'Modo Oscuro',
                'light_mode': 'Modo Claro',
                // Agregar más traducciones según sea necesario
            },
            'en': {
                'dark_mode': 'Dark Mode',
                'light_mode': 'Light Mode',
                // Agregar más traducciones según sea necesario
            }
        };
    }

    init() {
        this.applyLanguage(this.currentLang);
        this.setupEventListeners();
    }

    applyLanguage(lang) {
        document.documentElement.lang = lang;
        localStorage.setItem('tecmave-language', lang);
        this.updateLanguageToggle(lang);
        this.translatePage();
    }

    updateLanguageToggle(lang) {
        const langToggle = document.getElementById('languageToggle');
        if (langToggle) {
            const span = langToggle.querySelector('span');
            span.textContent = lang.toUpperCase();
        }
    }

    translatePage() {
        // Implementar traducción de elementos con data-i18n
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (this.translations[this.currentLang] && this.translations[this.currentLang][key]) {
                element.textContent = this.translations[this.currentLang][key];
            }
        });
    }

    setupEventListeners() {
        const langToggle = document.getElementById('languageToggle');
        const langDropdown = document.getElementById('languageDropdown');
        const langOptions = document.querySelectorAll('.language-option');

        if (langToggle && langDropdown) {
            langToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                langDropdown.classList.toggle('show');
            });

            langOptions.forEach(option => {
                option.addEventListener('click', () => {
                    const lang = option.getAttribute('data-lang');
                    this.applyLanguage(lang);
                    langDropdown.classList.remove('show');
                });
            });

            document.addEventListener('click', () => {
                langDropdown.classList.remove('show');
            });
        }
    }
}

// Inicializar managers globales cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    window.globalThemeManager = new GlobalThemeManager();
    window.globalLanguageManager = new GlobalLanguageManager();
});