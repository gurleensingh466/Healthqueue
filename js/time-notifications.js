/* =====================================================
   TIME NOTIFICATIONS SYSTEM
   WhatsApp time-based notifications for patients
   ===================================================== */

class TimeNotificationSystem {
    constructor() {
        this.timeManager = window.TimeManager;
        this.notificationQueue = this.loadNotificationQueue() || [];
        this.notificationHistory = [];
        this.autoNotifyEnabled = true;
        this.notificationThresholds = {
            entering: true,           // When patient enters queue
            moving: 5,                // When patient moves up by 5 positions
            approaching: 3,           // When 3 patients ahead
            next: 1,                  // When next in line
            delayed: 10,              // When delay increases by 10+ min
            breakAdded: true          // When break is scheduled
        };
        
        this.templates = this.loadTemplates();
        
        // Listen for queue changes
        this.attachEventListeners();
        
        console.log('📱 TimeNotificationSystem initialized');
    }
    
    /* ==========================================
       NOTIFICATION TEMPLATES
       ========================================== */
    
    loadTemplates() {
        return {
            // Initial registration
            registered: (patient) => ({
                title: '✅ Registration Confirmed',
                message: `Hello ${patient.name}!\n\n` +
                    `Your registration is confirmed.\n` +
                    `🎫 Token: #${patient.token}\n` +
                    `📍 Position: ${patient.position} in queue\n` +
                    `👥 Patients ahead: ${patient.patientsAhead}\n` +
                    `⏰ Estimated wait: ${patient.estimatedWait} minutes\n` +
                    `🕐 Expected time: ${patient.estimatedTimeSlot}\n\n` +
                    `We'll send you updates as your turn approaches. 💙`,
                type: 'info'
            }),
            
            // Position update (moved up in queue)
            positionUpdate: (patient, oldPosition) => ({
                title: '🔄 Queue Update',
                message: `Hello ${patient.name},\n\n` +
                    `Your position has been updated!\n\n` +
                    `Previous position: ${oldPosition}\n` +
                    `Current position: ${patient.position}\n` +
                    `👥 ${patient.patientsAhead} patients ahead\n` +
                    `⏰ Estimated wait: ${patient.estimatedWait} minutes\n` +
                    `🕐 Expected time: ${patient.estimatedTimeSlot}\n\n` +
                    `Thank you for your patience! 🙏`,
                type: 'info'
            }),
            
            // Approaching turn (3 patients ahead)
            approaching: (patient) => ({
                title: '⏰ Your Turn Approaching',
                message: `Hello ${patient.name},\n\n` +
                    `Your turn is approaching soon!\n\n` +
                    `🎫 Token: #${patient.token}\n` +
                    `👥 Only ${patient.patientsAhead} patients ahead\n` +
                    `⏰ Estimated wait: ${patient.estimatedWait} minutes\n` +
                    `🕐 Expected time: ${patient.estimatedTimeSlot}\n\n` +
                    `⚠️ Please be ready and stay nearby.\n\n` +
                    `Thank you! 💚`,
                type: 'warning'
            }),
            
            // Next in line
            next: (patient) => ({
                title: '✨ You\'re Next!',
                message: `Hello ${patient.name},\n\n` +
                    `✨ *YOU'RE NEXT IN LINE!*\n\n` +
                    `🎫 Token: #${patient.token}\n` +
                    `🚪 Please proceed to the consultation room.\n` +
                    `👨‍⚕️ The doctor will see you shortly.\n\n` +
                    `⚠️ *IMPORTANT:* Please be at the consultation room immediately.\n\n` +
                    `Thank you for your patience! 💙`,
                type: 'urgent'
            }),
            
            // Time delay notification
            delayed: (patient, delayMinutes) => ({
                title: '⚠️ Delay Notice',
                message: `Hello ${patient.name},\n\n` +
                    `We apologize for the delay.\n\n` +
                    `⏰ Additional delay: ${delayMinutes} minutes\n` +
                    `🎫 Your token: #${patient.token}\n` +
                    `👥 Patients ahead: ${patient.patientsAhead}\n` +
                    `⏰ Updated wait time: ${patient.estimatedWait} minutes\n` +
                    `🕐 New expected time: ${patient.estimatedTimeSlot}\n\n` +
                    `We appreciate your patience and understanding. 🙏`,
                type: 'warning'
            }),
            
            // Break notification
            breakScheduled: (patient, breakDuration) => ({
                title: '☕ Break Notice',
                message: `Hello ${patient.name},\n\n` +
                    `A ${breakDuration}-minute break has been scheduled.\n\n` +
                    `🎫 Your token: #${patient.token}\n` +
                    `👥 Patients ahead: ${patient.patientsAhead}\n` +
                    `⏰ Updated wait time: ${patient.estimatedWait} minutes\n` +
                    `🕐 New expected time: ${patient.estimatedTimeSlot}\n\n` +
                    `Your time has been automatically adjusted.\n` +
                    `Thank you for your understanding! 🙏`,
                type: 'info'
            }),
            
            // Reminder (sent 15 min before expected time)
            reminder: (patient) => ({
                title: '🔔 Appointment Reminder',
                message: `Hello ${patient.name},\n\n` +
                    `🔔 Reminder: Your turn is in approximately 15 minutes.\n\n` +
                    `🎫 Token: #${patient.token}\n` +
                    `👥 ${patient.patientsAhead} patients ahead\n` +
                    `🕐 Expected time: ${patient.estimatedTimeSlot}\n\n` +
                    `Please be ready and stay nearby. 💙`,
                type: 'info'
            }),
            
            // Final call (if patient doesn't show up)
            finalCall: (patient) => ({
                title: '🚨 Final Call',
                message: `Hello ${patient.name},\n\n` +
                    `🚨 *FINAL CALL* 🚨\n\n` +
                    `🎫 Token: #${patient.token}\n` +
                    `Your turn is NOW!\n\n` +
                    `⚠️ Please proceed to the consultation room immediately.\n` +
                    `If you don't respond, your token may be skipped.\n\n` +
                    `Thank you! 🙏`,
                type: 'urgent'
            })
        };
    }
    
    /* ==========================================
       EVENT LISTENERS
       ========================================== */
    
    attachEventListeners() {
        // Listen for queue updates
        window.addEventListener('queueTimesUpdated', (e) => {
            if (this.autoNotifyEnabled) {
                this.checkAndSendNotifications(e.detail.queue);
            }
        });
        
        // Listen for delay changes
        window.addEventListener('delayUpdated', (e) => {
            if (this.autoNotifyEnabled && e.detail.increase >= this.notificationThresholds.delayed) {
                this.notifyAllPatientsOfDelay(e.detail.increase);
            }
        });
        
        // Listen for break additions
        window.addEventListener('breakScheduled', (e) => {
            if (this.autoNotifyEnabled && this.notificationThresholds.breakAdded) {
                this.notifyAllPatientsOfBreak(e.detail.duration);
            }
        });
    }
    
    /* ==========================================
       NOTIFICATION TRIGGERS
       ========================================== */
    
    /**
     * Check queue and send appropriate notifications
     */
    checkAndSendNotifications(queue) {
        queue.forEach(patient => {
            // Check if patient is next
            if (patient.position === 1 && !this.hasRecentNotification(patient.id, 'next')) {
                this.sendNotification(patient, 'next');
            }
            // Check if approaching (3 or fewer ahead)
            else if (patient.patientsAhead <= this.notificationThresholds.approaching && 
                     patient.patientsAhead > 1 &&
                     !this.hasRecentNotification(patient.id, 'approaching')) {
                this.sendNotification(patient, 'approaching');
            }
            // Check if needs reminder (15 min before expected time)
            else if (this.shouldSendReminder(patient) && 
                     !this.hasRecentNotification(patient.id, 'reminder')) {
                this.sendNotification(patient, 'reminder');
            }
        });
    }
    
    /**
     * Send notification to all patients about delay
     */
    notifyAllPatientsOfDelay(delayMinutes) {
        const queue = this.timeManager.queue;
        
        queue.forEach(patient => {
            this.sendNotification(patient, 'delayed', { delayMinutes });
        });
        
        console.log(`📱 Sent delay notifications to ${queue.length} patients`);
    }
    
    /**
     * Send notification to all patients about break
     */
    notifyAllPatientsOfBreak(breakDuration) {
        const queue = this.timeManager.queue;
        
        queue.forEach(patient => {
            this.sendNotification(patient, 'breakScheduled', { breakDuration });
        });
        
        console.log(`📱 Sent break notifications to ${queue.length} patients`);
    }
    
    /* ==========================================
       SEND NOTIFICATIONS
       ========================================== */
    
    /**
     * Send notification to patient
     */
    sendNotification(patient, templateType, additionalData = {}) {
        // Generate message from template
        const template = this.templates[templateType];
        if (!template) {
            console.error('Unknown template type:', templateType);
            return;
        }
        
        const notification = template(patient, ...Object.values(additionalData));
        
        // Create notification object
        const notificationObj = {
            id: 'NTF' + Date.now(),
            patientId: patient.id,
            patientName: patient.name,
            phone: patient.phone,
            token: patient.token,
            type: templateType,
            ...notification,
            timestamp: new Date().toISOString(),
            status: 'pending',
            sentAt: null,
            deliveredAt: null
        };
        
        // Add to queue
        this.notificationQueue.push(notificationObj);
        this.saveNotificationQueue();
        
        // In real implementation, this would call WhatsApp API
        this.simulateSendWhatsApp(notificationObj);
        
        // Add to history
        this.notificationHistory.push({
            ...notificationObj,
            status: 'sent',
            sentAt: new Date().toISOString()
        });
        
        console.log(`📱 Notification sent to ${patient.name} (${templateType})`);
        
        return notificationObj;
    }
    
    /**
     * Simulate sending WhatsApp message
     */
    simulateSendWhatsApp(notification) {
        // In production, this would integrate with WhatsApp Business API
        // For now, just log and update status
        
        setTimeout(() => {
            notification.status = 'sent';
            notification.sentAt = new Date().toISOString();
            
            // Simulate delivery
            setTimeout(() => {
                notification.status = 'delivered';
                notification.deliveredAt = new Date().toISOString();
                
                console.log(`✅ WhatsApp delivered: ${notification.id}`);
            }, 1000);
        }, 500);
    }
    
    /**
     * Send custom message
     */
    sendCustomMessage(patientId, title, message, type = 'info') {
        const patient = this.timeManager.getPatientTimeData(patientId);
        
        if (!patient) {
            console.error('Patient not found:', patientId);
            return null;
        }
        
        const notification = {
            id: 'NTF' + Date.now(),
            patientId: patient.id,
            patientName: patient.name,
            phone: patient.phone,
            token: patient.token,
            type: 'custom',
            title,
            message,
            notificationType: type,
            timestamp: new Date().toISOString(),
            status: 'pending'
        };
        
        this.notificationQueue.push(notification);
        this.saveNotificationQueue();
        
        this.simulateSendWhatsApp(notification);
        
        return notification;
    }
    
    /* ==========================================
       NOTIFICATION CHECKS
       ========================================== */
    
    /**
     * Check if patient has received recent notification of this type
     */
    hasRecentNotification(patientId, type, withinMinutes = 10) {
        const cutoffTime = Date.now() - (withinMinutes * 60 * 1000);
        
        return this.notificationHistory.some(notif => 
            notif.patientId === patientId &&
            notif.type === type &&
            new Date(notif.timestamp).getTime() > cutoffTime
        );
    }
    
    /**
     * Check if should send reminder
     */
    shouldSendReminder(patient) {
        // Send reminder if estimated wait is around 15 minutes
        return patient.estimatedWait >= 12 && patient.estimatedWait <= 18;
    }
    
    /* ==========================================
       BULK NOTIFICATIONS
       ========================================== */
    
    /**
     * Send registration confirmation to new patient
     */
    sendRegistrationConfirmation(patient) {
        return this.sendNotification(patient, 'registered');
    }
    
    /**
     * Send position update when patient moves significantly
     */
    sendPositionUpdate(patient, oldPosition) {
        if (oldPosition - patient.position >= this.notificationThresholds.moving) {
            return this.sendNotification(patient, 'positionUpdate', { oldPosition });
        }
    }
    
    /**
     * Send final call if patient is next but hasn't responded
     */
    sendFinalCall(patient) {
        return this.sendNotification(patient, 'finalCall');
    }
    
    /* ==========================================
       NOTIFICATION MANAGEMENT
       ========================================== */
    
    /**
     * Get all notifications for patient
     */
    getPatientNotifications(patientId) {
        return this.notificationHistory.filter(notif => notif.patientId === patientId);
    }
    
    /**
     * Get pending notifications
     */
    getPendingNotifications() {
        return this.notificationQueue.filter(notif => notif.status === 'pending');
    }
    
    /**
     * Get notification statistics
     */
    getNotificationStats() {
        const total = this.notificationHistory.length;
        const sent = this.notificationHistory.filter(n => n.status === 'sent').length;
        const delivered = this.notificationHistory.filter(n => n.status === 'delivered').length;
        const failed = this.notificationHistory.filter(n => n.status === 'failed').length;
        
        const byType = {};
        this.notificationHistory.forEach(notif => {
            byType[notif.type] = (byType[notif.type] || 0) + 1;
        });
        
        return {
            total,
            sent,
            delivered,
            failed,
            pending: this.notificationQueue.length,
            byType,
            deliveryRate: total > 0 ? ((delivered / total) * 100).toFixed(1) + '%' : '0%'
        };
    }
    
    /* ==========================================
       SETTINGS
       ========================================== */
    
    /**
     * Enable/disable auto notifications
     */
    setAutoNotify(enabled) {
        this.autoNotifyEnabled = enabled;
        console.log(`📱 Auto-notifications ${enabled ? 'enabled' : 'disabled'}`);
    }
    
    /**
     * Update notification thresholds
     */
    updateThresholds(newThresholds) {
        this.notificationThresholds = {
            ...this.notificationThresholds,
            ...newThresholds
        };
        
        console.log('📱 Notification thresholds updated:', this.notificationThresholds);
    }
    
    /* ==========================================
       DATA PERSISTENCE
       ========================================== */
    
    saveNotificationQueue() {
        try {
            localStorage.setItem('healthqueue_notification_queue', JSON.stringify(this.notificationQueue));
        } catch (error) {
            console.error('Failed to save notification queue:', error);
        }
    }
    
    loadNotificationQueue() {
        try {
            const data = localStorage.getItem('healthqueue_notification_queue');
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Failed to load notification queue:', error);
            return [];
        }
    }
    
    /**
     * Clear old notifications from history
     */
    clearOldNotifications(olderThanDays = 7) {
        const cutoffTime = Date.now() - (olderThanDays * 24 * 60 * 60 * 1000);
        
        const oldCount = this.notificationHistory.length;
        this.notificationHistory = this.notificationHistory.filter(
            notif => new Date(notif.timestamp).getTime() > cutoffTime
        );
        
        const removed = oldCount - this.notificationHistory.length;
        console.log(`📱 Cleared ${removed} old notifications`);
        
        return removed;
    }
}

// Initialize global instance
window.TimeNotificationSystem = new TimeNotificationSystem();

console.log('✅ TimeNotificationSystem module loaded');
