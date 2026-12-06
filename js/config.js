/* 
 * AI Portfolio Generator - Configuration & Constants
 * Version: 1.0.0
 */

const CONFIG = {
    // Application Info
    APP_NAME: 'AI Portfolio Generator',
    VERSION: '1.0.0',
    RELEASE_DATE: '2026-02-09',
    
    // Feature Flags
    FEATURES: {
        AI_ENHANCEMENT: true,
        THEME_SWITCHING: true,
        LIVE_PREVIEW: true,
        EXPORT_HTML: true,
        EXPORT_REACT: true,
        EXPORT_PDF: true,
        LOCAL_STORAGE: true,
        RESPONSIVE_PREVIEW: true
    },
    
    // Default Values
    DEFAULTS: {
        THEME: 'light',
        LAYOUT: 'two-column',
        AUTO_SAVE: false,
        PREVIEW_MODE: 'desktop'
    },
    
    // AI Enhancement Settings
    AI_SETTINGS: {
        DELAY_MS: 1500, // Simulated processing delay
        MIN_TEXT_LENGTH: 3,
        MAX_TEXT_LENGTH: 2000,
        ENHANCEMENT_STRENGTH: 'moderate' // light, moderate, strong
    },
    
    // Export Settings
    EXPORT: {
        HTML_FILENAME_PREFIX: 'portfolio',
        REACT_COMPONENT_NAME: 'Portfolio',
        PDF_FILENAME_PREFIX: 'portfolio',
        INCLUDE_TIMESTAMP: true
    },
    
    // Storage Keys
    STORAGE_KEYS: {
        PORTFOLIO_DATA: 'portfolioData',
        LAST_SAVED: 'portfolioLastSaved',
        THEME_PREFERENCE: 'portfolioTheme',
        LAYOUT_PREFERENCE: 'portfolioLayout'
    },
    
    // Validation Rules
    VALIDATION: {
        REQUIRED_FIELDS: ['fullName'],
        MIN_NAME_LENGTH: 2,
        MAX_BIO_LENGTH: 500,
        MAX_ABOUT_LENGTH: 2000,
        EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        URL_REGEX: /^https?:\/\/.+/
    },
    
    // UI Settings
    UI: {
        TOAST_DURATION: 3000,
        LOADING_MIN_DURATION: 500,
        ANIMATION_DURATION: 300,
        MOBILE_BREAKPOINT: 768,
        TABLET_BREAKPOINT: 1024
    },
    
    // Theme Colors (for reference)
    THEME_COLORS: {
        light: {
            primary: '#4299e1',
            secondary: '#667eea',
            background: '#ffffff',
            text: '#2d3748'
        },
        dark: {
            primary: '#63b3ed',
            secondary: '#9f7aea',
            background: '#1a202c',
            text: '#e2e8f0'
        },
        minimal: {
            primary: '#000000',
            secondary: '#4a5568',
            background: '#ffffff',
            text: '#1a202c'
        },
        creative: {
            primary: '#f093fb',
            secondary: '#fbbf24',
            background: '#667eea',
            text: '#ffffff'
        }
    },
    
    // Skill Levels (for display)
    SKILL_LEVELS: {
        beginner: { label: 'Beginner', percentage: 25 },
        intermediate: { label: 'Intermediate', percentage: 50 },
        advanced: { label: 'Advanced', percentage: 75 },
        expert: { label: 'Expert', percentage: 100 }
    },
    
    // Layout Options
    LAYOUTS: {
        'single-column': { label: 'Single Column', columns: 1 },
        'two-column': { label: 'Two Column', columns: 2 },
        'modern-grid': { label: 'Modern Grid', columns: 'auto' }
    },
    
    // Contact Icons (emoji fallback)
    CONTACT_ICONS: {
        email: '📧',
        phone: '📱',
        location: '📍',
        linkedin: '💼',
        github: '💻',
        website: '🌐',
        twitter: '🐦',
        instagram: '📷'
    },
    
    // Section Icons
    SECTION_ICONS: {
        personal: '👤',
        skills: '💡',
        projects: '🚀',
        experience: '💼',
        education: '🎓',
        contact: '📧',
        theme: '🎨'
    }
};

// Freeze config to prevent modifications
Object.freeze(CONFIG);

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
