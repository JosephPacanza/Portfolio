function initMobileNav() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

async function loadSkills() {
    try {
        const response = await fetch('js/data.json');
        const data = await response.json();

        const skillsPreview = document.getElementById('skillsPreview');
        if (skillsPreview) {
            const topSkills = data.skills.slice(0, 6);
            skillsPreview.innerHTML = topSkills.map(skill => `
                <div class="skill-preview-item">
                    <span class="skill-icon">${skill.icon}</span>
                    <span class="skill-name">${skill.name}</span>
                </div>
            `).join('');
        }

        const skillsContainer = document.getElementById('skillsContainer');
        if (skillsContainer) {
            const categories = {
                frontend: 'Frontend',
                backend: 'Backend',
                database: 'Database',
                tools: 'Tools',
                design: 'Design'
            };

            skillsContainer.innerHTML = Object.entries(categories).map(([key, label]) => {
                const categorySkills = data.skills.filter(s => s.category === key);
                if (categorySkills.length === 0) return '';

                return `
                    <div class="skill-category">
                        <h3 class="skill-category-title">${label}</h3>
                        <div class="skill-items">
                            ${categorySkills.map(skill => `
                                <div class="skill-item">
                                    <div class="skill-info">
                                        <span class="skill-icon">${skill.icon}</span>
                                        <span class="skill-name">${skill.name}</span>
                                    </div>
                                    <div class="skill-bar">
                                        <div class="skill-progress" style="width: 0%" data-width="${skill.level}%"></div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }).join('');

            animateSkillBars();
        }
    } catch (error) {
        console.error('Error loading skills:', error);
    }
}

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillBars.forEach(bar => observer.observe(bar));
}

async function loadProjects() {
    try {
        const response = await fetch('js/data.json');
        const data = await response.json();

        const projectsGrid = document.getElementById('projectsGrid');
        if (projectsGrid) {
            renderProjects(data.projects, 'all');
            initProjectFilters(data.projects);
        }
    } catch (error) {
        console.error('Error loading projects:', error);
    }
}

function renderProjects(projects, filter) {
    const projectsGrid = document.getElementById('projectsGrid');

    const filtered = filter === 'all' 
        ? projects 
        : projects.filter(p => p.category === filter);

    projectsGrid.innerHTML = filtered.map(project => `
        <div class="project-card" data-category="${project.category}">
            <div class="project-image">
                <div class="project-placeholder">
                    <span class="project-icon">${getProjectIcon(project.image)}</span>
                </div>
                <div class="project-overlay">
                    <a href="${project.live}" class="project-link" target="_blank" rel="noopener">Live Demo</a>
                    <a href="${project.github}" class="project-link" target="_blank" rel="noopener">GitHub</a>
                </div>
            </div>
            <div class="project-info">
                <span class="project-category">${project.category.toUpperCase()}</span>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');

    const cards = projectsGrid.querySelectorAll('.project-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function getProjectIcon(type) {
    const icons = {
        portfolio: '',
        todo: '',
        weather: '',
        grades: '',
        library: '',
        expense: '',
        movies: '',
        quiz: '',
        viz: '',
        chat: '',
        converter: '',
        password: '',
        ui: '',
        nutrifit: '',
        drivezone: ''
    };
    return icons[type] || '';
}

function initProjectFilters(projects) {
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            renderProjects(projects, filter);
        });
    });
}

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initNavbarScroll();
    initSmoothScroll();
    animateCounters();
    loadSkills();
    loadProjects();
});
