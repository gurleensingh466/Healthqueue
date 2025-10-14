/* =====================================================
   QUEUE TIME UPDATER
   Real-time queue time updates and synchronization
   ===================================================== */

class QueueTimeUpdater {
    constructor() {
        this.timeManager = window.TimeManager;
        this.healthQueue = window.HealthQueue;
        this.updateInterval = null;
        this.syncInterval = null;
        this.isRunning = false;
        
        // Configuration
        this.config = {
            updateFrequency: 30000,      // 30 seconds
            syncFrequency: 5000,         // 5 seconds
            enableRealTimeSync: true,
            enableAutoNotifications: true
        };
        
        console.log('🔄 QueueTimeUpdater initialized');
    }
    
    /* ==========================================
       INITIALIZATION & START
       ========================================== */
    
    /**
     * Start real-time updates
     */
    start() {
        if (this.isRunning) {
            console.warn('QueueTimeUpdater already running');
            return;
        }
        
        this.isRunning = true;
        
        // Initial sync
        this.syncQueueWithTimeManager();
        
        // Start update interval
        this.updateInterval = setInterval(() => {
            this.performUpdate();
        }, this.config.updateFrequency);
        
        // Start sync interval
        if (this.config.enableRealTimeSync) {
            this.syncInterval = setInterval(() => {
                this.syncQueueWithTimeManager();
            }, this.config.syncFrequency);
        }
        
        console.log('✅ QueueTimeUpdater started');
    }
    
    /**
     * Stop updates
     */
    stop() {
        if (!this.isRunning) {
            console.warn('QueueTimeUpdater not running');
            return;
        }
        
        this.isRunning = false;
        
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
        
        if (this.syncInterval) {
            clearInterval(this.syncInterval);
            this.syncInterval = null;
        }
        
        console.log('⏸️ QueueTimeUpdater stopped');
    }
    
    /* ==========================================
       UPDATE OPERATIONS
       ========================================== */
    
    /**
     * Perform update cycle
     */
    performUpdate() {
        console.log('🔄 Performing queue time update...');
        
        // 1. Sync queue data
        this.syncQueueWithTimeManager();
        
        // 2. Recalculate all times
        this.timeManager.recalculateAllWaitTimes();
        
        // 3. Check for notification triggers
        if (this.config.enableAutoNotifications && window.TimeNotificationSystem) {
            this.checkNotificationTriggers();
        }
        
        // 4. Update UI
        this.triggerUIUpdate();
        
        console.log('✅ Queue time update complete');
    }
    
    /**
     * Sync queue with TimeManager
     */
    syncQueueWithTimeManager() {
        if (!this.healthQueue) {
            console.warn('HealthQueue not available');
            return;
        }
        
        // Get current queue from HealthQueue
        const currentQueue = this.healthQueue.queue || [];
        
        // Update TimeManager queue with time calculations
        this.timeManager.updateQueue(currentQueue);
        
        // Save back to HealthQueue with time data
        currentQueue.forEach((patient, index) => {
            const timeData = this.timeManager.queue[index];
            if (timeData) {
                patient.estimatedWait = timeData.estimatedWait;
                patient.estimatedTimeSlot = timeData.estimatedTimeSlot;
                patient.patientsAhead = timeData.patientsAhead;
                patient.position = timeData.position;
            }
        });
        
        // Save updated queue
        if (this.healthQueue.saveQueue) {
            this.healthQueue.saveQueue();
        }
    }
    
    /**
     * Manual recalculation trigger
     */
    recalculateNow() {
        console.log('🔄 Manual recalculation triggered');
        this.performUpdate();
    }
    
    /* ==========================================
       QUEUE CHANGE HANDLERS
       ========================================== */
    
    /**
     * Handle patient added to queue
     */
    onPatientAdded(patient) {
        console.log('➕ Patient added:', patient.name);
        
        // Recalculate immediately
        this.syncQueueWithTimeManager();
        this.timeManager.recalculateAllWaitTimes();
        
        // Send registration confirmation
        if (window.TimeNotificationSystem && this.config.enableAutoNotifications) {
            window.TimeNotificationSystem.sendRegistrationConfirmation(patient);
        }
        
        this.triggerUIUpdate();
    }
    
    /**
     * Handle patient removed from queue
     */
    onPatientRemoved(patientId, reason = 'completed') {
        console.log('➖ Patient removed:', patientId);
        
        // Recalculate immediately
        this.syncQueueWithTimeManager();
        this.timeManager.recalculateAllWaitTimes();
        
        // Notify remaining patients of position change
        if (window.TimeNotificationSystem && this.config.enableAutoNotifications) {
            this.notifyPositionChanges();
        }
        
        this.triggerUIUpdate();
    }
    
    /**
     * Handle patient called (moved to active)
     */
    onPatientCalled(patient) {
        console.log('📢 Patient called:', patient.name);
        
        // Start consultation timer
        this.timeManager.startConsultation(patient.token);
        
        // Recalculate for remaining patients
        this.syncQueueWithTimeManager();
        this.timeManager.recalculateAllWaitTimes();
        
        this.triggerUIUpdate();
    }
    
    /**
     * Handle consultation completed
     */
    onConsultationCompleted(patient, duration) {
        console.log('✅ Consultation completed:', patient.name, duration + ' min');
        
        // End consultation and update average
        this.timeManager.endConsultation();
        
        // Recalculate with new average
        this.syncQueueWithTimeManager();
        this.timeManager.recalculateAllWaitTimes();
        
        this.triggerUIUpdate();
    }
    
    /**
     * Handle delay adjustment
     */
    onDelayAdjusted(newDelay, oldDelay) {
        console.log('⏰ Delay adjusted:', oldDelay, '→', newDelay);
        
        const delayIncrease = newDelay - oldDelay;
        
        // Recalculate immediately
        this.timeManager.recalculateAllWaitTimes();
        
        // Notify patients if significant delay
        if (delayIncrease >= 10 && window.TimeNotificationSystem && this.config.enableAutoNotifications) {
            window.TimeNotificationSystem.notifyAllPatientsOfDelay(delayIncrease);
        }
        
        // Trigger custom event
        window.dispatchEvent(new CustomEvent('delayUpdated', {
            detail: { newDelay, oldDelay, increase: delayIncrease }
        }));
        
        this.triggerUIUpdate();
    }
    
    /**
     * Handle break scheduled
     */
    onBreakScheduled(breakItem) {
        console.log('☕ Break scheduled:', breakItem.duration + ' min');
        
        // Recalculate immediately
        this.timeManager.recalculateAllWaitTimes();
        
        // Notify patients
        if (window.TimeNotificationSystem && this.config.enableAutoNotifications) {
            window.TimeNotificationSystem.notifyAllPatientsOfBreak(breakItem.duration);
        }
        
        // Trigger custom event
        window.dispatchEvent(new CustomEvent('breakScheduled', {
            detail: breakItem
        }));
        
        this.triggerUIUpdate();
    }
    
    /* ==========================================
       NOTIFICATION HELPERS
       ========================================== */
    
    /**
     * Check notification triggers
     */
    checkNotificationTriggers() {
        const queue = this.timeManager.queue;
        
        queue.forEach(patient => {
            // Check if patient is next and hasn't been notified
            if (patient.position === 1 && !patient.notifiedNext) {
                window.TimeNotificationSystem.sendNotification(patient, 'next');
                patient.notifiedNext = true;
            }
            // Check if approaching
            else if (patient.patientsAhead <= 3 && !patient.notifiedApproaching) {
                window.TimeNotificationSystem.sendNotification(patient, 'approaching');
                patient.notifiedApproaching = true;
            }
        });
    }
    
    /**
     * Notify patients of position changes
     */
    notifyPositionChanges() {
        const queue = this.timeManager.queue;
        
        queue.forEach(patient => {
            // Check if position changed significantly
            if (patient.previousPosition && patient.previousPosition - patient.position >= 5) {
                window.TimeNotificationSystem.sendPositionUpdate(patient, patient.previousPosition);
            }
            
            // Update previous position
            patient.previousPosition = patient.position;
        });
    }
    
    /* ==========================================
       UI UPDATE TRIGGERS
       ========================================== */
    
    /**
     * Trigger UI update across all components
     */
    triggerUIUpdate() {
        // Trigger custom event for all components to update
        const event = new CustomEvent('queueUpdated', {
            detail: {
                queue: this.timeManager.queue,
                timeSettings: this.timeManager.timeSettings,
                timestamp: Date.now()
            }
        });
        
        window.dispatchEvent(event);
    }
    
    /* ==========================================
       INTEGRATION HELPERS
       ========================================== */
    
    /**
     * Integrate with existing HealthQueue system
     */
    integrateWithHealthQueue() {
        if (!this.healthQueue) {
            console.warn('HealthQueue not available for integration');
            return;
        }
        
        // Hook into HealthQueue methods
        const originalRegisterPatient = this.healthQueue.registerPatient;
        this.healthQueue.registerPatient = (patientData) => {
            const patient = originalRegisterPatient.call(this.healthQueue, patientData);
            this.onPatientAdded(patient);
            return patient;
        };
        
        const originalRemovePatient = this.healthQueue.removePatient;
        this.healthQueue.removePatient = (patientId) => {
            originalRemovePatient.call(this.healthQueue, patientId);
            this.onPatientRemoved(patientId);
        };
        
        const originalCallNextPatient = this.healthQueue.callNextPatient;
        this.healthQueue.callNextPatient = () => {
            const patient = originalCallNextPatient.call(this.healthQueue);
            if (patient) {
                this.onPatientCalled(patient);
            }
            return patient;
        };
        
        console.log('✅ Integrated with HealthQueue system');
    }
    
    /* ==========================================
       STATISTICS & MONITORING
       ========================================== */
    
    /**
     * Get update statistics
     */
    getUpdateStats() {
        return {
            isRunning: this.isRunning,
            updateFrequency: this.config.updateFrequency / 1000 + ' seconds',
            syncFrequency: this.config.syncFrequency / 1000 + ' seconds',
            queueSize: this.timeManager.queue.length,
            avgConsultationTime: this.timeManager.timeSettings.avgConsultationTime + ' min',
            currentDelay: this.timeManager.timeSettings.currentDelay + ' min',
            upcomingBreaks: this.timeManager.getUpcomingBreaks().length,
            lastUpdate: new Date().toLocaleTimeString()
        };
    }
    
    /**
     * Get queue health status
     */
    getQueueHealth() {
        const queue = this.timeManager.queue;
        const settings = this.timeManager.timeSettings;
        
        const totalWait = queue.reduce((sum, p) => sum + (p.estimatedWait || 0), 0);
        const avgWait = queue.length > 0 ? totalWait / queue.length : 0;
        const maxWait = Math.max(...queue.map(p => p.estimatedWait || 0), 0);
        
        let status = 'good';
        if (avgWait > 60) status = 'critical';
        else if (avgWait > 30) status = 'warning';
        
        return {
            status,
            queueLength: queue.length,
            avgWaitTime: Math.round(avgWait) + ' min',
            maxWaitTime: maxWait + ' min',
            totalWaitTime: totalWait + ' min',
            currentDelay: settings.currentDelay + ' min',
            recommendation: this.getHealthRecommendation(status, avgWait, queue.length)
        };
    }
    
    /**
     * Get health recommendations
     */
    getHealthRecommendation(status, avgWait, queueLength) {
        if (status === 'critical') {
            return '⚠️ Critical: Consider adding staff or scheduling break';
        } else if (status === 'warning') {
            return '⚡ Warning: Monitor queue closely, delays possible';
        } else {
            return '✅ Good: Queue running smoothly';
        }
    }
    
    /* ==========================================
       CONFIGURATION
       ========================================== */
    
    /**
     * Update configuration
     */
    updateConfig(newConfig) {
        this.config = {
            ...this.config,
            ...newConfig
        };
        
        // Restart if running
        if (this.isRunning) {
            this.stop();
            this.start();
        }
        
        console.log('⚙️ Configuration updated:', this.config);
    }
    
    /**
     * Enable/disable auto notifications
     */
    setAutoNotifications(enabled) {
        this.config.enableAutoNotifications = enabled;
        console.log(`📱 Auto-notifications ${enabled ? 'enabled' : 'disabled'}`);
    }
    
    /**
     * Enable/disable real-time sync
     */
    setRealTimeSync(enabled) {
        this.config.enableRealTimeSync = enabled;
        
        if (this.isRunning) {
            if (enabled && !this.syncInterval) {
                this.syncInterval = setInterval(() => {
                    this.syncQueueWithTimeManager();
                }, this.config.syncFrequency);
            } else if (!enabled && this.syncInterval) {
                clearInterval(this.syncInterval);
                this.syncInterval = null;
            }
        }
        
        console.log(`🔄 Real-time sync ${enabled ? 'enabled' : 'disabled'}`);
    }
}

// Initialize global instance
window.QueueTimeUpdater = new QueueTimeUpdater();

// Auto-start if HealthQueue is available
if (window.HealthQueue) {
    window.QueueTimeUpdater.healthQueue = window.HealthQueue;
    window.QueueTimeUpdater.integrateWithHealthQueue();
    window.QueueTimeUpdater.start();
    console.log('✅ QueueTimeUpdater auto-started');
}

console.log('✅ QueueTimeUpdater module loaded');
