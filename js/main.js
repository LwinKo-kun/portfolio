/* ============================================================
   Lwin Ko Ko Aung — Clean Minimal Portfolio (v4.5 Clean)
   - Refined portrait border & floating badges
   - Clickable project cards opening a detail modal with
     all resource links & a multi-screenshot carousel
   - Direct contact links (mailto + one-click Copy Email)
   - Subtle dotted constellation canvas & 18 SVG brand logos
   All content sourced strictly from portfolio.zip & Lwin_CV.pdf
   ============================================================ */

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Official Devicon icon classes (https://devicon.dev/)
       Loaded via jsDelivr CDN, matching the original portfolio.zip setup. */
    const TECH_LOGOS = {
        'HTML5': 'devicon-html5-plain colored',
        'CSS3': 'devicon-css3-plain colored',
        'JavaScript': 'devicon-javascript-plain colored',
        'React': 'devicon-react-original colored',
        'Tailwind CSS': 'devicon-tailwindcss-original colored',
        'PHP': 'devicon-php-plain colored',
        'Laravel': 'devicon-laravel-original colored',
        'Node.js': 'devicon-nodejs-plain colored',
        'MySQL': 'devicon-mysql-original colored',
        'PostgreSQL': 'devicon-postgresql-plain colored',
        'SQL': 'devicon-azuresqldatabase-plain colored',
        'Python': 'devicon-python-plain colored',
        'Java': 'devicon-java-plain colored',
        'C#': 'devicon-csharp-plain colored',
        'Git': 'devicon-git-plain colored',
        'Linux': 'devicon-linux-plain',
        'Docker': 'devicon-docker-plain colored',
        'Kubernetes': 'devicon-kubernetes-plain colored'
    };

    const TECH_FALLBACK_ABBR = {
        'HTML5': 'H5', 'CSS3': 'C3', 'JavaScript': 'JS', 'React': 'Re',
        'Tailwind CSS': 'TW', 'PHP': 'PHP', 'Laravel': 'Lv', 'Node.js': 'Nd',
        'MySQL': 'My', 'PostgreSQL': 'PG', 'SQL': 'SQL', 'Python': 'Py',
        'Java': 'Jv', 'C#': 'C#', 'Git': 'Git', 'Linux': 'Lx',
        'Docker': 'Dk', 'Kubernetes': 'K8s'
    };

    let deviconAvailable = true;

    function getTechIcon(name, isSkillCard = false) {
        const cls = TECH_LOGOS[name];
        if (!cls) return '';
        if (deviconAvailable) {
            return `<i class="${cls}" aria-hidden="true"></i>`;
        }
        if (isSkillCard) {
            const abbr = TECH_FALLBACK_ABBR[name] || name.slice(0, 2).toUpperCase();
            return `<span class="skill-logo-fallback" aria-hidden="true">${escapeHtml(abbr)}</span>`;
        }
        return '';
    }

    /* Helper: generates clean inline SVG placeholder slides for the modal gallery.
       To use real screenshots, save images in assets/screenshots/ and replace any
       slide object with:
       { src: 'assets/screenshots/trustroute-1.png', alt: 'TrustRoute overview', caption: 'Real screenshot caption' }
    */
    function makeSlide(title, subtitle, codeLine, accentHex) {
        const safe = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
            <defs>
                <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#0b1117"/>
                    <stop offset="100%" stop-color="#111d26"/>
                </linearGradient>
                <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.2" fill="${accentHex}" opacity="0.22"/>
                </pattern>
            </defs>
            <rect width="800" height="500" fill="url(#bg)"/>
            <rect width="800" height="500" fill="url(#dots)"/>
            <rect x="44" y="42" width="712" height="416" rx="16" fill="#0f1720" stroke="rgba(148,163,184,0.2)" stroke-width="1.5"/>
            <rect x="44" y="42" width="712" height="44" rx="16" fill="#15202b"/>
            <rect x="44" y="70" width="712" height="16" fill="#15202b"/>
            <circle cx="72" cy="64" r="5" fill="#475569"/>
            <circle cx="90" cy="64" r="5" fill="#475569"/>
            <circle cx="108" cy="64" r="5" fill="${accentHex}"/>
            <text x="132" y="69" fill="#94a3b8" font-family="monospace" font-size="13">${safe(codeLine)}</text>
            <rect x="80" y="128" width="160" height="8" rx="4" fill="${accentHex}" opacity="0.85"/>
            <text x="80" y="182" fill="#f1f5f9" font-family="sans-serif" font-size="34" font-weight="700">${safe(title)}</text>
            <text x="80" y="220" fill="#94a3b8" font-family="sans-serif" font-size="18">${safe(subtitle)}</text>
            <rect x="80" y="268" width="198" height="122" rx="12" fill="#16212c" stroke="rgba(148,163,184,0.16)"/>
            <rect x="301" y="268" width="198" height="122" rx="12" fill="#16212c" stroke="rgba(148,163,184,0.16)"/>
            <rect x="522" y="268" width="198" height="122" rx="12" fill="#16212c" stroke="rgba(148,163,184,0.16)"/>
            <rect x="102" y="294" width="90" height="10" rx="5" fill="${accentHex}" opacity="0.7"/>
            <rect x="102" y="318" width="150" height="8" rx="4" fill="#334155"/>
            <rect x="102" y="336" width="126" height="8" rx="4" fill="#273445"/>
            <rect x="323" y="294" width="76" height="10" rx="5" fill="#38bdf8" opacity="0.7"/>
            <rect x="323" y="318" width="152" height="8" rx="4" fill="#334155"/>
            <rect x="323" y="336" width="118" height="8" rx="4" fill="#273445"/>
            <rect x="544" y="294" width="104" height="10" rx="5" fill="${accentHex}" opacity="0.55"/>
            <rect x="544" y="318" width="146" height="8" rx="4" fill="#334155"/>
            <rect x="544" y="336" width="132" height="8" rx="4" fill="#273445"/>
            <text x="80" y="432" fill="#64748b" font-family="monospace" font-size="12">Preview slide — replace with assets/screenshots/&lt;file&gt;.png</text>
        </svg>`;
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }

    const SKILLS = [
        { name: 'HTML5', category: 'frontend', label: 'Frontend' },
        { name: 'CSS3', category: 'frontend', label: 'Frontend' },
        { name: 'JavaScript', category: 'languages', label: 'Language' },
        { name: 'React', category: 'frontend', label: 'Frontend' },
        { name: 'Tailwind CSS', category: 'frontend', label: 'Frontend' },
        { name: 'PHP', category: 'backend', label: 'Backend' },
        { name: 'Laravel', category: 'backend', label: 'Backend' },
        { name: 'Node.js', category: 'backend', label: 'Backend' },
        { name: 'MySQL', category: 'backend', label: 'Database' },
        { name: 'PostgreSQL', category: 'backend', label: 'Database' },
        { name: 'SQL', category: 'backend', label: 'Database' },
        { name: 'Python', category: 'languages', label: 'Language' },
        { name: 'Java', category: 'languages', label: 'Language' },
        { name: 'C#', category: 'languages', label: 'Language' },
        { name: 'Git', category: 'devops', label: 'DevOps & Tools' },
        { name: 'Linux', category: 'devops', label: 'DevOps & Tools' },
        { name: 'Docker', category: 'devops', label: 'DevOps & Tools' },
        { name: 'Kubernetes', category: 'devops', label: 'DevOps & Tools' }
    ];

    const PROJECTS = [
        {
            id: 'trustroute',
            title: 'TrustRoute',
            category: 'marketplace',
            categoryLabel: 'Escrow Marketplace',
            summary: 'Full-stack multi-vendor escrow-based e-commerce marketplace built with Laravel, React, Axios, and PostgreSQL for customer, shopkeeper, and admin workflows.',
            highlights: [
                'Two-phase commit escrow wallets protecting buyer and seller transactions.',
                'Role-based dashboards for customers, shopkeepers, and administrators.',
                'Real-time messaging and structured dispute mediation workflows.'
            ],
            tech: ['Laravel', 'React', 'PostgreSQL', 'Axios', 'JavaScript'],
            codeUrl: 'https://github.com/LwinKo-kun/TrustRoute',
            demoUrl: null,
            /* Replace with real screenshots placed in assets/screenshots/:
               { src: 'assets/screenshots/trustroute-1.png', alt: 'TrustRoute marketplace home', caption: 'Multi-vendor marketplace storefront' } */
            screenshots: [
                {
                    src: makeSlide('Escrow Wallet Flow', 'Two-phase commit protection for buyers & sellers', 'trustroute / escrow.commit()', '#10b981'),
                    alt: 'TrustRoute escrow wallet workflow preview',
                    caption: 'Two-phase commit escrow wallet workflow'
                },
                {
                    src: makeSlide('Role-Based Dashboards', 'Dedicated views for Customer, Shopkeeper & Admin', 'trustroute / dashboards', '#10b981'),
                    alt: 'TrustRoute role-based dashboards preview',
                    caption: 'Role-based dashboards across three user types'
                },
                {
                    src: makeSlide('Messaging & Disputes', 'Real-time chat with structured mediation workflows', 'trustroute / disputes', '#10b981'),
                    alt: 'TrustRoute messaging and dispute resolution preview',
                    caption: 'Real-time messaging and dispute mediation'
                }
            ]
        },
        {
            id: 'burmalab',
            title: 'BurmaLab Web',
            category: 'simulation',
            categoryLabel: 'Interactive Physics',
            summary: 'Interactive 2D physics simulation platform for Myanmar Grades 10–12 mechanics using PHP, MariaDB/MySQL, Tailwind CSS, HTML5 Canvas, and Matter.js.',
            highlights: [
                'Browser-based 2D mechanics simulations powered by HTML5 Canvas and Matter.js.',
                'Containerized deployment with Docker and OAuth-only authentication.',
                'Companion React Native / Expo Android build alongside the web platform.'
            ],
            tech: ['PHP', 'MySQL', 'Tailwind CSS', 'Matter.js', 'HTML5 Canvas', 'Docker'],
            codeUrl: 'https://github.com/LwinKo-kun/BurmaLab_Web',
            demoUrl: 'https://lwinko-kun.github.io/BurmaLab_Web/',
            screenshots: [
                {
                    src: makeSlide('2D Mechanics Canvas', 'Interactive Grades 10–12 forces & motion labs', 'burmalab / matter.engine', '#10b981'),
                    alt: 'BurmaLab Web 2D physics canvas preview',
                    caption: 'Interactive 2D physics simulations powered by Matter.js'
                },
                {
                    src: makeSlide('Docker & OAuth', 'Containerized PHP & MySQL deployment stack', 'burmalab / Dockerfile', '#10b981'),
                    alt: 'BurmaLab Web Docker and OAuth preview',
                    caption: 'Containerized deployment with Docker and OAuth sign-in'
                },
                {
                    src: makeSlide('Web & Android Build', 'Companion React Native / Expo mobile experience', 'burmalab / mobile-app', '#10b981'),
                    alt: 'BurmaLab Web companion mobile build preview',
                    caption: 'Web platform paired with React Native / Expo Android app'
                }
            ]
        },
        {
            id: 'sms-mvc',
            title: 'Student Management System (SMS-MVC)',
            category: 'management',
            categoryLabel: 'Education Platform',
            summary: 'School administration platform pairing a modular plain-PHP MVC and REST API backend with a responsive React frontend and MySQL database.',
            highlights: [
                'Structured MVC architecture and modular REST API endpoints in plain PHP.',
                'Authentication and role-based access control for administrative workflows.',
                'Manages students, courses, enrollments, attendance, and grades.'
            ],
            tech: ['React', 'JavaScript', 'PHP', 'MySQL', 'HTML5', 'CSS3'],
            codeUrl: 'https://github.com/LwinKo-kun/SMS-MVC',
            demoUrl: null,
            screenshots: [
                {
                    src: makeSlide('MVC & REST API', 'Modular plain-PHP backend endpoints', 'sms-mvc / GET /api/students', '#10b981'),
                    alt: 'SMS-MVC architecture preview',
                    caption: 'Modular plain-PHP MVC architecture and REST API'
                },
                {
                    src: makeSlide('Role-Based Access', 'Secure authentication & admin routing', 'sms-mvc / auth-guard', '#10b981'),
                    alt: 'SMS-MVC authentication and access control preview',
                    caption: 'Authentication and role-based access control'
                },
                {
                    src: makeSlide('Academic Records', 'Courses, enrollments, attendance & grades', 'sms-mvc / mysql-schema', '#10b981'),
                    alt: 'SMS-MVC student records preview',
                    caption: 'Managing students, courses, enrollments, and grades'
                }
            ]
        },
        {
            id: 'pharmacy',
            title: 'Pharmacy Management System',
            category: 'management',
            categoryLabel: 'POS & Inventory',
            summary: 'Point-of-sale and inventory operations suite for pharmacies supporting stock tracking, transactions, purchase and wastage reporting.',
            highlights: [
                'Stock tracking, transaction management, and purchase/wastage reporting.',
                'PHP and MySQL backend focused on reliable database integrity.',
                'Dark-mode styling and bilingual English / Myanmar interface toggles.'
            ],
            tech: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
            codeUrl: 'https://github.com/LwinKo-kun/pharmancy_management',
            demoUrl: null,
            screenshots: [
                {
                    src: makeSlide('POS & Stock Tracking', 'Real-time drug inventory and transaction logs', 'pharmacy / inventory', '#10b981'),
                    alt: 'Pharmacy Management System inventory preview',
                    caption: 'Stock tracking and point-of-sale transactions'
                },
                {
                    src: makeSlide('Reports & Wastage', 'Purchase summaries and stock wastage tracking', 'pharmacy / reports', '#10b981'),
                    alt: 'Pharmacy Management System reporting preview',
                    caption: 'Purchase and wastage reporting workflows'
                },
                {
                    src: makeSlide('EN / MY & Dark Mode', 'Bilingual English / Myanmar interface toggle', 'pharmacy / i18n-theme', '#10b981'),
                    alt: 'Pharmacy Management System bilingual dark mode preview',
                    caption: 'Dark-mode styling with English / Myanmar toggle'
                }
            ]
        }
    ];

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

    /* Theme Toggle */
    function readPref(key) {
        try { return localStorage.getItem(key); } catch { return null; }
    }
    function writePref(key, val) {
        try { localStorage.setItem(key, val); } catch { /* ignore */ }
    }

    const systemThemeQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

    function getSystemTheme() {
        return systemThemeQuery && systemThemeQuery.matches ? 'light' : 'dark';
    }

    function applyTheme(theme, persist = false) {
        const next = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        if (themeBtn) {
            themeBtn.setAttribute('aria-label', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        }
        if (persist) writePref('portfolio_theme', next);
    }

    const savedTheme = readPref('portfolio_theme');
    applyTheme(savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : getSystemTheme(), false);

    if (systemThemeQuery) {
        const onSystemChange = () => {
            const currentSaved = readPref('portfolio_theme');
            if (currentSaved !== 'dark' && currentSaved !== 'light') {
                applyTheme(getSystemTheme(), false);
            }
        };
        if (typeof systemThemeQuery.addEventListener === 'function') {
            systemThemeQuery.addEventListener('change', onSystemChange);
        } else if (typeof systemThemeQuery.addListener === 'function') {
            systemThemeQuery.addListener(onSystemChange);
        }
    }

    themeBtn?.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });

    /* Mobile Drawer */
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
        if (open) drawerClose?.focus();
        else menuToggle.focus();
    }

    menuToggle?.addEventListener('click', () => setDrawerOpen(true));
    drawerClose?.addEventListener('click', () => setDrawerOpen(false));
    drawerBackdrop?.addEventListener('click', () => setDrawerOpen(false));
    $$('.drawer-link').forEach((link) => link.addEventListener('click', () => setDrawerOpen(false)));

    /* Scroll Progress, Active Nav & Back-to-Top */
    const navLinks = $$('.nav-desktop .nav-link');
    const sections = navLinks
        .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
        .filter(Boolean);

    function onScroll() {
        const y = window.scrollY || window.pageYOffset;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

        if (header) header.classList.toggle('scrolled', y > 20);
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

    /* Skills Rendering & Filtering */
    const skillsGrid = $('#skillsGrid');
    function renderSkills(filter = 'all') {
        if (!skillsGrid) return;
        const list = filter === 'all' ? SKILLS : SKILLS.filter((s) => s.category === filter);
        skillsGrid.innerHTML = list
            .map(
                (s) => `
                <div class="skill-card">
                    <span class="skill-logo">${getTechIcon(s.name, true)}</span>
                    <span class="skill-meta">
                        <span class="skill-name">${escapeHtml(s.name)}</span>
                        <span class="skill-cat">${escapeHtml(s.label)}</span>
                    </span>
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

    /* Detect if official Devicon webfont loaded; fall back gracefully if offline */
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            const loaded = Array.from(document.fonts).some(
                (f) => f.family && f.family.toLowerCase().includes('devicon') && f.status === 'loaded'
            );
            if (!loaded) {
                deviconAvailable = false;
                const activeSkillBtn = $('.filter-pill.active[data-skill-filter]');
                renderSkills(activeSkillBtn ? activeSkillBtn.getAttribute('data-skill-filter') : 'all');
                const activeProjBtn = $('.filter-pill.active[data-project-filter]');
                renderProjects(activeProjBtn ? activeProjBtn.getAttribute('data-project-filter') : 'all');
            }
        });
    }

    /* Projects Rendering (Clean Clickable Cards — No Code URL or Details Button) */
    const projectsGrid = $('#projectsGrid');
    const modal = $('#projectModal');
    const modalClose = $('#modalClose');
    const modalGallery = $('#modalGallery');
    const galleryStage = $('#galleryStage');
    const galleryImage = $('#galleryImage');
    const galleryPrev = $('#galleryPrev');
    const galleryNext = $('#galleryNext');
    const galleryCounter = $('#galleryCounter');
    const galleryCaption = $('#galleryCaption');
    const galleryThumbs = $('#galleryThumbs');

    let lastFocusedCard = null;
    let activeScreenshots = [];
    let activeSlideIdx = 0;

    function renderTechChip(name) {
        const icon = TECH_LOGOS[name] ? getTechIcon(name, false) : '';
        const cls = icon ? 'tech-chip' : 'tech-chip tech-chip-plain';
        return `<span class="${cls}">${icon}${escapeHtml(name)}</span>`;
    }

    function renderProjects(filter = 'all') {
        if (!projectsGrid) return;
        const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
        projectsGrid.innerHTML = list
            .map(
                (p) => `
                <article class="project-card" role="button" tabindex="0"
                    data-project-id="${escapeHtml(p.id)}"
                    aria-label="Open details for ${escapeHtml(p.title)}">
                    <div class="project-top">
                        <span class="project-category">${escapeHtml(p.categoryLabel)}</span>
                        <span class="project-open-cue" aria-hidden="true">↗</span>
                    </div>
                    <h3 class="project-title">${escapeHtml(p.title)}</h3>
                    <p class="project-desc">${escapeHtml(p.summary)}</p>
                    <div class="chip-row">
                        ${p.tech.slice(0, 5).map(renderTechChip).join('')}
                    </div>
                </article>`
            )
            .join('');

        $$('.project-card', projectsGrid).forEach((card) => {
            const open = () => openProjectModal(card.getAttribute('data-project-id'), card);
            card.addEventListener('click', open);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    open();
                }
            });
        });
    }

    function renderGallerySlide(index) {
        const total = activeScreenshots.length;
        if (!total || !galleryImage) return;
        activeSlideIdx = ((index % total) + total) % total;
        const item = activeScreenshots[activeSlideIdx];

        galleryImage.src = item.src;
        galleryImage.alt = item.alt || 'Project screenshot';
        if (galleryCounter) galleryCounter.textContent = `${activeSlideIdx + 1} / ${total}`;
        if (galleryCaption) galleryCaption.textContent = item.caption || '';

        const multi = total > 1;
        if (galleryPrev) galleryPrev.hidden = !multi;
        if (galleryNext) galleryNext.hidden = !multi;
        if (galleryThumbs) {
            galleryThumbs.hidden = !multi;
            $$('.gallery-thumb', galleryThumbs).forEach((btn, i) => {
                btn.classList.toggle('active', i === activeSlideIdx);
                btn.setAttribute('aria-current', i === activeSlideIdx ? 'true' : 'false');
            });
        }
    }

    function setupGallery(screenshots) {
        activeScreenshots = Array.isArray(screenshots) ? screenshots.filter((s) => s && s.src) : [];
        if (!modalGallery) return;

        if (!activeScreenshots.length) {
            modalGallery.hidden = true;
            return;
        }

        modalGallery.hidden = false;
        if (galleryThumbs) {
            galleryThumbs.innerHTML = activeScreenshots
                .map(
                    (s, i) => `
                    <button type="button" class="gallery-thumb ${i === 0 ? 'active' : ''}"
                        data-slide-idx="${i}" aria-label="View screenshot ${i + 1}">
                        <img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.alt || `Thumbnail ${i + 1}`)}">
                    </button>`
                )
                .join('');
            $$('.gallery-thumb', galleryThumbs).forEach((btn) => {
                btn.addEventListener('click', () => {
                    renderGallerySlide(parseInt(btn.getAttribute('data-slide-idx'), 10));
                });
            });
        }
        renderGallerySlide(0);
    }

    galleryPrev?.addEventListener('click', () => renderGallerySlide(activeSlideIdx - 1));
    galleryNext?.addEventListener('click', () => renderGallerySlide(activeSlideIdx + 1));

    // Touch swipe support on gallery stage
    let touchStartX = null;
    galleryStage?.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length === 1) {
            touchStartX = e.touches[0].clientX;
        }
    }, { passive: true });
    galleryStage?.addEventListener('touchend', (e) => {
        if (touchStartX === null || activeScreenshots.length < 2) return;
        const endX = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX : touchStartX;
        const delta = endX - touchStartX;
        touchStartX = null;
        if (Math.abs(delta) > 40) {
            renderGallerySlide(delta < 0 ? activeSlideIdx + 1 : activeSlideIdx - 1);
        }
    }, { passive: true });

    function openProjectModal(id, triggerEl) {
        const project = PROJECTS.find((p) => p.id === id);
        if (!project || !modal) return;
        lastFocusedCard = triggerEl || null;

        $('#modalCategory').textContent = project.categoryLabel;
        $('#modalTitle').textContent = project.title;
        $('#modalSummary').textContent = project.summary;
        $('#modalHighlights').innerHTML = project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('');
        $('#modalStack').innerHTML = project.tech.map(renderTechChip).join('');

        setupGallery(project.screenshots);

        const actions = [];
        if (project.demoUrl) {
            actions.push(`<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live Demo ↗</a>`);
        }
        actions.push(`<a href="${escapeHtml(project.codeUrl)}" target="_blank" rel="noopener noreferrer" class="btn ${project.demoUrl ? 'btn-secondary' : 'btn-primary'} btn-sm">GitHub / Source Code ↗</a>`);
        $('#modalActions').innerHTML = actions.join('');

        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        modalClose?.focus();
    }

    function closeProjectModal() {
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.body.style.overflow = '';
        lastFocusedCard?.focus();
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

    /* Keyboard navigation: Escape + ArrowLeft/ArrowRight in modal gallery */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (modal && !modal.hidden) closeProjectModal();
            else if (mobileDrawer && mobileDrawer.classList.contains('open')) setDrawerOpen(false);
        } else if (modal && !modal.hidden && activeScreenshots.length > 1) {
            if (e.key === 'ArrowLeft') renderGallerySlide(activeSlideIdx - 1);
            else if (e.key === 'ArrowRight') renderGallerySlide(activeSlideIdx + 1);
        }
    });

    /* Copy Email (with fallback) */
    async function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch { /* fallback */ }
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
                    btn.textContent = 'Copied';
                    window.setTimeout(() => { btn.textContent = prev; }, 1800);
                }
            } else {
                showToast('Email: ' + value);
            }
        });
    });

    /* Hero Typing Role Subtitle (reduced-motion safe) */
    const typingEl = $('#typingText');
    const heroRoles = [
        'Full-Stack Developer',
        'Aspiring Cloud Engineer',
        'Computer Science Student',
        'Technical Lead'
    ];
    if (typingEl && !prefersReducedMotion) {
        let wordIdx = 0;
        let charIdx = heroRoles[0].length;
        let deleting = true;
        const tick = () => {
            const current = heroRoles[wordIdx];
            charIdx += deleting ? -1 : 1;
            typingEl.textContent = current.slice(0, charIdx);
            let delay = deleting ? 42 : 76;
            if (!deleting && charIdx === current.length) {
                deleting = true;
                delay = 1900;
            } else if (deleting && charIdx === 0) {
                deleting = false;
                wordIdx = (wordIdx + 1) % heroRoles.length;
                delay = 360;
            }
            window.setTimeout(tick, delay);
        };
        window.setTimeout(tick, 1800);
    }

    /* Gentle Scroll Reveal */
    const reveals = $$('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        reveals.forEach((el) => el.classList.add('visible'));
    } else {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08 }
        );
        reveals.forEach((el) => observer.observe(el));
    }

    /* Subtle Dotted Constellation Background Canvas */
    const canvas = $('#ambientCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let nodes = [];
        let rafId = null;
        let width = 0;
        let height = 0;
        const pointer = { x: -9999, y: -9999, active: false };

        function resizeCanvas() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = width + 'px';
            canvas.style.height = height + 'px';
            if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function initNodes() {
            nodes = [];
            const density = Math.floor((width * height) / 22000);
            const count = Math.min(Math.max(30, density), 64);
            for (let i = 0; i < count; i++) {
                nodes.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    r: Math.random() * 1.1 + 1.4,
                    vx: (Math.random() - 0.5) * 0.28,
                    vy: (Math.random() - 0.5) * 0.28
                });
            }
        }

        function drawFrame() {
            if (!ctx) return;
            ctx.clearRect(0, 0, width, height);

            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            const rgb = isLight ? '5, 150, 105' : '16, 185, 129';
            const maxDist = width < 640 ? 110 : 145;
            const pointerDist = 160;

            for (let i = 0; i < nodes.length; i++) {
                const p = nodes[i];
                if (!prefersReducedMotion) {
                    p.x += p.vx;
                    p.y += p.vy;
                    if (p.x < -8) p.x = width + 8;
                    else if (p.x > width + 8) p.x = -8;
                    if (p.y < -8) p.y = height + 8;
                    else if (p.y > height + 8) p.y = -8;
                }

                for (let j = i + 1; j < nodes.length; j++) {
                    const q = nodes[j];
                    const dist = Math.hypot(p.x - q.x, p.y - q.y);
                    if (dist < maxDist) {
                        const alpha = (1 - dist / maxDist) * (isLight ? 0.14 : 0.2);
                        ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
                        ctx.lineWidth = 0.85;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.stroke();
                    }
                }

                if (pointer.active) {
                    const pd = Math.hypot(p.x - pointer.x, p.y - pointer.y);
                    if (pd < pointerDist) {
                        const alpha = (1 - pd / pointerDist) * (isLight ? 0.24 : 0.34);
                        ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(pointer.x, pointer.y);
                        ctx.stroke();
                    }
                }

                const haloR = p.r * 4.2;
                const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloR);
                grad.addColorStop(0, `rgba(${rgb}, ${isLight ? 0.22 : 0.34})`);
                grad.addColorStop(1, `rgba(${rgb}, 0)`);
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = `rgba(${rgb}, ${isLight ? 0.58 : 0.72})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            }

            if (!prefersReducedMotion) {
                rafId = requestAnimationFrame(drawFrame);
            }
        }

        resizeCanvas();
        initNodes();
        drawFrame();

        window.addEventListener('pointermove', (e) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            pointer.active = true;
        }, { passive: true });
        window.addEventListener('pointerleave', () => { pointer.active = false; });

        let resizeTimer = null;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                resizeCanvas();
                initNodes();
                if (prefersReducedMotion) drawFrame();
            }, 150);
        });

        document.addEventListener('visibilitychange', () => {
            if (prefersReducedMotion) return;
            if (document.hidden && rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            } else if (!document.hidden && !rafId) {
                rafId = requestAnimationFrame(drawFrame);
            }
        });
    }
})();
