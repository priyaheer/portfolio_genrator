/**
 * Portfolio Generator - Generate HTML portfolio from form data
 * Handles dynamic portfolio creation with different layouts and themes
 */

const PortfolioGenerator = {
    /**
     * Generate complete portfolio HTML from data
     * @param {Object} data - Portfolio data
     * @param {string} theme - Theme name
     * @param {string} layout - Layout type
     * @returns {string} HTML string
     */
    generate(data, theme = 'light', layout = 'two-column') {
        const html = `
            <div class="portfolio theme-${theme}" data-layout="${layout}">
                ${this.generateHeader(data)}
                ${this.generateAboutSection(data)}
                ${this.generateSkillsSection(data.skills)}
                ${this.generateProjectsSection(data.projects)}
                ${this.generateExperienceSection(data.experience)}
                ${this.generateEducationSection(data.education)}
                ${this.generateContactSection(data.contact)}
            </div>
        `;
        
        return html;
    },

    /**
     * Generate header section
     */
    generateHeader(data) {
        if (!data.personal) return '';

        return `
            <header class="portfolio-header">
                <h1 class="portfolio-name">${this.escapeHtml(data.personal.fullName || 'Your Name')}</h1>
                <p class="portfolio-role">${this.escapeHtml(data.personal.role || 'Your Role')}</p>
                ${data.personal.bio ? `<p class="portfolio-bio">${this.escapeHtml(data.personal.bio)}</p>` : ''}
            </header>
        `;
    },

    /**
     * Generate about section
     */
    generateAboutSection(data) {
        if (!data.personal || !data.personal.aboutMe) return '';

        return `
            <section class="portfolio-section">
                <h2 class="section-title">About Me</h2>
                <div class="about-content">
                    <p>${this.escapeHtml(data.personal.aboutMe)}</p>
                </div>
            </section>
        `;
    },

    /**
     * Generate skills section
     */
    generateSkillsSection(skills) {
        if (!skills || skills.length === 0) return '';

        const skillCards = skills.map(skill => {
            const levelPercentage = this.getSkillLevelPercentage(skill.level);
            
            return `
                <div class="skill-card">
                    <div class="skill-name">${this.escapeHtml(skill.name)}</div>
                    <div class="skill-level">${this.capitalizeFirst(skill.level)}</div>
                    <div class="skill-level-bar">
                        <div class="skill-level-fill" style="width: ${levelPercentage}%"></div>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <section class="portfolio-section">
                <h2 class="section-title">Skills</h2>
                <div class="skills-grid">
                    ${skillCards}
                </div>
            </section>
        `;
    },

    /**
     * Generate projects section
     */
    generateProjectsSection(projects) {
        if (!projects || projects.length === 0) return '';

        const projectCards = projects.map(project => {
            const techTags = project.technologies 
                ? project.technologies.split(',').map(tech => 
                    `<span class="tech-tag">${this.escapeHtml(tech.trim())}</span>`
                  ).join('')
                : '';

            return `
                <div class="project-card">
                    <h3 class="project-title">${this.escapeHtml(project.title)}</h3>
                    ${project.description ? `<p class="project-description">${this.escapeHtml(project.description)}</p>` : ''}
                    ${techTags ? `<div class="project-tech">${techTags}</div>` : ''}
                    ${project.link ? `<a href="${this.escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer" class="project-link">View Project →</a>` : ''}
                </div>
            `;
        }).join('');

        return `
            <section class="portfolio-section">
                <h2 class="section-title">Projects</h2>
                <div class="projects-grid">
                    ${projectCards}
                </div>
            </section>
        `;
    },

    /**
     * Generate experience section
     */
    generateExperienceSection(experience) {
        if (!experience || experience.length === 0) return '';

        const experienceItems = experience.map(exp => `
            <div class="experience-item">
                <div class="exp-header">
                    <h3 class="exp-title">${this.escapeHtml(exp.title)}</h3>
                    <p class="exp-company">${this.escapeHtml(exp.company)}</p>
                    <p class="exp-period">${this.escapeHtml(exp.from)} - ${this.escapeHtml(exp.to)}</p>
                </div>
                ${exp.description ? `<p class="exp-description">${this.escapeHtml(exp.description)}</p>` : ''}
            </div>
        `).join('');

        return `
            <section class="portfolio-section">
                <h2 class="section-title">Experience</h2>
                <div class="experience-timeline">
                    ${experienceItems}
                </div>
            </section>
        `;
    },

    /**
     * Generate education section
     */
    generateEducationSection(education) {
        if (!education || education.length === 0) return '';

        const educationItems = education.map(edu => `
            <div class="education-item">
                <h3 class="edu-degree">${this.escapeHtml(edu.degree)}</h3>
                <p class="edu-institution">${this.escapeHtml(edu.institution)}</p>
                <p class="edu-year">${this.escapeHtml(edu.year)}</p>
            </div>
        `).join('');

        return `
            <section class="portfolio-section">
                <h2 class="section-title">Education</h2>
                <div class="education-list">
                    ${educationItems}
                </div>
            </section>
        `;
    },

    /**
     * Generate contact section
     */
    generateContactSection(contact) {
        if (!contact) return '';

        const contactItems = [];

        if (contact.email) {
            contactItems.push(`
                <div class="contact-item">
                    <span class="contact-icon">📧</span>
                    <div>
                        <div class="contact-label">Email</div>
                        <div class="contact-value">${this.escapeHtml(contact.email)}</div>
                    </div>
                </div>
            `);
        }

        if (contact.phone) {
            contactItems.push(`
                <div class="contact-item">
                    <span class="contact-icon">📱</span>
                    <div>
                        <div class="contact-label">Phone</div>
                        <div class="contact-value">${this.escapeHtml(contact.phone)}</div>
                    </div>
                </div>
            `);
        }

        if (contact.location) {
            contactItems.push(`
                <div class="contact-item">
                    <span class="contact-icon">📍</span>
                    <div>
                        <div class="contact-label">Location</div>
                        <div class="contact-value">${this.escapeHtml(contact.location)}</div>
                    </div>
                </div>
            `);
        }

        if (contact.linkedin) {
            contactItems.push(`
                <div class="contact-item">
                    <span class="contact-icon">💼</span>
                    <div>
                        <div class="contact-label">LinkedIn</div>
                        <div class="contact-value"><a href="${this.escapeHtml(contact.linkedin)}" target="_blank" rel="noopener noreferrer">View Profile</a></div>
                    </div>
                </div>
            `);
        }

        if (contact.github) {
            contactItems.push(`
                <div class="contact-item">
                    <span class="contact-icon">💻</span>
                    <div>
                        <div class="contact-label">GitHub</div>
                        <div class="contact-value"><a href="${this.escapeHtml(contact.github)}" target="_blank" rel="noopener noreferrer">View Profile</a></div>
                    </div>
                </div>
            `);
        }

        if (contact.website) {
            contactItems.push(`
                <div class="contact-item">
                    <span class="contact-icon">🌐</span>
                    <div>
                        <div class="contact-label">Website</div>
                        <div class="contact-value"><a href="${this.escapeHtml(contact.website)}" target="_blank" rel="noopener noreferrer">Visit Site</a></div>
                    </div>
                </div>
            `);
        }

        if (contactItems.length === 0) return '';

        return `
            <section class="portfolio-section">
                <h2 class="section-title">Contact</h2>
                <div class="contact-info">
                    ${contactItems.join('')}
                </div>
            </section>
        `;
    },

    /**
     * Get skill level as percentage
     */
    getSkillLevelPercentage(level) {
        const levels = {
            'beginner': 25,
            'intermediate': 50,
            'advanced': 75,
            'expert': 100
        };
        return levels[level.toLowerCase()] || 50;
    },

    /**
     * Escape HTML to prevent XSS
     */
    escapeHtml(text) {
        if (!text) return '';
        
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    /**
     * Capitalize first letter
     */
    capitalizeFirst(str) {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1);
    },

    /**
     * Generate standalone HTML file with inline styles
     * @param {Object} data - Portfolio data
     * @param {string} theme - Theme name
     * @param {string} layout - Layout type
     * @returns {string} Complete HTML document
     */
    generateStandaloneHTML(data, theme, layout, cssContent) {
        const portfolioHTML = this.generate(data, theme, layout);
        
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${this.escapeHtml(data.personal?.fullName || 'My Portfolio')} - Portfolio</title>
    <style>
        ${cssContent}
    </style>
</head>
<body>
    ${portfolioHTML}
</body>
</html>`;
    },

    /**
     * Generate React/JSX component
     * @param {Object} data - Portfolio data
     * @returns {string} JSX component code
     */
    generateReactComponent(data) {
        return `import React from 'react';
import './Portfolio.css';

const Portfolio = () => {
    return (
        <div className="portfolio">
            ${this.generateReactHeader(data)}
            ${this.generateReactSkills(data.skills)}
            ${this.generateReactProjects(data.projects)}
            ${this.generateReactExperience(data.experience)}
            ${this.generateReactEducation(data.education)}
            ${this.generateReactContact(data.contact)}
        </div>
    );
};

export default Portfolio;`;
    },

    /**
     * Generate React header JSX
     */
    generateReactHeader(data) {
        if (!data.personal) return '';
        
        return `
            <header className="portfolio-header">
                <h1 className="portfolio-name">${this.escapeHtml(data.personal.fullName || 'Your Name')}</h1>
                <p className="portfolio-role">${this.escapeHtml(data.personal.role || 'Your Role')}</p>
                ${data.personal.bio ? `<p className="portfolio-bio">${this.escapeHtml(data.personal.bio)}</p>` : ''}
            </header>`;
    },

    /**
     * Generate React skills JSX
     */
    generateReactSkills(skills) {
        if (!skills || skills.length === 0) return '';
        
        return `
            <section className="portfolio-section">
                <h2 className="section-title">Skills</h2>
                <div className="skills-grid">
                    ${skills.map(skill => `
                        <div className="skill-card" key="${skill.name}">
                            <div className="skill-name">${this.escapeHtml(skill.name)}</div>
                            <div className="skill-level">${this.capitalizeFirst(skill.level)}</div>
                        </div>
                    `).join('')}
                </div>
            </section>`;
    },

    /**
     * Generate React projects JSX
     */
    generateReactProjects(projects) {
        if (!projects || projects.length === 0) return '';
        
        return `
            <section className="portfolio-section">
                <h2 className="section-title">Projects</h2>
                <div className="projects-grid">
                    ${projects.map((project, idx) => `
                        <div className="project-card" key={${idx}}>
                            <h3 className="project-title">${this.escapeHtml(project.title)}</h3>
                            ${project.description ? `<p className="project-description">${this.escapeHtml(project.description)}</p>` : ''}
                            ${project.link ? `<a href="${this.escapeHtml(project.link)}" className="project-link">View Project</a>` : ''}
                        </div>
                    `).join('')}
                </div>
            </section>`;
    },

    /**
     * Generate React experience JSX
     */
    generateReactExperience(experience) {
        if (!experience || experience.length === 0) return '';
        
        return `
            <section className="portfolio-section">
                <h2 className="section-title">Experience</h2>
                <div className="experience-timeline">
                    ${experience.map((exp, idx) => `
                        <div className="experience-item" key={${idx}}>
                            <h3 className="exp-title">${this.escapeHtml(exp.title)}</h3>
                            <p className="exp-company">${this.escapeHtml(exp.company)}</p>
                        </div>
                    `).join('')}
                </div>
            </section>`;
    },

    /**
     * Generate React education JSX
     */
    generateReactEducation(education) {
        if (!education || education.length === 0) return '';
        
        return `
            <section className="portfolio-section">
                <h2 className="section-title">Education</h2>
                <div className="education-list">
                    ${education.map((edu, idx) => `
                        <div className="education-item" key={${idx}}>
                            <h3 className="edu-degree">${this.escapeHtml(edu.degree)}</h3>
                            <p className="edu-institution">${this.escapeHtml(edu.institution)}</p>
                        </div>
                    `).join('')}
                </div>
            </section>`;
    },

    /**
     * Generate React contact JSX
     */
    generateReactContact(contact) {
        if (!contact) return '';
        
        return `
            <section className="portfolio-section">
                <h2 className="section-title">Contact</h2>
                <div className="contact-info">
                    ${contact.email ? `<div className="contact-item"><span>📧</span> ${this.escapeHtml(contact.email)}</div>` : ''}
                    ${contact.phone ? `<div className="contact-item"><span>📱</span> ${this.escapeHtml(contact.phone)}</div>` : ''}
                </div>
            </section>`;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioGenerator;
}
