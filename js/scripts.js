/* scripts.js */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const rootElement = document.documentElement;
    // Default to dark theme as requested for sleek modern look
    const savedTheme = localStorage.getItem('theme') || 'dark';
    rootElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = rootElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        rootElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // 2. Mobile Navigation Toggle
    const navToggle = document.querySelector('.mobile-nav-toggle');
    const primaryNav = document.getElementById('primary-navigation');

    navToggle.addEventListener('click', () => {
        const visibility = primaryNav.getAttribute('data-visible');
        if (visibility === 'false' || !visibility) {
            primaryNav.setAttribute('data-visible', 'true');
            navToggle.setAttribute('aria-expanded', 'true');
        } else {
            primaryNav.setAttribute('data-visible', 'false');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });

    // Close mobile menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            primaryNav.setAttribute('data-visible', 'false');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // 3. Set Current Year in Footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // 4. Fetch and Populate Data
    fetch('data/data.json')
        .then(response => response.json())
        .then(data => {
            populatePersonal(data.personal);
            populateSocials(data.socials);
            populateSkills(data.skills);
            populateTimeline(data.qualifications, 'education-container');
            populateTimeline(data.internships, 'internships-container');
            populateCertifications(data.certifications);
            populateProjects(data.projects);
        })
        .catch(error => console.error('Error loading portfolio data:', error));

    function populatePersonal(personal) {
        if(!personal) return;
        document.getElementById('hero-name').textContent = personal.name;
        document.getElementById('hero-role').textContent = personal.role;
        document.getElementById('hero-bio').textContent = personal.bio;

        // About Content
        document.getElementById('about-content').innerHTML = `
            <p>${personal.bio}</p>
            <p>I thrive in fast-paced environments where I can leverage my problem-solving skills to overcome complex technical challenges. User-centric design and scalable architecture are at the core of my work.</p>
        `;

        // Contact Info
        document.getElementById('contact-info-container').innerHTML = `
            <div class="contact-item">
                <h4>Email</h4>
                <a href="mailto:${personal.email}">${personal.email}</a>
            </div>
            <div class="contact-item">
                <h4>Phone</h4>
                <a href="tel:${personal.phone.replace(/[^0-9+]/g, '')}">${personal.phone}</a>
            </div>
            <div class="contact-item">
                <h4>Location</h4>
                <p>${personal.location}</p>
            </div>
        `;
    }

    function populateSocials(socials) {
        if(!socials) return;
        const container = document.getElementById('social-links-container');
        const icons = {
            github: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>',
            linkedin: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
            twitter: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>'
        };

        let html = '';
        if(socials.github) html += `<a href="${socials.github}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="GitHub">${icons.github}</a>`;
        if(socials.linkedin) html += `<a href="${socials.linkedin}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="LinkedIn">${icons.linkedin}</a>`;
        if(socials.twitter) html += `<a href="${socials.twitter}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="Twitter">${icons.twitter}</a>`;
        
        container.innerHTML = html;
    }

    function populateSkills(skills) {
        const container = document.getElementById('skills-container');
        if(!skills) return;
        let html = '';
        skills.forEach(skillSet => {
            html += `
                <div class="skill-category-card">
                    <h3>${skillSet.category}</h3>
                    <ul class="skill-list">
                        ${skillSet.items.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
            `;
        });
        container.innerHTML = html;
    }

    function populateTimeline(items, containerId) {
        const container = document.getElementById(containerId);
        if(!container || !items || items.length === 0) return;
        
        let html = '';
        items.forEach(item => {
            const title = item.degree || item.role;
            const subtitle = item.institution || item.company;
            const date = item.year || item.duration;
            
            html += `
                <div class="timeline-item">
                    <span class="timeline-date">${date}</span>
                    <h4 class="timeline-title">${title}</h4>
                    <div class="timeline-subtitle">${subtitle}</div>
                    <p style="font-size: 0.9em; color: var(--text-secondary);">${item.description}</p>
                </div>
            `;
        });
        container.innerHTML = html;
    }

    function populateCertifications(certs) {
        const container = document.getElementById('certifications-container');
        if(!container || !certs || certs.length === 0) return;

        let html = '';
        certs.forEach(cert => {
            html += `
                <div class="cert-card">
                    <h4>${cert.name}</h4>
                    <p style="color: var(--text-secondary); margin-bottom: 0.5rem;">${cert.issuer} • ${cert.year}</p>
                    ${cert.link && cert.link !== '#' ? `<a href="${cert.link}" target="_blank" rel="noreferrer" class="project-link" style="font-size: 0.9em;">View Credentials <svg style="margin-left:5px" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a>` : ''}
                </div>
            `;
        });
        container.innerHTML = html;
    }

    function populateProjects(projects) {
        const container = document.getElementById('projects-container');
        if(!container || !projects || projects.length === 0) return;

        let html = '';
        projects.forEach(project => {
            html += `
                <div class="project-card">
                    <div class="project-img-wrapper">
                        <img src="${project.image}" alt="${project.title} Preview" loading="lazy">
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-desc">${project.description}</p>
                        <div class="project-tech">
                            ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                        </div>
                        <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-link">
                            View Project
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                        </a>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
    }

    // 5. Contact Form Validation
    const form = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const inputs = Array.from(form.elements).filter(el => el.tagName === 'INPUT' || el.tagName === 'TEXTAREA');

            inputs.forEach(input => {
                if(input.required && !input.value.trim()) {
                    input.parentElement.classList.add('error');
                    isValid = false;
                } else if(input.type === 'email' && input.value) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if(!emailRegex.test(input.value)) {
                        input.parentElement.classList.add('error');
                        isValid = false;
                    } else {
                        input.parentElement.classList.remove('error');
                    }
                } else {
                    input.parentElement.classList.remove('error');
                }
                
                input.addEventListener('input', () => {
                    input.parentElement.classList.remove('error');
                }, {once: true});
            });

            if (isValid) {
                // Show success state
                formSuccess.classList.remove('hidden');
                form.reset();
                
                setTimeout(() => {
                    formSuccess.classList.add('hidden');
                }, 5000);
            }
        });
    }
});
