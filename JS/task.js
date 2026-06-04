// ===========================
// SKINCARE WEBSITE JAVASCRIPT
// ===========================

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initForms();
    initAnimations();
    initScrollEffects();
    initProductButtons();
    initBackToTopButton();
    console.log('LumiGlow website initialized successfully');
});

// ===========================
// NAVIGATION
// ===========================

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Prevent default jump for placeholder links
    document.querySelectorAll('a[href="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
        });
    });

    // Smooth scrolling for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    // Close mobile menu if open
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        const toggler = document.querySelector('.navbar-toggler');
                        if (toggler) {
                            toggler.click();
                        }
                    }
                    
                    // Smooth scroll
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Update active link
                    updateActiveLink(href);
                }
            }
        });
    });
    
    // Update active link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

function updateActiveLink(href) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === href) {
            link.classList.add('active');
        }
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 200)) {
            currentSection = section.getAttribute('id');
        }
    });
    
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
}

// ===========================
// FORMS HANDLING
// ===========================

function initForms() {
    // Newsletter Form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const emailInput = this.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    const form = this;
    
    // Validate email
    if (!email) {
        showNotification('Please enter an email address', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate submission
    const button = this.querySelector('button');
    const originalText = button.textContent;
    button.disabled = true;
    button.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Subscribing...';
    
    setTimeout(() => {
        showNotification('Successfully subscribed! Check your email for exclusive offers.', 'success');
        form.reset();
        button.disabled = false;
        button.textContent = originalText;
        
        // Store subscriber data
        const subscribers = JSON.parse(localStorage.getItem('subscribers') || '[]');
        subscribers.push({email: email, date: new Date().toLocaleString()});
        localStorage.setItem('subscribers', JSON.stringify(subscribers));
    }, 1500);
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const form = this;
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validation
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (name.length < 2) {
        showNotification('Name must be at least 2 characters long', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    if (message.length < 10) {
        showNotification('Message must be at least 10 characters long', 'error');
        return;
    }
    
    // Simulate submission
    const button = form.querySelector('button[type="submit"]');
    const originalText = button.textContent;
    button.disabled = true;
    button.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
    
    // Store form data (in a real app, this would send to a server)
    const formData = {
        name: name,
        email: email,
        subject: subject,
        message: message,
        timestamp: new Date().toLocaleString()
    };
    
    console.log('Form submitted:', formData);
    
    // Store messages in localStorage
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');
    messages.push(formData);
    localStorage.setItem('messages', JSON.stringify(messages));
    
    setTimeout(() => {
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        form.reset();
        button.disabled = false;
        button.textContent = originalText;
    }, 1500);
}

// ===========================
// UTILITY FUNCTIONS
// ===========================

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification alert alert-${type === 'success' ? 'success' : 'danger'} alert-dismissible fade show`;
    notification.setAttribute('role', 'alert');
    notification.innerHTML = `
        <strong>${type === 'success' ? 'Success!' : 'Error'}</strong> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 1050;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// ===========================
// SCROLL ANIMATIONS
// ===========================

function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    const elementsToObserve = document.querySelectorAll(
        '.hero-content, .text-center.mb-5, .product-card, .service-card, .testimonial-card, .blog-card, .about-media, .media-item, .animate-on-scroll'
    );
    
    elementsToObserve.forEach(element => {
        observer.observe(element);
    });
}

// ===========================
// PRODUCT FUNCTIONALITY
// ===========================

function initProductButtons() {
    const addToCartButtons = document.querySelectorAll('.product-card button.btn');

    addToCartButtons.forEach((button) => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            const productCard = this.closest('.product-card');
            if (!productCard) return;

            // More robust selectors because different pages use slightly different markup.
            const nameEl = productCard.querySelector('h5.product-title') || productCard.querySelector('h5');
            const priceEl = productCard.querySelector('.product-price') || productCard.querySelector('.h6');

            const productName = nameEl ? nameEl.textContent.trim() : 'Product';
            const price = priceEl ? priceEl.textContent.trim() : '';

            // Simple cart functionality
            const originalText = this.textContent;
            this.innerHTML = '<i class="fas fa-check"></i> Added to Cart';
            this.disabled = true;
            this.style.backgroundColor = '#28a745';

            showNotification(`${productName}${price ? ` (${price})` : ''} added to cart!`, 'success');

            // Add animation
            productCard.style.animation = 'pulse 0.5s ease';

            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
                this.style.backgroundColor = '';
                productCard.style.animation = '';
            }, 2000);
        });
    });
}

// ===========================
// NAVIGATION SCROLL EFFECT
// ===========================

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        if (!navbar.style.boxShadow) {
            navbar.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
        }
    } else {
        navbar.classList.remove('scrolled');
        navbar.style.boxShadow = '';
    }
});

// ===========================
// BACK TO TOP BUTTON
// ===========================

function initBackToTopButton() {
    // Create back to top button
    const backToTopButton = document.createElement('button');
    backToTopButton.id = 'backToTop';
    backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopButton.setAttribute('aria-label', 'Back to top');
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #2d6a4f 0%, #52b788 100%);
        color: white;
        border: none;
        cursor: pointer;
        display: none;
        z-index: 999;
        font-size: 1.2rem;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(backToTopButton);
    
    // Show/hide button based on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopButton.style.display = 'flex';
            backToTopButton.style.alignItems = 'center';
            backToTopButton.style.justifyContent = 'center';
        } else {
            backToTopButton.style.display = 'none';
        }
    });
    
    // Scroll to top on click
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    backToTopButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 8px 20px rgba(0,0,0,0.25)';
    });
    
    backToTopButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    });
}

// ===========================
// KEYBOARD NAVIGATION
// ===========================

document.addEventListener('keydown', function(e) {
    // ESC key to close modals or notifications
    if (e.key === 'Escape') {
        const notification = document.querySelector('.notification');
        if (notification) {
            notification.remove();
        }
    }
});

// ===========================
// PERFORMANCE OPTIMIZATION
// ===========================

// Lazy load images (if used)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
} else {
    document.querySelectorAll('img[data-src]').forEach(img => {
        img.src = img.dataset.src;
        img.classList.add('loaded');
    });
}

// ===========================
// ANIMATIONS HELPER
// ===========================

function initAnimations() {
    // Add animation styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(400px);
            }
        }
        
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(400px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// ===========================
// SMOOTH SCROLL POLYFILL
// ===========================

if (!('scrollBehavior' in document.documentElement.style)) {
    console.log('Smooth scroll not supported, using polyfill');
}

// ===========================
// ADDITIONAL UTILITIES
// ===========================

// Print current date in console
console.log('LumiGlow Skincare Website loaded at:', new Date().toLocaleString());
console.log('© 2024 LumiGlow. All rights reserved.');

// Debug mode (uncomment to enable)
// window.DEBUG = true;
