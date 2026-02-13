/**
 * Language Switcher (EN/ID)
 * Toggles between English and Indonesian across all pages.
 * Saves preference to localStorage.
 */

(function () {
    const STORAGE_KEY = 'portfolio-lang';
    const DEFAULT_LANG = 'en';

    function setLanguage(lang) {
        const html = document.documentElement;

        // Toggle class on <html>
        if (lang === 'id') {
            html.classList.add('id');
            html.classList.remove('en');
            html.setAttribute('lang', 'id');
        } else {
            html.classList.add('en');
            html.classList.remove('id');
            html.setAttribute('lang', 'en');
        }

        // Update all toggle buttons
        document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
            btn.textContent = lang === 'en' ? 'ID' : 'EN';
            btn.setAttribute('aria-label',
                lang === 'en' ? 'Switch to Indonesian' : 'Switch to English'
            );
        });

        // Save preference
        localStorage.setItem(STORAGE_KEY, lang);
    }

    function toggleLanguage() {
        const current = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
        setLanguage(current === 'en' ? 'id' : 'en');
    }

    // Initialize on DOM load
    document.addEventListener('DOMContentLoaded', () => {
        const savedLang = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
        setLanguage(savedLang);

        // Bind click events to all toggle buttons
        document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
            btn.addEventListener('click', toggleLanguage);
        });
    });
})();
