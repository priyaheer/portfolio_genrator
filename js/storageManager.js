/**
 * Storage Manager - Handle localStorage operations
 * Manages saving and loading portfolio data
 */

const StorageManager = {
    /**
     * Save portfolio data to localStorage
     * @param {Object} data - Portfolio data object
     * @returns {boolean} Success status
     */
    savePortfolio(data) {
        try {
            const portfolioData = {
                ...data,
                timestamp: new Date().toISOString(),
                version: '1.0'
            };
            
            localStorage.setItem('portfolioData', JSON.stringify(portfolioData));
            localStorage.setItem('portfolioLastSaved', portfolioData.timestamp);
            
            return true;
        } catch (error) {
            console.error('Failed to save portfolio:', error);
            return false;
        }
    },

    /**
     * Load portfolio data from localStorage
     * @returns {Object|null} Portfolio data or null if not found
     */
    loadPortfolio() {
        try {
            const data = localStorage.getItem('portfolioData');
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Failed to load portfolio:', error);
            return null;
        }
    },

    /**
     * Clear all saved portfolio data
     * @returns {boolean} Success status
     */
    clearPortfolio() {
        try {
            localStorage.removeItem('portfolioData');
            localStorage.removeItem('portfolioLastSaved');
            return true;
        } catch (error) {
            console.error('Failed to clear portfolio:', error);
            return false;
        }
    },

    /**
     * Check if portfolio data exists
     * @returns {boolean} True if data exists
     */
    hasPortfolio() {
        return localStorage.getItem('portfolioData') !== null;
    },

    /**
     * Get last saved timestamp
     * @returns {string|null} ISO timestamp or null
     */
    getLastSavedTime() {
        return localStorage.getItem('portfolioLastSaved');
    },

    /**
     * Export portfolio data as JSON file
     * @param {Object} data - Portfolio data
     */
    exportAsJSON(data) {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `portfolio-data-${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    },

    /**
     * Import portfolio data from JSON file
     * @param {File} file - JSON file
     * @returns {Promise<Object>} Portfolio data
     */
    importFromJSON(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    resolve(data);
                } catch (error) {
                    reject(new Error('Invalid JSON file'));
                }
            };
            
            reader.onerror = () => reject(new Error('Failed to read file'));
            reader.readAsText(file);
        });
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StorageManager;
}
