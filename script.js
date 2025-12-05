// ===================================
// ENHANCED DARK PORTFOLIO - JAVASCRIPT
// ===================================

document.addEventListener('DOMContentLoaded', function() {

    // ===================================
    // Mobile Menu Toggle
    // ===================================
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');

            const icon = menuToggle.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            } else {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            }
        });

        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }

    // ===================================
    // Smooth Scrolling
    // ===================================
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ===================================
    // Navbar Scroll Effect
    // ===================================
    const navbar = document.querySelector('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        // Add/remove backdrop blur based on scroll
        if (currentScroll > 50) {
            navbar.style.background = 'rgba(17, 24, 39, 0.95)';
        } else {
            navbar.style.background = 'rgba(17, 24, 39, 0.8)';
        }

        lastScroll = currentScroll;
    });

    // ===================================
    // Intersection Observer for Animations
    // ===================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeInObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';

                // Trigger skill bar animations
                if (entry.target.classList.contains('skill-card')) {
                    const skillBars = entry.target.querySelectorAll('.skill-progress');
                    skillBars.forEach((bar, index) => {
                        setTimeout(() => {
                            const width = bar.style.width;
                            bar.style.width = '0';
                            setTimeout(() => {
                                bar.style.width = width;
                            }, 100);
                        }, index * 100);
                    });
                }

                // Add entrance animation to timeline items
                if (entry.target.classList.contains('timeline-content')) {
                    entry.target.style.animation = 'fadeInLeft 0.6s ease-out forwards';
                }

                fadeInObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    const sections = document.querySelectorAll('.section');
    const cards = document.querySelectorAll('.glass-card');
    const timelineItems = document.querySelectorAll('.timeline-content');

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        fadeInObserver.observe(section);
    });

    cards.forEach(card => {
        fadeInObserver.observe(card);
    });

    timelineItems.forEach(item => {
        fadeInObserver.observe(item);
    });

    // ===================================
    // Scroll to Top Button
    // ===================================
    const scrollTopBtn = document.getElementById('scrollTop');

    if (scrollTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ===================================
    // Parallax Effect for Hero
    // ===================================
    const hero = document.querySelector('.hero-content');

    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.3}px)`;
            hero.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    });

    // ===================================
    // Cursor Particle Effect
    // ===================================
    let particles = [];
    const particleCount = 0; // Set to 0 by default, can be increased for effect

    document.addEventListener('mousemove', function(e) {
        if (particles.length >= particleCount) return;

        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = e.clientX + 'px';
        particle.style.top = e.clientY + 'px';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = 'rgba(59, 130, 246, 0.6)';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.transition = 'all 0.5s ease-out';

        document.body.appendChild(particle);
        particles.push(particle);

        setTimeout(() => {
            particle.style.transform = 'translateY(-50px) scale(0)';
            particle.style.opacity = '0';
        }, 10);

        setTimeout(() => {
            document.body.removeChild(particle);
            particles = particles.filter(p => p !== particle);
        }, 500);
    });

    // ===================================
    // Active Navigation Link
    // ===================================
    const navLinksArray = Array.from(document.querySelectorAll('.nav-links a'));
    const sectionsArray = Array.from(document.querySelectorAll('section[id]'));

    window.addEventListener('scroll', function() {
        let current = '';

        sectionsArray.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinksArray.forEach(link => {
            link.style.color = '#d1d5db';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = '#60a5fa';
            }
        });
    });

    // ===================================
    // Tech Tags Hover Animation
    // ===================================
    const techTags = document.querySelectorAll('.tech-tag');

    techTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });

        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // ===================================
    // Add Ripple Effect to Buttons
    // ===================================
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.5)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s ease-out';
            ripple.style.pointerEvents = 'none';

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple animation to CSS dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // ===================================
    // Typing Effect for Hero Title (Optional)
    // ===================================
    function createTypingEffect(element, text, speed = 100) {
        let i = 0;
        element.textContent = '';

        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }

        type();
    }

    // Uncomment to enable typing effect
    // const heroTitle = document.querySelector('.hero-title span');
    // if (heroTitle) {
    //     const originalText = 'MALEK WAHABI';
    //     setTimeout(() => createTypingEffect(heroTitle, originalText, 80), 500);
    // }

    // ===================================
    // Count Up Animation for Stats
    // ===================================
    function countUp(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);

        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }

    // ===================================
    // Tilt Effect on Cards
    // ===================================
    const skillCards = document.querySelectorAll('.skill-card, .glass-card');

    skillCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    // ===================================
    // Subtle Background Animation (Disabled for clean look)
    // ===================================
    // Keeping the code but disabled for a cleaner, static background
    // const background = document.querySelector('.fixed.inset-0');
    // Uncomment below to enable subtle background animation
    // setInterval(() => {
    //     // Subtle animation code here
    // }, 50);

    // ===================================
    // Skill Bar Animation on Scroll
    // ===================================
    const skillBarsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.skill-progress');
                progressBars.forEach((bar, index) => {
                    setTimeout(() => {
                        bar.style.transition = 'width 1.5s ease-out';
                    }, index * 100);
                });
                skillBarsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.skill-card').forEach(card => {
        skillBarsObserver.observe(card);
    });

    // ===================================
    // Console Easter Egg
    // ===================================
    console.log('%c👋 Hello there!', 'font-size: 24px; color: #3b82f6; font-weight: bold;');
    console.log('%c💼 Malek Wahabi - Senior Software Engineer', 'font-size: 16px; color: #8b5cf6; font-weight: bold;');
    console.log('%c📧 wahabi.contact.tech@gmail.com', 'font-size: 14px; color: #06b6d4;');
    console.log('%c🚀 Thanks for visiting my portfolio!', 'font-size: 14px; color: #10b981;');
    console.log('%c💡 Looking to hire? Let\'s connect!', 'font-size: 14px; color: #f59e0b;');

    // ===================================
    // Performance: Reduce animations on low-end devices
    // ===================================
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (mediaQuery.matches) {
        document.querySelectorAll('*').forEach(element => {
            element.style.animation = 'none';
            element.style.transition = 'none';
        });
    }

    // ===================================
    // Loading Complete
    // ===================================
    window.addEventListener('load', function() {
        document.body.style.opacity = '1';

        // Trigger initial animations
        setTimeout(() => {
            const heroContent = document.querySelector('.hero-content');
            if (heroContent) {
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateY(0)';
            }
        }, 100);
    });
});
