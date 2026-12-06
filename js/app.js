/**
 * Main Application Entry Point
 * Initializes all modules and handles core app functionality
 */

// Global app state
const App = {
    currentData: null,
    previewVisible: false,

    /**
     * Initialize the application
     */
    init() {
        console.log('AI Portfolio Generator - Initializing...');

        // Initialize all modules
        ThemeManager.init();
        FormHandler.init();

        // Setup main event listeners
        this.setupEventListeners();

        console.log('Application initialized successfully!');
    },

    /**
     * Setup event listeners for main app controls
     */
    setupEventListeners() {
        // Generate Preview button
        document.getElementById('generatePreviewBtn')?.addEventListener('click', () => {
            this.generatePreview();
        });

        // Save Portfolio button
        document.getElementById('savePortfolioBtn')?.addEventListener('click', () => {
            this.savePortfolio();
        });

        // Load Portfolio button
        document.getElementById('loadPortfolioBtn')?.addEventListener('click', () => {
            this.loadPortfolio();
        });

        // Clear Form button
        document.getElementById('clearFormBtn')?.addEventListener('click', () => {
            FormHandler.clearForm();
        });

        // Refresh Preview button
        document.getElementById('refreshPreviewBtn')?.addEventListener('click', () => {
            this.generatePreview();
        });

        // Toggle View button (mobile/desktop)
        document.getElementById('toggleViewBtn')?.addEventListener('click', () => {
            this.togglePreviewView();
        });

        // Export button and dropdown
        document.getElementById('exportBtn')?.addEventListener('click', () => {
            this.toggleExportMenu();
        });

        // Export options
        document.querySelectorAll('[data-export]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const format = e.target.getAttribute('data-export');
                this.handleExport(format);
                this.toggleExportMenu();
            });
        });

        // Close export menu when clicking outside
        document.addEventListener('click', (e) => {
            const exportDropdown = document.querySelector('.export-dropdown');
            if (exportDropdown && !exportDropdown.contains(e.target)) {
                document.getElementById('exportMenu')?.classList.remove('active');
            }
        });
    },

    /**
     * Generate portfolio preview
     */
    async generatePreview() {
        try {
            showLoading(true);

            // Collect form data
            this.currentData = FormHandler.collectFormData();

            // Validate required fields
            if (!this.currentData.personal.fullName) {
                showToast('Please enter your name', 'error');
                showLoading(false);
                return;
            }

            // Get current theme and layout
            const theme = ThemeManager.getTheme();
            const layout = ThemeManager.getLayout();

            // Generate portfolio HTML
            const portfolioHTML = PortfolioGenerator.generate(
                this.currentData,
                theme,
                layout
            );

            // Update preview container
            const previewContainer = document.getElementById('previewContainer');
            previewContainer.innerHTML = `
                <div class="preview-content">
                    ${portfolioHTML}
                </div>
            `;

            this.previewVisible = true;

            showToast('Preview generated successfully!', 'success');
        } catch (error) {
            console.error('Failed to generate preview:', error);
            showToast('Failed to generate preview. Please try again.', 'error');
        } finally {
            showLoading(false);
        }
    },

    /**
     * Save portfolio data to localStorage
     */
    savePortfolio() {
        try {
            const data = FormHandler.collectFormData();
            
            if (!data.personal.fullName) {
                showToast('Please enter at least your name before saving', 'error');
                return;
            }

            const success = StorageManager.savePortfolio(data);
            
            if (success) {
                showToast('Portfolio saved successfully!', 'success');
            } else {
                showToast('Failed to save portfolio', 'error');
            }
        } catch (error) {
            console.error('Save failed:', error);
            showToast('Failed to save portfolio', 'error');
        }
    },

    /**
     * Load portfolio data from localStorage
     */
    loadPortfolio() {
        try {
            const data = StorageManager.loadPortfolio();
            
            if (data) {
                FormHandler.populateForm(data);
                showToast('Portfolio loaded successfully!', 'success');
                
                // Optionally regenerate preview
                if (this.previewVisible) {
                    this.generatePreview();
                }
            } else {
                showToast('No saved portfolio found', 'info');
            }
        } catch (error) {
            console.error('Load failed:', error);
            showToast('Failed to load portfolio', 'error');
        }
    },

    /**
     * Toggle export menu visibility
     */
    toggleExportMenu() {
        const menu = document.getElementById('exportMenu');
        menu?.classList.toggle('active');
    },

    /**
     * Handle export in different formats
     */
    async handleExport(format) {
        if (!this.currentData) {
            showToast('Please generate a preview first', 'error');
            return;
        }

        try {
            showLoading(true);

            const theme = ThemeManager.getTheme();
            const layout = ThemeManager.getLayout();

            switch (format) {
                case 'html':
                    await ExportManager.exportAsHTML(this.currentData, theme, layout);
                    showToast('Portfolio exported as HTML!', 'success');
                    break;

                case 'react':
                    await ExportManager.exportAsReact(this.currentData);
                    showToast('React component files downloaded!', 'success');
                    break;

                case 'pdf':
                    await ExportManager.exportAsPDF(this.currentData, theme, layout);
                    showToast('Portfolio exported as PDF!', 'success');
                    break;

                default:
                    showToast('Unknown export format', 'error');
            }
        } catch (error) {
            console.error('Export failed:', error);
            showToast(`Export failed: ${error.message}`, 'error');
        } finally {
            showLoading(false);
        }
    },

    /**
     * Toggle preview view mode (mobile/desktop)
     */
    togglePreviewView() {
        const previewContent = document.querySelector('.preview-content');
        if (!previewContent) return;

        const currentClass = previewContent.className;
        
        if (currentClass.includes('mobile-view')) {
            previewContent.className = 'preview-content tablet-view';
            showToast('Tablet view', 'info');
        } else if (currentClass.includes('tablet-view')) {
            previewContent.className = 'preview-content desktop-view';
            showToast('Desktop view', 'info');
        } else {
            previewContent.className = 'preview-content mobile-view';
            showToast('Mobile view', 'info');
        }
    }
};

/**
 * Show loading overlay
 * @param {boolean} show - Show or hide loading
 */
function showLoading(show) {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        if (show) {
            overlay.classList.add('active');
        } else {
            overlay.classList.remove('active');
        }
    }
}

/**
 * Show toast notification
 * @param {string} message - Message to display
 * @param {string} type - Type of toast (success, error, info)
 */
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = {
        success: '✓',
        error: '✗',
        info: 'ℹ'
    }[type] || 'ℹ';

    toast.innerHTML = `
        <span style="font-weight: bold; margin-right: 8px;">${icon}</span>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100px)';
        setTimeout(() => {
            container.removeChild(toast);
        }, 300);
    }, 3000);
}

// Make showToast and showLoading globally accessible
window.showToast = showToast;
window.showLoading = showLoading;

/**
 * Initialize app when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = App;
}
