// ========================================
// ANIMATED CURSOR
// ========================================
const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
cursor.style.cssText = `
    width: 20px;
    height: 20px;
    border: 2px solid #C8A47E;
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.15s ease-out, width 0.15s ease-out, height 0.15s ease-out;
    mix-blend-mode: difference;
`;

const cursorDot = document.createElement('div');
cursorDot.className = 'custom-cursor-dot';
cursorDot.style.cssText = `
    width: 6px;
    height: 6px;
    background-color: #C8A47E;
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 10000;
    transition: transform 0.05s ease-out;
`;

document.body.appendChild(cursor);
document.body.appendChild(cursorDot);

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let dotX = 0;
let dotY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    // Smooth cursor outer ring
    cursorX += (mouseX - cursorX) * 0.1;
    cursorY += (mouseY - cursorY) * 0.1;
    cursor.style.left = cursorX - 10 + 'px';
    cursor.style.top = cursorY - 10 + 'px';

    // Smooth cursor dot
    dotX += (mouseX - dotX) * 0.15;
    dotY += (mouseY - dotY) * 0.15;
    cursorDot.style.left = dotX - 3 + 'px';
    cursorDot.style.top = dotY - 3 + 'px';

    requestAnimationFrame(animateCursor);
}

animateCursor();

// Cursor hover effects
document.querySelectorAll('a, button, .work-card, .portfolio-item, .service-card, .value-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(1.5)';
        cursor.style.borderColor = '#C8A47E';
        cursorDot.style.transform = 'scale(1.5)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.borderColor = '#C8A47E';
        cursorDot.style.transform = 'scale(1)';
    });
});

// Hide cursor on mobile
if (window.innerWidth <= 768) {
    cursor.style.display = 'none';
    cursorDot.style.display = 'none';
}

// ========================================
// NAVIGATION FUNCTIONALITY
// ========================================

// Mobile menu toggle - now handled by GSAP animations in animations.js
// Keeping basic fallback for non-JS environments
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

if (hamburger && navMenu) {
    // Only add basic toggle if GSAP animations aren't loaded
    if (typeof gsap === 'undefined') {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Navbar scroll effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Highlight active nav link on scroll
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ========================================
// SMOOTH SCROLLING
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with fade-in-on-scroll class
document.querySelectorAll('.fade-in-on-scroll').forEach(el => {
    observer.observe(el);
});

// Add fade-in-on-scroll to elements that need scroll animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-up-delay, .fade-in-up-delay-2, .fade-in-up-delay-3');
    animatedElements.forEach(el => {
        el.classList.add('fade-in-on-scroll');
        observer.observe(el);
    });
});

// ========================================
// STATS COUNTER ANIMATION
// ========================================

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
}

const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            animateCounter(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

// ========================================
// PORTFOLIO FILTER
// ========================================

const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ========================================
// CONTACT FORM VALIDATION & SUBMISSION
// ========================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form elements
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');
        const formMessage = document.getElementById('formMessage');

        // Reset previous errors
        const errorMessages = contactForm.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.textContent = '');

        let isValid = true;

        // Validate name
        if (nameInput.value.trim() === '') {
            showError(nameInput, 'Name is required');
            isValid = false;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() === '') {
            showError(emailInput, 'Email is required');
            isValid = false;
        } else if (!emailRegex.test(emailInput.value)) {
            showError(emailInput, 'Please enter a valid email address');
            isValid = false;
        }

        // Validate subject
        if (subjectInput.value.trim() === '') {
            showError(subjectInput, 'Subject is required');
            isValid = false;
        }

        // Validate message
        if (messageInput.value.trim() === '') {
            showError(messageInput, 'Message is required');
            isValid = false;
        }

        if (isValid) {
            // Simulate form submission (frontend only)
            formMessage.className = 'form-message success';
            formMessage.textContent = 'Thank you! Your message has been sent successfully. We\'ll get back to you soon.';

            // Reset form
            contactForm.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                formMessage.classList.remove('success');
                formMessage.textContent = '';
            }, 5000);
        } else {
            formMessage.className = 'form-message error';
            formMessage.textContent = 'Please fill in all required fields correctly.';
        }
    });

    function showError(input, message) {
        const errorElement = input.parentElement.querySelector('.error-message');
        if (errorElement) {
            errorElement.textContent = message;
        }
        input.style.borderColor = '#ff6b6b';

        // Reset border color on input
        input.addEventListener('input', () => {
            input.style.borderColor = '';
        }, { once: true });
    }
}

// ========================================
// NEWSLETTER FORM VALIDATION & SUBMISSION
// ========================================

const newsletterForm = document.querySelector('.newsletter-form');
const newsletterInput = document.querySelector('.newsletter-input');
const newsletterBtn = document.querySelector('.newsletter-btn');

if (newsletterForm && newsletterInput && newsletterBtn) {
    // Create message element for feedback
    const newsletterMessage = document.createElement('div');
    newsletterMessage.className = 'newsletter-message';
    newsletterMessage.style.cssText = `
        margin-top: 1rem;
        padding: 0.75rem 1rem;
        border-radius: 8px;
        text-align: center;
        font-size: 0.9rem;
        font-weight: 500;
        display: none;
        transition: all 0.3s ease;
    `;
    newsletterForm.appendChild(newsletterMessage);

    newsletterBtn.addEventListener('click', (e) => {
        e.preventDefault();

        const email = newsletterInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Reset previous state
        newsletterInput.style.borderColor = '';
        newsletterInput.classList.remove('shake');
        newsletterMessage.style.display = 'none';
        newsletterMessage.className = 'newsletter-message';

        // Validate email
        if (email === '') {
            showNewsletterError('Email address is required');
            return;
        }

        if (!emailRegex.test(email)) {
            showNewsletterError('Please enter a valid email address');
            return;
        }

        // Simulate newsletter subscription
        newsletterBtn.disabled = true;
        newsletterBtn.innerHTML = `
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="width: 24px; height: 24px;">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none" stroke-dasharray="31.416" stroke-dashoffset="31.416">
                    <animate attributeName="stroke-dashoffset" dur="1s" to="0" fill="freeze"/>
                </circle>
            </svg>
        `;

        // Simulate API call delay
        setTimeout(() => {
            // Success
            newsletterMessage.className = 'newsletter-message success show';
            newsletterMessage.textContent = 'Thank you for subscribing!';
            newsletterMessage.style.display = 'block';
            newsletterInput.value = '';

            // Reset button
            newsletterBtn.disabled = false;
            newsletterBtn.innerHTML = `
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                </svg>
            `;

            // Hide success message after 5 seconds
            setTimeout(() => {
                newsletterMessage.classList.remove('show');
                setTimeout(() => {
                    newsletterMessage.style.display = 'none';
                }, 500);
            }, 5000);
        }, 1500);
    });

    function showNewsletterError(message) {
        newsletterMessage.className = 'newsletter-message error show';
        newsletterMessage.textContent = message;
        newsletterMessage.style.display = 'block';
        newsletterInput.style.borderColor = '#ff6b6b';
        newsletterInput.classList.add('shake');

        // Reset border color and shake on input
        newsletterInput.addEventListener('input', () => {
            newsletterInput.style.borderColor = '';
            newsletterInput.classList.remove('shake');
            newsletterMessage.classList.remove('show');
            setTimeout(() => {
                newsletterMessage.style.display = 'none';
            }, 500);
        }, { once: true });
    }
}

// ========================================
// IMAGE HOVER EFFECTS
// ========================================

document.querySelectorAll('.work-card, .portfolio-item').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ========================================
// PAGE TRANSITION EFFECT
// ========================================

// Add fade-in effect when page loads
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.3s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// Smooth page transitions for navigation links
document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only apply transition for same-domain links
        if (href && !href.startsWith('http') && !href.startsWith('//')) {
            // Add a subtle fade-out effect
            document.body.style.transition = 'opacity 0.2s ease-out';
            document.body.style.opacity = '0.8';
        }
    });
});

// ========================================
// SCROLL TO TOP BUTTON
// ========================================

// Create scroll to top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.setAttribute('aria-label', 'Scroll to top');

document.body.appendChild(scrollTopBtn);

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

// Smooth fade out when scrolling to top
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        if (window.scrollY <= 50) {
            scrollTopBtn.classList.remove('visible');
        }
    }, 150);
});

// ========================================
// PERFORMANCE OPTIMIZATIONS
// ========================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Preload critical resources
function preloadCriticalResources() {
    // Preload hero images
    const heroImages = [
        'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&auto=format&fit=crop&q=80'
    ];

    heroImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });

    // Preload Lottie library if needed
    if (typeof lottie === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js';
        script.async = true;
        document.head.appendChild(script);
    }
}

// Optimize animations for performance
function optimizeAnimations() {
    // Reduce motion for users who prefer it
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        document.documentElement.style.setProperty('--transition', 'none');
        document.documentElement.style.setProperty('--animation-duration', '0s');
    }

    // Use transform and opacity for better performance
    const animatedElements = document.querySelectorAll('.fade-in-up, .slide-in-left, .slide-in-right');
    animatedElements.forEach(el => {
        el.style.willChange = 'transform, opacity';
        // Reset after animation completes
        el.addEventListener('animationend', () => {
            el.style.willChange = 'auto';
        });
    });
}

// Memory management
function cleanupEventListeners() {
    // Clean up any lingering event listeners if needed
    // This is called when the page is unloaded
    window.removeEventListener('scroll', optimizedScroll);
}

// Service Worker registration for caching (if needed)
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            // Register service worker for caching static assets
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered: ', registration);
                })
                .catch(registrationError => {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }
}

// ========================================
// PREVENT FLASH OF UNSTYLED CONTENT
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '1';

    // Preload critical resources
    preloadCriticalResources();

    // Optimize animations
    optimizeAnimations();

    // Register service worker
    registerServiceWorker();

    // Cleanup on page unload
    window.addEventListener('beforeunload', cleanupEventListeners);
});

