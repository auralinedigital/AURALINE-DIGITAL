// ========================================
// PORTFOLIO MODAL SYSTEM
// ========================================

class PortfolioModal {
    constructor() {
        this.currentProject = null;
        this.init();
    }

    init() {
        this.createModal();
        this.bindEvents();
    }

    createModal() {
        const modalHTML = `
            <div id="portfolio-modal" class="modal-overlay">
                <div class="modal-container">
                    <button class="modal-close" aria-label="Close modal">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </button>

                    <div class="modal-content">
                        <div class="modal-gallery">
                            <div class="modal-gallery-main">
                                <img id="modal-project-image" src="" alt="" loading="lazy">
                            </div>
                            <div class="modal-gallery-thumbs" id="modal-gallery-thumbs"></div>
                        </div>

                        <div class="modal-details">
                            <div class="modal-header">
                                <h2 id="modal-project-title"></h2>
                                <span id="modal-project-category" class="project-category"></span>
                            </div>

                            <div class="modal-description">
                                <p id="modal-project-description"></p>
                            </div>

                            <div class="modal-tech-stack">
                                <h4>Technologies Used</h4>
                                <div id="modal-tech-tags" class="tech-tags"></div>
                            </div>

                            <div class="modal-links">
                                <a id="modal-live-link" href="#" target="_blank" rel="noopener noreferrer" class="btn-primary">
                                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                    View Live
                                </a>
                                <a id="modal-code-link" href="#" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                    View Code
                                </a>
                            </div>
                        </div>
                    </div>

                    <button class="modal-nav modal-prev" aria-label="Previous project">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>

                    <button class="modal-nav modal-next" aria-label="Next project">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.modal = document.getElementById('portfolio-modal');
        this.closeBtn = this.modal.querySelector('.modal-close');
        this.prevBtn = this.modal.querySelector('.modal-prev');
        this.nextBtn = this.modal.querySelector('.modal-next');
        this.galleryThumbs = document.getElementById('modal-gallery-thumbs');

        // Add touch/swipe support for mobile gallery
        this.addTouchSupport();
    }

    addTouchSupport() {
        let startX = 0;
        let currentX = 0;
        let isDragging = false;

        const galleryMain = this.modal.querySelector('.modal-gallery-main');

        galleryMain.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
        });

        galleryMain.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            currentX = e.touches[0].clientX;
            const diff = startX - currentX;

            // Add visual feedback during swipe
            if (Math.abs(diff) > 50) {
                galleryMain.style.transform = `translateX(${-diff * 0.1}px)`;
            }
        });

        galleryMain.addEventListener('touchend', (e) => {
            if (!isDragging) return;
            isDragging = false;

            const diff = startX - currentX;
            const threshold = 50;

            // Reset transform
            galleryMain.style.transform = '';

            // Navigate based on swipe direction
            if (Math.abs(diff) > threshold) {
                if (diff > 0) {
                    // Swipe left - next image
                    this.navigateGallery(1);
                } else {
                    // Swipe right - previous image
                    this.navigateGallery(-1);
                }
            }
        });
    }

    navigateGallery(direction) {
        const projects = this.getProjectsData();
        const project = projects[this.currentProject];
        const currentImageIndex = Array.from(this.galleryThumbs.querySelectorAll('.gallery-thumb')).findIndex(thumb => thumb.classList.contains('active'));
        const totalImages = project.images.length;
        const newIndex = (currentImageIndex + direction + totalImages) % totalImages;

        this.changeGalleryImage(newIndex);
    }

    bindEvents() {
        // Close modal events
        this.closeBtn.addEventListener('click', () => this.close());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.close();
        });

        // Navigation events
        this.prevBtn.addEventListener('click', () => this.navigateProject(-1));
        this.nextBtn.addEventListener('click', () => this.navigateProject(1));

        // Keyboard navigation (including Escape key)
        document.addEventListener('keydown', (e) => {
            if (!this.modal.classList.contains('active')) return;

            switch(e.key) {
                case 'Escape':
                    this.close();
                    break;
                case 'ArrowLeft':
                    this.navigateProject(-1);
                    break;
                case 'ArrowRight':
                    this.navigateProject(1);
                    break;
            }
        });

        // Portfolio item clicks - make clickable
        document.querySelectorAll('.portfolio-item').forEach((item, index) => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.openProject(index);
            });
            // Add cursor pointer to indicate clickable
            item.style.cursor = 'pointer';
        });

        // Add 3D tilt effect to portfolio cards
        this.add3DTiltEffect();
    }

    add3DTiltEffect() {
        document.querySelectorAll('.portfolio-item').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                if (typeof gsap !== 'undefined') {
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
                        duration: 0.3,
                        ease: "power2.out"
                    });
                }
            });

            card.addEventListener('mouseleave', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(card, {
                        rotationY: 0,
                        rotationX: 0,
                        duration: 0.5,
                        ease: "power2.out"
                    });
                }
            });
        });
    }

    openProject(index) {
        // Reset modal state before opening new project to prevent blank screens
        this.modal.style.opacity = '0';
        this.modal.style.visibility = 'hidden';
        this.modal.style.zIndex = '-1';
        this.modal.classList.remove('active');

        this.currentProject = index;
        this.updateModalContent();
        this.showModal();

        // Add blur effect to background
        document.body.classList.add('modal-open');

        // Prevent page scroll and maintain position
        const scrollY = window.scrollY;
        document.body.style.position = 'fixed';
        document.body.style.top = `-${scrollY}px`;
        document.body.style.width = '100%';
        document.body.style.overflow = 'hidden'; // Disable scroll behind modal

        // Create GSAP timeline for coordinated animations
        if (typeof gsap !== 'undefined') {
            const tl = gsap.timeline();

            // Background blur animation
            tl.to('body::before', {
                opacity: 1,
                duration: 0.3,
                ease: "power2.out"
            }, 0);

            // Modal entrance with smooth fade + scale + upward slide
            tl.from(this.modal.querySelector('.modal-container'), {
                scale: 0.8,
                opacity: 0,
                y: 50,
                duration: 0.6,
                ease: "power2.out"
            }, 0.1);

            // Stagger content animations with improved timing
            tl.from(this.modal.querySelector('.modal-gallery-main img'), {
                scale: 0.9,
                opacity: 0,
                duration: 0.5,
                ease: "power2.out"
            }, 0.3);

            tl.from(this.modal.querySelectorAll('.gallery-thumb'), {
                y: 20,
                opacity: 0,
                duration: 0.3,
                stagger: 0.1,
                ease: "power2.out"
            }, 0.4);

            tl.from(this.modal.querySelector('.modal-header'), {
                y: 30,
                opacity: 0,
                duration: 0.4,
                ease: "power2.out"
            }, 0.5);

            tl.from(this.modal.querySelector('.modal-description'), {
                y: 20,
                opacity: 0,
                duration: 0.4,
                ease: "power2.out"
            }, 0.6);

            tl.from(this.modal.querySelector('.modal-tech-stack'), {
                y: 20,
                opacity: 0,
                duration: 0.4,
                ease: "power2.out"
            }, 0.7);

            tl.from(this.modal.querySelector('.modal-links'), {
                y: 20,
                opacity: 0,
                duration: 0.4,
                ease: "power2.out"
            }, 0.8);

        } else {
            // Fallback animation without GSAP
            this.modal.querySelector('.modal-container').style.transform = 'scale(0.8) translateY(50px)';
            this.modal.querySelector('.modal-container').style.opacity = '0';
            this.modal.querySelector('.modal-container').style.transition = 'all 0.6s ease-out';

            setTimeout(() => {
                this.modal.querySelector('.modal-container').style.transform = 'scale(1) translateY(0)';
                this.modal.querySelector('.modal-container').style.opacity = '1';
            }, 10);
        }
    }

    close() {
        // Reset modal states and prevent blank page rendering
        this.modal.classList.remove('active');
        document.body.classList.remove('modal-open');

        // Restore page scroll and position
        const scrollY = document.body.style.top;
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = ''; // Restore scroll
        window.scrollTo(0, parseInt(scrollY || '0') * -1);

        // Reset all modal visibility states to prevent blank screens
        this.modal.style.opacity = '0';
        this.modal.style.visibility = 'hidden';
        this.modal.style.zIndex = '-1';

        // Clear current project to ensure clean state
        this.currentProject = null;

        // Animate modal exit with reverse timeline
        if (typeof gsap !== 'undefined') {
            const tl = gsap.timeline();

            // Reverse stagger animations with faster timing
            tl.to(this.modal.querySelector('.modal-links'), {
                y: 20,
                opacity: 0,
                duration: 0.15,
                ease: "power2.in"
            }, 0);

            tl.to(this.modal.querySelector('.modal-tech-stack'), {
                y: 20,
                opacity: 0,
                duration: 0.15,
                ease: "power2.in"
            }, 0.05);

            tl.to(this.modal.querySelector('.modal-description'), {
                y: 20,
                opacity: 0,
                duration: 0.15,
                ease: "power2.in"
            }, 0.1);

            tl.to(this.modal.querySelector('.modal-header'), {
                y: 30,
                opacity: 0,
                duration: 0.15,
                ease: "power2.in"
            }, 0.15);

            tl.to(this.modal.querySelectorAll('.gallery-thumb'), {
                y: 20,
                opacity: 0,
                duration: 0.15,
                stagger: 0.03,
                ease: "power2.in"
            }, 0.2);

            tl.to(this.modal.querySelector('.modal-gallery-main img'), {
                scale: 0.9,
                opacity: 0,
                duration: 0.2,
                ease: "power2.in"
            }, 0.25);

            // Modal exit with smooth scale and slide
            tl.to(this.modal.querySelector('.modal-container'), {
                scale: 0.8,
                opacity: 0,
                y: 50,
                duration: 0.3,
                ease: "power2.in"
            }, 0.3);

            // Background blur fade out
            tl.to('body::before', {
                opacity: 0,
                duration: 0.2,
                ease: "power2.in"
            }, 0.4);

            // Ensure complete reset after animation
            tl.call(() => {
                setTimeout(() => {
                    window.scrollTo(0, 0);
                }, 100);
            });

        } else {
            // Fallback animation without GSAP
            this.modal.querySelector('.modal-container').style.transform = 'scale(0.8) translateY(50px)';
            this.modal.querySelector('.modal-container').style.opacity = '0';
            this.modal.querySelector('.modal-container').style.transition = 'all 0.3s ease-out';
        }
    }

    showModal() {
        this.modal.classList.add('active');
        this.modal.style.opacity = '1';
        this.modal.style.visibility = 'visible';
        this.modal.style.zIndex = '1000';
    }

    navigateProject(direction) {
        const totalProjects = this.getProjectsData().length;
        this.currentProject = (this.currentProject + direction + totalProjects) % totalProjects;
        this.updateModalContent();

        // Animate content change with slide transition
        if (typeof gsap !== 'undefined') {
            const content = this.modal.querySelector('.modal-content');
            gsap.fromTo(content,
                {
                    x: direction * 30,
                    opacity: 0
                },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.4,
                    ease: "power2.out"
                }
            );
        }
    }

    updateModalContent() {
        const projects = this.getProjectsData();
        const project = projects[this.currentProject];

        if (!project) return;

        // Update modal elements with lazy loading for images
        const modalImage = document.getElementById('modal-project-image');
        modalImage.src = project.images[0]; // Show first image
        modalImage.alt = project.title;
        modalImage.loading = 'lazy';

        // Update gallery thumbnails
        this.updateGalleryThumbs(project.images);

        document.getElementById('modal-project-title').textContent = project.title;
        document.getElementById('modal-project-category').textContent = project.category;
        document.getElementById('modal-project-description').textContent = project.description;

        // Update tech tags with hover pulse effect
        const techTags = document.getElementById('modal-tech-tags');
        techTags.innerHTML = project.technologies.map(tech =>
            `<span class="tech-tag">${tech}</span>`
        ).join('');

        // Add hover pulse to tech tags
        const tags = techTags.querySelectorAll('.tech-tag');
        tags.forEach(tag => {
            tag.addEventListener('mouseenter', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(tag, {
                        scale: 1.1,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                }
            });
            tag.addEventListener('mouseleave', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(tag, {
                        scale: 1,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                }
            });
        });

        // Update links
        const liveLink = document.getElementById('modal-live-link');
        const codeLink = document.getElementById('modal-code-link');

        if (project.liveUrl) {
            liveLink.href = project.liveUrl;
            liveLink.style.display = 'inline-flex';
        } else {
            liveLink.style.display = 'none';
        }

        if (project.codeUrl) {
            codeLink.href = project.codeUrl;
            codeLink.style.display = 'inline-flex';
        } else {
            codeLink.style.display = 'none';
        }

        // Update navigation buttons visibility
        this.updateNavigationButtons();
    }

    updateGalleryThumbs(images) {
        this.galleryThumbs.innerHTML = images.map((image, index) =>
            `<img src="${image}" alt="Project image ${index + 1}" class="gallery-thumb ${index === 0 ? 'active' : ''}" data-index="${index}" loading="lazy">`
        ).join('');

        // Add click events to thumbnails
        const thumbs = this.galleryThumbs.querySelectorAll('.gallery-thumb');
        thumbs.forEach(thumb => {
            thumb.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.changeGalleryImage(index);
            });

            // Add hover scale effect
            thumb.addEventListener('mouseenter', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(thumb, {
                        scale: 1.1,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                }
            });

            thumb.addEventListener('mouseleave', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(thumb, {
                        scale: 1,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                }
            });
        });
    }

    changeGalleryImage(index) {
        const projects = this.getProjectsData();
        const project = projects[this.currentProject];
        const modalImage = document.getElementById('modal-project-image');

        // Update main image
        modalImage.src = project.images[index];

        // Update active thumbnail
        const thumbs = this.galleryThumbs.querySelectorAll('.gallery-thumb');
        thumbs.forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });

        // Animate image change with fade transition
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(modalImage,
                {
                    opacity: 0,
                    scale: 0.95
                },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.4,
                    ease: "power2.out"
                }
            );
        }
    }

    updateNavigationButtons() {
        const projects = this.getProjectsData();
        this.prevBtn.style.display = projects.length > 1 ? 'flex' : 'none';
        this.nextBtn.style.display = projects.length > 1 ? 'flex' : 'none';
    }

    getProjectsData() {
        // Project data matching the work.html portfolio items with multiple images
        return [
            {
                title: "TechFlow Branding",
                category: "Branding",
                images: [
                    "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&auto=format&fit=crop&q=80"
                ],
                description: "Complete brand identity redesign for TechFlow, a leading technology solutions company. The project included logo design, color palette development, typography selection, and comprehensive brand guidelines that established a modern, trustworthy visual identity.",
                technologies: ["Adobe Illustrator", "Photoshop", "InDesign", "Figma", "Brand Strategy"],
                liveUrl: "https://techflow-demo.com",
                codeUrl: null
            },
            {
                title: "E-Commerce Platform",
                category: "Web Design",
                images: [
                    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1556742111-a301076d9d18?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=800&auto=format&fit=crop&q=80"
                ],
                description: "A modern e-commerce platform built with React and Node.js, featuring real-time inventory management, secure payment processing, and responsive design. The platform achieved a 40% increase in conversion rates.",
                technologies: ["React", "Node.js", "MongoDB", "Stripe", "AWS"],
                liveUrl: "https://ecommerce-demo.com",
                codeUrl: "https://github.com/sarvion/ecommerce-platform"
            },
            {
                title: "Summer Campaign",
                category: "Campaigns",
                images: [
                    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&auto=format&fit=crop&q=80"
                ],
                description: "Multi-channel marketing campaign for a summer product launch that reached over 500K users across social media, email, and paid advertising. The campaign generated 150% ROI and increased brand awareness by 85%.",
                technologies: ["Social Media Marketing", "Google Ads", "Email Marketing", "Analytics", "Content Creation"],
                liveUrl: "https://summer-campaign.com",
                codeUrl: null
            },
            {
                title: "Mobile App Design",
                category: "Digital",
                images: [
                    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop&q=80"
                ],
                description: "User-centered design for a fitness tracking mobile app, focusing on intuitive navigation and engaging user experience. The app design received a 4.8-star rating and 50K+ downloads in the first month.",
                technologies: ["Figma", "Sketch", "Principle", "InVision", "User Research"],
                liveUrl: "https://fitness-app-demo.com",
                codeUrl: null
            },
            {
                title: "Luxury Brand Identity",
                category: "Branding",
                images: [
                    "https://images.unsplash.com/photo-1618220179428-22790b1f7fa0?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1506629905607-0b5ab9a9e21a?w=800&auto=format&fit=crop&q=80"
                ],
                description: "Premium visual language development for a luxury fashion brand. The identity captured elegance and sophistication while maintaining modern appeal, resulting in a 60% increase in brand recognition.",
                technologies: ["Adobe Creative Suite", "Typography", "Color Theory", "Brand Strategy", "Print Design"],
                liveUrl: "https://luxury-brand.com",
                codeUrl: null
            },
            {
                title: "Corporate Website",
                category: "Web Design",
                images: [
                    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&auto=format&fit=crop&q=80"
                ],
                description: "Enterprise platform redesign for a Fortune 500 company, featuring modern UI/UX, improved performance, and enhanced user engagement. The new site increased user session time by 45%.",
                technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Performance Optimization"],
                liveUrl: "https://corporate-demo.com",
                codeUrl: "https://github.com/sarvion/corporate-website"
            },
            {
                title: "AR Experience",
                category: "Digital",
                images: [
                    "https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1592478411213-6153e4ebc696?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop&q=80"
                ],
                description: "Immersive augmented reality experience for product visualization. Users can interact with 3D models in real-time, leading to a 30% increase in product inquiries and sales conversions.",
                technologies: ["AR.js", "Three.js", "WebGL", "React", "Mobile Optimization"],
                liveUrl: "https://ar-experience-demo.com",
                codeUrl: "https://github.com/sarvion/ar-experience"
            },
            {
                title: "Product Launch",
                category: "Campaigns",
                images: [
                    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&auto=format&fit=crop&q=80"
                ],
                description: "Integrated campaign strategy for a major product launch, combining digital marketing, influencer partnerships, and experiential events. The campaign achieved 2M+ impressions and 25% market share growth.",
                technologies: ["Campaign Strategy", "Influencer Marketing", "Event Planning", "Content Marketing", "PR"],
                liveUrl: "https://product-launch.com",
                codeUrl: null
            },
            {
                title: "Portfolio Website",
                category: "Web Design",
                images: [
                    "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&auto=format&fit=crop&q=80",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80"
                ],
                description: "Creative showcase platform for a design studio, featuring interactive galleries, smooth animations, and optimized performance. The site won a Web Design Award and increased client inquiries by 80%.",
                technologies: ["HTML5", "CSS3", "JavaScript", "GSAP", "Performance Optimization"],
                liveUrl: "https://portfolio-demo.com",
                codeUrl: "https://github.com/sarvion/portfolio-website"
            }
        ];
    }
}

// Initialize modal when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioModal();
});
