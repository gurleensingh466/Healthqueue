/* =====================================================
   TIME MANAGER - Core Time Calculation Logic
   Real-time queue wait time management system
   ===================================================== */

class TimeManager {
    constructor() {
        this.timeSettings = this.loadTimeSettings() || {
            avgConsultationTime: 15, // Default 15 minutes
            currentDelay: 0, // Current delay in minutes
            consultationHistory: [], // Last 20 consultations
            breaks: [],
            lastCalculation: null,
            emergencyBuffer: 5 // Extra buffer for emergencies
        };
        
        this.queue = [];
        this.currentToken = null;
        this.consultationStartTime = null;
        this.autoUpdateInterval = null;
        
        console.log('⏱️ TimeManager initialized');
    }
    
    /* ==========================================
       TIME CALCULATION ALGORITHMS
       ========================================== */
    
    /**
     * Calculate wait time for a patient at specific position
     * @param {Number} queuePosition - Position in queue (1-based)
     * @param {String} patientCategory - "regular", "priority", "emergency"
     * @param {Number} currentTime - Current timestamp
     * @returns {Object} - { waitMinutes, estimatedTimeSlot, patientsAhead }
     */
    calculateWaitTime(queuePosition, patientCategory = 'regular', currentTime = Date.now()) {
        // Base calculation: Average time × patients ahead
        const patientsAhead = queuePosition - 1;
        let baseTime = this.timeSettings.avgConsultationTime * patientsAhead;
        
        // Add current delay
        let delayTime = this.timeSettings.currentDelay;
        
        // Calculate upcoming breaks impact
        let breakTime = this.calculateUpcomingBreaks(currentTime);
        
        // Priority adjustment
        let priorityAdjustment = this.getPriorityAdjustment(patientCategory);
        
        // Calculate total wait
        let totalWait = Math.max(0, baseTime + delayTime + breakTime - priorityAdjustment);
        
        // Generate time slot
        const timeSlot = this.generateTimeSlot(currentTime, totalWait);
        
        return {
            waitMinutes: Math.round(totalWait),
            estimatedTimeSlot: timeSlot,
            patientsAhead: patientsAhead,
            breakdown: {
                baseTime,
                delayTime,
                breakTime,
                priorityAdjustment
            }
        };
    }
    
    /**
     * Calculate upcoming breaks impact on wait time
     */
    calculateUpcomingBreaks(fromTime = Date.now()) {
        let totalBreakTime = 0;
        const now = new Date(fromTime);
        
        this.timeSettings.breaks.forEach(breakItem => {
            const breakStart = new Date(breakItem.startTime);
            const breakEnd = new Date(breakStart.getTime() + breakItem.duration * 60000);
            
            // If break is upcoming and overlaps with estimated time
            if (breakStart > now && breakStart < new Date(now.getTime() + 180 * 60000)) {
                totalBreakTime += breakItem.duration;
            }
        });
        
        return totalBreakTime;
    }
    
    /**
     * Get priority adjustment for different patient categories
     */
    getPriorityAdjustment(category) {
        const adjustments = {
            'emergency': this.timeSettings.avgConsultationTime * 0.9, // Move almost to front
            'priority': this.timeSettings.avgConsultationTime * 0.5, // Move ahead by half a slot
            'regular': 0
        };
        
        return adjustments[category] || 0;
    }
    
    /**
     * Generate human-readable time slot
     * @returns {String} - "3:15 PM - 3:30 PM"
     */
    generateTimeSlot(startTime, waitMinutes) {
        const start = new Date(startTime + waitMinutes * 60000);
        const end = new Date(start.getTime() + this.timeSettings.avgConsultationTime * 60000);
        
        return `${this.formatTime(start)} - ${this.formatTime(end)}`;
    }
    
    /**
     * Format time to 12-hour format
     */
    formatTime(date) {
        let hours = date.getHours();
        let minutes = date.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        
        hours = hours % 12;
        hours = hours ? hours : 12;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        
        return `${hours}:${minutes} ${ampm}`;
    }
    
    /* ==========================================
       AVERAGE TIME CALCULATION
       ========================================== */
    
    /**
     * Update average consultation time based on real data
     * Maintains rolling average of last 20 consultations
     */
    updateAverageTime(consultationDuration) {
        // Add to history
        this.timeSettings.consultationHistory.push(consultationDuration);
        
        // Keep only last 20
        if (this.timeSettings.consultationHistory.length > 20) {
            this.timeSettings.consultationHistory.shift();
        }
        
        // Calculate new average
        const sum = this.timeSettings.consultationHistory.reduce((a, b) => a + b, 0);
        this.timeSettings.avgConsultationTime = Math.round(sum / this.timeSettings.consultationHistory.length);
        
        // Save to storage
        this.saveTimeSettings();
        
        console.log(`⏱️ Average consultation time updated: ${this.timeSettings.avgConsultationTime} minutes`);
        
        return this.timeSettings.avgConsultationTime;
    }
    
    /**
     * Start consultation timer
     */
    startConsultation(token) {
        this.currentToken = token;
        this.consultationStartTime = Date.now();
        
        console.log(`⏱️ Consultation started for token ${token}`);
    }
    
    /**
     * End consultation and update average
     */
    endConsultation() {
        if (!this.consultationStartTime) {
            console.warn('No active consultation to end');
            return null;
        }
        
        const duration = Math.round((Date.now() - this.consultationStartTime) / 60000);
        this.updateAverageTime(duration);
        
        this.consultationStartTime = null;
        this.currentToken = null;
        
        return duration;
    }
    
    /* ==========================================
       DELAY MANAGEMENT
       ========================================== */
    
    /**
     * Set current delay (nurse adjustable)
     */
    setDelay(delayMinutes) {
        this.timeSettings.currentDelay = delayMinutes;
        this.saveTimeSettings();
        
        console.log(`⏱️ Delay set to ${delayMinutes} minutes`);
        
        // Trigger recalculation for all waiting patients
        this.recalculateAllWaitTimes();
    }
    
    /**
     * Adjust delay by increment
     */
    adjustDelay(incrementMinutes) {
        this.timeSettings.currentDelay += incrementMinutes;
        this.saveTimeSettings();
        
        console.log(`⏱️ Delay adjusted by ${incrementMinutes} minutes. New delay: ${this.timeSettings.currentDelay}`);
        
        this.recalculateAllWaitTimes();
    }
    
    /* ==========================================
       BREAK TIME MANAGEMENT
       ========================================== */
    
    /**
     * Schedule a break
     */
    scheduleBreak(startTime, duration, reason = '') {
        const breakItem = {
            id: 'BRK' + Date.now(),
            startTime: startTime,
            duration: duration, // minutes
            reason: reason,
            createdAt: new Date().toISOString()
        };
        
        this.timeSettings.breaks.push(breakItem);
        this.saveTimeSettings();
        
        console.log(`⏱️ Break scheduled: ${duration} minutes at ${new Date(startTime).toLocaleTimeString()}`);
        
        this.recalculateAllWaitTimes();
        
        return breakItem;
    }
    
    /**
     * Remove a break
     */
    removeBreak(breakId) {
        this.timeSettings.breaks = this.timeSettings.breaks.filter(b => b.id !== breakId);
        this.saveTimeSettings();
        
        this.recalculateAllWaitTimes();
    }
    
    /**
     * Get active and upcoming breaks
     */
    getUpcomingBreaks() {
        const now = Date.now();
        return this.timeSettings.breaks.filter(b => {
            const breakTime = new Date(b.startTime).getTime();
            return breakTime > now;
        }).sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
    }
    
    /* ==========================================
       QUEUE MANAGEMENT
       ========================================== */
    
    /**
     * Update queue with time calculations
     */
    updateQueue(patientQueue) {
        this.queue = patientQueue.map((patient, index) => {
            const timeData = this.calculateWaitTime(
                index + 1,
                patient.category || 'regular',
                Date.now()
            );
            
            return {
                ...patient,
                position: index + 1,
                estimatedWait: timeData.waitMinutes,
                estimatedTimeSlot: timeData.estimatedTimeSlot,
                patientsAhead: timeData.patientsAhead,
                timeBreakdown: timeData.breakdown
            };
        });
        
        return this.queue;
    }
    
    /**
     * Recalculate all wait times (triggered on changes)
     */
    recalculateAllWaitTimes() {
        if (this.queue.length === 0) return;
        
        this.queue = this.updateQueue(this.queue);
        
        console.log(`⏱️ Recalculated wait times for ${this.queue.length} patients`);
        
        // Trigger event for UI updates
        this.triggerUpdateEvent();
    }
    
    /**
     * Get time data for specific patient
     */
    getPatientTimeData(patientId) {
        return this.queue.find(p => p.id === patientId);
    }
    
    /**
     * Get next patient time
     */
    getNextPatientTime() {
        if (this.queue.length === 0) return null;
        
        const nextPatient = this.queue[0];
        return {
            token: nextPatient.token,
            name: nextPatient.name,
            estimatedWait: nextPatient.estimatedWait || 0,
            timeSlot: nextPatient.estimatedTimeSlot
        };
    }
    
    /* ==========================================
       REAL-TIME UPDATES
       ========================================== */
    
    /**
     * Start auto-update timer (updates every 30 seconds)
     */
    startAutoUpdates() {
        this.stopAutoUpdates(); // Clear existing
        
        this.autoUpdateInterval = setInterval(() => {
            this.recalculateAllWaitTimes();
            console.log('⏱️ Auto-update: Times recalculated');
        }, 30000); // 30 seconds
        
        console.log('⏱️ Auto-updates started (30s interval)');
    }
    
    /**
     * Stop auto-updates
     */
    stopAutoUpdates() {
        if (this.autoUpdateInterval) {
            clearInterval(this.autoUpdateInterval);
            this.autoUpdateInterval = null;
            console.log('⏱️ Auto-updates stopped');
        }
    }
    
    /**
     * Trigger custom event for UI updates
     */
    triggerUpdateEvent() {
        const event = new CustomEvent('queueTimesUpdated', {
            detail: {
                queue: this.queue,
                timeSettings: this.timeSettings,
                timestamp: Date.now()
            }
        });
        
        window.dispatchEvent(event);
    }
    
    /* ==========================================
       DATA PERSISTENCE
       ========================================== */
    
    saveTimeSettings() {
        try {
            localStorage.setItem('healthqueue_time_settings', JSON.stringify(this.timeSettings));
        } catch (error) {
            console.error('Failed to save time settings:', error);
        }
    }
    
    loadTimeSettings() {
        try {
            const data = localStorage.getItem('healthqueue_time_settings');
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Failed to load time settings:', error);
            return null;
        }
    }
    
    /**
     * Export time statistics
     */
    exportTimeStats() {
        return {
            avgConsultationTime: this.timeSettings.avgConsultationTime,
            currentDelay: this.timeSettings.currentDelay,
            consultationHistory: this.timeSettings.consultationHistory,
            totalConsultations: this.timeSettings.consultationHistory.length,
            upcomingBreaks: this.getUpcomingBreaks(),
            queueCount: this.queue.length,
            totalWaitTime: this.queue.reduce((sum, p) => sum + (p.estimatedWait || 0), 0)
        };
    }
    
    /**
     * Reset time settings to defaults
     */
    resetTimeSettings() {
        this.timeSettings = {
            avgConsultationTime: 15,
            currentDelay: 0,
            consultationHistory: [],
            breaks: [],
            lastCalculation: null,
            emergencyBuffer: 5
        };
        
        this.saveTimeSettings();
        this.recalculateAllWaitTimes();
        
        console.log('⏱️ Time settings reset to defaults');
    }
}

// Initialize global TimeManager instance
window.TimeManager = new TimeManager();

// Start auto-updates
window.TimeManager.startAutoUpdates();

console.log('✅ TimeManager module loaded');
