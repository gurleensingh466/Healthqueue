/* =====================================================
   PATIENT TIME DISPLAY
   Patient-facing real-time wait time displays
   ===================================================== */

class PatientTimeDisplay {
    constructor() {
        this.timeManager = window.TimeManager;
        this.autoRefreshInterval = null;
        
        console.log('👤 PatientTimeDisplay initialized');
    }
    
    /* ==========================================
       QUEUE DISPLAY WITH TIMES
       ========================================== */
    
    /**
     * Render patient queue with time information
     */
    renderPatientQueue(containerId, options = {}) {
        const container = document.getElementById(containerId);
        if (!container) {
            console.error('Container not found:', containerId);
            return;
        }
        
        const {
            showTimeSlots = true,
            showBreakdown = false,
            colorCoded = true,
            showPosition = true
        } = options;
        
        const queue = this.timeManager.queue;
        
        if (queue.length === 0) {
            container.innerHTML = `
                <div class="empty-queue">
                    <i class="fas fa-inbox"></i>
                    <p>No patients in queue</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = `
            <div class="patient-queue-list">
                ${queue.map(patient => this.renderPatientCard(patient, {
                    showTimeSlots,
                    showBreakdown,
                    colorCoded,
                    showPosition
                })).join('')}
            </div>
        `;
        
        // Start auto-refresh
        this.startAutoRefresh(containerId, options);
    }
    
    /**
     * Render individual patient card with time info
     */
    renderPatientCard(patient, options) {
        const {
            showTimeSlots = true,
            showBreakdown = false,
            colorCoded = true,
            showPosition = true
        } = options;
        
        // Determine color class based on wait time
        let colorClass = 'time-normal';
        if (colorCoded) {
            if (patient.estimatedWait <= 15) {
                colorClass = 'time-green';
            } else if (patient.estimatedWait <= 30) {
                colorClass = 'time-yellow';
            } else {
                colorClass = 'time-red';
            }
        }
        
        return `
            <div class="patient-card ${colorClass}" data-patient-id="${patient.id}">
                <div class="patient-header">
                    <div class="patient-token">
                        <i class="fas fa-ticket-alt"></i>
                        <span class="token-number">#${patient.token}</span>
                    </div>
                    <div class="patient-name">${patient.name}</div>
                    ${patient.category && patient.category !== 'regular' ? 
                        `<span class="patient-badge badge-${patient.category}">${patient.category}</span>` 
                        : ''}
                </div>
                
                <div class="patient-time-info">
                    <!-- Wait Time -->
                    <div class="time-stat primary">
                        <i class="fas fa-clock"></i>
                        <div class="time-content">
                            <div class="time-value">${patient.estimatedWait || 0} minutes</div>
                            <div class="time-label">Estimated Wait</div>
                        </div>
                    </div>
                    
                    ${showPosition ? `
                        <!-- Position Info -->
                        <div class="time-stat">
                            <i class="fas fa-users"></i>
                            <div class="time-content">
                                <div class="time-value">${patient.patientsAhead || 0} patients</div>
                                <div class="time-label">Ahead of You</div>
                            </div>
                        </div>
                    ` : ''}
                    
                    ${showTimeSlots ? `
                        <!-- Time Slot -->
                        <div class="time-slot">
                            <i class="fas fa-calendar-check"></i>
                            <span class="time-slot-text">${patient.estimatedTimeSlot || 'TBD'}</span>
                        </div>
                    ` : ''}
                </div>
                
                ${showBreakdown ? `
                    <div class="time-breakdown">
                        <div class="breakdown-title">Time Breakdown:</div>
                        <div class="breakdown-items">
                            <div class="breakdown-item">
                                <span>Base Time:</span>
                                <span>${Math.round(patient.timeBreakdown?.baseTime || 0)} min</span>
                            </div>
                            ${patient.timeBreakdown?.delayTime > 0 ? `
                                <div class="breakdown-item">
                                    <span>Current Delay:</span>
                                    <span class="text-warning">+${Math.round(patient.timeBreakdown.delayTime)} min</span>
                                </div>
                            ` : ''}
                            ${patient.timeBreakdown?.breakTime > 0 ? `
                                <div class="breakdown-item">
                                    <span>Scheduled Breaks:</span>
                                    <span class="text-info">+${Math.round(patient.timeBreakdown.breakTime)} min</span>
                                </div>
                            ` : ''}
                            ${patient.timeBreakdown?.priorityAdjustment > 0 ? `
                                <div class="breakdown-item">
                                    <span>Priority Adjustment:</span>
                                    <span class="text-success">-${Math.round(patient.timeBreakdown.priorityAdjustment)} min</span>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                ` : ''}
                
                <div class="patient-actions">
                    <button class="btn btn-sm btn-primary" onclick="window.PatientTimeDisplay.sendTimeUpdate('${patient.id}')">
                        <i class="fab fa-whatsapp"></i> Send Update
                    </button>
                </div>
            </div>
        `;
    }
    
    /* ==========================================
       INDIVIDUAL PATIENT TIME VIEW
       ========================================== */
    
    /**
     * Render time info for a specific patient (for patient portal)
     */
    renderPatientTimeView(containerId, patientId) {
        const container = document.getElementById(containerId);
        if (!container) {
            console.error('Container not found:', containerId);
            return;
        }
        
        const patient = this.timeManager.getPatientTimeData(patientId);
        
        if (!patient) {
            container.innerHTML = `
                <div class="patient-time-view error">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>Patient not found in queue</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = `
            <div class="patient-time-view">
                <!-- Hero Status -->
                <div class="status-hero">
                    <div class="status-icon">
                        <i class="fas fa-hourglass-half"></i>
                    </div>
                    <h2>Your Turn Soon!</h2>
                    <div class="token-display">Token #${patient.token}</div>
                </div>
                
                <!-- Main Time Info -->
                <div class="main-time-card">
                    <div class="time-header">
                        <i class="fas fa-clock"></i>
                        <span>Estimated Wait Time</span>
                    </div>
                    <div class="time-main-value">${patient.estimatedWait} minutes</div>
                    <div class="time-slot-display">
                        <i class="fas fa-calendar"></i>
                        Expected: ${patient.estimatedTimeSlot}
                    </div>
                </div>
                
                <!-- Queue Position -->
                <div class="position-card">
                    <div class="position-circle">
                        <div class="position-number">${patient.patientsAhead}</div>
                        <div class="position-label">patients ahead</div>
                    </div>
                    <div class="position-status">
                        ${patient.position === 1 ? 
                            '<span class="status-next">✨ You\'re Next!</span>' :
                            patient.patientsAhead <= 2 ?
                            '<span class="status-soon">⏰ Your turn soon</span>' :
                            '<span class="status-wait">⏳ Please wait</span>'
                        }
                    </div>
                </div>
                
                <!-- Progress Bar -->
                <div class="progress-section">
                    <div class="progress-label">Queue Progress</div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${this.calculateProgress(patient)}%"></div>
                    </div>
                    <div class="progress-text">Position ${patient.position} of ${this.timeManager.queue.length}</div>
                </div>
                
                <!-- Updates -->
                <div class="updates-section">
                    <h4><i class="fas fa-bell"></i> Real-Time Updates</h4>
                    <div class="update-options">
                        <button class="btn btn-whatsapp" onclick="window.PatientTimeDisplay.enableWhatsAppUpdates('${patient.id}')">
                            <i class="fab fa-whatsapp"></i> Get WhatsApp Updates
                        </button>
                        <button class="btn btn-secondary" onclick="window.PatientTimeDisplay.refreshTimeInfo('${patient.id}')">
                            <i class="fas fa-sync"></i> Refresh
                        </button>
                    </div>
                </div>
                
                <!-- Additional Info -->
                <div class="info-cards">
                    <div class="info-card">
                        <i class="fas fa-user-md"></i>
                        <div class="info-content">
                            <div class="info-label">Avg. Consultation</div>
                            <div class="info-value">${this.timeManager.timeSettings.avgConsultationTime} min</div>
                        </div>
                    </div>
                    ${this.timeManager.timeSettings.currentDelay > 0 ? `
                        <div class="info-card warning">
                            <i class="fas fa-exclamation-triangle"></i>
                            <div class="info-content">
                                <div class="info-label">Current Delay</div>
                                <div class="info-value">${this.timeManager.timeSettings.currentDelay} min</div>
                            </div>
                        </div>
                    ` : ''}
                    ${this.timeManager.getUpcomingBreaks().length > 0 ? `
                        <div class="info-card info">
                            <i class="fas fa-coffee"></i>
                            <div class="info-content">
                                <div class="info-label">Scheduled Break</div>
                                <div class="info-value">Included in estimate</div>
                            </div>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
        
        // Start auto-refresh for this patient
        this.startPatientAutoRefresh(containerId, patientId);
    }
    
    /**
     * Calculate progress percentage
     */
    calculateProgress(patient) {
        const totalPatients = this.timeManager.queue.length;
        const position = patient.position;
        
        return Math.round(((totalPatients - position + 1) / totalPatients) * 100);
    }
    
    /* ==========================================
       AUTO-REFRESH
       ========================================== */
    
    /**
     * Start auto-refresh for queue display
     */
    startAutoRefresh(containerId, options) {
        this.stopAutoRefresh();
        
        this.autoRefreshInterval = setInterval(() => {
            this.renderPatientQueue(containerId, options);
        }, 10000); // Refresh every 10 seconds
    }
    
    /**
     * Start auto-refresh for individual patient
     */
    startPatientAutoRefresh(containerId, patientId) {
        this.stopAutoRefresh();
        
        this.autoRefreshInterval = setInterval(() => {
            this.renderPatientTimeView(containerId, patientId);
        }, 10000); // Refresh every 10 seconds
    }
    
    /**
     * Stop auto-refresh
     */
    stopAutoRefresh() {
        if (this.autoRefreshInterval) {
            clearInterval(this.autoRefreshInterval);
            this.autoRefreshInterval = null;
        }
    }
    
    /* ==========================================
       NOTIFICATION FUNCTIONS
       ========================================== */
    
    /**
     * Send time update to patient via WhatsApp
     */
    sendTimeUpdate(patientId) {
        const patient = this.timeManager.getPatientTimeData(patientId);
        
        if (!patient) {
            alert('Patient not found');
            return;
        }
        
        // Generate message
        const message = this.generateTimeUpdateMessage(patient);
        
        // In real implementation, this would call WhatsApp API
        console.log('Sending WhatsApp update to', patient.phone, ':', message);
        
        // Simulate sending
        this.showToast('Time update sent via WhatsApp', 'success');
        
        // For demo, show the message
        alert(`WhatsApp Message:\n\n${message}`);
    }
    
    /**
     * Generate time update message
     */
    generateTimeUpdateMessage(patient) {
        let message = `🏥 *HealthQueue Update*\n\n`;
        message += `Hello ${patient.name},\n\n`;
        message += `Token: #${patient.token}\n`;
        message += `📍 Position: ${patient.position} in queue\n`;
        message += `👥 Patients ahead: ${patient.patientsAhead}\n`;
        message += `⏰ Estimated wait: ${patient.estimatedWait} minutes\n`;
        message += `🕐 Expected time: ${patient.estimatedTimeSlot}\n\n`;
        
        if (patient.position === 1) {
            message += `✨ *You're next!* Please proceed to consultation room.\n`;
        } else if (patient.patientsAhead <= 2) {
            message += `⏰ Your turn is coming soon. Please be ready.\n`;
        } else {
            message += `⏳ Please wait. We'll notify you as your turn approaches.\n`;
        }
        
        if (this.timeManager.timeSettings.currentDelay > 0) {
            message += `\n⚠️ Note: ${this.timeManager.timeSettings.currentDelay} min delay due to high patient volume.\n`;
        }
        
        message += `\nThank you for your patience! 💙`;
        
        return message;
    }
    
    /**
     * Enable WhatsApp updates for patient
     */
    enableWhatsAppUpdates(patientId) {
        const patient = this.timeManager.getPatientTimeData(patientId);
        
        if (!patient) {
            alert('Patient not found');
            return;
        }
        
        // In real implementation, register for notifications
        console.log('Enabling WhatsApp updates for', patient.name);
        
        this.showToast('WhatsApp updates enabled! You\'ll receive updates as your turn approaches.', 'success');
    }
    
    /**
     * Refresh time info
     */
    refreshTimeInfo(patientId) {
        this.timeManager.recalculateAllWaitTimes();
        
        // Find container and re-render
        const containers = document.querySelectorAll('[data-patient-view]');
        containers.forEach(container => {
            if (container.dataset.patientId === patientId) {
                this.renderPatientTimeView(container.id, patientId);
            }
        });
        
        this.showToast('Times refreshed', 'success');
    }
    
    /* ==========================================
       UTILITY FUNCTIONS
       ========================================== */
    
    /**
     * Show toast notification
     */
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => toast.classList.add('show'), 10);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    /**
     * Format wait time in human-readable format
     */
    formatWaitTime(minutes) {
        if (minutes < 1) return 'Less than 1 minute';
        if (minutes === 1) return '1 minute';
        if (minutes < 60) return `${minutes} minutes`;
        
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        
        if (mins === 0) return `${hours} hour${hours > 1 ? 's' : ''}`;
        return `${hours} hour${hours > 1 ? 's' : ''} ${mins} minute${mins > 1 ? 's' : ''}`;
    }
    
    /**
     * Get color class for wait time
     */
    getWaitTimeColorClass(minutes) {
        if (minutes <= 15) return 'time-green';
        if (minutes <= 30) return 'time-yellow';
        if (minutes <= 60) return 'time-orange';
        return 'time-red';
    }
}

// Initialize global instance
window.PatientTimeDisplay = new PatientTimeDisplay();

console.log('✅ PatientTimeDisplay module loaded');
