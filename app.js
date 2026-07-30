// ============================
// App: Main Application Logic
// ============================
(function () {
    'use strict';

    // ============================
    // Data
    // ============================
    const PROJECTS = {
        portfolio: {
            title: 'Portfolio Website',
            description: 'Минималистичный сайт-портфолио в чёрно-фиолетовом стиле с плавными анимациями и адаптивным дизайном.',
            fullDescription: 'Персональный сайт-портфолио, созданный с фокусом на минимализм и производительность. Использует CSS-переменные для поддержки тёмной и светлой тем, кастомный курсор и плавные анимации при скролле.',
            tags: ['HTML', 'CSS', 'JavaScript'],
            links: [
                { label: 'GitHub', url: 'https://github.com' }
            ]
        },
        minecraft: {
            title: 'Minecraft Donate System',
            description: 'Система доната для Minecraft сервера с интеграцией платежей и управлением через админ-панель.',
            fullDescription: 'Полнофункциональная система доната с поддержкой множества платёжных методов, автоматической выдачей товаров и удобной админ-панелью для управления сервером.',
            tags: ['Nuxt', 'Vue', 'Node.js'],
            links: [
                { label: 'GitHub', url: 'https://github.com' }
            ]
        },
        discord: {
            title: 'Discord Bot',
            description: 'Многофункциональный Discord бот с модерацией, мини-играми и интеграцией с внешними API.',
            fullDescription: 'Масштабируемый Discord бот с модульной архитектурой, включающий систему модерации, мини-игры, музыкальный плеер и интеграцию с различными внешними сервисами.',
            tags: ['Python', 'Discord.py', 'SQLite'],
            links: [
                { label: 'GitHub', url: 'https://github.com' }
            ]
        },
        ai: {
            title: 'AI Chat',
            description: 'Интерактивный AI-чат с поддержкой стриминга ответов и выбором между несколькими моделями через OpenRouter.',
            fullDescription: 'Современный AI-чат с поддержкой SSE для стриминга ответов в реальном времени, выбором между различными языковыми моделями через OpenRouter API и удобным интерфейсом.',
            tags: ['Node.js', 'OpenRouter', 'SSE'],
            links: [
                { label: 'GitHub', url: 'https://github.com' }
            ]
        }
    };

    const SKILLS = {
        'Figma': [
            { name: 'Проектирование интерфейсов', level: 'Продвинутый' },
            { name: 'Дизайн-системы', level: 'Продвинутый' },
            { name: 'Прототипирование', level: 'Средний' },
            { name: 'Адаптивный дизайн', level: 'Продвинутый' }
        ],
        'Blender': [
            { name: '3D-моделирование', level: 'Средний' },
            { name: 'Рендеринг', level: 'Средний' },
            { name: 'Текстурирование', level: 'Начальный' },
            { name: 'Анимация 3D', level: 'Начальный' }
        ],
        'Blockbench': [
            { name: 'Моделирование Minecraft', level: 'Продвинутый' },
            { name: 'Текстурмаппинг', level: 'Средний' },
            { name: 'Анимация моделей', level: 'Средний' },
            { name: 'Экспорт в JSON', level: 'Продвинутый' }
        ],
        'Photoshop': [
            { name: 'Ретушь изображений', level: 'Продвинутый' },
            { name: 'Коллажи и композиции', level: 'Средний' },
            { name: 'Работа со слоями', level: 'Продвинутый' },
            { name: 'Цветокоррекция', level: 'Средний' }
        ],
        'Mine-imator': [
            { name: 'Анимация персонажей', level: 'Продвинутый' },
            { name: 'Рендер сцен', level: 'Средний' },
            { name: 'Работа с моделями', level: 'Продвинутый' },
            { name: 'Эффекты и освещение', level: 'Средний' }
        ],
        'Aseprite': [
            { name: 'Пиксель-арт', level: 'Продвинутый' },
            { name: 'Создание спрайтов', level: 'Средний' },
            { name: 'Анимация кадров', level: 'Средний' },
            { name: 'Дизайн персонажей', level: 'Продвинутый' }
        ],
        'Adobe Premiere': [
            { name: 'Монтаж видео', level: 'Продвинутый' },
            { name: 'Цветокоррекция', level: 'Средний' },
            { name: 'Звуковой дизайн', level: 'Начальный' },
            { name: 'Эффекты и переходы', level: 'Средний' }
        ]
    };

    // ============================
    // Scroll Effects
    // ============================
    function initScrollEffects() {
        const nav = document.getElementById('mainNav');
        const backToTop = document.getElementById('backToTop');
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;

            if (nav) {
                if (scrollY > 50) {
                    nav.classList.add('scrolled');
                } else {
                    nav.classList.remove('scrolled');
                }
            }

            if (backToTop) {
                if (scrollY > 500) {
                    backToTop.classList.add('visible');
                } else {
                    backToTop.classList.remove('visible');
                }
            }

            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                if (scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === current) {
                    link.classList.add('active');
                }
            });
        });

        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    // ============================
    // Fade-in on Scroll
    // ============================
    function initFadeIn() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });
    }

    // ============================
    // Burger Menu
    // ============================
    function initBurger() {
        const burger = document.getElementById('burger');
        const mobileMenu = document.getElementById('mobileMenu');
        if (!burger || !mobileMenu) return;

        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ============================
    // Project Modals
    // ============================
    function initProjectModals() {
        const modal = document.getElementById('projectModal');
        const modalBody = document.getElementById('modalBody');
        const modalClose = document.getElementById('modalClose');
        if (!modal || !modalBody || !modalClose) return;

        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('click', () => {
                const projectKey = card.getAttribute('data-project');
                const project = PROJECTS[projectKey];
                if (!project) return;

                modalBody.innerHTML = `
                    <h2>${project.title}</h2>
                    <p>${project.fullDescription}</p>
                    <div class="modal-tags">
                        ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <div class="modal-links">
                        ${project.links.map(link => `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label}</a>`).join('')}
                    </div>
                `;

                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        function closeModal() {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }

        modalClose.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });
    }

    // ============================
    // Konami Code Easter Egg
    // ============================
    function initKonamiCode() {
        const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
        let konamiIndex = 0;

        document.addEventListener('keydown', (e) => {
            if (e.keyCode === konamiSequence[konamiIndex]) {
                konamiIndex++;
                if (konamiIndex === konamiSequence.length) {
                    triggerEasterEgg();
                    konamiIndex = 0;
                }
            } else {
                konamiIndex = 0;
            }
        });
    }

    function triggerEasterEgg() {
        const egg = document.getElementById('easterEgg');
        if (!egg) return;

        egg.classList.add('active');

        setTimeout(() => {
            egg.classList.remove('active');
        }, 3000);
    }

    // ============================
    // Smooth Scroll for Nav Links
    // ============================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ============================
    // Initialize Everything
    // ============================
    document.addEventListener('DOMContentLoaded', () => {
        initScrollEffects();
        initFadeIn();
        initBurger();
        initProjectModals();
        initKonamiCode();
        initSmoothScroll();
    });
})();
