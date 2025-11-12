// ========================================
// TESTIMONIALS CAROUSEL
// ========================================

class TestimonialsCarousel {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.slides = [];
        this.currentSlide = 0;
        this.autoplayInterval = null;
        this.autoplayDelay = 5000; // 5 seconds
        this.isAnimating = false;

        this.init();
    }

    init() {
        this.createCarousel();
        this.bindEvents();
        this.startAutoplay();
    }

    createCarousel() {
        const testimonialsData = this.getTestimonialsData();

        const carouselHTML = `
            <div class="testimonials-carousel">
                <div class="carousel-container">
                    <div class="carousel-track">
                        ${testimonialsData.map((testimonial, index) => `
                            <div class="testimonial-slide ${index === 0 ? 'active' : ''}" data-slide="${index}">
                                <div class="testimonial-content">
                                    <div class="testimonial-quote">
                                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z" fill="currentColor"/>
                                        </svg>
                                        <p>${testimonial.quote}</p>
                                    </div>
                                    <div class="testimonial-author">
                                        <div class="author-avatar">
                                            <img src="${testimonial.avatar}" alt="${testimonial.name}" loading="lazy">
                                        </div>
                                        <div class="author-info">
                                            <h4>${testimonial.name}</h4>
                                            <p>${testimonial.position}</p>
                                            <div class="author-company">${testimonial.company}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <button class="carousel-nav carousel-prev" aria-label="Previous testimonial">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>

                    <button class="carousel-nav carousel-next" aria-label="Next testimonial">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>

                <div class="carousel-indicators">
                    ${testimonialsData.map((_, index) => `
                        <button class="indicator ${index === 0 ? 'active' : ''}" data-slide="${index}" aria-label="Go to testimonial ${index + 1}"></button>
                    `).join('')}
                </div>
            </div>
        `;

        this.container.innerHTML = carouselHTML;

        // Cache DOM elements
        this.track = this.container.querySelector('.carousel-track');
        this.slides = this.container.querySelectorAll('.testimonial-slide');
        this.prevBtn = this.container.querySelector('.carousel-prev');
        this.nextBtn = this.container.querySelector('.carousel-next');
        this.indicators = this.container.querySelectorAll('.indicator');
    }

    bindEvents() {
        // Navigation buttons
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());

        // Indicators
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.prevSlide();
            } else if (e.key === 'ArrowRight') {
                this.nextSlide();
            }
        });

        // Pause autoplay on hover
        this.container.addEventListener('mouseenter', () => this.pauseAutoplay());
        this.container.addEventListener('mouseleave', () => this.startAutoplay());

        // Touch/swipe support
        this.bindTouchEvents();
    }

    bindTouchEvents() {
        let startX = 0;
        let endX = 0;

        this.container.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            this.pauseAutoplay();
        });

        this.container.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const diff = startX - endX;

            if (Math.abs(diff) > 50) { // Minimum swipe distance
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }

            this.startAutoplay();
        });
    }

    goToSlide(index) {
        if (this.isAnimating || index === this.currentSlide) return;

        this.isAnimating = true;
        const previousSlide = this.currentSlide;
        this.currentSlide = index;

        this.updateSlides(previousSlide);
        this.updateIndicators();

        setTimeout(() => {
            this.isAnimating = false;
        }, 500);
    }

    prevSlide() {
        const newIndex = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
        this.goToSlide(newIndex);
    }

    nextSlide() {
        const newIndex = this.currentSlide === this.slides.length - 1 ? 0 : this.currentSlide + 1;
        this.goToSlide(newIndex);
    }

    updateSlides(previousSlide) {
        // Remove active class from previous slide
        this.slides[previousSlide].classList.remove('active');

        // Add active class to current slide
        this.slides[this.currentSlide].classList.add('active');

        // Animate with GSAP if available
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(this.slides[this.currentSlide],
                { opacity: 0, x: 50 },
                { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }
            );
        }
    }

    updateIndicators() {
        this.indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentSlide);
        });
    }

    startAutoplay() {
        this.stopAutoplay();
        this.autoplayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoplayDelay);
    }

    stopAutoplay() {
        if (this.autoplayInterval) {
            clearInterval(this.autoplayInterval);
            this.autoplayInterval = null;
        }
    }

    pauseAutoplay() {
        this.stopAutoplay();
    }

    getTestimonialsData() {
        return [
            {
                quote: "Sarvion Marketing transformed our brand identity completely. Their creative approach and attention to detail exceeded our expectations. The results speak for themselves - our engagement increased by 300%!",
                name: "Sarah Johnson",
                position: "CEO",
                company: "TechStart Inc.",
                avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&auto=format&fit=crop&q=80"
            },
            {
               quote: "Sarvion Marketing transformed our brand identity completely. Their creative approach and attention to detail exceeded our expectations. The results speak for themselves - our engagement increased by 300%!",
                name: "Sarah Johnson",
                position: "CEO",
                company: "TechStart Inc.",
                avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&auto=format&fit=crop&q=80"
            },
            {
                quote: "Sarvion Marketing transformed our brand identity completely. Their creative approach and attention to detail exceeded our expectations. The results speak for themselves - our engagement increased by 300%!",
                name: "Sarah Johnson",
                position: "CEO",
                company: "TechStart Inc.",
                avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&auto=format&fit=crop&q=80"
            },
            {
                quote: "From concept to execution, Sarvion Marketing delivered exceptional work. Their strategic thinking and creative execution helped us stand out in a crowded market.",
                name: "David Kim",
                position: "Founder",
                company: "NextGen Solutions",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
            },
            {
                quote: "The collaboration was fantastic. They understood our vision perfectly and brought it to life with stunning design and flawless functionality. Our users are thrilled!",
                name: "Lisa Thompson",
                position: "Creative Director",
                company: "Design Studio Pro",
                avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
            }
        ];
    }
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize testimonials carousel if container exists
    new TestimonialsCarousel('testimonials-section');
});
