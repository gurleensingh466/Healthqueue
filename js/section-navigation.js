/* =====================================================
   SECTION NAVIGATION COMPONENT
   Navigation system for Nurse/Patient sections
   ===================================================== */

class SectionNavigation {
    constructor() {
        this.currentSection = this.detectSection();
        this.init();
    }
    
    detectSection() {
        const path = window.location.pathname;
        
        // Nurse section pages
        if (path.includes('nurse-dashboard') || 
            path.includes('analytics') ||
            path.includes('patient-history') && path.includes('manage')) {
            return 'nurse';
        }
        
        // Patient section pages
        if (path.includes('patient-portal') ||
            path.includes('patient-registration') && !path.includes('admin')) {
            return 'patient';
        }
        
        // Default to homepage
        return 'home';
    }
    
    init() {
        this.injectNavigationBar();
    }
    
    injectNavigationBar() {
        // Create navigation bar
        const nav = document.createElement('div');
        nav.className = 'section-navigation-bar';
        nav.innerHTML = this.getNavigationHTML();
        
        // Insert at top of body
        document.body.insertBefore(nav, document.body.firstChild);
        
        // Add styles
        this.injectStyles();
    }
    
    getNavigationHTML() {
        return `
            <div class="section-nav-container">
                <div class="section-nav-brand">
                    <i class="fas fa-heartbeat"></i>
                    <span>HealthQueue</span>
                </div>
                
                <div class="section-nav-links">
                    <a href="index.html" class="section-nav-link ${this.currentSection === 'home' ? 'active' : ''}">
                        <i class="fas fa-home"></i>
                        <span>Home</span>
                    </a>
                    
                    <a href="nurse-dashboard.html" class="section-nav-link ${this.currentSection === 'nurse' ? 'active' : ''}">
                        <i class="fas fa-user-nurse"></i>
                        <span>Nurse Section</span>
                    </a>
                    
                    <a href="patient-portal.html" class="section-nav-link ${this.currentSection === 'patient' ? 'active' : ''}">
                        <i class="fas fa-user"></i>
                        <span>Patient Section</span>
                    </a>
                </div>
                
                <div class="section-nav-actions">
                    <button class="section-nav-btn" onclick="window.SectionNavigation.toggleLanguage()">
                        <i class="fas fa-language"></i>
                    </button>
                    <button class="section-nav-btn" onclick="window.SectionNavigation.toggleHelp()">
                        <i class="fas fa-question-circle"></i>
                    </button>
                </div>
            </div>
        `;
    }
    
    injectStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .section-navigation-bar {
                position: sticky;
                top: 0;
                z-index: 9999;
                background: white;
                border-bottom: 1px solid #e2e8f0;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
            }
            
            .section-nav-container {
                max-width: 1400px;
                margin: 0 auto;
                padding: 12px 24px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 24px;
            }
            
            .section-nav-brand {
                display: flex;
                align-items: center;
                gap: 12px;
                font-size: 20px;
                font-weight: 700;
                color: #3b82f6;
            }
            
            .section-nav-brand i {
                font-size: 24px;
            }
            
            .section-nav-links {
                display: flex;
                gap: 8px;
                flex: 1;
                justify-content: center;
            }
            
            .section-nav-link {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 10px 20px;
                border-radius: 8px;
                text-decoration: none;
                color: #64748b;
                font-weight: 500;
                transition: all 0.3s ease;
                border: 2px solid transparent;
            }
            
            .section-nav-link:hover {
                background: #f8fafc;
                color: #3b82f6;
            }
            
            .section-nav-link.active {
                background: #eff6ff;
                color: #3b82f6;
                border-color: #bfdbfe;
            }
            
            .section-nav-link i {
                font-size: 16px;
            }
            
            .section-nav-actions {
                display: flex;
                gap: 8px;
            }
            
            .section-nav-btn {
                width: 40px;
                height: 40px;
                border-radius: 8px;
                border: 1px solid #e2e8f0;
                background: white;
                color: #64748b;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
            }
            
            .section-nav-btn:hover {
                background: #f8fafc;
                color: #3b82f6;
                border-color: #3b82f6;
            }
            
            @media (max-width: 768px) {
                .section-nav-container {
                    flex-wrap: wrap;
                    padding: 12px 16px;
                }
                
                .section-nav-links {
                    order: 3;
                    width: 100%;
                    justify-content: space-between;
                    margin-top: 12px;
                    padding-top: 12px;
                    border-top: 1px solid #e2e8f0;
                }
                
                .section-nav-link span {
                    display: none;
                }
                
                .section-nav-link {
                    flex: 1;
                    justify-content: center;
                    padding: 10px;
                }
                
                .section-nav-link i {
                    font-size: 20px;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    toggleLanguage() {
        // Trigger existing language selector if available
        if (window.HealthQueue && window.HealthQueue.changeLanguage) {
            const langs = ['en', 'hi', 'bn', 'ta', 'te'];
            const currentLang = localStorage.getItem('healthqueue_language') || 'en';
            const currentIndex = langs.indexOf(currentLang);
            const nextLang = langs[(currentIndex + 1) % langs.length];
            
            window.HealthQueue.changeLanguage(nextLang);
            
            this.showToast(`Language changed to ${this.getLanguageName(nextLang)}`, 'info');
        } else {
            this.showToast('Language selection available in registration form', 'info');
        }
    }
    
    getLanguageName(code) {
        const names = {
            'en': 'English',
            'hi': 'हिंदी',
            'bn': 'বাংলা',
            'ta': 'தமிழ்',
            'te': 'తెలుగు'
        };
        return names[code] || code;
    }
    
    toggleHelp() {
        const helpContent = this.getHelpContent();
        
        const modal = document.createElement('div');
        modal.className = 'help-modal';
        modal.innerHTML = `
            <div class="help-modal-overlay" onclick="this.parentElement.remove()"></div>
            <div class="help-modal-content">
                <div class="help-modal-header">
                    <h2><i class="fas fa-question-circle"></i> Help & Guide</h2>
                    <button onclick="this.closest('.help-modal').remove()" class="help-close-btn">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="help-modal-body">
                    ${helpContent}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        this.injectHelpModalStyles();
    }
    
    getHelpContent() {
        if (this.currentSection === 'nurse') {
            return `
                <h3><i class="fas fa-user-nurse"></i> Nurse Section Guide</h3>
                <ul>
                    <li><strong>Dashboard:</strong> View and manage patient queue</li>
                    <li><strong>Call Next:</strong> Call the next patient for consultation</li>
                    <li><strong>Time Management:</strong> Adjust delays and schedule breaks</li>
                    <li><strong>Patient History:</strong> Access complete medical records</li>
                    <li><strong>Doctor Directory:</strong> Manage doctor availability</li>
                    <li><strong>Analytics:</strong> View queue statistics and trends</li>
                </ul>
                
                <h3><i class="fas fa-clock"></i> Time Management Tips</h3>
                <ul>
                    <li>Use <strong>+5, +10, +15</strong> buttons for quick delay adjustments</li>
                    <li>Schedule breaks in advance to notify patients automatically</li>
                    <li>Start consultation timer to track actual durations</li>
                    <li>System auto-calculates average from last 20 consultations</li>
                </ul>
            `;
        } else if (this.currentSection === 'patient') {
            return `
                <h3><i class="fas fa-user"></i> Patient Portal Guide</h3>
                <ul>
                    <li><strong>Check Status:</strong> Enter token number to see wait time</li>
                    <li><strong>Medical History:</strong> View your consultations and prescriptions</li>
                    <li><strong>Find Doctor:</strong> Search specialists by disease or name</li>
                    <li><strong>Get Token:</strong> Register to join the queue</li>
                </ul>
                
                <h3><i class="fab fa-whatsapp"></i> WhatsApp Notifications</h3>
                <ul>
                    <li>You'll receive updates as your turn approaches</li>
                    <li>Notifications sent when 3 patients are ahead</li>
                    <li>Urgent alert when you're next in line</li>
                    <li>Time updates if delays or breaks occur</li>
                </ul>
            `;
        } else {
            return `
                <h3><i class="fas fa-home"></i> HealthQueue System</h3>
                <p>Welcome to HealthQueue - Smart queue management for rural healthcare.</p>
                
                <h3><i class="fas fa-user-nurse"></i> For Healthcare Staff</h3>
                <p>Access the <strong>Nurse Section</strong> to manage patient queues, track consultations, and control wait times.</p>
                
                <h3><i class="fas fa-user"></i> For Patients</h3>
                <p>Visit the <strong>Patient Section</strong> to check your queue status, view medical history, and find doctors.</p>
                
                <h3><i class="fas fa-question-circle"></i> Need Help?</h3>
                <p>Contact the reception desk or call the helpline for assistance.</p>
            `;
        }
    }
    
    injectHelpModalStyles() {
        if (document.getElementById('help-modal-styles')) return;
        
        const style = document.createElement('style');
        style.id = 'help-modal-styles';
        style.textContent = `
            .help-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 99999;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
            }
            
            .help-modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(4px);
            }
            
            .help-modal-content {
                position: relative;
                background: white;
                border-radius: 16px;
                max-width: 600px;
                width: 100%;
                max-height: 80vh;
                overflow: hidden;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                animation: modalSlideIn 0.3s ease;
            }
            
            @keyframes modalSlideIn {
                from {
                    opacity: 0;
                    transform: translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .help-modal-header {
                padding: 24px;
                border-bottom: 1px solid #e2e8f0;
                display: flex;
                align-items: center;
                justify-content: space-between;
                background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
            }
            
            .help-modal-header h2 {
                margin: 0;
                font-size: 24px;
                color: #1e40af;
                display: flex;
                align-items: center;
                gap: 12px;
            }
            
            .help-close-btn {
                width: 40px;
                height: 40px;
                border: none;
                background: white;
                border-radius: 8px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #64748b;
                transition: all 0.3s ease;
            }
            
            .help-close-btn:hover {
                background: #1e40af;
                color: white;
            }
            
            .help-modal-body {
                padding: 24px;
                overflow-y: auto;
                max-height: calc(80vh - 90px);
            }
            
            .help-modal-body h3 {
                color: #1e293b;
                margin-top: 24px;
                margin-bottom: 12px;
                display: flex;
                align-items: center;
                gap: 8px;
            }
            
            .help-modal-body h3:first-child {
                margin-top: 0;
            }
            
            .help-modal-body ul {
                list-style: none;
                padding: 0;
                margin: 0 0 16px 0;
            }
            
            .help-modal-body li {
                padding: 8px 0 8px 28px;
                position: relative;
                color: #475569;
                line-height: 1.6;
            }
            
            .help-modal-body li:before {
                content: "✓";
                position: absolute;
                left: 0;
                color: #22c55e;
                font-weight: 700;
            }
            
            .help-modal-body p {
                color: #64748b;
                line-height: 1.6;
                margin: 8px 0;
            }
            
            .help-modal-body strong {
                color: #3b82f6;
            }
        `;
        document.head.appendChild(style);
    }
    
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = 'toast toast-' + type + ' show';
        toast.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.SectionNavigation = new SectionNavigation();
    });
} else {
    window.SectionNavigation = new SectionNavigation();
}

console.log('✅ Section Navigation system loaded');
