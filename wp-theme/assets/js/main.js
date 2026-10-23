/**
 * Script principal para Colegio London WordPress Theme
 */
document.addEventListener('DOMContentLoaded', () => {
    const htmlEl = document.documentElement;
    const bodyEl = document.getElementById('lc-body') || document.body;

    /* ------------------------------------------------------------------ */
    /* 1. Modo Oscuro / Claro                                             */
    /* ------------------------------------------------------------------ */
    const themeToggle = document.getElementById('theme-toggle');
    const moonIcon = document.getElementById('theme-icon-moon');
    const sunIcon = document.getElementById('theme-icon-sun');

    let isDark = localStorage.getItem('lc_dark_mode') === 'true';

    function applyTheme(dark) {
        htmlEl.classList.toggle('dark', dark);
        if (moonIcon && sunIcon) {
            moonIcon.classList.toggle('hidden', dark);
            sunIcon.classList.toggle('hidden', !dark);
        }
        localStorage.setItem('lc_dark_mode', dark ? 'true' : 'false');
    }

    applyTheme(isDark);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            isDark = !isDark;
            applyTheme(isDark);
        });
    }

    /* ------------------------------------------------------------------ */
    /* 2. Opciones de Accesibilidad (Zoom y Alto Contraste)               */
    /* ------------------------------------------------------------------ */
    const a11yToggle = document.getElementById('a11y-toggle');
    const a11yMenu = document.getElementById('a11y-menu');
    const zoomInBtn = document.getElementById('a11y-zoom-in');
    const zoomOutBtn = document.getElementById('a11y-zoom-out');
    const contrastBtn = document.getElementById('a11y-contrast');
    const contrastLabel = document.getElementById('a11y-contrast-label');

    let fontSize = 100;
    let highContrast = false;

    if (a11yToggle && a11yMenu) {
        a11yToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            a11yMenu.classList.toggle('hidden');
        });

        document.addEventListener('click', (e) => {
            if (!a11yMenu.contains(e.target) && e.target !== a11yToggle) {
                a11yMenu.classList.add('hidden');
            }
        });
    }

    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', () => {
            fontSize = Math.min(150, fontSize + 10);
            htmlEl.style.fontSize = fontSize + '%';
        });
    }

    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', () => {
            fontSize = Math.max(80, fontSize - 10);
            htmlEl.style.fontSize = fontSize + '%';
        });
    }

    if (contrastBtn) {
        contrastBtn.addEventListener('click', () => {
            highContrast = !highContrast;
            bodyEl.classList.toggle('grayscale', highContrast);
            bodyEl.classList.toggle('contrast-125', highContrast);
            if (contrastLabel) {
                contrastLabel.textContent = highContrast ? 'Contraste: ON' : 'Alto contraste';
            }
        });
    }

    /* ------------------------------------------------------------------ */
    /* 3. Menú Móvil                                                      */
    /* ------------------------------------------------------------------ */
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileOpenIcon = document.getElementById('mobile-icon-open');
    const mobileCloseIcon = document.getElementById('mobile-icon-close');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    let mobileOpen = false;

    function setMobileMenu(open) {
        mobileOpen = open;
        if (!mobileMenu) return;
        if (open) {
            mobileMenu.classList.remove('max-h-0', 'opacity-0');
            mobileMenu.classList.add('max-h-[500px]', 'opacity-100');
        } else {
            mobileMenu.classList.add('max-h-0', 'opacity-0');
            mobileMenu.classList.remove('max-h-[500px]', 'opacity-100');
        }
        if (mobileOpenIcon && mobileCloseIcon) {
            mobileOpenIcon.classList.toggle('hidden', open);
            mobileCloseIcon.classList.toggle('hidden', !open);
        }
    }

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => setMobileMenu(!mobileOpen));
    }

    mobileLinks.forEach((link) => {
        link.addEventListener('click', () => setMobileMenu(false));
    });

    /* ------------------------------------------------------------------ */
    /* 4. Carrusel Hero                                                   */
    /* ------------------------------------------------------------------ */
    const slides = document.querySelectorAll('[data-hero-slide]');
    const dots = document.querySelectorAll('[data-hero-dot]');
    const heroTitle = document.getElementById('hero-title');
    const heroSubtitle = document.getElementById('hero-subtitle');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');

    if (slides.length > 0) {
        let currentSlide = 0;
        let slideInterval;

        function goToSlide(index) {
            currentSlide = (index + slides.length) % slides.length;

            slides.forEach((el, i) => {
                const img = el.querySelector('img');
                if (i === currentSlide) {
                    el.classList.remove('opacity-0', 'pointer-events-none');
                    el.classList.add('opacity-100');
                    if (img) {
                        img.style.animation = 'none';
                        void img.offsetWidth; // trigger reflow
                        img.style.animation = 'kenburns 8s ease-out forwards';
                    }
                    if (heroTitle && el.dataset.title) {
                        heroTitle.textContent = el.dataset.title;
                        const heroCopy = heroTitle.closest('.hero-copy');
                        if (heroCopy) {
                            const compact = el.dataset.title.replace(/\s+/g, ' ').trim();
                            heroCopy.dataset.long = compact.length > 40 ? '1' : '0';
                        }
                    }
                    if (heroSubtitle && el.dataset.subtitle) {
                        heroSubtitle.textContent = el.dataset.subtitle;
                    }
                } else {
                    el.classList.add('opacity-0', 'pointer-events-none');
                    el.classList.remove('opacity-100');
                    if (img) {
                        img.style.animation = 'none';
                    }
                }
            });

            dots.forEach((dot, i) => {
                if (i === currentSlide) {
                    dot.className = 'h-2 rounded-full transition-all duration-500 w-7 sm:w-8 bg-gradient-to-r from-amber-400 to-[#C41E24] cursor-pointer';
                } else {
                    dot.className = 'h-2 rounded-full transition-all duration-500 w-2 bg-white/40 hover:bg-white/70 cursor-pointer';
                }
            });
        }

        function startTimer() {
            clearInterval(slideInterval);
            slideInterval = setInterval(() => {
                goToSlide(currentSlide + 1);
            }, 5000);
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                goToSlide(currentSlide - 1);
                startTimer();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                goToSlide(currentSlide + 1);
                startTimer();
            });
        }

        dots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                goToSlide(idx);
                startTimer();
            });
        });

        startTimer();
    }

    /* ------------------------------------------------------------------ */
    /* 5. Animación Scroll Reveal                                         */
    /* ------------------------------------------------------------------ */
    const revealGroups = document.querySelectorAll('.reveal-group');
    if ('IntersectionObserver' in window && revealGroups.length > 0) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );
        revealGroups.forEach((el) => observer.observe(el));
    } else {
        revealGroups.forEach((el) => el.classList.add('revealed'));
    }

    /* ------------------------------------------------------------------ */
    /* 6. Botón Volver Arriba (ScrollToTop)                               */
    /* ------------------------------------------------------------------ */
    const scrollTopBtn = document.getElementById('scroll-to-top');
    if (scrollTopBtn) {
        window.addEventListener(
            'scroll',
            () => {
                if (window.scrollY > 400) {
                    scrollTopBtn.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
                    scrollTopBtn.classList.add('opacity-100', 'translate-y-0');
                } else {
                    scrollTopBtn.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
                    scrollTopBtn.classList.remove('opacity-100', 'translate-y-0');
                }
            },
            { passive: true }
        );

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ------------------------------------------------------------------ */
    /* 7. Formulario de Contacto                                          */
    /* ------------------------------------------------------------------ */
    const contactForm = document.getElementById('lc-contact-form');
    const contactSuccess = document.getElementById('lc-contact-success');

    if (contactForm && contactSuccess) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(contactForm);
            formData.append('action', 'london_college_contact');
            if (window.londonCollegeData && window.londonCollegeData.nonce) {
                formData.append('nonce', window.londonCollegeData.nonce);
            }

            // Enviar por AJAX a WordPress si está disponible
            if (window.londonCollegeData && window.londonCollegeData.ajaxUrl) {
                fetch(window.londonCollegeData.ajaxUrl, {
                    method: 'POST',
                    body: formData,
                }).catch(() => {});
            }

            // Mostrar confirmación al usuario igual que en la versión React
            contactForm.classList.add('hidden');
            contactSuccess.classList.remove('hidden');
            contactSuccess.classList.add('flex');
            contactForm.reset();

            setTimeout(() => {
                contactSuccess.classList.add('hidden');
                contactSuccess.classList.remove('flex');
                contactForm.classList.remove('hidden');
            }, 4000);
        });
    }
});
