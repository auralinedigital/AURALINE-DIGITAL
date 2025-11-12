// ========================================
// CONTACT FORM ENHANCED FUNCTIONALITY
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (!contactForm) return;

    // Create floating notification system
    function createNotification(message, type = 'success') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.floating-notification');
        existingNotifications.forEach(notification => notification.remove());

        // Create new notification
        const notification = document.createElement('div');
        notification.className = `floating-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">
                    ${type === 'success' ?
                        '<svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>' :
                        '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>'
                    }
                </div>
                <div class="notification-text">${message}</div>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                    <svg viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                </button>
            </div>
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => notification.classList.add('show'), 100);

        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    // Enhanced form validation with visual effects
    function validateField(field, rules = {}) {
        const value = field.value.trim();
        const fieldGroup = field.closest('.form-group');
        const errorElement = fieldGroup.querySelector('.error-message');

        // Reset previous state
        fieldGroup.classList.remove('error');
        field.classList.remove('shake');
        if (errorElement) {
            errorElement.textContent = '';
        }

        let isValid = true;
        let errorMessage = '';

        // Required validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = `${field.previousElementSibling.textContent.replace('*', '').trim()} is required`;
        }

        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Minimum length validation
        if (rules.minLength && value.length < rules.minLength) {
            isValid = false;
            errorMessage = `Minimum ${rules.minLength} characters required`;
        }

        // Custom validation rules
        if (rules.custom && typeof rules.custom === 'function') {
            const customResult = rules.custom(value);
            if (customResult !== true) {
                isValid = false;
                errorMessage = customResult;
            }
        }

        // Apply error state
        if (!isValid) {
            fieldGroup.classList.add('error');
            field.classList.add('shake');

            // Add red glow effect
            field.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.3)';

            if (errorElement) {
                errorElement.textContent = errorMessage;
            }

            // Remove shake animation after it completes
            setTimeout(() => {
                field.classList.remove('shake');
            }, 500);
        } else {
            // Success state
            field.style.boxShadow = '0 0 0 3px rgba(46, 204, 113, 0.3)';
            setTimeout(() => {
                field.style.boxShadow = '';
            }, 1000);
        }

        return isValid;
    }

    // Add ripple effect to form interactions
    function createRipple(event) {
        const button = event.currentTarget;
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;

        const rect = button.getBoundingClientRect();
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - rect.left - radius}px`;
        circle.style.top = `${event.clientY - rect.top - radius}px`;
        circle.classList.add('ripple-effect');

        const ripple = button.querySelector('.ripple-effect');
        if (ripple) {
            ripple.remove();
        }

        button.appendChild(circle);

        setTimeout(() => {
            circle.remove();
        }, 600);
    }

    // Aura mouse follow effect
    function createAuraEffect() {
        const aura = document.createElement('div');
        aura.className = 'aura-cursor';
        aura.style.cssText = `
            position: fixed;
            width: 100px;
            height: 100px;
            border: 2px solid rgba(200, 164, 126, 0.3);
            border-radius: 50%;
            pointer-events: none;
            z-index: 999;
            transition: transform 0.1s ease-out, opacity 0.3s ease;
            opacity: 0;
        `;

        document.body.appendChild(aura);

        let mouseX = 0;
        let mouseY = 0;
        let auraX = 0;
        let auraY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function updateAura() {
            const contactSection = document.querySelector('.contact');
            if (contactSection && contactSection.contains(document.elementFromPoint(mouseX, mouseY))) {
                auraX += (mouseX - auraX) * 0.1;
                auraY += (mouseY - auraY) * 0.1;
                aura.style.left = `${auraX - 50}px`;
                aura.style.top = `${auraY - 50}px`;
                aura.style.opacity = '1';
            } else {
                aura.style.opacity = '0';
            }

            requestAnimationFrame(updateAura);
        }

        updateAura();
    }

    // Form submission handler
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('.btn-primary');
        const originalText = submitBtn.textContent;

        // Validate all fields
        const fields = [
            { element: document.getElementById('name'), rules: { minLength: 2 } },
            { element: document.getElementById('email') },
            { element: document.getElementById('subject'), rules: { minLength: 5 } },
            { element: document.getElementById('message'), rules: { minLength: 10 } }
        ];

        let isFormValid = true;
        fields.forEach(field => {
            if (!validateField(field.element, field.rules)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            createNotification('Please correct the errors and try again.', 'error');
            return;
        }

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <div class="loading-spinner"></div>
            Sending...
        `;

        try {
            // Prepare form data
            const formData = new FormData(contactForm);

            // Submit to Formspree
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Success
                createNotification('Thank you! Your message has been sent successfully. We\'ll get back to you soon.', 'success');
                contactForm.reset();

                // Reset field styles
                contactForm.querySelectorAll('input, textarea').forEach(field => {
                    field.style.boxShadow = '';
                });
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            createNotification('Oops! Something went wrong. Please try again later.', 'error');
        } finally {
            // Reset button
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });

    // Real-time validation on blur
    contactForm.querySelectorAll('input, textarea').forEach(field => {
        field.addEventListener('blur', () => {
            const fieldId = field.id;
            let rules = {};

            switch (fieldId) {
                case 'name':
                    rules = { minLength: 2 };
                    break;
                case 'subject':
                    rules = { minLength: 5 };
                    break;
                case 'message':
                    rules = { minLength: 10 };
                    break;
            }

            validateField(field, rules);
        });

        // Clear validation on input
        field.addEventListener('input', () => {
            const fieldGroup = field.closest('.form-group');
            fieldGroup.classList.remove('error');
            field.style.boxShadow = '';
            const errorElement = fieldGroup.querySelector('.error-message');
            if (errorElement) {
                errorElement.textContent = '';
            }
        });
    });

    // Add ripple effect to submit button
    const submitBtn = contactForm.querySelector('.btn-primary');
    if (submitBtn) {
        submitBtn.addEventListener('click', createRipple);
    }

    // Initialize aura effect
    createAuraEffect();

    // Add CSS for notifications and effects
    const style = document.createElement('style');
    style.textContent = `
        .floating-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            max-width: 400px;
            z-index: 10000;
            transform: translateX(100%);
            opacity: 0;
            transition: all 0.3s ease;
        }

        .floating-notification.show {
            transform: translateX(0);
            opacity: 1;
        }

        .floating-notification.success {
            --notification-color: #2ecc71;
        }

        .floating-notification.error {
            --notification-color: #e74c3c;
        }

        .notification-content {
            background: rgba(0, 0, 0, 0.9);
            border: 1px solid var(--notification-color);
            border-radius: 12px;
            padding: 1rem;
            display: flex;
            align-items: center;
            gap: 0.75rem;
            backdrop-filter: blur(10px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .notification-icon {
            width: 24px;
            height: 24px;
            color: var(--notification-color);
            flex-shrink: 0;
        }

        .notification-icon svg {
            width: 100%;
            height: 100%;
        }

        .notification-text {
            color: #ffffff;
            font-size: 0.9rem;
            line-height: 1.4;
            flex: 1;
        }

        .notification-close {
            background: none;
            border: none;
            color: rgba(255, 255, 255, 0.6);
            cursor: pointer;
            padding: 0.25rem;
            border-radius: 4px;
            transition: all 0.2s ease;
        }

        .notification-close:hover {
            color: #ffffff;
            background: rgba(255, 255, 255, 0.1);
        }

        .notification-close svg {
            width: 16px;
            height: 16px;
        }

        .shake {
            animation: shake 0.5s ease-in-out;
        }

        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }

        .ripple-effect {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        }

        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }

        .loading-spinner {
            display: inline-block;
            width: 16px;
            height: 16px;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            border-top-color: #ffffff;
            animation: spin 1s ease-in-out infinite;
            margin-right: 0.5rem;
        }

        @keyframes spin {
            to { transform: rotate(360deg); }
        }

        .aura-cursor {
            pointer-events: none;
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
            .floating-notification {
                left: 20px;
                right: 20px;
                max-width: none;
            }

            .notification-content {
                padding: 0.75rem;
                gap: 0.5rem;
            }

            .notification-text {
                font-size: 0.85rem;
            }
        }
    `;
    document.head.appendChild(style);
});
