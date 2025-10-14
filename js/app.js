/* =================================
   HealthQueue - Main Application Logic
   Queue Management System
   ================================= */

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

// App State Management
const AppState = {
    currentUser: null,
    patients: [],
    followUps: [],
    isOffline: !navigator.onLine
};

// Initialize Application
function initializeApp() {
    console.log('🏥 HealthQueue Initialized');
    
    // Load data from LocalStorage
    loadFromLocalStorage();
    
    // Setup offline detection
    setupOfflineDetection();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Setup navigation
    setupNavigation();
    
    // Display current stats
    updateStats();
}

// ==================
// LOCAL STORAGE MANAGEMENT
// ==================

function loadFromLocalStorage() {
    try {
        const patients = localStorage.getItem('healthqueue_patients');
        const followUps = localStorage.getItem('healthqueue_followups');
        
        AppState.patients = patients ? JSON.parse(patients) : [];
        AppState.followUps = followUps ? JSON.parse(followUps) : [];
        
        console.log('✅ Data loaded from LocalStorage');
    } catch (error) {
        console.error('❌ Error loading data:', error);
    }
}

function saveToLocalStorage() {
    try {
        localStorage.setItem('healthqueue_patients', JSON.stringify(AppState.patients));
        localStorage.setItem('healthqueue_followups', JSON.stringify(AppState.followUps));
        console.log('💾 Data saved to LocalStorage');
    } catch (error) {
        console.error('❌ Error saving data:', error);
    }
}

// ==================
// PATIENT MANAGEMENT
// ==================

class Patient {
    constructor(name, age, gender, phone, symptoms) {
        this.id = Date.now();
        this.token = this.generateToken();
        this.name = name;
        this.age = age;
        this.gender = gender;
        this.phone = phone;
        this.symptoms = symptoms;
        this.registrationTime = new Date();
        this.status = 'waiting'; // waiting, in-progress, completed
        this.position = AppState.patients.filter(p => p.status === 'waiting').length + 1;
        this.estimatedWaitTime = this.calculateWaitTime();
    }
    
    generateToken() {
        const prefix = 'HQ';
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        return `${prefix}${randomNum}`;
    }
    
    calculateWaitTime() {
        const avgConsultTime = 15; // minutes per patient
        const waitingPatients = AppState.patients.filter(p => p.status === 'waiting').length;
        return waitingPatients * avgConsultTime;
    }
}

function registerPatient(patientData) {
    const newPatient = new Patient(
        patientData.name,
        patientData.age,
        patientData.gender,
        patientData.phone,
        patientData.symptoms
    );
    
    AppState.patients.push(newPatient);
    saveToLocalStorage();
    
    console.log('✅ Patient registered:', newPatient);
    return newPatient;
}

function getPatientByToken(token) {
    return AppState.patients.find(p => p.token === token);
}

function updatePatientStatus(patientId, newStatus) {
    const patient = AppState.patients.find(p => p.id === patientId);
    if (patient) {
        patient.status = newStatus;
        if (newStatus === 'completed') {
            patient.completionTime = new Date();
        }
        saveToLocalStorage();
        updateStats();
        console.log(`✅ Patient ${patientId} status updated to ${newStatus}`);
    }
}

function getWaitingPatients() {
    return AppState.patients.filter(p => p.status === 'waiting')
        .sort((a, b) => new Date(a.registrationTime) - new Date(b.registrationTime));
}

function getTodayPatients() {
    const today = new Date().toDateString();
    return AppState.patients.filter(p => 
        new Date(p.registrationTime).toDateString() === today
    );
}

// ==================
// FOLLOW-UP MANAGEMENT
// ==================

class FollowUp {
    constructor(patientId, patientName, phone, followUpDate, notes) {
        this.id = Date.now();
        this.patientId = patientId;
        this.patientName = patientName;
        this.phone = phone;
        this.followUpDate = followUpDate;
        this.notes = notes;
        this.reminderSent = false;
        this.completed = false;
        this.createdAt = new Date();
    }
}

function addFollowUp(followUpData) {
    const newFollowUp = new FollowUp(
        followUpData.patientId,
        followUpData.patientName,
        followUpData.phone,
        followUpData.followUpDate,
        followUpData.notes
    );
    
    AppState.followUps.push(newFollowUp);
    saveToLocalStorage();
    
    console.log('✅ Follow-up added:', newFollowUp);
    return newFollowUp;
}

function getUpcomingFollowUps() {
    const today = new Date();
    return AppState.followUps.filter(f => {
        const followUpDate = new Date(f.followUpDate);
        return followUpDate >= today && !f.completed;
    }).sort((a, b) => new Date(a.followUpDate) - new Date(b.followUpDate));
}

function sendFollowUpReminder(followUpId) {
    const followUp = AppState.followUps.find(f => f.id === followUpId);
    if (followUp) {
        followUp.reminderSent = true;
        saveToLocalStorage();
        
        // Simulate SMS/IVR reminder
        console.log(`📱 Reminder sent to ${followUp.phone} for ${followUp.patientName}`);
        showNotification('Reminder sent successfully!', 'success');
    }
}

// ==================
// STATISTICS & ANALYTICS
// ==================

function updateStats() {
    const todayPatients = getTodayPatients();
    const waitingPatients = getWaitingPatients();
    const avgWaitTime = calculateAverageWaitTime();
    const followUpRate = calculateFollowUpRate();
    
    // Update UI if elements exist
    updateStatElement('total-patients-today', todayPatients.length);
    updateStatElement('waiting-patients', waitingPatients.length);
    updateStatElement('avg-wait-time', `${avgWaitTime} min`);
    updateStatElement('followup-rate', `${followUpRate}%`);
}

function updateStatElement(elementId, value) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = value;
    }
}

function calculateAverageWaitTime() {
    const completed = AppState.patients.filter(p => p.status === 'completed' && p.completionTime);
    if (completed.length === 0) return 45; // Default value
    
    const totalWait = completed.reduce((sum, patient) => {
        const wait = (new Date(patient.completionTime) - new Date(patient.registrationTime)) / 60000;
        return sum + wait;
    }, 0);
    
    return Math.round(totalWait / completed.length);
}

function calculateFollowUpRate() {
    const totalFollowUps = AppState.followUps.length;
    if (totalFollowUps === 0) return 95; // Default value
    
    const completed = AppState.followUps.filter(f => f.completed).length;
    return Math.round((completed / totalFollowUps) * 100);
}

// ==================
// OFFLINE SUPPORT
// ==================

function setupOfflineDetection() {
    window.addEventListener('online', () => {
        AppState.isOffline = false;
        console.log('🌐 Back online');
        showNotification('Connection restored', 'success');
        syncOfflineData();
    });
    
    window.addEventListener('offline', () => {
        AppState.isOffline = true;
        console.log('📴 Offline mode activated');
        showNotification('Working offline', 'info');
    });
}

function syncOfflineData() {
    // Simulate syncing data when back online
    console.log('🔄 Syncing offline data...');
    setTimeout(() => {
        console.log('✅ Data synced successfully');
        showNotification('Data synced', 'success');
    }, 1000);
}

// ==================
// UI HELPERS
// ==================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${getNotificationColor(type)};
        color: white;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 500;
        animation: slideInNotification 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutNotification 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        info: 'info-circle',
        warning: 'exclamation-triangle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        success: '#22c55e',
        error: '#ef4444',
        info: '#3b82f6',
        warning: '#f59e0b'
    };
    return colors[type] || '#3b82f6';
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function formatTime(date) {
    return new Date(date).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// ==================
// SCROLL ANIMATIONS
// ==================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all elements with animation classes
    document.querySelectorAll('.animate-on-scroll, .animate-slide-left, .animate-slide-right, .animate-scale').forEach(el => {
        observer.observe(el);
    });
}

// ==================
// NAVIGATION
// ==================

function setupNavigation() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==================
// EXPORT FOR OTHER MODULES
// ==================

window.HealthQueue = {
    AppState,
    registerPatient,
    updatePatientStatus,
    getWaitingPatients,
    getTodayPatients,
    addFollowUp,
    getUpcomingFollowUps,
    sendFollowUpReminder,
    updateStats,
    showNotification,
    formatDate,
    formatTime
};

console.log('✅ HealthQueue App Core Loaded');
