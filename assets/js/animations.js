// ========================================
// ENHANCED ANIMATIONS WITH GSAP
// ========================================

// Initialize GSAP plugins if available
gsap.registerPlugin && gsap.registerPlugin(ScrollTrigger);

// Page transition animations
class PageTransitions {
    constructor() {
        this.init();
    }

    init() {
        this.setupPageTransitions();
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.setupMobileMenu();
    }

    setupPageTransitions() {
        // Smooth page transitions for navigation links
        document.querySelectorAll('a[href$=".html"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');

                // Only apply transition for same-domain links
                if (href && !href.startsWith('http') && !href.startsWith('//')) {
                    e.preventDefault();

                    // Fade out current page
                    gsap.to(document.body, {
                        opacity: 0,
                        duration: 0.3,
                        ease: "power2.out",
                        onComplete: () => {
                            window.location.href = href;
                        }
                    });
                }
            });
        });

        // Fade in on page load
        gsap.from(document.body, {
            opacity: 0,
            duration: 0.5,
            ease: "power2.in"
        });
    }

    setupScrollAnimations() {
        // Hero section modern animations
        this.setupHeroAnimations();

        // Enhanced scroll animations with GSAP for other elements
        gsap.utils.toArray('.fade-in-up, .fade-in-up-delay, .fade-in-up-delay-2, .fade-in-up-delay-3').forEach((element, index) => {
            gsap.from(element, {
                opacity: 0,
                y: 50,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                },
                delay: index * 0.1
            });
        });

        // Stagger animations for grid items
        gsap.utils.toArray('.portfolio-item, .service-card, .value-card').forEach((item, index) => {
            gsap.from(item, {
                opacity: 0,
                y: 30,
                scale: 0.9,
                duration: 0.6,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                delay: (index % 3) * 0.1
            });
        });

        // Luxury contact section animations
        gsap.utils.toArray('.contact-left .contact-item').forEach((item, index) => {
            gsap.from(item, {
                opacity: 0,
                x: -50,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: item,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                },
                delay: index * 0.2
            });
        });

        gsap.utils.toArray('.social-icon-circle').forEach((icon, index) => {
            gsap.from(icon, {
                opacity: 0,
                scale: 0,
                rotation: -180,
                duration: 0.6,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: icon,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                delay: index * 0.1
            });
        });

        gsap.from('.premium-form', {
            opacity: 0,
            x: 50,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.premium-form',
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });

        gsap.utils.toArray('.premium-form .form-group').forEach((group, index) => {
            gsap.from(group, {
                opacity: 0,
                y: 30,
                duration: 0.6,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: group,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                delay: index * 0.1
            });
        });
    }

    setupHeroAnimations() {
        // Cinematic hero section animations - simplified and optimized
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroButton = document.querySelector('.hero .btn-primary');
        const heroImage = document.querySelector('.hero-img');

        // Mobile optimization
        const isMobile = window.innerWidth <= 768;
        const yOffset = isMobile ? 30 : 50;
        const timeFactor = isMobile ? 0.8 : 1;

        // Set initial states for performance (opacity and transform only)
        gsap.set([heroTitle, heroSubtitle, heroButton], {
            opacity: 0,
            y: yOffset,
            willChange: 'transform, opacity'
        });

        gsap.set(heroImage, {
            scale: 1.05,
            opacity: 0,
            willChange: 'transform, opacity'
        });

        // Check for dark mode for gold glow effect
        const isDarkMode = document.documentElement.getAttribute('data-theme') === 'dark';

        // Create timeline for sequential animations (one-time on load)
        const heroTl = gsap.timeline({ delay: 0.3 });

        // Sequential fade-in with upward motion (0.2s stagger)
        heroTl.to(heroTitle, {
            opacity: 1,
            y: 0,
            duration: 0.8 * timeFactor,
            ease: "power2.out",
            onStart: () => {
                // Add gold glow in dark mode
                if (isDarkMode) {
                    heroTitle.style.textShadow = '0 0 20px rgba(200, 164, 126, 0.5)';
                }
            }
        })
        .to(heroSubtitle, {
            opacity: 1,
            y: 0,
            duration: 0.8 * timeFactor,
            ease: "power2.out"
        }, "-=0.6") // 0.2s stagger
        .to(heroButton, {
            opacity: 1,
            y: 0,
            duration: 0.8 * timeFactor,
            ease: "power2.out"
        }, "-=0.6") // 0.2s stagger
        .to(heroImage, {
            opacity: 1,
            scale: 1,
            duration: 1.2 * timeFactor,
            ease: "power2.out"
        }, "-=0.8"); // 0.2s stagger

        // Subtle parallax effects (scroll-triggered)
        gsap.to('.hero-image', {
            yPercent: -15,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.3
            }
        });

        // Subtle parallax for text content
        gsap.to('.hero-content', {
            yPercent: -5,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.2
            }
        });
    }

    setupHoverEffects() {
        // 3D tilt hover effects for cards
        document.querySelectorAll('.portfolio-item, .service-card, .value-card, .about-item').forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;

                gsap.to(card, {
                    rotationY: rotateY,
                    rotationX: rotateX,
                    scale: 1.05,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    rotationY: 0,
                    rotationX: 0,
                    scale: 1,
                    duration: 0.5,
                    ease: "power2.out"
                });
            });
        });

        // Enhanced button hover effects
        document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
            button.addEventListener('mouseenter', () => {
                gsap.to(button, {
                    scale: 1.05,
                    y: -2,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });

            button.addEventListener('mouseleave', () => {
                gsap.to(button, {
                    scale: 1,
                    y: 0,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
        });
    }

    setupMobileMenu() {
        // Apple-style mobile menu animations - only for mobile (< 768px)
        if (window.innerWidth >= 768) return;

        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        const overlay = document.createElement('div');
        overlay.className = 'mobile-menu-overlay';
        document.body.appendChild(overlay);

        if (!hamburger || !navMenu) return;

        let isMenuOpen = false;

        const openMenu = () => {
            if (isMenuOpen) return;
            isMenuOpen = true;

            // Disable scroll
            document.body.style.overflow = 'hidden';

            // Show overlay
            overlay.style.display = 'block';
            gsap.set(overlay, { opacity: 0 });
            gsap.to(overlay, { opacity: 1, duration: 0.3, ease: "power2.out" });

            // Hamburger animation
            gsap.fromTo(hamburger,
                { scale: 0.95, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" }
            );

            // Menu slide in
            gsap.set(navMenu, { x: '-100%' });
            gsap.to(navMenu, { x: '0%', duration: 0.4, ease: "power2.out" });

            // Staggered link animations
            gsap.set(navMenu.querySelectorAll('.nav-link'), { y: 10, opacity: 0 });
            gsap.to(navMenu.querySelectorAll('.nav-link'), {
                y: 0,
                opacity: 1,
                duration: 0.3,
                ease: "power2.out",
                stagger: 0.1,
                delay: 0.2
            });

            hamburger.classList.add('active');
            navMenu.classList.add('active');
        };

        const closeMenu = () => {
            if (!isMenuOpen) return;
            isMenuOpen = false;

            // Enable scroll
            document.body.style.overflow = '';

            // Hide overlay
            gsap.to(overlay, {
                opacity: 0,
                duration: 0.3,
                ease: "power2.out",
                onComplete: () => overlay.style.display = 'none'
            });

            // Menu slide out
            gsap.to(navMenu, {
                x: '-100%',
                duration: 0.4,
                ease: "power2.out"
            });

            // Reverse link animations
            gsap.to(navMenu.querySelectorAll('.nav-link'), {
                y: 10,
                opacity: 0,
                duration: 0.2,
                ease: "power2.in",
                stagger: 0.05
            });

            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        };

        // Hamburger click
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isMenuOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Close on link click
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                closeMenu();
            });
        });

        // Close on overlay tap
        overlay.addEventListener('click', closeMenu);

        // Close on outside tap (if not on menu or hamburger)
        document.addEventListener('click', (e) => {
            if (isMenuOpen && !navMenu.contains(e.target) && !hamburger.contains(e.target) && !overlay.contains(e.target)) {
                closeMenu();
            }
        });
    }
}

// Enhanced cursor trail effect
class EnhancedCursor {
    constructor() {
        this.trails = [];
        this.maxTrails = 8;
        this.init();
    }

    init() {
        this.createTrails();
        this.bindEvents();
    }

    createTrails() {
        for (let i = 0; i < this.maxTrails; i++) {
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.cssText = `
                position: fixed;
                width: ${20 - i * 2}px;
                height: ${20 - i * 2}px;
                border: 1px solid rgba(200, 164, 126, ${0.8 - i * 0.1});
                border-radius: 50%;
                pointer-events: none;
                z-index: ${9998 - i};
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            document.body.appendChild(trail);
            this.trails.push(trail);
        }
    }

    bindEvents() {
        let trailIndex = 0;

        document.addEventListener('mousemove', (e) => {
            const trail = this.trails[trailIndex];

            gsap.to(trail, {
                x: e.clientX - (20 - trailIndex * 2) / 2,
                y: e.clientY - (20 - trailIndex * 2) / 2,
                opacity: 0.6,
                scale: 1,
                duration: 0.1,
                ease: "power2.out"
            });

            // Fade out previous trails
            setTimeout(() => {
                gsap.to(trail, {
                    opacity: 0,
                    scale: 0.8,
                    duration: 0.5
                });
            }, 100 + trailIndex * 20);

            trailIndex = (trailIndex + 1) % this.maxTrails;
        });
    }
}

// Performance-optimized animation system
class AnimationManager {
    constructor() {
        this.animations = new Map();
        this.observer = null;
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.optimizeForPerformance();
    }

    setupIntersectionObserver() {
        const options = {
            threshold: 0.1,
            rootMargin: '50px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerAnimation(entry.target);
                    this.observer.unobserve(entry.target);
                }
            });
        }, options);

        // Observe elements that need scroll-triggered animations
        document.querySelectorAll('[data-animation]').forEach(el => {
            this.observer.observe(el);
        });
    }

    triggerAnimation(element) {
        const animationType = element.dataset.animation;
        const delay = parseFloat(element.dataset.delay) || 0;

        setTimeout(() => {
            element.classList.add('animate-in');
        }, delay * 1000);
    }

    optimizeForPerformance() {
        // Use requestAnimationFrame for smooth animations
        const animate = () => {
            // Any continuous animations can be handled here
            requestAnimationFrame(animate);
        };

        // Only start if there are continuous animations
        if (document.querySelectorAll('[data-continuous-animation]').length > 0) {
            animate();
        }

        // Reduce motion for accessibility
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const handleReducedMotion = (e) => {
            document.documentElement.classList.toggle('reduce-motion', e.matches);
        };

        prefersReducedMotion.addEventListener('change', handleReducedMotion);
        handleReducedMotion(prefersReducedMotion);
    }

    // Method to add custom animations
    addAnimation(name, callback) {
        this.animations.set(name, callback);
    }

    // Method to trigger custom animations
    triggerCustomAnimation(name, ...args) {
        const animation = this.animations.get(name);
        if (animation) {
            animation(...args);
        }
    }
}



// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if GSAP is available
    if (typeof gsap !== 'undefined') {
        new PageTransitions();
        new EnhancedCursor();
    } else {
        console.warn('GSAP library not found. Enhanced animations disabled.');
    }

    // Initialize performance-optimized animation manager
    if (typeof window.animationManager === 'undefined') {
        window.animationManager = new AnimationManager();
    }

    // Initialize typewriter effect
    new TypewriterEffect();
});
