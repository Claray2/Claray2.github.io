// ============================
// Shared: Custom Cursor
// ============================
(function initCursor() {
    const cursor = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursorDot');
    if (!cursor || !cursorDot) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effects for interactive elements
    const hoverSelectors = 'a, button, .project-card, .skill-card, .stat, select, .suggestion-chip, .repos-card, .blog-card, .skill-pill';
    document.querySelectorAll(hoverSelectors).forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    document.addEventListener('mouseleave', () => {
        cursor.classList.add('hidden');
        cursorDot.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
        cursor.classList.remove('hidden');
        cursorDot.style.opacity = '1';
    });
})();

// ============================
// Shared: Theme Toggle
// ============================
(function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    if (!themeToggle) return;

    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    });
})();

// ============================
// Shared: i18n / Language Toggle
// ============================
(function initLang() {
    const translations = {
        ru: {
            // Navigation
            'nav.about': 'О нас',
            'nav.programs': 'Программы',
            'nav.works': 'Наши работы',
            'nav.contact': 'Связь',
            // Hero
            'hero.tagline': 'Монтаж & Дизайн',
            // Marquee
            'marquee.editing': 'МОНТАЖ',
            'marquee.preview': 'ПРЕВЬЮ',
            'marquee.design': 'ДИЗАЙН',
            'marquee.skins': 'СКИНЫ',
            'marquee.totems': 'ТОТЕМЫ',
            'marquee.branding': 'ОФОРМЛЕНИЕ',
            // About
            'about.title': 'О нас',
            'about.intro': 'Привет! Мы — Claray',
            'about.description': 'Мы — небольшая команда из двух человек, объединённых общей целью: создавать качественный, современный и запоминающийся визуальный контент.',
            'about.vebray': '<strong>🎨 Vebray</strong> – монтажёр, дизайнер. Отвечает за монтаж видео и создание динамичного контента. Он участвует в разработке различных дизайнерских решений, дополняя работы команды свежими идеями. А ещё – просто добрый человек, который всегда готов помочь и поддержать любую идею.',
            'about.clair': '<strong>🖌️ Клэр</strong> – дизайнер, <strong>ЖЕНЩИНА</strong>. Занимается оформлением Discord-серверов, созданием обложек, баннеров, превью, скинов, тотемов различных форматов и другой визуальной айдентикой. Каждая работа создаётся с вниманием к деталям и индивидуальным подходом.',
            'about.values': 'Мы ценим качество, креативность и комфортное общение с каждым клиентом. Если вам нужен уникальный дизайн, стильное оформление или профессиональный монтаж – Claray всегда готова воплотить ваши идеи в жизнь.',
            'about.team': 'Человека в команде',
            'about.projects': 'Проектов',
            'about.works': 'Работ',
            'about.creativity': 'Креативности',
            // Skills
            'skills.title': 'Программы',
            'skills.subtitle': 'Какие программы мы используем:',
            // Team / Projects
            'projects.title': 'Наши работы',
            'projects.subtitle': 'Портфолио',
            'team.vebray_services': 'Монтаж • Превью<br>Арты • Дизайн',
            'team.clair_services': 'Дизайн • Оформление<br>Превью • Скины • Тотемы',
            // Contact
            'contact.title': 'Связь',
            'contact.heading': 'Давайте работать вместе',
            'contact.description': 'Мы открыты для сотрудничества, новых проектов и интересных идей. Свяжитесь с нами любым удобным способом.',
            // Footer
            'footer.copyright': '© 2026 Claray. Все права защищены.',
            // Easter egg
            'easter.title': '🎮 Konami Code!',
            'easter.text': 'Ты нашёл пасхалку! Респект.',
            // Page
            'page.title': 'Claray',
            'page.description': 'Портфолио Claray — разработчик и дизайнер.',
            'page.lang_label': 'RU',
            'page.lang_toggle_aria': 'Switch language',
        },
        en: {
            // Navigation
            'nav.about': 'About',
            'nav.programs': 'Programs',
            'nav.works': 'Our Works',
            'nav.contact': 'Contact',
            // Hero
            'hero.tagline': 'Editing & Design',
            // Marquee
            'marquee.editing': 'EDITING',
            'marquee.preview': 'PREVIEW',
            'marquee.design': 'DESIGN',
            'marquee.skins': 'SKINS',
            'marquee.totems': 'TOTEMS',
            'marquee.branding': 'BRANDING',
            // About
            'about.title': 'About Us',
            'about.intro': 'Hi! We are Claray',
            'about.description': 'We are a small team of two people united by a common goal: to create high-quality, modern and memorable visual content.',
            'about.vebray': '<strong>🎨 Vebray</strong> – editor, designer. Responsible for video editing and creating dynamic content. He participates in the development of various design solutions, complementing the team\'s work with fresh ideas. And also – just a kind person who is always ready to help and support any idea.',
            'about.clair': '<strong>🖌️ Clair</strong> – designer, <strong>WOMAN</strong>. Handles Discord server design, creates covers, banners, previews, skins, totems of various formats and other visual identity. Each work is created with attention to detail and an individual approach.',
            'about.values': 'We value quality, creativity and comfortable communication with each client. If you need unique design, stylish branding or professional editing – Claray is always ready to bring your ideas to life.',
            'about.team': 'People in team',
            'about.projects': 'Projects',
            'about.works': 'Works',
            'about.creativity': 'Creativity',
            // Skills
            'skills.title': 'Programs',
            'skills.subtitle': 'Programs we use:',
            // Team / Projects
            'projects.title': 'Our Works',
            'projects.subtitle': 'Portfolio',
            'team.vebray_services': 'Editing • Preview<br>Art • Design',
            'team.clair_services': 'Design • Branding<br>Preview • Skins • Totems',
            // Contact
            'contact.title': 'Contact',
            'contact.heading': 'Let\'s work together',
            'contact.description': 'We are open to collaboration, new projects and interesting ideas. Contact us in any convenient way.',
            // Footer
            'footer.copyright': '© 2026 Claray. All rights reserved.',
            // Easter egg
            'easter.title': '🎮 Konami Code!',
            'easter.text': 'You found the easter egg! Respect.',
            // Page
            'page.title': 'Claray',
            'page.description': 'Claray portfolio — developer and designer.',
            'page.lang_label': 'EN',
            'page.lang_toggle_aria': 'Переключить язык',
        }
    };

    function applyLang(lang) {
        const dict = translations[lang];
        if (!dict) return;

        // Update <html> lang attribute
        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('data-lang', lang);

        // Translate all [data-i18n] elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        // Update page title & meta
        if (dict['page.title']) document.title = dict['page.title'];
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && dict['page.description']) metaDesc.setAttribute('content', dict['page.description']);

        // Update lang toggle button text & aria
        const langText = document.getElementById('langText');
        const langToggle = document.getElementById('langToggle');
        if (langText) langText.textContent = dict['page.lang_label'];
        if (langToggle) langToggle.setAttribute('aria-label', dict['page.lang_toggle_aria']);
    }

    const langToggle = document.getElementById('langToggle');
    const langText = document.getElementById('langText');
    if (!langToggle || !langText) return;

    // Load saved language or default to 'ru'
    const savedLang = localStorage.getItem('lang') || 'ru';

    // Apply translations immediately on page load
    applyLang(savedLang);

    langToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-lang') || 'ru';
        const next = current === 'ru' ? 'en' : 'ru';
        localStorage.setItem('lang', next);
        applyLang(next);
    });
})();
