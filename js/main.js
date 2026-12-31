/* ============================================================
   Lwin Ko Ko Aung — Modern Portfolio Interactivity
   Authentic data sourced strictly from portfolio.zip
   (index.html & assets/Lwin_CV.pdf)
   ============================================================ */

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const SKILLS = [
        { name: 'HTML5', abbr: 'H5', category: 'frontend', label: 'Frontend' },
        { name: 'CSS3', abbr: 'C3', category: 'frontend', label: 'Frontend' },
        { name: 'JavaScript', abbr: 'JS', category: 'languages', label: 'Language' },
        { name: 'React', abbr: 'Re', category: 'frontend', label: 'Frontend' },
        { name: 'Tailwind CSS', abbr: 'TW', category: 'frontend', label: 'Frontend' },
        { name: 'PHP', abbr: 'PHP', category: 'backend', label: 'Backend' },
        { name: 'Laravel', abbr: 'Lv', category: 'backend', label: 'Backend' },
        { name: 'Node.js', abbr: 'Nd', category: 'backend', label: 'Backend' },
        { name: 'MySQL', abbr: 'My', category: 'backend', label: 'Database' },
        { name: 'PostgreSQL', abbr: 'PG', category: 'backend', label: 'Database' },
        { name: 'SQL', abbr: 'SQL', category: 'backend', label: 'Database' },
        { name: 'Python', abbr: 'Py', category: 'languages', label: 'Language' },
        { name: 'Java', abbr: 'Jv', category: 'languages', label: 'Language' },
        { name: 'C#', abbr: 'C#', category: 'languages', label: 'Language' },
        { name: 'Git', abbr: 'Git', category: 'devops', label: 'DevOps & Tools' },
        { name: 'Linux', abbr: 'Lx', category: 'devops', label: 'DevOps & Tools' },
        { name: 'Docker', abbr: 'Dk', category: 'devops', label: 'DevOps & Tools' },
        { name: 'Kubernetes', abbr: 'K8s', category: 'devops', label: 'DevOps & Tools' }
    ];

    const PROJECTS = [
        {
            id: 'trustroute',
            title: 'TrustRoute',
            category: 'marketplace',
            categoryLabel: 'Escrow Marketplace',
            previewClass: 'preview-trustroute',
            snippet: 'escrow.commit(orderId, wallet)',
            summary: 'A full-stack multi-vendor escrow-based e-commerce marketplace built with Laravel, React, Axios, and PostgreSQL supporting customer, shopkeeper, and admin workflows.',
            highlights: [
                'Two-phase commit escrow wallets protecting buyer and seller transactions.',
                'Role-based dashboards tailored for customers, shopkeepers, and administrators.',
                'Real-time messaging and structured dispute resolution / mediation workflows.'
            ],
            tech: ['Laravel', 'React', 'PostgreSQL', 'Axios', 'JavaScript'],
            codeUrl: 'https://github.com/LwinKo-kun/TrustRoute',
            demoUrl: null,
            icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path>'
        },
        {
            id: 'burmalab',
            title: 'BurmaLab Web',
            category: 'simulation',
            categoryLabel: 'Interactive Physics',
            previewClass: 'preview-burmalab',
            snippet: 'matter.engine.update(canvas, dt)',
            summary: 'An interactive 2D physics simulation web platform tailored for Myanmar Grades 10–12 mechanics. Built with PHP, MariaDB/MySQL, Tailwind CSS, HTML5 Canvas, and Matter.js to visualize forces, motion, and collisions.',
            highlights: [
                'Browser-based interactive 2D mechanics simulations powered by HTML5 Canvas and Matter.js.',
                'Containerized deployment with Docker and OAuth-only authentication.',
                'Includes a companion React Native / Expo Android build alongside the web platform.'
            ],
            tech: ['PHP', 'MySQL', 'Tailwind CSS', 'Matter.js', 'HTML5 Canvas', 'Docker'],
            codeUrl: 'https://github.com/LwinKo-kun/BurmaLab_Web',
            demoUrl: 'https://lwinko-kun.github.io/BurmaLab_Web/',
            icon: '<circle cx="12" cy="12" r="3"></circle><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"></path>'
        },
        {
            id: 'sms-mvc',
            title: 'Student Management System (SMS-MVC)',
            category: 'management',
            categoryLabel: 'Education Platform',
            previewClass: 'preview-sms',
            snippet: 'GET /api/v1/enrollments',
            summary: 'A full-stack school administration platform pairing a modular plain-PHP MVC and REST API backend with a responsive React frontend.',
            highlights: [
                'Structured MVC architecture and modular REST API endpoints in plain PHP.',
                'Secure authentication and role-based access control for administrative workflows.',
                'Manages students, courses, enrollments, attendance, and grades in MySQL.'
            ],
            tech: ['React', 'JavaScript', 'PHP', 'MySQL', 'HTML5', 'CSS3'],
            codeUrl: 'https://github.com/LwinKo-kun/SMS-MVC',
            demoUrl: null,
            icon: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path>'
        },
        {
            id: 'pharmacy',
            title: 'Pharmacy Management System',
            category: 'management',
            categoryLabel: 'POS & Inventory',
            previewClass: 'preview-pharmacy',
            snippet: 'SELECT * FROM stock WHERE qty <= min',
            summary: 'A full-stack point-of-sale and operations suite designed for pharmacies to manage drug inventories, track transactions, and generate purchase and wastage reports.',
            highlights: [
                'Inventory stock tracking, transaction management, and purchase/wastage reporting.',
                'Reliable PHP and MySQL backend focused on real-time database integrity.',
                'Dark-mode styling and bilingual English / Myanmar interface toggles.'
            ],
            tech: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
            codeUrl: 'https://github.com/LwinKo-kun/pharmancy_management',
            demoUrl: null,
            icon: '<path d="M10.5 20.5 3.5 13.5a4.95 4.95 0 1 1 7-7l7 7a4.95 4.95 0 1 1-7 7Z"></path><path d="m8.5 8.5 7 7"></path>'
        }
    ];

    /* --------------------------------------------------------
       DOM Helpers
       -------------------------------------------------------- */
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

    const header = $('#siteHeader');
    const scrollProgress = $('#scrollProgress');
    const backToTop = $('#backToTop');
    const themeBtn = $('#themeBtn');
    const toastEl = $('#toast');

    let toastTimer = null;
    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.hidden = true;
        }, 2800);
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    /* --------------------------------------------------------
       Theme Toggle (safe localStorage)
       -------------------------------------------------------- */
    function getSavedTheme() {
        try {
            return localStorage.getItem('portfolio_theme');
        } catch {
            return null;
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem('portfolio_theme', theme);
        } catch {
            /* ignore storage restrictions */
        }
    }

    function applyTheme(theme) {
        const next = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        if (themeBtn) {
            themeBtn.setAttribute('aria-label', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        }
    }

    const savedTheme = getSavedTheme();
    applyTheme(savedTheme || 'dark');

    themeBtn?.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        saveTheme(next);
    });

    /* --------------------------------------------------------
       Mobile Drawer (accessible)
       -------------------------------------------------------- */
    const menuToggle = $('#menuToggle');
    const mobileDrawer = $('#mobileDrawer');
    const drawerBackdrop = $('#drawerBackdrop');
    const drawerClose = $('#drawerClose');

    function setDrawerOpen(open) {
        if (!mobileDrawer || !drawerBackdrop || !menuToggle) return;
        mobileDrawer.classList.toggle('open', open);
        mobileDrawer.setAttribute('aria-hidden', String(!open));
        drawerBackdrop.hidden = !open;
        menuToggle.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
        if (open) {
            drawerClose?.focus();
        } else {
            menuToggle.focus();
        }
    }

    menuToggle?.addEventListener('click', () => setDrawerOpen(true));
    drawerClose?.addEventListener('click', () => setDrawerOpen(false));
    drawerBackdrop?.addEventListener('click', () => setDrawerOpen(false));
    $$('.drawer-link').forEach((link) => {
        link.addEventListener('click', () => setDrawerOpen(false));
    });

    /* --------------------------------------------------------
       Scroll Progress, Sticky Header, Active Nav & Back-to-Top
       -------------------------------------------------------- */
    const navLinks = $$('.nav-desktop .nav-link');
    const sections = navLinks
        .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
        .filter(Boolean);

    function onScroll() {
        const y = window.scrollY || window.pageYOffset;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

        if (header) header.classList.toggle('scrolled', y > 24);
        if (backToTop) backToTop.classList.toggle('show', y > 360);
        if (scrollProgress) scrollProgress.style.width = Math.min(100, (y / maxScroll) * 100) + '%';

        let activeId = '';
        for (const sec of sections) {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= 160 && rect.bottom > 120) {
                activeId = sec.id;
                break;
            }
        }
        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + activeId);
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    backToTop?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });

    /* --------------------------------------------------------
       Typewriter Effect (respects prefers-reduced-motion)
       -------------------------------------------------------- */
    const typingEl = $('#typingText');
    const roles = [
        'Full-Stack Development',
        'DevOps Engineering',
        'Backend Architecture',
        'Cloud Platforms'
    ];

    if (typingEl && !prefersReducedMotion) {
        let wordIdx = 0;
        let charIdx = roles[0].length;
        let deleting = true;

        const tick = () => {
            const current = roles[wordIdx];
            if (deleting) {
                charIdx -= 1;
                typingEl.textContent = current.slice(0, charIdx);
            } else {
                charIdx += 1;
                typingEl.textContent = current.slice(0, charIdx);
            }

            let delay = deleting ? 42 : 78;
            if (!deleting && charIdx === current.length) {
                deleting = true;
                delay = 1900;
            } else if (deleting && charIdx === 0) {
                deleting = false;
                wordIdx = (wordIdx + 1) % roles.length;
                delay = 360;
            }
            window.setTimeout(tick, delay);
        };
        window.setTimeout(tick, 1800);
    }

    /* --------------------------------------------------------
       Render & Filter Skills
       -------------------------------------------------------- */
    const skillsGrid = $('#skillsGrid');
    function renderSkills(filter = 'all') {
        if (!skillsGrid) return;
        const list = filter === 'all' ? SKILLS : SKILLS.filter((s) => s.category === filter);
        skillsGrid.innerHTML = list
            .map(
                (s) => `
                <div class="skill-card">
                    <span class="skill-icon" aria-hidden="true">${escapeHtml(s.abbr)}</span>
                    <span class="skill-name">${escapeHtml(s.name)}</span>
                    <span class="skill-cat">${escapeHtml(s.label)}</span>
                </div>`
            )
            .join('');
    }

    $$('[data-skill-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
            $$('[data-skill-filter]').forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            renderSkills(btn.getAttribute('data-skill-filter'));
        });
    });

    renderSkills('all');

    /* --------------------------------------------------------
       Render & Filter Projects + Accessible Detail Modal
       -------------------------------------------------------- */
    const projectsGrid = $('#projectsGrid');
    const modal = $('#projectModal');
    const modalClose = $('#modalClose');
    let lastFocusedBtn = null;

    function renderProjects(filter = 'all') {
        if (!projectsGrid) return;
        const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
        projectsGrid.innerHTML = list
            .map(
                (p) => `
                <article class="project-card">
                    <div class="project-preview ${escapeHtml(p.previewClass)}" aria-hidden="true">
                        <div class="preview-grid-lines"></div>
                        <div class="preview-top">
                            <span class="preview-badge">${escapeHtml(p.categoryLabel)}</span>
                            ${p.demoUrl ? '<span class="preview-badge preview-badge-live">Live Demo</span>' : ''}
                        </div>
                        <div class="preview-motif">
                            <span class="preview-code">${escapeHtml(p.snippet)}</span>
                            <span class="preview-glyph">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                    stroke-linecap="round" stroke-linejoin="round">${p.icon}</svg>
                            </span>
                        </div>
                    </div>
                    <div class="project-body">
                        <h3 class="project-title">${escapeHtml(p.title)}</h3>
                        <p class="project-desc">${escapeHtml(p.summary)}</p>
                        <div class="chip-row">
                            ${p.tech.slice(0, 5).map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join('')}
                        </div>
                        <div class="project-footer">
                            <div class="project-links">
                                ${p.demoUrl
                                    ? `<a href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer" class="link-action" aria-label="Open ${escapeHtml(p.title)} live demo">
                                        Live Demo
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>
                                       </a>`
                                    : ''}
                                <a href="${escapeHtml(p.codeUrl)}" target="_blank" rel="noopener noreferrer" class="link-action" aria-label="View ${escapeHtml(p.title)} source code on GitHub">
                                    Code
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>
                                </a>
                            </div>
                            <button type="button" class="details-btn" data-project-id="${escapeHtml(p.id)}">Details</button>
                        </div>
                    </div>
                </article>`
            )
            .join('');

        $$('.details-btn', projectsGrid).forEach((btn) => {
            btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-project-id'), btn));
        });
    }

    function openProjectModal(id, triggerEl) {
        const project = PROJECTS.find((p) => p.id === id);
        if (!project || !modal) return;
        lastFocusedBtn = triggerEl || null;

        const hero = $('#modalHero');
        if (hero) {
            hero.className = 'modal-hero ' + project.previewClass;
            hero.innerHTML = `<span class="preview-code">${escapeHtml(project.snippet)}</span>`;
        }
        $('#modalCategory').textContent = project.categoryLabel;
        $('#modalTitle').textContent = project.title;
        $('#modalSummary').textContent = project.summary;
        $('#modalHighlights').innerHTML = project.highlights
            .map((h) => `<li>${escapeHtml(h)}</li>`)
            .join('');
        $('#modalStack').innerHTML = project.tech
            .map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`)
            .join('');

        const actions = [];
        if (project.demoUrl) {
            actions.push(
                `<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open Live Demo</a>`
            );
        }
        actions.push(
            `<a href="${escapeHtml(project.codeUrl)}" target="_blank" rel="noopener noreferrer" class="btn ${project.demoUrl ? 'btn-secondary' : 'btn-primary'}">View on GitHub</a>`
        );
        $('#modalActions').innerHTML = actions.join('');

        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        modalClose?.focus();
    }

    function closeProjectModal() {
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.body.style.overflow = '';
        lastFocusedBtn?.focus();
    }

    modalClose?.addEventListener('click', closeProjectModal);
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) closeProjectModal();
    });

    $$('[data-project-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
            $$('[data-project-filter]').forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            renderProjects(btn.getAttribute('data-project-filter'));
        });
    });

    renderProjects('all');

    /* Global Escape handler */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (modal && !modal.hidden) closeProjectModal();
            if (mobileDrawer && mobileDrawer.classList.contains('open')) setDrawerOpen(false);
        }
    });

    /* --------------------------------------------------------
       Copy-to-Clipboard (with execCommand fallback)
       -------------------------------------------------------- */
    async function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch {
                /* fall through to fallback */
            }
        }
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            return ok;
        } catch {
            return false;
        }
    }

    $$('.copy-trigger').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.getAttribute('data-copy');
            if (!value) return;
            const ok = await copyText(value);
            if (ok) {
                showToast('Email copied: ' + value);
                if (btn.classList.contains('copy-btn')) {
                    const prev = btn.textContent;
                    btn.textContent = 'Copied!';
                    window.setTimeout(() => { btn.textContent = prev; }, 1800);
                }
            } else {
                showToast('Email: ' + value);
            }
        });
    });

    /* --------------------------------------------------------
       Accessible Contact Form (mailto composer)
       -------------------------------------------------------- */
    const contactForm = $('#contactForm');
    contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = $('#senderName').value.trim();
        const email = $('#senderEmail').value.trim();
        const subject = $('#messageSubject').value.trim();
        const message = $('#messageBody').value.trim();

        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        $('#nameError').textContent = name ? '' : 'Please enter your name.';
        $('#emailError').textContent = emailValid ? '' : 'Please enter a valid email address.';
        $('#subjectError').textContent = subject ? '' : 'Please enter a subject.';
        $('#bodyError').textContent = message.length >= 8 ? '' : 'Please write a short message (at least 8 characters).';

        if (!name || !emailValid || !subject || message.length < 8) {
            return;
        }

        const mailtoSubject = encodeURIComponent(subject);
        const mailtoBody = encodeURIComponent(`Hi Lwin,\n\n${message}\n\nBest,\n${name} (${email})`);
        const href = `mailto:lwinkokoaung5664@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

        const tempLink = document.createElement('a');
        tempLink.href = href;
        tempLink.style.display = 'none';
        document.body.appendChild(tempLink);
        tempLink.click();
        document.body.removeChild(tempLink);

        showToast('Opening your email client to send the message...');
        contactForm.reset();
    });

    /* --------------------------------------------------------
       Scroll Reveal & Stat Count-Up
       -------------------------------------------------------- */
    const reveals = $$('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        reveals.forEach((el) => el.classList.add('visible'));
    } else {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );
        reveals.forEach((el) => revealObserver.observe(el));

        const statValues = $$('.stat-value[data-count]');
        const countObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-count'), 10);
                    const suffix = el.getAttribute('data-suffix') || '';
                    if (!Number.isFinite(target)) return;
                    const duration = 900;
                    const start = performance.now();
                    const step = (now) => {
                        const progress = Math.min(1, (now - start) / duration);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        el.textContent = Math.round(eased * target) + suffix;
                        if (progress < 1) {
                            requestAnimationFrame(step);
                        } else {
                            el.textContent = target + suffix;
                        }
                    };
                    requestAnimationFrame(step);
                    countObserver.unobserve(el);
                });
            },
            { threshold: 0.4 }
        );
        statValues.forEach((el) => countObserver.observe(el));
    }

    /* --------------------------------------------------------
       Subtle Hero Node-Mesh Canvas (reduced-motion safe)
       -------------------------------------------------------- */
    const canvas = $('#heroCanvas');
    if (canvas && !prefersReducedMotion) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let rafId = null;

        function resizeCanvas() {
            const parent = canvas.parentElement;
            if (!parent) return;
            canvas.width = parent.offsetWidth;
            canvas.height = parent.offsetHeight;
        }

        function initParticles() {
            particles = [];
            const count = Math.min(Math.max(22, Math.floor(canvas.width / 26)), 54);
            for (let i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    r: Math.random() * 1.6 + 1.4,
                    vx: (Math.random() - 0.5) * 0.42,
                    vy: (Math.random() - 0.5) * 0.42
                });
            }
        }

        function drawFrame() {
            if (!ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            const color = isLight ? '5, 150, 105' : '16, 185, 129';

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

                ctx.fillStyle = `rgba(${color}, 0.5)`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const dx = p.x - q.x;
                    const dy = p.y - q.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 135) {
                        const alpha = (1 - dist / 135) * 0.2;
                        ctx.strokeStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.stroke();
                    }
                }
            }
            rafId = requestAnimationFrame(drawFrame);
        }

        resizeCanvas();
        initParticles();
        drawFrame();

        let resizeTimer = null;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                resizeCanvas();
                initParticles();
            }, 150);
        });

        document.addEventListener('visibilitychange', () => {
            if (document.hidden && rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            } else if (!document.hidden && !rafId) {
                drawFrame();
            }
        });
    }
})();
