// DOM Elements
const header = document.getElementById('header');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

// State
let isMenuOpen = false;
let isFormSubmitting = false;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Main initialization function
function initializeApp() {
    setupEventListeners();
    setupScrollAnimations();
    setupActiveNavigation();
    createFireworksEffect();
    setupKeyboardNavigation();
    showWelcomeMessage();
}

// Event Listeners Setup
function setupEventListeners() {
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // Navigation links
    const navLinksElements = document.querySelectorAll('.nav-link');
    navLinksElements.forEach(link => {
        link.addEventListener('click', handleNavLinkClick);
    });
    
    // Footer links
    const footerLinks = document.querySelectorAll('.footer-links a');
    footerLinks.forEach(link => {
        link.addEventListener('click', handleNavLinkClick);
    });
    
    // Contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Scroll effects
    window.addEventListener('scroll', handleScroll);
    
    // Resize handling
    window.addEventListener('resize', handleResize);
    
    // Gallery interactions
    setupGalleryInteractions();
    
    // Quote card interactions
    setupQuoteInteractions();
}

// Mobile Menu Functions
function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    
    if (isMenuOpen) {
        navLinks.classList.add('active');
        mobileMenuBtn.classList.add('active');
        document.body.style.overflow = 'hidden';
    } else {
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function closeMobileMenu() {
    if (isMenuOpen) {
        isMenuOpen = false;
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Navigation Functions
function handleNavLinkClick(e) {
    e.preventDefault();
    const targetId = e.target.getAttribute('href').substring(1);
    scrollToSection(targetId);
    closeMobileMenu();
}

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = header.offsetHeight;
        const elementPosition = element.offsetTop - headerHeight;
        
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}

// Scroll Effects
function handleScroll() {
    const scrollY = window.scrollY;
    
    // Header scroll effect
    if (scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Update active navigation
    updateActiveNavigation();
}

function handleResize() {
    // Close mobile menu on resize
    if (window.innerWidth >= 768 && isMenuOpen) {
        closeMobileMenu();
    }
}

// Active Navigation
function setupActiveNavigation() {
    updateActiveNavigation();
}

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinksElements = document.querySelectorAll('.nav-link');
    
    let current = '';
    const headerHeight = header.offsetHeight;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - headerHeight - 50;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinksElements.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Scroll Animations
function setupScrollAnimations() {
    // Timeline animations
    animateTimelineOnScroll();
    
    // General scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for fade-in animation
    const animatedElements = document.querySelectorAll('.gallery-item, .quote-card, .contact-item');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

function animateTimelineOnScroll() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    });
    
    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });
}

// Gallery Interactions
function setupGalleryInteractions() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('.gallery-title').textContent;
            const description = this.querySelector('.gallery-description').textContent;
            
            // Create a simple modal effect
            showGalleryModal(title, description);
        });
        
        // Hover effect for desktop
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-10px)';
        });
    });
}

function showGalleryModal(title, description) {
    // Simple alert for now - could be enhanced with a proper modal
    const message = `${title}\n\n${description}\n\nThank you for exploring our gallery of freedom! 🇮🇳`;
    alert(message);
}

// Quote Interactions
function setupQuoteInteractions() {
    const quoteCards = document.querySelectorAll('.quote-card');
    
    quoteCards.forEach(card => {
        card.addEventListener('click', function() {
            const quote = this.querySelector('.quote-text').textContent;
            const author = this.querySelector('.author-name').textContent;
            
            // Copy to clipboard if supported
            if (navigator.clipboard) {
                const text = `"${quote}" - ${author}`;
                navigator.clipboard.writeText(text).then(() => {
                    showNotification('Quote copied to clipboard!', 'success');
                });
            } else {
                showNotification('Click to remember this inspiring quote!', 'info');
            }
        });
    });
}

// Form Handling
function handleFormSubmit(e) {
    e.preventDefault();
    
    if (isFormSubmitting) return;
    
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name').trim(),
        email: formData.get('email').trim(),
        subject: formData.get('subject').trim(),
        message: formData.get('message').trim()
    };
    
    // Validate form
    if (!validateForm(data)) {
        return;
    }
    
    // Submit form
    submitForm(data);
}

function validateForm(data) {
    const errors = [];
    
    if (!data.name || data.name.length < 2) {
        errors.push('Please enter a valid name (at least 2 characters)');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (!data.subject || data.subject.length < 3) {
        errors.push('Please enter a subject (at least 3 characters)');
    }
    
    if (!data.message || data.message.length < 10) {
        errors.push('Please enter a message (at least 10 characters)');
    }
    
    if (errors.length > 0) {
        showNotification(errors.join('\n'), 'error');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function submitForm(data) {
    isFormSubmitting = true;
    updateSubmitButton(true);
    
    // Simulate form submission delay
    setTimeout(() => {
        // Success message
        const successMessage = `Thank you ${data.name}! 🇮🇳\n\nYour Independence Day message has been received. Your patriotic thoughts and stories help keep the spirit of freedom alive.\n\nJai Hind!`;
        
        showNotification(successMessage, 'success');
        
        // Reset form
        contactForm.reset();
        
        // Reset button
        isFormSubmitting = false;
        updateSubmitButton(false);
        
        // Scroll to top of contact section
        scrollToSection('contact');
        
    }, 2000); // 2 second delay to simulate server processing
}

function updateSubmitButton(isSubmitting) {
    const buttonText = submitBtn.querySelector('.button-text');
    const buttonIcon = submitBtn.querySelector('.button-icon');
    
    if (isSubmitting) {
        buttonText.textContent = 'Sending Message...';
        buttonIcon.textContent = '⏳';
        submitBtn.disabled = true;
    } else {
        buttonText.textContent = 'Send Message';
        buttonIcon.textContent = '📨';
        submitBtn.disabled = false;
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 10000;
        max-width: 350px;
        font-size: 0.9rem;
        line-height: 1.4;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        white-space: pre-line;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, type === 'success' ? 4000 : 3000);
}

// Fireworks Effect
function createFireworksEffect() {
    const colors = ['#FF9933', '#FFFFFF', '#138808', '#000080'];
    
    function createFirework() {
        const firework = document.createElement('div');
        firework.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            left: ${Math.random() * window.innerWidth}px;
            top: ${Math.random() * window.innerHeight}px;
            pointer-events: none;
            z-index: 9999;
            animation: firework 2s ease-out forwards;
        `;
        
        document.body.appendChild(firework);
        
        setTimeout(() => {
            if (firework.parentNode) {
                firework.parentNode.removeChild(firework);
            }
        }, 2000);
    }
    
    // Create fireworks at intervals
    setInterval(createFirework, 4000);
    
    // Add firework animation CSS
    if (!document.querySelector('#firework-styles')) {
        const style = document.createElement('style');
        style.id = 'firework-styles';
        style.textContent = `
            @keyframes firework {
                0% {
                    transform: scale(0);
                    opacity: 1;
                }
                50% {
                    transform: scale(1.5);
                    opacity: 1;
                }
                100% {
                    transform: scale(3);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Keyboard Navigation
function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        const sections = ['home', 'timeline', 'gallery', 'quotes', 'contact'];
        const currentSection = getCurrentSection();
        const currentIndex = sections.indexOf(currentSection);
        
        switch(e.key) {
            case 'ArrowDown':
                e.preventDefault();
                const nextIndex = (currentIndex + 1) % sections.length;
                scrollToSection(sections[nextIndex]);
                break;
                
            case 'ArrowUp':
                e.preventDefault();
                const prevIndex = currentIndex === 0 ? sections.length - 1 : currentIndex - 1;
                scrollToSection(sections[prevIndex]);
                break;
                
            case 'Home':
                e.preventDefault();
                scrollToSection('home');
                break;
                
            case 'End':
                e.preventDefault();
                scrollToSection('contact');
                break;
                
            case 'Escape':
                if (isMenuOpen) {
                    closeMobileMenu();
                }
                break;
        }
    });
}

function getCurrentSection() {
    const sections = document.querySelectorAll('section[id]');
    let current = 'home';
    const headerHeight = header.offsetHeight;
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= headerHeight + 50 && rect.bottom >= headerHeight + 50) {
            current = section.id;
        }
    });
    
    return current;
}

// Utility Functions
function showWelcomeMessage() {
    setTimeout(() => {
        console.log('🇮🇳 Welcome to Independence Day 2025! 🇮🇳');
        console.log('Celebrating 79 years of freedom, unity, and progress!');
        console.log('Use arrow keys to navigate between sections.');
        console.log('Jai Hind!');
    }, 1000);
}

// Performance optimizations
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

// Optimize scroll handler
const optimizedScrollHandler = throttle(handleScroll, 16);
window.removeEventListener('scroll', handleScroll);
window.addEventListener('scroll', optimizedScrollHandler);

// Interactive Elements Enhancement
function enhanceInteractivity() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.cta-button, .submit-btn');
    buttons.forEach(button => {
        button.addEventListener('click', createRippleEffect);
    });
    
    // Add hover sound effect (visual feedback)
    const interactiveElements = document.querySelectorAll('.gallery-item, .quote-card, .nav-link');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.2s ease';
        });
    });
}

function createRippleEffect(e) {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    `;
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 600);
}

// Add ripple animation CSS
if (!document.querySelector('#ripple-styles')) {
    const style = document.createElement('style');
    style.id = 'ripple-styles';
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize enhanced interactivity
document.addEventListener('DOMContentLoaded', enhanceInteractivity);

// Export functions for potential external use
window.IndependenceDay2025 = {
    scrollToSection,
    showNotification,
    getCurrentSection
};



