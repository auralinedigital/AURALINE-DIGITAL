// ========================================
// LOTTIE ANIMATIONS
// ========================================

class LottieAnimations {
    constructor() {
        this.animations = {};
        this.init();
    }

    init() {
        this.loadHeroAnimation();
        this.loadScrollAnimations();
    }

    loadHeroAnimation() {
        // Hero section Lottie animation
        if (typeof lottie !== 'undefined') {
            const heroAnimation = lottie.loadAnimation({
                container: document.getElementById('hero-lottie'),
                renderer: 'svg',
                loop: true,
                autoplay: true,
                path: 'https://assets2.lottiefiles.com/packages/lf20_w51pcehl.json' // Creative design animation
            });

            this.animations.hero = heroAnimation;

            // Add interaction
            heroAnimation.addEventListener('enterFrame', () => {
                if (heroAnimation.currentFrame > 60) {
                    // Add some interactive behavior
                    const progress = heroAnimation.currentFrame / heroAnimation.totalFrames;
                    // You can add custom interactions here
                }
            });
        }
    }

    loadScrollAnimations() {
        // Intersection Observer for scroll-triggered animations
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;

                    // Load different animations based on data attributes
                    const animationType = element.dataset.lottieAnimation;

                    if (animationType && !element.dataset.animationLoaded) {
                        this.loadAnimationForElement(element, animationType);
                        element.dataset.animationLoaded = 'true';
                    }
                }
            });
        }, observerOptions);

        // Observe elements with lottie animation data
        document.querySelectorAll('[data-lottie-animation]').forEach(el => {
            observer.observe(el);
        });
    }

    loadAnimationForElement(element, animationType) {
        if (typeof lottie === 'undefined') return;

        let animationPath = '';

        switch (animationType) {
            case 'creativity':
                animationPath = 'https://assets2.lottiefiles.com/packages/lf20_xyadoh9h.json';
                break;
            case 'strategy':
                animationPath = 'https://assets2.lottiefiles.com/packages/lf20_4kmj1m6v.json';
                break;
            case 'growth':
                animationPath = 'https://assets2.lottiefiles.com/packages/lf20_qjosm7vd.json';
                break;
            case 'success':
                animationPath = 'https://assets2.lottiefiles.com/packages/lf20_jcikwtux.json';
                break;
            default:
                return;
        }

        const animation = lottie.loadAnimation({
            container: element,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            path: animationPath
        });

        // Store animation reference
        this.animations[animationType] = animation;

        // Add hover interactions
        element.addEventListener('mouseenter', () => {
            if (animation) {
                animation.setSpeed(1.5);
            }
        });

        element.addEventListener('mouseleave', () => {
            if (animation) {
                animation.setSpeed(1);
            }
        });
    }

    // Method to control animations
    playAnimation(type) {
        if (this.animations[type]) {
            this.animations[type].play();
        }
    }

    pauseAnimation(type) {
        if (this.animations[type]) {
            this.animations[type].pause();
        }
    }

    stopAnimation(type) {
        if (this.animations[type]) {
            this.animations[type].stop();
        }
    }

    // Cleanup method
    destroy() {
        Object.values(this.animations).forEach(animation => {
            if (animation) {
                animation.destroy();
            }
        });
        this.animations = {};
    }
}

// Initialize Lottie animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lottie !== 'undefined') {
        window.lottieAnimations = new LottieAnimations();
    } else {
        console.warn('Lottie library not found. Lottie animations disabled.');
    }
});
