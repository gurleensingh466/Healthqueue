/* =================================
   HealthQueue - Animation Controllers
   Dynamic UI effects and interactions
   ================================= */

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
});

// Main initialization
function initializeAnimations() {
    setupScrollAnimations();
    setupHoverEffects();
    setupButtonRipples();
    setupCountUpAnimations();
    setupProgressBars();
    setupParallaxEffects();
    console.log('✨ Animations initialized');
}

// ==================
// SCROLL ANIMATIONS
// ==================

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add delay for staggered effect
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                
                // Unobserve after animation
                animationObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        animationObserver.observe(card);
    });
    
    // Observe steps
    document.querySelectorAll('.step').forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(30px)';
        step.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        animationObserver.observe(step);
    });
}

// ==================
// HOVER EFFECTS
// ==================

function setupHoverEffects() {
    // Feature cards 3D tilt effect
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
    
    // Button glow effect
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
}

// ==================
// RIPPLE EFFECTS
// ==================

function setupButtonRipples() {
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
                animation: ripple 0.6s ease-out;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// ==================
// COUNT UP ANIMATIONS
// ==================

function setupCountUpAnimations() {
    const countElements = document.querySelectorAll('.stat-number');
    
    const countUpObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCountUp(entry.target);
                countUpObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    countElements.forEach(el => countUpObserver.observe(el));
}

function animateCountUp(element) {
    const text = element.textContent;
    const match = text.match(/(\d+(?:,\d+)*)/);
    
    if (!match) return;
    
    const numStr = match[1].replace(/,/g, '');
    const target = parseInt(numStr);
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        const formattedNum = Math.floor(current).toLocaleString();
        element.textContent = text.replace(/\d+(?:,\d+)*/, formattedNum);
    }, 16);
}

// ==================
// PROGRESS BARS
// ==================

function setupProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetWidth = bar.getAttribute('data-progress') || '100%';
                
                setTimeout(() => {
                    bar.style.width = targetWidth;
                }, 200);
                
                progressObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => {
        bar.style.width = '0%';
        bar.style.transition = 'width 1.5s ease-out';
        progressObserver.observe(bar);
    });
}

// ==================
// PARALLAX EFFECTS
// ==================

function setupParallaxEffects() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-parallax') || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// ==================
// SCROLL PROGRESS BAR
// ==================

function createScrollProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, #3b82f6, #22c55e);
        z-index: 9999;
        width: 0%;
        transition: width 0.2s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Initialize scroll progress on page load
createScrollProgressBar();

// ==================
// LOADING ANIMATIONS
// ==================

function showLoadingSpinner(container) {
    const spinner = document.createElement('div');
    spinner.className = 'loading-spinner';
    spinner.style.cssText = `
        width: 50px;
        height: 50px;
        border: 4px solid rgba(59, 130, 246, 0.2);
        border-top-color: #3b82f6;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
        margin: 40px auto;
    `;
    container.appendChild(spinner);
    return spinner;
}

function hideLoadingSpinner(spinner) {
    if (spinner) {
        spinner.style.opacity = '0';
        setTimeout(() => spinner.remove(), 300);
    }
}

// ==================
// TOAST NOTIFICATIONS
// ==================

function createToast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        info: 'fa-info-circle',
        warning: 'fa-exclamation-triangle'
    };
    
    const colors = {
        success: '#22c55e',
        error: '#ef4444',
        info: '#3b82f6',
        warning: '#f59e0b'
    };
    
    toast.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
    `;
    
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: ${colors[type]};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        font-weight: 500;
        z-index: 10000;
        animation: slideInNotification 0.3s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutNotification 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// ==================
// MODAL ANIMATIONS
// ==================

function openModal(modalElement) {
    modalElement.style.display = 'flex';
    modalElement.style.animation = 'modalFadeIn 0.3s ease';
    
    const modalContent = modalElement.querySelector('.modal-content');
    if (modalContent) {
        modalContent.style.animation = 'modalSlideIn 0.3s ease';
    }
    
    document.body.style.overflow = 'hidden';
}

function closeModal(modalElement) {
    const modalContent = modalElement.querySelector('.modal-content');
    if (modalContent) {
        modalContent.style.animation = 'modalSlideIn 0.3s ease reverse';
    }
    
    setTimeout(() => {
        modalElement.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// ==================
// SKELETON LOADING
// ==================

function createSkeletonLoader(container, count = 3) {
    for (let i = 0; i < count; i++) {
        const skeleton = document.createElement('div');
        skeleton.className = 'skeleton';
        skeleton.style.cssText = `
            height: 100px;
            margin: 16px 0;
            border-radius: 12px;
            background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
        `;
        container.appendChild(skeleton);
    }
}

function removeSkeletonLoaders(container) {
    container.querySelectorAll('.skeleton').forEach(skeleton => {
        skeleton.style.opacity = '0';
        setTimeout(() => skeleton.remove(), 300);
    });
}

// ==================
// EXPORT FUNCTIONS
// ==================

window.HealthQueueAnimations = {
    showLoadingSpinner,
    hideLoadingSpinner,
    createToast,
    openModal,
    closeModal,
    createSkeletonLoader,
    removeSkeletonLoaders,
    animateCountUp
};

console.log('✨ Animation controllers loaded');
