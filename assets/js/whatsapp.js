// ========================================
// FLOATING WHATSAPP BUTTON
// ========================================

class FloatingWhatsApp {
    constructor() {
        this.init();
    }

    init() {
        this.createButton();
        this.bindEvents();
        this.addAnimations();
    }

    
    bindEvents() {
        // Show tooltip on hover
        this.button.addEventListener('mouseenter', () => {
            this.tooltip.style.opacity = '1';
            this.tooltip.style.visibility = 'visible';
            this.tooltip.style.transform = 'translateX(0)';
        });

        this.button.addEventListener('mouseleave', () => {
            this.tooltip.style.opacity = '0';
            this.tooltip.style.visibility = 'hidden';
            this.tooltip.style.transform = 'translateX(10px)';
        });

        // Add click tracking
        this.link.addEventListener('click', () => {
            // Track WhatsApp clicks (could integrate with analytics)
            console.log('WhatsApp contact initiated');
        });

        // Hide on mobile when keyboard is shown
        window.addEventListener('resize', () => {
            if (window.innerHeight < 500) {
                this.button.style.display = 'none';
            } else {
                this.button.style.display = 'block';
            }
        });
    }

    addAnimations() {
        // Add entrance animation
        setTimeout(() => {
            this.button.style.transform = 'translateY(0)';
            this.button.style.opacity = '1';
        }, 2000);

        // Add pulse animation every 10 seconds
        setInterval(() => {
            this.button.classList.add('pulse');
            setTimeout(() => {
                this.button.classList.remove('pulse');
            }, 2000);
        }, 10000);
    }
}

// Initialize floating WhatsApp button when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new FloatingWhatsApp();
});
