/**
 * Export Manager - Handle exporting portfolio in different formats
 * Supports HTML, React/JSX, and PDF export
 */

const ExportManager = {
    /**
     * Export portfolio as HTML file
     * @param {Object} data - Portfolio data
     * @param {string} theme - Theme name
     * @param {string} layout - Layout type
     */
    async exportAsHTML(data, theme, layout) {
        try {
            // Fetch CSS content
            const cssContent = await this.fetchAllCSS();
            
            // Generate complete HTML
            const html = PortfolioGenerator.generateStandaloneHTML(data, theme, layout, cssContent);
            
            // Create and download file
            this.downloadFile(html, `portfolio-${Date.now()}.html`, 'text/html');
            
            return true;
        } catch (error) {
            console.error('Failed to export HTML:', error);
            return false;
        }
    },

    /**
     * Export portfolio as React component (JSX)
     * @param {Object} data - Portfolio data
     */
    async exportAsReact(data) {
        try {
            // Generate React component
            const jsxCode = PortfolioGenerator.generateReactComponent(data);
            
            // Fetch CSS for separate file
            const cssContent = await this.fetchAllCSS();
            
            // Create ZIP-like structure by downloading multiple files
            this.downloadFile(jsxCode, `Portfolio.jsx`, 'text/plain');
            
            // Download CSS file separately after a short delay
            setTimeout(() => {
                this.downloadFile(cssContent, `Portfolio.css`, 'text/css');
            }, 500);
            
            // Download package.json
            setTimeout(() => {
                const packageJson = this.generatePackageJson();
                this.downloadFile(packageJson, `package.json`, 'application/json');
            }, 1000);
            
            // Download README
            setTimeout(() => {
                const readme = this.generateReactReadme();
                this.downloadFile(readme, `README.md`, 'text/markdown');
            }, 1500);
            
            return true;
        } catch (error) {
            console.error('Failed to export React component:', error);
            return false;
        }
    },

    /**
     * Export portfolio as PDF
     * @param {Object} data - Portfolio data
     * @param {string} theme - Theme name
     */
    async exportAsPDF(data, theme, layout) {
        try {
            // Get the preview container
            const previewContainer = document.getElementById('previewContainer');
            const portfolio = previewContainer.querySelector('.portfolio');
            
            if (!portfolio) {
                throw new Error('No portfolio preview found. Please generate preview first.');
            }

            // Use browser's print functionality
            // Create a new window with just the portfolio content
            const printWindow = window.open('', '_blank');
            
            // Fetch CSS
            const cssContent = await this.fetchAllCSS();
            
            // Write HTML to new window
            printWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>${data.personal?.fullName || 'Portfolio'} - Portfolio</title>
                    <style>
                        ${cssContent}
                        @media print {
                            body { margin: 0; }
                            .portfolio { box-shadow: none; }
                        }
                    </style>
                </head>
                <body>
                    ${portfolio.outerHTML}
                    <script>
                        window.onload = function() {
                            window.print();
                            setTimeout(() => window.close(), 100);
                        }
                    </script>
                </body>
                </html>
            `);
            
            printWindow.document.close();
            
            return true;
        } catch (error) {
            console.error('Failed to export PDF:', error);
            throw error;
        }
    },

    /**
     * Fetch all CSS content from linked stylesheets
     * @returns {Promise<string>} Combined CSS content
     */
    async fetchAllCSS() {
        try {
            const cssFiles = [
                'css/main.css',
                'css/themes.css',
                'css/preview.css'
            ];

            const cssPromises = cssFiles.map(file => 
                fetch(file).then(response => response.text())
            );

            const cssContents = await Promise.all(cssPromises);
            return cssContents.join('\n\n');
        } catch (error) {
            console.error('Failed to fetch CSS:', error);
            // Return basic fallback CSS
            return this.getFallbackCSS();
        }
    },

    /**
     * Get fallback CSS if fetch fails
     */
    getFallbackCSS() {
        return `
            body { 
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                line-height: 1.6;
                color: #333;
                margin: 0;
                padding: 20px;
            }
            .portfolio { 
                max-width: 1200px; 
                margin: 0 auto;
            }
            .portfolio-header {
                text-align: center;
                padding: 3rem 2rem;
                background: #f8f9fa;
                margin-bottom: 2rem;
            }
            .portfolio-name {
                font-size: 2.5rem;
                margin-bottom: 0.5rem;
            }
            .portfolio-role {
                font-size: 1.5rem;
                color: #666;
            }
            .portfolio-section {
                padding: 2rem 1rem;
                margin-bottom: 2rem;
            }
            .section-title {
                font-size: 2rem;
                margin-bottom: 1.5rem;
                color: #222;
            }
            .skills-grid, .projects-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 1.5rem;
            }
            .skill-card, .project-card {
                background: white;
                padding: 1.5rem;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
            }
        `;
    },

    /**
     * Generate package.json for React export
     */
    generatePackageJson() {
        const packageContent = {
            "name": "portfolio-app",
            "version": "1.0.0",
            "description": "AI-Generated Portfolio Website",
            "main": "index.js",
            "scripts": {
                "start": "react-scripts start",
                "build": "react-scripts build",
                "test": "react-scripts test",
                "eject": "react-scripts eject"
            },
            "dependencies": {
                "react": "^18.2.0",
                "react-dom": "^18.2.0",
                "react-scripts": "5.0.1"
            },
            "eslintConfig": {
                "extends": ["react-app"]
            },
            "browserslist": {
                "production": [">0.2%", "not dead", "not op_mini all"],
                "development": ["last 1 chrome version", "last 1 firefox version", "last 1 safari version"]
            }
        };

        return JSON.stringify(packageContent, null, 2);
    },

    /**
     * Generate README for React export
     */
    generateReactReadme() {
        return `# AI-Generated Portfolio

This portfolio was generated using the AI Portfolio Generator.

## Installation

\`\`\`bash
npm install
\`\`\`

## Running

\`\`\`bash
npm start
\`\`\`

## Building for Production

\`\`\`bash
npm run build
\`\`\`

## Files Included

- **Portfolio.jsx** - Main React component
- **Portfolio.css** - Styling
- **package.json** - Dependencies

## Usage

Import and use the Portfolio component in your React app:

\`\`\`jsx
import Portfolio from './Portfolio';

function App() {
    return <Portfolio />;
}
\`\`\`

## Customization

Edit the Portfolio.jsx file to customize content, styles, and layout.

---
Generated with ❤️ by AI Portfolio Generator
`;
    },

    /**
     * Download file to user's computer
     * @param {string} content - File content
     * @param {string} filename - File name
     * @param {string} mimeType - MIME type
     */
    downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    },

    /**
     * Create a ZIP file with multiple files (requires JSZip library)
     * Note: This is a placeholder - in production, you'd include JSZip
     */
    async createZipFile(files) {
        console.warn('ZIP creation requires JSZip library. Downloading files separately.');
        
        // Download files one by one with delays
        files.forEach((file, index) => {
            setTimeout(() => {
                this.downloadFile(file.content, file.name, file.type);
            }, index * 500);
        });
    },

    /**
     * Export data as JSON (for backup/restore)
     * @param {Object} data - Portfolio data
     */
    exportAsJSON(data) {
        const jsonContent = JSON.stringify(data, null, 2);
        this.downloadFile(jsonContent, `portfolio-data-${Date.now()}.json`, 'application/json');
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ExportManager;
}
