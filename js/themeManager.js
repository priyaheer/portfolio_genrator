/**
 * Theme Manager - Handle theme switching and customization
 */

const ThemeManager = {
    currentTheme: 'light',
    currentLayout: 'two-column',

    /**
     * Initialize theme manager
     */
    init() {
        this.loadThemePreference();
        this.setupThemeListeners();
    },

    /**
     * Load saved theme preference
     */
    loadThemePreference() {
        const savedTheme = localStorage.getItem('portfolioTheme') || 'light';
        const savedLayout = localStorage.getItem('portfolioLayout') || 'two-column';
        
        this.currentTheme = savedTheme;
        this.currentLayout = savedLayout;

        // Set initial radio button state
        const themeRadio = document.querySelector(`input[name="theme"][value="${savedTheme}"]`);
        if (themeRadio) {
            themeRadio.checked = true;
        }

        const layoutSelect = document.getElementById('layoutStyle');
        if (layoutSelect) {
            layoutSelect.value = savedLayout;
        }
    },

    /**
     * Setup theme change listeners
     */
    setupThemeListeners() {
        // Theme radio buttons
        const themeRadios = document.querySelectorAll('input[name="theme"]');
        themeRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.changeTheme(e.target.value);
            });
        });

        // Layout selector
        const layoutSelect = document.getElementById('layoutStyle');
        if (layoutSelect) {
            layoutSelect.addEventListener('change', (e) => {
                this.changeLayout(e.target.value);
            });
        }
    },

    /**
     * Change portfolio theme
     * @param {string} theme - Theme name (light, dark, minimal, creative)
     */
    changeTheme(theme) {
        this.currentTheme = theme;
        localStorage.setItem('portfolioTheme', theme);

        // Apply theme to preview if it exists
        const portfolio = document.querySelector('.portfolio');
        if (portfolio) {
            portfolio.className = `portfolio theme-${theme}`;
        }

        // Show toast notification
        if (typeof window.showToast === 'function') {
            window.showToast(`Theme changed to ${this.capitalizeFirst(theme)}`, 'success');
        }
    },

    /**
     * Change portfolio layout
     * @param {string} layout - Layout type
     */
    changeLayout(layout) {
        this.currentLayout = layout;
        localStorage.setItem('portfolioLayout', layout);

        // Apply layout changes to preview
        const portfolio = document.querySelector('.portfolio');
        if (portfolio) {
            portfolio.setAttribute('data-layout', layout);
        }

        if (typeof window.showToast === 'function') {
            window.showToast(`Layout changed to ${this.formatLayoutName(layout)}`, 'success');
        }
    },

    /**
     * Get current theme
     * @returns {string} Current theme name
     */
    getTheme() {
        return this.currentTheme;
    },

    /**
     * Get current layout
     * @returns {string} Current layout name
     */
    getLayout() {
        return this.currentLayout;
    },

    /**
     * Apply theme to portfolio element
     * @param {HTMLElement} element - Portfolio element
     */
    applyTheme(element) {
        if (!element) return;
        
        element.className = `portfolio theme-${this.currentTheme}`;
        element.setAttribute('data-layout', this.currentLayout);
    },

    /**
     * Get theme-specific colors
     * @returns {Object} Color palette for current theme
     */
    getThemeColors() {
        const themes = {
            light: {
                primary: '#4299e1',
                secondary: '#667eea',
                background: '#ffffff',
                text: '#2d3748',
                accent: '#48bb78'
            },
            dark: {
                primary: '#63b3ed',
                secondary: '#9f7aea',
                background: '#1a202c',
                text: '#e2e8f0',
                accent: '#68d391'
            },
            minimal: {
                primary: '#000000',
                secondary: '#4a5568',
                background: '#ffffff',
                text: '#1a202c',
                accent: '#718096'
            },
            creative: {
                primary: '#f093fb',
                secondary: '#fbbf24',
                background: '#667eea',
                text: '#ffffff',
                accent: '#f59e0b'
            }
        };

        return themes[this.currentTheme] || themes.light;
    },

    /**
     * Format layout name for display
     */
    formatLayoutName(layout) {
        return layout.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    },

    /**
     * Capitalize first letter
     */
    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    },

    /**
     * Get theme CSS for export
     * @returns {string} CSS string for theme
     */
    getThemeCSS() {
        // Return inline CSS for the selected theme
        // This will be used when exporting the portfolio
        return `
            /* Theme: ${this.currentTheme} */
            /* Layout: ${this.currentLayout} */
        `;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ThemeManager;
}
