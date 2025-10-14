/* =====================================================
   NURSE TIME CONTROL PANEL
   Real-time time management controls for nurses
   ===================================================== */

class NurseTimeControl {
    constructor() {
        this.timeManager = window.TimeManager;
        this.controlPanel = null;
        this.countdownTimer = null;
        
        console.log('👩‍⚕️ NurseTimeControl initialized');
    }
    
    /* ==========================================
       UI RENDERING
       ========================================== */
    
    /**
     * Render complete time control panel
     */
    renderControlPanel(containerId) {
        const container = document.getElementById(containerId);
        if (!container) {
            console.error('Container not found:', containerId);
            return;
        }
        
        container.innerHTML = this.getControlPanelHTML();
        this.controlPanel = container;
        
        // Attach event listeners
        this.attachEventListeners();
        
        // Start countdown display
        this.startCountdownDisplay();
        
        // Initial update
        this.updateDisplay();
        
        console.log('✅ Time control panel rendered');
    }
    
    /**
     * Get control panel HTML
     */
    getControlPanelHTML() {
        const settings = this.timeManager.timeSettings;
        const nextPatient = this.timeManager.getNextPatientTime();
        
        return `
            <div class="time-control-panel">
                <!-- Header -->
                <div class="time-control-header">
                    <i class="fas fa-clock"></i>
                    <h3>Queue Time Management</h3>
                </div>
                
                <!-- Next Patient Countdown -->
                <div class="next-patient-section">
                    <div class="countdown-display">
                        <div class="countdown-label">Next Patient In:</div>
                        <div class="countdown-time" id="nextPatientCountdown">
                            ${nextPatient ? nextPatient.estimatedWait + ' min' : '--'}
                        </div>
                        <div class="countdown-patient" id="nextPatientInfo">
                            ${nextPatient ? `Token #${nextPatient.token} - ${nextPatient.name}` : 'No patients in queue'}
                        </div>
                    </div>
                </div>
                
                <!-- Average Time Display -->
                <div class="avg-time-section">
                    <div class="stat-card">
                        <i class="fas fa-chart-line"></i>
                        <div class="stat-content">
                            <div class="stat-label">Avg. Consultation Time</div>
                            <div class="stat-value" id="avgTimeDisplay">${settings.avgConsultationTime} min</div>
                            <div class="stat-sublabel">(Based on ${settings.consultationHistory.length} consultations)</div>
                        </div>
                    </div>
                    
                    <div class="stat-card">
                        <i class="fas fa-clock"></i>
                        <div class="stat-content">
                            <div class="stat-label">Current Delay</div>
                            <div class="stat-value delay-value" id="currentDelayDisplay">${settings.currentDelay} min</div>
                            <div class="stat-sublabel">System-wide delay</div>
                        </div>
                    </div>
                </div>
                
                <!-- Delay Adjustment Controls -->
                <div class="delay-control-section">
                    <h4><i class="fas fa-sliders-h"></i> Adjust Delay Time</h4>
                    
                    <div class="delay-input-group">
                        <label for="manualDelayInput">Manual Delay (minutes):</label>
                        <input 
                            type="number" 
                            id="manualDelayInput" 
                            value="${settings.currentDelay}" 
                            min="0" 
                            max="120"
                            class="delay-input"
                        >
                        <button class="btn btn-primary btn-sm" onclick="window.NurseTimeControl.setManualDelay()">
                            <i class="fas fa-check"></i> Apply
                        </button>
                    </div>
                    
                    <div class="quick-adjust-buttons">
                        <button class="btn btn-success btn-sm" onclick="window.NurseTimeControl.adjustDelay(5)">
                            <i class="fas fa-plus"></i> +5 min
                        </button>
                        <button class="btn btn-success btn-sm" onclick="window.NurseTimeControl.adjustDelay(10)">
                            <i class="fas fa-plus"></i> +10 min
                        </button>
                        <button class="btn btn-success btn-sm" onclick="window.NurseTimeControl.adjustDelay(15)">
                            <i class="fas fa-plus"></i> +15 min
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="window.NurseTimeControl.adjustDelay(-5)">
                            <i class="fas fa-minus"></i> -5 min
                        </button>
                        <button class="btn btn-warning btn-sm" onclick="window.NurseTimeControl.resetDelay()">
                            <i class="fas fa-undo"></i> Reset
                        </button>
                    </div>
                </div>
                
                <!-- Break Time Scheduling -->
                <div class="break-control-section">
                    <h4><i class="fas fa-coffee"></i> Schedule Break</h4>
                    
                    <div class="break-input-group">
                        <div class="input-row">
                            <label>Start Time:</label>
                            <input type="time" id="breakStartTime" class="time-input">
                        </div>
                        <div class="input-row">
                            <label>Duration (min):</label>
                            <input type="number" id="breakDuration" value="15" min="5" max="60" class="duration-input">
                        </div>
                        <div class="input-row">
                            <label>Reason:</label>
                            <input type="text" id="breakReason" placeholder="Lunch break" class="reason-input">
                        </div>
                        <button class="btn btn-primary btn-sm" onclick="window.NurseTimeControl.scheduleBreak()">
                            <i class="fas fa-plus-circle"></i> Add Break
                        </button>
                    </div>
                    
                    <!-- Scheduled Breaks List -->
                    <div class="scheduled-breaks" id="scheduledBreaksList">
                        ${this.renderScheduledBreaks()}
                    </div>
                </div>
                
                <!-- Consultation Timer -->
                <div class="consultation-timer-section">
                    <h4><i class="fas fa-stopwatch"></i> Current Consultation</h4>
                    
                    <div class="timer-controls">
                        <button class="btn btn-success" id="startConsultationBtn" onclick="window.NurseTimeControl.startConsultation()">
                            <i class="fas fa-play"></i> Start Timer
                        </button>
                        <button class="btn btn-danger" id="endConsultationBtn" onclick="window.NurseTimeControl.endConsultation()" disabled>
                            <i class="fas fa-stop"></i> End (Update Avg)
                        </button>
                        <div class="timer-display" id="consultationTimerDisplay">00:00</div>
                    </div>
                </div>
                
                <!-- Queue Impact Summary -->
                <div class="queue-impact-section">
                    <h4><i class="fas fa-users"></i> Queue Impact</h4>
                    <div class="impact-stats" id="queueImpactStats">
                        ${this.renderQueueImpact()}
                    </div>
                </div>
            </div>
        `;
    }
    
    /**
     * Render scheduled breaks
     */
    renderScheduledBreaks() {
        const breaks = this.timeManager.getUpcomingBreaks();
        
        if (breaks.length === 0) {
            return '<div class="no-breaks">No breaks scheduled</div>';
        }
        
        return breaks.map(breakItem => {
            const startTime = new Date(breakItem.startTime);
            return `
                <div class="break-item" data-break-id="${breakItem.id}">
                    <div class="break-info">
                        <i class="fas fa-coffee"></i>
                        <span class="break-time">${this.timeManager.formatTime(startTime)}</span>
                        <span class="break-duration">${breakItem.duration} min</span>
                        ${breakItem.reason ? `<span class="break-reason">${breakItem.reason}</span>` : ''}
                    </div>
                    <button class="btn btn-sm btn-danger" onclick="window.NurseTimeControl.removeBreak('${breakItem.id}')">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
        }).join('');
    }
    
    /**
     * Render queue impact statistics
     */
    renderQueueImpact() {
        const queue = this.timeManager.queue;
        
        if (queue.length === 0) {
            return '<div class="no-impact">No patients in queue</div>';
        }
        
        const totalWait = queue.reduce((sum, p) => sum + (p.estimatedWait || 0), 0);
        const avgWait = Math.round(totalWait / queue.length);
        const longestWait = Math.max(...queue.map(p => p.estimatedWait || 0));
        
        return `
            <div class="impact-grid">
                <div class="impact-item">
                    <i class="fas fa-users"></i>
                    <div class="impact-value">${queue.length}</div>
                    <div class="impact-label">Patients Waiting</div>
                </div>
                <div class="impact-item">
                    <i class="fas fa-clock"></i>
                    <div class="impact-value">${avgWait} min</div>
                    <div class="impact-label">Avg. Wait Time</div>
                </div>
                <div class="impact-item">
                    <i class="fas fa-hourglass-end"></i>
                    <div class="impact-value">${longestWait} min</div>
                    <div class="impact-label">Longest Wait</div>
                </div>
                <div class="impact-item">
                    <i class="fas fa-chart-line"></i>
                    <div class="impact-value">${totalWait} min</div>
                    <div class="impact-label">Total Queue Time</div>
                </div>
            </div>
        `;
    }
    
    /* ==========================================
       EVENT LISTENERS
       ========================================== */
    
    attachEventListeners() {
        // Listen for queue updates
        window.addEventListener('queueTimesUpdated', () => {
            this.updateDisplay();
        });
        
        // Listen for manual delay input changes
        const delayInput = document.getElementById('manualDelayInput');
        if (delayInput) {
            delayInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.setManualDelay();
                }
            });
        }
    }
    
    /* ==========================================
       COUNTDOWN DISPLAY
       ========================================== */
    
    startCountdownDisplay() {
        this.stopCountdownDisplay(); // Clear existing
        
        this.countdownTimer = setInterval(() => {
            this.updateCountdown();
        }, 1000); // Update every second
    }
    
    stopCountdownDisplay() {
        if (this.countdownTimer) {
            clearInterval(this.countdownTimer);
            this.countdownTimer = null;
        }
    }
    
    updateCountdown() {
        const nextPatient = this.timeManager.getNextPatientTime();
        const countdownEl = document.getElementById('nextPatientCountdown');
        const infoEl = document.getElementById('nextPatientInfo');
        
        if (!countdownEl || !infoEl) return;
        
        if (nextPatient && nextPatient.estimatedWait !== undefined) {
            // Calculate minutes and seconds for more precise display
            const totalSeconds = nextPatient.estimatedWait * 60;
            const minutes = Math.floor(totalSeconds / 60);
            const seconds = totalSeconds % 60;
            
            countdownEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            infoEl.textContent = `Token #${nextPatient.token} - ${nextPatient.name}`;
            
            // Color coding
            if (minutes <= 5) {
                countdownEl.className = 'countdown-time urgent';
            } else if (minutes <= 10) {
                countdownEl.className = 'countdown-time warning';
            } else {
                countdownEl.className = 'countdown-time normal';
            }
        } else {
            countdownEl.textContent = '--';
            countdownEl.className = 'countdown-time';
            infoEl.textContent = 'No patients in queue';
        }
    }
    
    /* ==========================================
       CONTROL ACTIONS
       ========================================== */
    
    /**
     * Set manual delay
     */
    setManualDelay() {
        const input = document.getElementById('manualDelayInput');
        const delay = parseInt(input.value) || 0;
        
        this.timeManager.setDelay(delay);
        
        this.showNotification(`Delay set to ${delay} minutes`, 'success');
        this.updateDisplay();
    }
    
    /**
     * Adjust delay by increment
     */
    adjustDelay(increment) {
        this.timeManager.adjustDelay(increment);
        
        const newDelay = this.timeManager.timeSettings.currentDelay;
        document.getElementById('manualDelayInput').value = newDelay;
        
        this.showNotification(`Delay adjusted to ${newDelay} minutes`, 'success');
        this.updateDisplay();
    }
    
    /**
     * Reset delay to zero
     */
    resetDelay() {
        this.timeManager.setDelay(0);
        document.getElementById('manualDelayInput').value = 0;
        
        this.showNotification('Delay reset to 0 minutes', 'success');
        this.updateDisplay();
    }
    
    /**
     * Schedule break
     */
    scheduleBreak() {
        const timeInput = document.getElementById('breakStartTime');
        const durationInput = document.getElementById('breakDuration');
        const reasonInput = document.getElementById('breakReason');
        
        const timeValue = timeInput.value;
        const duration = parseInt(durationInput.value) || 15;
        const reason = reasonInput.value.trim();
        
        if (!timeValue) {
            this.showNotification('Please select break start time', 'error');
            return;
        }
        
        // Convert time to today's timestamp
        const today = new Date();
        const [hours, minutes] = timeValue.split(':');
        today.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        
        this.timeManager.scheduleBreak(today.getTime(), duration, reason);
        
        // Clear inputs
        timeInput.value = '';
        durationInput.value = '15';
        reasonInput.value = '';
        
        this.showNotification(`Break scheduled for ${this.timeManager.formatTime(today)}`, 'success');
        this.updateDisplay();
    }
    
    /**
     * Remove break
     */
    removeBreak(breakId) {
        this.timeManager.removeBreak(breakId);
        this.showNotification('Break removed', 'success');
        this.updateDisplay();
    }
    
    /**
     * Start consultation timer
     */
    startConsultation() {
        const nextPatient = this.timeManager.getNextPatientTime();
        if (!nextPatient) {
            this.showNotification('No patient in queue', 'error');
            return;
        }
        
        this.timeManager.startConsultation(nextPatient.token);
        
        document.getElementById('startConsultationBtn').disabled = true;
        document.getElementById('endConsultationBtn').disabled = false;
        
        // Start timer display
        this.startConsultationTimerDisplay();
        
        this.showNotification('Consultation timer started', 'success');
    }
    
    /**
     * End consultation timer
     */
    endConsultation() {
        const duration = this.timeManager.endConsultation();
        
        if (duration !== null) {
            document.getElementById('startConsultationBtn').disabled = false;
            document.getElementById('endConsultationBtn').disabled = true;
            
            this.stopConsultationTimerDisplay();
            document.getElementById('consultationTimerDisplay').textContent = '00:00';
            
            this.showNotification(`Consultation ended. Duration: ${duration} minutes. Average updated.`, 'success');
            this.updateDisplay();
        }
    }
    
    /**
     * Start consultation timer display
     */
    startConsultationTimerDisplay() {
        this.consultationTimerInterval = setInterval(() => {
            const elapsed = Math.floor((Date.now() - this.timeManager.consultationStartTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            
            document.getElementById('consultationTimerDisplay').textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }
    
    /**
     * Stop consultation timer display
     */
    stopConsultationTimerDisplay() {
        if (this.consultationTimerInterval) {
            clearInterval(this.consultationTimerInterval);
            this.consultationTimerInterval = null;
        }
    }
    
    /* ==========================================
       DISPLAY UPDATES
       ========================================== */
    
    updateDisplay() {
        // Update average time
        const avgEl = document.getElementById('avgTimeDisplay');
        if (avgEl) {
            avgEl.textContent = `${this.timeManager.timeSettings.avgConsultationTime} min`;
        }
        
        // Update current delay
        const delayEl = document.getElementById('currentDelayDisplay');
        if (delayEl) {
            delayEl.textContent = `${this.timeManager.timeSettings.currentDelay} min`;
        }
        
        // Update scheduled breaks
        const breaksEl = document.getElementById('scheduledBreaksList');
        if (breaksEl) {
            breaksEl.innerHTML = this.renderScheduledBreaks();
        }
        
        // Update queue impact
        const impactEl = document.getElementById('queueImpactStats');
        if (impactEl) {
            impactEl.innerHTML = this.renderQueueImpact();
        }
    }
    
    /* ==========================================
       NOTIFICATIONS
       ========================================== */
    
    showNotification(message, type = 'info') {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(toast);
        
        // Animate in
        setTimeout(() => toast.classList.add('show'), 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// Initialize global instance
window.NurseTimeControl = new NurseTimeControl();

console.log('✅ NurseTimeControl module loaded');
