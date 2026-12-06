/**
 * Form Handler - Manage form interactions and data collection
 * Handles dynamic form elements, validation, and data extraction
 */

const FormHandler = {
    /**
     * Initialize form handler
     */
    init() {
        this.setupEventListeners();
        this.loadSavedData();
    },

    /**
     * Setup all form event listeners
     */
    setupEventListeners() {
        // Add skill button
        document.getElementById('addSkillBtn')?.addEventListener('click', () => {
            this.addSkillField();
        });

        // Add project button
        document.getElementById('addProjectBtn')?.addEventListener('click', () => {
            this.addProjectField();
        });

        // Add experience button
        document.getElementById('addExperienceBtn')?.addEventListener('click', () => {
            this.addExperienceField();
        });

        // Add education button
        document.getElementById('addEducationBtn')?.addEventListener('click', () => {
            this.addEducationField();
        });

        // Auto-populate skills button
        document.getElementById('autoPopulateSkillsBtn')?.addEventListener('click', () => {
            this.autoPopulateSkills();
        });

        // AI Enhance buttons - use event delegation
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-ai-enhance')) {
                this.handleAIEnhance(e.target);
            }
        });

        // Remove buttons - use event delegation
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-remove')) {
                e.target.closest('.skill-item')?.remove();
            }
            if (e.target.classList.contains('btn-remove-project')) {
                e.target.closest('.project-item')?.remove();
            }
            if (e.target.classList.contains('btn-remove-experience')) {
                e.target.closest('.experience-item')?.remove();
            }
            if (e.target.classList.contains('btn-remove-education')) {
                e.target.closest('.education-item')?.remove();
            }
            // Enhance individual skill button
            if (e.target.classList.contains('btn-enhance-skill')) {
                this.enhanceIndividualSkill(e.target);
            }
        });
    },

    /**
     * Enhance individual skill name
     */
    enhanceIndividualSkill(button) {
        const skillItem = button.closest('.skill-item');
        const skillNameInput = skillItem?.querySelector('.skill-name');
        
        if (!skillNameInput || !skillNameInput.value.trim()) {
            window.showToast('Enter a skill name first', 'error');
            return;
        }

        const originalName = skillNameInput.value;
        const enhancedName = AIEnhancer.enhanceSkillName(originalName);
        
        if (enhancedName !== originalName) {
            skillNameInput.value = enhancedName;
            window.showToast('Skill name enhanced!', 'success');
        } else {
            window.showToast('Skill name already looks good!', 'info');
        }
    },

    /**
     * Auto-populate skills based on role using AI
     */
    async autoPopulateSkills() {
        const roleInput = document.getElementById('role');
        const role = roleInput?.value?.trim();

        if (!role) {
            window.showToast('Please enter your role first', 'error');
            roleInput?.focus();
            return;
        }

        if (!confirm('This will replace current skills with AI-suggested skills for your role. Continue?')) {
            return;
        }

        window.showLoading(true);

        try {
            // Get suggested skills from AI
            const suggestedSkills = AIEnhancer.suggestSkills(role);
            
            // Clear current skills
            const container = document.getElementById('skillsContainer');
            container.innerHTML = '';

            // Add suggested skills
            suggestedSkills.forEach((skillName, index) => {
                const skillItem = document.createElement('div');
                skillItem.className = 'skill-item';
                
                // Enhance skill name
                const enhancedName = AIEnhancer.enhanceSkillName(skillName);
                
                // Determine appropriate level (randomize a bit for realism)
                const levels = ['intermediate', 'advanced', 'expert'];
                const level = levels[Math.floor(Math.random() * levels.length)];
                
                skillItem.innerHTML = `
                    <div class="form-row">
                        <input type="text" class="skill-name" placeholder="Skill name (e.g., JavaScript)" value="${enhancedName}">
                        <select class="skill-level">
                            <option value="beginner" ${level === 'beginner' ? 'selected' : ''}>Beginner</option>
                            <option value="intermediate" ${level === 'intermediate' ? 'selected' : ''}>Intermediate</option>
                            <option value="advanced" ${level === 'advanced' ? 'selected' : ''}>Advanced</option>
                            <option value="expert" ${level === 'expert' ? 'selected' : ''}>Expert</option>
                        </select>
                        <button type="button" class="btn-remove" title="Remove skill">×</button>
                    </div>
                `;
                container.appendChild(skillItem);
            });

            window.showToast(`${suggestedSkills.length} skills suggested based on your role!`, 'success');
        } catch (error) {
            console.error('Failed to auto-populate skills:', error);
            window.showToast('Failed to suggest skills. Please try again.', 'error');
        } finally {
            window.showLoading(false);
        }
    },

    /**
     * Add new skill field
     */
    addSkillField() {
        const container = document.getElementById('skillsContainer');
        const skillItem = document.createElement('div');
        skillItem.className = 'skill-item';
        skillItem.innerHTML = `
            <div class="form-row">
                <input type="text" class="skill-name" placeholder="Skill name (e.g., JavaScript)">
                <select class="skill-level">
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced" selected>Advanced</option>
                    <option value="expert">Expert</option>
                </select>
                <button type="button" class="btn-enhance-skill" title="Enhance skill name" style="padding: 4px 8px; font-size: 0.8rem; background: #667eea; color: white; border-radius: 4px;">✨</button>
                <button type="button" class="btn-remove" title="Remove skill">×</button>
            </div>
        `;
        container.appendChild(skillItem);
    },

    /**
     * Add new project field
     */
    addProjectField() {
        const container = document.getElementById('projectsContainer');
        const projectItem = document.createElement('div');
        projectItem.className = 'project-item';
        projectItem.innerHTML = `
            <div class="form-group">
                <label>Project Title *</label>
                <input type="text" class="project-title" placeholder="e.g., E-commerce Platform" required>
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea class="project-description" rows="3" placeholder="Describe what the project does..."></textarea>
                <button type="button" class="btn-ai-enhance" data-type="project-description">
                    ✨ AI Enhance
                </button>
            </div>
            <div class="form-group">
                <label>Technologies Used</label>
                <input type="text" class="project-tech" placeholder="e.g., React, Node.js, MongoDB">
            </div>
            <div class="form-group">
                <label>Project Link (URL)</label>
                <input type="url" class="project-link" placeholder="https://...">
            </div>
            <button type="button" class="btn-remove-project">Remove Project</button>
            <hr>
        `;
        container.appendChild(projectItem);
    },

    /**
     * Add new experience field
     */
    addExperienceField() {
        const container = document.getElementById('experienceContainer');
        const expItem = document.createElement('div');
        expItem.className = 'experience-item';
        expItem.innerHTML = `
            <div class="form-group">
                <label>Job Title</label>
                <input type="text" class="exp-title" placeholder="e.g., Senior Developer">
            </div>
            <div class="form-group">
                <label>Company</label>
                <input type="text" class="exp-company" placeholder="e.g., Tech Corp">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>From</label>
                    <input type="text" class="exp-from" placeholder="e.g., Jan 2020">
                </div>
                <div class="form-group">
                    <label>To</label>
                    <input type="text" class="exp-to" placeholder="e.g., Present">
                </div>
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea class="exp-description" rows="3" placeholder="Describe your responsibilities and achievements..."></textarea>
                <button type="button" class="btn-ai-enhance" data-type="exp-description">
                    ✨ AI Enhance
                </button>
            </div>
            <button type="button" class="btn-remove-experience">Remove Experience</button>
            <hr>
        `;
        container.appendChild(expItem);
    },

    /**
     * Add new education field
     */
    addEducationField() {
        const container = document.getElementById('educationContainer');
        const eduItem = document.createElement('div');
        eduItem.className = 'education-item';
        eduItem.innerHTML = `
            <div class="form-group">
                <label>Degree / Certificate</label>
                <input type="text" class="edu-degree" placeholder="e.g., B.Sc. Computer Science">
            </div>
            <div class="form-group">
                <label>Institution</label>
                <input type="text" class="edu-institution" placeholder="e.g., XYZ University">
            </div>
            <div class="form-group">
                <label>Year</label>
                <input type="text" class="edu-year" placeholder="e.g., 2018 - 2022">
            </div>
            <button type="button" class="btn-remove-education">Remove Education</button>
            <hr>
        `;
        container.appendChild(eduItem);
    },

    /**
     * Handle AI enhancement for a field
     */
    async handleAIEnhance(button) {
        const fieldType = button.getAttribute('data-field') || button.getAttribute('data-type');
        
        // Find the associated input/textarea
        let inputElement;
        if (fieldType === 'role' || fieldType === 'bio' || fieldType === 'aboutMe') {
            inputElement = document.getElementById(fieldType);
        } else {
            // For dynamic fields (projects, experience)
            const parent = button.closest('.form-group');
            inputElement = parent.querySelector('textarea, input');
        }

        if (!inputElement) return;

        const originalText = inputElement.value;
        
        // Show loading state
        button.disabled = true;
        button.textContent = '⏳ Enhancing...';
        window.showLoading(true);

        try {
            // Call AI enhancer
            const enhancedText = await AIEnhancer.enhanceText(originalText, fieldType);
            
            // Update the field
            inputElement.value = enhancedText;
            
            // Show success toast
            window.showToast('Content enhanced successfully!', 'success');
        } catch (error) {
            console.error('AI enhancement failed:', error);
            window.showToast('Enhancement failed. Please try again.', 'error');
        } finally {
            // Reset button
            button.disabled = false;
            button.textContent = '✨ AI Enhance';
            window.showLoading(false);
        }
    },

    /**
     * Collect all form data
     * @returns {Object} Form data object
     */
    collectFormData() {
        const data = {
            personal: {
                fullName: document.getElementById('fullName')?.value || '',
                role: document.getElementById('role')?.value || '',
                bio: document.getElementById('bio')?.value || '',
                aboutMe: document.getElementById('aboutMe')?.value || ''
            },
            skills: this.collectSkills(),
            projects: this.collectProjects(),
            experience: this.collectExperience(),
            education: this.collectEducation(),
            contact: {
                email: document.getElementById('email')?.value || '',
                phone: document.getElementById('phone')?.value || '',
                location: document.getElementById('location')?.value || '',
                linkedin: document.getElementById('linkedin')?.value || '',
                github: document.getElementById('github')?.value || '',
                website: document.getElementById('website')?.value || ''
            },
            theme: document.querySelector('input[name="theme"]:checked')?.value || 'light',
            layout: document.getElementById('layoutStyle')?.value || 'two-column'
        };

        return data;
    },

    /**
     * Collect skills data
     */
    collectSkills() {
        const skills = [];
        const skillItems = document.querySelectorAll('.skill-item');
        
        skillItems.forEach(item => {
            const name = item.querySelector('.skill-name')?.value?.trim();
            const level = item.querySelector('.skill-level')?.value;
            
            if (name) {
                skills.push({ name, level });
            }
        });

        return skills;
    },

    /**
     * Collect projects data
     */
    collectProjects() {
        const projects = [];
        const projectItems = document.querySelectorAll('.project-item');
        
        projectItems.forEach(item => {
            const title = item.querySelector('.project-title')?.value?.trim();
            const description = item.querySelector('.project-description')?.value?.trim();
            const technologies = item.querySelector('.project-tech')?.value?.trim();
            const link = item.querySelector('.project-link')?.value?.trim();
            
            if (title) {
                projects.push({ title, description, technologies, link });
            }
        });

        return projects;
    },

    /**
     * Collect experience data
     */
    collectExperience() {
        const experience = [];
        const expItems = document.querySelectorAll('.experience-item');
        
        expItems.forEach(item => {
            const title = item.querySelector('.exp-title')?.value?.trim();
            const company = item.querySelector('.exp-company')?.value?.trim();
            const from = item.querySelector('.exp-from')?.value?.trim();
            const to = item.querySelector('.exp-to')?.value?.trim();
            const description = item.querySelector('.exp-description')?.value?.trim();
            
            if (title || company) {
                experience.push({ title, company, from, to, description });
            }
        });

        return experience;
    },

    /**
     * Collect education data
     */
    collectEducation() {
        const education = [];
        const eduItems = document.querySelectorAll('.education-item');
        
        eduItems.forEach(item => {
            const degree = item.querySelector('.edu-degree')?.value?.trim();
            const institution = item.querySelector('.edu-institution')?.value?.trim();
            const year = item.querySelector('.edu-year')?.value?.trim();
            
            if (degree || institution) {
                education.push({ degree, institution, year });
            }
        });

        return education;
    },

    /**
     * Populate form with data
     * @param {Object} data - Form data
     */
    populateForm(data) {
        if (!data) return;

        // Personal information
        if (data.personal) {
            document.getElementById('fullName').value = data.personal.fullName || '';
            document.getElementById('role').value = data.personal.role || '';
            document.getElementById('bio').value = data.personal.bio || '';
            document.getElementById('aboutMe').value = data.personal.aboutMe || '';
        }

        // Skills
        if (data.skills && data.skills.length > 0) {
            const container = document.getElementById('skillsContainer');
            container.innerHTML = ''; // Clear existing
            data.skills.forEach(skill => {
                this.addSkillField();
                const lastSkill = container.lastElementChild;
                lastSkill.querySelector('.skill-name').value = skill.name;
                lastSkill.querySelector('.skill-level').value = skill.level;
            });
        }

        // Projects
        if (data.projects && data.projects.length > 0) {
            const container = document.getElementById('projectsContainer');
            container.innerHTML = '';
            data.projects.forEach(project => {
                this.addProjectField();
                const lastProject = container.lastElementChild;
                lastProject.querySelector('.project-title').value = project.title || '';
                lastProject.querySelector('.project-description').value = project.description || '';
                lastProject.querySelector('.project-tech').value = project.technologies || '';
                lastProject.querySelector('.project-link').value = project.link || '';
            });
        }

        // Experience
        if (data.experience && data.experience.length > 0) {
            const container = document.getElementById('experienceContainer');
            container.innerHTML = '';
            data.experience.forEach(exp => {
                this.addExperienceField();
                const lastExp = container.lastElementChild;
                lastExp.querySelector('.exp-title').value = exp.title || '';
                lastExp.querySelector('.exp-company').value = exp.company || '';
                lastExp.querySelector('.exp-from').value = exp.from || '';
                lastExp.querySelector('.exp-to').value = exp.to || '';
                lastExp.querySelector('.exp-description').value = exp.description || '';
            });
        }

        // Education
        if (data.education && data.education.length > 0) {
            const container = document.getElementById('educationContainer');
            container.innerHTML = '';
            data.education.forEach(edu => {
                this.addEducationField();
                const lastEdu = container.lastElementChild;
                lastEdu.querySelector('.edu-degree').value = edu.degree || '';
                lastEdu.querySelector('.edu-institution').value = edu.institution || '';
                lastEdu.querySelector('.edu-year').value = edu.year || '';
            });
        }

        // Contact
        if (data.contact) {
            document.getElementById('email').value = data.contact.email || '';
            document.getElementById('phone').value = data.contact.phone || '';
            document.getElementById('location').value = data.contact.location || '';
            document.getElementById('linkedin').value = data.contact.linkedin || '';
            document.getElementById('github').value = data.contact.github || '';
            document.getElementById('website').value = data.contact.website || '';
        }

        // Theme and layout
        if (data.theme) {
            const themeRadio = document.querySelector(`input[name="theme"][value="${data.theme}"]`);
            if (themeRadio) themeRadio.checked = true;
        }

        if (data.layout) {
            document.getElementById('layoutStyle').value = data.layout;
        }
    },

    /**
     * Load saved data from localStorage
     */
    loadSavedData() {
        const savedData = StorageManager.loadPortfolio();
        if (savedData) {
            this.populateForm(savedData);
            window.showToast('Previous data loaded successfully', 'info');
        }
    },

    /**
     * Clear all form fields
     */
    clearForm() {
        if (!confirm('Are you sure you want to clear all form data?')) {
            return;
        }

        document.getElementById('portfolioForm').reset();
        
        // Reset dynamic lists to one item each
        document.getElementById('skillsContainer').innerHTML = this.getDefaultSkillHTML();
        document.getElementById('projectsContainer').innerHTML = this.getDefaultProjectHTML();
        document.getElementById('experienceContainer').innerHTML = this.getDefaultExperienceHTML();
        document.getElementById('educationContainer').innerHTML = this.getDefaultEducationHTML();

        window.showToast('Form cleared successfully', 'info');
    },

    /**
     * Get default HTML for skill item
     */
    getDefaultSkillHTML() {
        return `
            <div class="skill-item">
                <div class="form-row">
                    <input type="text" class="skill-name" placeholder="Skill name (e.g., JavaScript)" value="">
                    <select class="skill-level">
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced" selected>Advanced</option>
                        <option value="expert">Expert</option>
                    </select>
                    <button type="button" class="btn-remove" title="Remove skill">×</button>
                </div>
            </div>
        `;
    },

    getDefaultProjectHTML() {
        return `
            <div class="project-item">
                <div class="form-group">
                    <label>Project Title *</label>
                    <input type="text" class="project-title" placeholder="e.g., E-commerce Platform" required>
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea class="project-description" rows="3" placeholder="Describe what the project does..."></textarea>
                    <button type="button" class="btn-ai-enhance" data-type="project-description">✨ AI Enhance</button>
                </div>
                <div class="form-group">
                    <label>Technologies Used</label>
                    <input type="text" class="project-tech" placeholder="e.g., React, Node.js, MongoDB">
                </div>
                <div class="form-group">
                    <label>Project Link (URL)</label>
                    <input type="url" class="project-link" placeholder="https://...">
                </div>
                <button type="button" class="btn-remove-project">Remove Project</button>
                <hr>
            </div>
        `;
    },

    getDefaultExperienceHTML() {
        return `
            <div class="experience-item">
                <div class="form-group">
                    <label>Job Title</label>
                    <input type="text" class="exp-title" placeholder="e.g., Senior Developer">
                </div>
                <div class="form-group">
                    <label>Company</label>
                    <input type="text" class="exp-company" placeholder="e.g., Tech Corp">
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>From</label>
                        <input type="text" class="exp-from" placeholder="e.g., Jan 2020">
                    </div>
                    <div class="form-group">
                        <label>To</label>
                        <input type="text" class="exp-to" placeholder="e.g., Present">
                    </div>
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea class="exp-description" rows="3" placeholder="Describe your responsibilities and achievements..."></textarea>
                    <button type="button" class="btn-ai-enhance" data-type="exp-description">✨ AI Enhance</button>
                </div>
                <button type="button" class="btn-remove-experience">Remove Experience</button>
                <hr>
            </div>
        `;
    },

    getDefaultEducationHTML() {
        return `
            <div class="education-item">
                <div class="form-group">
                    <label>Degree / Certificate</label>
                    <input type="text" class="edu-degree" placeholder="e.g., B.Sc. Computer Science">
                </div>
                <div class="form-group">
                    <label>Institution</label>
                    <input type="text" class="edu-institution" placeholder="e.g., XYZ University">
                </div>
                <div class="form-group">
                    <label>Year</label>
                    <input type="text" class="edu-year" placeholder="e.g., 2018 - 2022">
                </div>
                <button type="button" class="btn-remove-education">Remove Education</button>
                <hr>
            </div>
        `;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FormHandler;
}
