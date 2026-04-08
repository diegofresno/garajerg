/* ═══════════════════════════════════════════
   GARAJE RG — Premium Interactions
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ── Header scroll effect ──
    const header = document.getElementById('siteHeader');
    let lastScroll = 0;

    const handleScroll = () => {
        const scrollY = window.scrollY;

        if (scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = scrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();


    // ── Mega menu image preview ──
    document.querySelectorAll('.mega-item[data-img]').forEach(item => {
        item.addEventListener('mouseenter', () => {
            const megaMenu = item.closest('.mega-menu');
            const previewImg = megaMenu.querySelector('.mega-preview-img');
            if (previewImg) {
                previewImg.style.opacity = '0';
                setTimeout(() => {
                    previewImg.src = item.getAttribute('data-img');
                    previewImg.style.opacity = '1';
                }, 150);
            }
        });
    });


    // ── Mobile menu ──
    const mobileToggle = document.getElementById('mobileToggle');
    const mainNav = document.getElementById('mainNav');

    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            mainNav.classList.toggle('open');
            document.body.style.overflow = mainNav.classList.contains('open') ? 'hidden' : '';
        });

        // Mobile submenu toggle (both .has-submenu and .has-mega)
        const subMenuItems = mainNav.querySelectorAll('.has-submenu, .has-mega');
        subMenuItems.forEach(item => {
            const link = item.querySelector('.nav-link');
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    // Close other open menus
                    subMenuItems.forEach(other => {
                        if (other !== item) other.classList.remove('open');
                    });
                    item.classList.toggle('open');
                }
            });
        });
    }


    // ── Counter animation ──
    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const duration = 2000;
        const start = performance.now();

        const step = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            el.textContent = Math.round(eased * target);

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    };


    // ── Scroll reveal (Intersection Observer) ──
    const revealElements = document.querySelectorAll(
        '.section-header, .featured-card, .about-grid, .service-card, ' +
        '.location-card, .review-card, .contact-grid, .hero-stats, .about-value'
    );

    const counterElements = document.querySelectorAll('[data-target]');
    const countedSet = new WeakSet();

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal', 'visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach((el, i) => {
        el.classList.add('reveal');
        // Stagger siblings
        const siblings = el.parentElement.children;
        const index = Array.from(siblings).indexOf(el);
        if (el.matches('.service-card, .location-card, .review-card, .about-value')) {
            el.style.transitionDelay = `${index * 0.08}s`;
        }
        revealObserver.observe(el);
    });

    // Counter observer
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countedSet.has(entry.target)) {
                countedSet.add(entry.target);
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counterElements.forEach(el => counterObserver.observe(el));


    // ── Smooth scroll for anchor links ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = header.offsetHeight + 20;
                const position = target.getBoundingClientRect().top + window.scrollY - offset;

                window.scrollTo({ top: position, behavior: 'smooth' });

                // Close mobile menu
                if (mainNav.classList.contains('open')) {
                    mobileToggle.classList.remove('active');
                    mainNav.classList.remove('open');
                    document.body.style.overflow = '';
                }
            }
        });
    });


    // ── Hero Slider ──
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-slider-dot');
    const progressBar = document.querySelector('.hero-slider-progress-bar');

    if (slides.length > 1) {
        let currentSlide = 0;
        const slideInterval = 5000; // 5 seconds per slide
        let progressStart = null;
        let animationId = null;
        let isPaused = false;

        const goToSlide = (index) => {
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');

            currentSlide = index;

            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');

            // Reset progress
            progressStart = performance.now();
        };

        const nextSlide = () => {
            goToSlide((currentSlide + 1) % slides.length);
        };

        // Progress bar animation
        const updateProgress = (now) => {
            if (!isPaused && progressStart) {
                const elapsed = now - progressStart;
                const progress = Math.min((elapsed / slideInterval) * 100, 100);
                progressBar.style.width = `${progress}%`;

                if (elapsed >= slideInterval) {
                    nextSlide();
                }
            }
            animationId = requestAnimationFrame(updateProgress);
        };

        progressStart = performance.now();
        animationId = requestAnimationFrame(updateProgress);

        // Dot clicks
        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                if (i !== currentSlide) {
                    goToSlide(i);
                }
            });
        });

        // Pause only on dot hover
        const sliderNav = document.querySelector('.hero-slider-nav');
        if (sliderNav) {
            sliderNav.addEventListener('mouseenter', () => { isPaused = true; });
            sliderNav.addEventListener('mouseleave', () => {
                isPaused = false;
                progressStart = performance.now() - (parseFloat(progressBar.style.width) / 100 * slideInterval);
            });
        }
    }

});
