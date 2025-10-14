/* =====================================================
   PATIENT HISTORY MANAGEMENT MODULE
   Enhanced medical records tracking system
   ===================================================== */

// Extended Data Models
class MedicalHistory {
    constructor(patientId) {
        this.patientId = patientId;
        this.consultations = [];
        this.prescriptions = [];
        this.labReports = [];
        this.vitalSigns = [];
        this.reminders = [];
    }
}

class Consultation {
    constructor(patientId, doctorName, specialty, symptoms, diagnosis, treatment, notes) {
        this.id = Date.now();
        this.patientId = patientId;
        this.date = new Date();
        this.doctorName = doctorName;
        this.specialty = specialty;
        this.symptoms = symptoms;
        this.diagnosis = diagnosis;
        this.treatment = treatment;
        this.notes = notes;
    }
}

class Prescription {
    constructor(patientId, doctorName, medicines, duration, instructions) {
        this.id = Date.now();
        this.patientId = patientId;
        this.date = new Date();
        this.doctorName = doctorName;
        this.medicines = medicines; // Array of {name, dosage, frequency, duration}
        this.duration = duration;
        this.instructions = instructions;
        this.status = 'active'; // active, completed
    }
}

class LabReport {
    constructor(patientId, testName, results, referenceRange, notes) {
        this.id = Date.now();
        this.patientId = patientId;
        this.date = new Date();
        this.testName = testName;
        this.results = results; // Array of {parameter, value, unit, range, status}
        this.referenceRange = referenceRange;
        this.notes = notes;
    }
}

class VitalSigns {
    constructor(patientId, bp, sugar, weight, temperature, pulse) {
        this.id = Date.now();
        this.patientId = patientId;
        this.date = new Date();
        this.bloodPressure = bp; // {systolic, diastolic}
        this.bloodSugar = sugar;
        this.weight = weight;
        this.temperature = temperature;
        this.pulse = pulse;
    }
}

class WhatsAppReminder {
    constructor(patientId, patientName, phone, type, message, scheduleDate) {
        this.id = Date.now();
        this.patientId = patientId;
        this.patientName = patientName;
        this.phone = phone;
        this.type = type; // appointment, medicine, follow-up, lab-result
        this.message = message;
        this.scheduleDate = new Date(scheduleDate);
        this.sent = false;
        this.delivered = false;
        this.createdAt = new Date();
    }
}

// Medical History Manager
const MedicalHistoryManager = {
    // Get or create medical history for patient
    getHistory(patientId) {
        const key = `medical_history_${patientId}`;
        const history = localStorage.getItem(key);
        
        if (history) {
            return JSON.parse(history);
        }
        
        const newHistory = new MedicalHistory(patientId);
        this.saveHistory(patientId, newHistory);
        return newHistory;
    },
    
    saveHistory(patientId, history) {
        const key = `medical_history_${patientId}`;
        localStorage.setItem(key, JSON.stringify(history));
    },
    
    // Add consultation
    addConsultation(patientId, consultationData) {
        const history = this.getHistory(patientId);
        const consultation = new Consultation(
            patientId,
            consultationData.doctorName,
            consultationData.specialty,
            consultationData.symptoms,
            consultationData.diagnosis,
            consultationData.treatment,
            consultationData.notes
        );
        
        history.consultations.unshift(consultation);
        this.saveHistory(patientId, history);
        
        console.log('✅ Consultation added');
        return consultation;
    },
    
    // Add prescription
    addPrescription(patientId, prescriptionData) {
        const history = this.getHistory(patientId);
        const prescription = new Prescription(
            patientId,
            prescriptionData.doctorName,
            prescriptionData.medicines,
            prescriptionData.duration,
            prescriptionData.instructions
        );
        
        history.prescriptions.unshift(prescription);
        this.saveHistory(patientId, history);
        
        console.log('✅ Prescription added');
        return prescription;
    },
    
    // Add lab report
    addLabReport(patientId, reportData) {
        const history = this.getHistory(patientId);
        const report = new LabReport(
            patientId,
            reportData.testName,
            reportData.results,
            reportData.referenceRange,
            reportData.notes
        );
        
        history.labReports.unshift(report);
        this.saveHistory(patientId, history);
        
        console.log('✅ Lab report added');
        return report;
    },
    
    // Add vital signs
    addVitalSigns(patientId, vitalsData) {
        const history = this.getHistory(patientId);
        const vitals = new VitalSigns(
            patientId,
            vitalsData.bp,
            vitalsData.sugar,
            vitalsData.weight,
            vitalsData.temperature,
            vitalsData.pulse
        );
        
        history.vitalSigns.unshift(vitals);
        this.saveHistory(patientId, history);
        
        console.log('✅ Vital signs recorded');
        return vitals;
    },
    
    // Get latest vitals
    getLatestVitals(patientId) {
        const history = this.getHistory(patientId);
        return history.vitalSigns[0] || null;
    }
};

// WhatsApp Reminder System
const WhatsAppReminderSystem = {
    reminders: [],
    
    init() {
        this.loadReminders();
        this.startReminderChecker();
    },
    
    loadReminders() {
        const stored = localStorage.getItem('whatsapp_reminders');
        this.reminders = stored ? JSON.parse(stored) : [];
    },
    
    saveReminders() {
        localStorage.setItem('whatsapp_reminders', JSON.stringify(this.reminders));
    },
    
    scheduleReminder(reminderData) {
        const reminder = new WhatsAppReminder(
            reminderData.patientId,
            reminderData.patientName,
            reminderData.phone,
            reminderData.type,
            reminderData.message,
            reminderData.scheduleDate
        );
        
        this.reminders.push(reminder);
        this.saveReminders();
        
        console.log('📱 WhatsApp reminder scheduled:', reminder);
        window.HealthQueue.showNotification('Reminder scheduled successfully!', 'success');
        
        return reminder;
    },
    
    sendReminder(reminderId) {
        const reminder = this.reminders.find(r => r.id === reminderId);
        if (!reminder) return;
        
        // Simulate WhatsApp API call
        console.log('📱 Sending WhatsApp message to:', reminder.phone);
        console.log('Message:', reminder.message);
        
        reminder.sent = true;
        reminder.sentAt = new Date();
        
        // Simulate delivery confirmation
        setTimeout(() => {
            reminder.delivered = true;
            this.saveReminders();
            console.log('✅ Message delivered');
        }, 2000);
        
        this.saveReminders();
        window.HealthQueue.showNotification('WhatsApp reminder sent!', 'success');
    },
    
    startReminderChecker() {
        // Check every minute for pending reminders
        setInterval(() => {
            const now = new Date();
            
            this.reminders.forEach(reminder => {
                if (!reminder.sent && new Date(reminder.scheduleDate) <= now) {
                    this.sendReminder(reminder.id);
                }
            });
        }, 60000); // Check every minute
    },
    
    getPendingReminders(patientId) {
        return this.reminders.filter(r => 
            r.patientId === patientId && !r.sent
        );
    },
    
    getSentReminders(patientId) {
        return this.reminders.filter(r => 
            r.patientId === patientId && r.sent
        );
    },
    
    // Message Templates
    templates: {
        appointment: (patientName, date, time, doctor) => 
            `🏥 *HealthQueue Reminder*\n\nDear ${patientName},\n\nThis is a reminder for your appointment:\n📅 Date: ${date}\n⏰ Time: ${time}\n👨‍⚕️ Doctor: ${doctor}\n\nPlease arrive 15 minutes early.\n\nThank you!`,
        
        medicine: (patientName, medicineName, dosage, time) => 
            `💊 *Medicine Reminder*\n\nDear ${patientName},\n\nTime to take your medicine:\n💊 ${medicineName}\n📏 Dosage: ${dosage}\n⏰ Time: ${time}\n\nStay healthy!`,
        
        followUp: (patientName, date, reason) => 
            `📋 *Follow-up Reminder*\n\nDear ${patientName},\n\nYour follow-up is scheduled:\n📅 Date: ${date}\n📝 For: ${reason}\n\nPlease contact us to confirm.\n\nHealthQueue Team`,
        
        labResult: (patientName, testName) => 
            `🔬 *Lab Results Ready*\n\nDear ${patientName},\n\nYour ${testName} results are ready.\n\nPlease visit the hospital to collect your report or view it online.\n\nHealthQueue Team`
    }
};

// Patient Search and Display
function searchPatient() {
    const searchTerm = document.getElementById('patientSearch').value.trim();
    
    if (!searchTerm) {
        window.HealthQueue.showNotification('Please enter a search term', 'warning');
        return;
    }
    
    // Search in patients database
    const patients = window.HealthQueue.AppState.patients;
    const patient = patients.find(p => 
        p.token.toLowerCase() === searchTerm.toLowerCase() ||
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.phone.includes(searchTerm)
    );
    
    if (patient) {
        displayPatientProfile(patient);
    } else {
        window.HealthQueue.showNotification('Patient not found', 'error');
    }
}

function displayPatientProfile(patient) {
    const profile = document.getElementById('patientProfile');
    profile.classList.add('active');
    
    // Update basic info
    const initials = patient.name.split(' ').map(n => n[0]).join('').toUpperCase();
    document.getElementById('patientInitials').textContent = initials;
    document.getElementById('patientName').textContent = patient.name;
    document.getElementById('patientToken').textContent = patient.token;
    document.getElementById('patientAge').textContent = `${patient.age} years`;
    document.getElementById('patientGender').textContent = patient.gender;
    document.getElementById('patientPhone').textContent = patient.phone;
    
    // Load medical history
    const history = MedicalHistoryManager.getHistory(patient.id);
    
    // Display consultations
    displayConsultations(history.consultations);
    displayPrescriptions(history.prescriptions);
    displayLabReports(history.labReports);
    displayProgressCharts(history.vitalSigns);
    displayReminders(patient.id);
    
    console.log('📋 Patient profile loaded');
}

function displayConsultations(consultations) {
    const timeline = document.getElementById('consultationTimeline');
    
    if (consultations.length === 0) {
        timeline.innerHTML = '<p style="text-align: center; color: var(--gray-500); padding: 40px;">No consultation history available</p>';
        return;
    }
    
    timeline.innerHTML = consultations.map(c => `
        <div class="timeline-item">
            <div class="timeline-date">
                <i class="fas fa-calendar"></i>
                ${new Date(c.date).toLocaleDateString('en-US', { 
                    year: 'numeric', month: 'long', day: 'numeric' 
                })}
            </div>
            <div class="timeline-content">
                <h3>
                    <i class="fas fa-user-md"></i> ${c.doctorName}
                    <span style="font-size: 0.9rem; color: var(--gray-600); font-weight: 500;"> - ${c.specialty}</span>
                </h3>
                <p><strong>Symptoms:</strong> ${c.symptoms}</p>
                <p><strong>Diagnosis:</strong> ${c.diagnosis}</p>
                <p><strong>Treatment:</strong> ${c.treatment}</p>
                ${c.notes ? `<p><strong>Notes:</strong> ${c.notes}</p>` : ''}
            </div>
        </div>
    `).join('');
}

function displayPrescriptions(prescriptions) {
    const container = document.getElementById('prescriptionsList');
    
    if (prescriptions.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--gray-500); padding: 40px;">No prescriptions available</p>';
        return;
    }
    
    container.innerHTML = prescriptions.map(p => `
        <div class="prescription-card">
            <div class="prescription-header">
                <div>
                    <h3>${new Date(p.date).toLocaleDateString('en-US', { 
                        year: 'numeric', month: 'long', day: 'numeric' 
                    })}</h3>
                    <p style="color: var(--gray-600);">Dr. ${p.doctorName}</p>
                </div>
                <span class="status-badge ${p.status}">${p.status}</span>
            </div>
            
            <div class="medicine-list">
                ${p.medicines.map(m => `
                    <div class="medicine-item">
                        <div class="medicine-icon">
                            <i class="fas fa-pills"></i>
                        </div>
                        <div style="flex: 1;">
                            <strong>${m.name}</strong><br>
                            <span style="color: var(--gray-600); font-size: 0.9rem;">
                                ${m.dosage} | ${m.frequency} | ${m.duration}
                            </span>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            ${p.instructions ? `
                <div style="margin-top: 16px; padding: 12px; background: var(--gray-50); border-radius: 8px;">
                    <strong>Instructions:</strong> ${p.instructions}
                </div>
            ` : ''}
        </div>
    `).join('');
}

function displayLabReports(reports) {
    const container = document.getElementById('labReportsList');
    
    if (reports.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--gray-500); padding: 40px;">No lab reports available</p>';
        return;
    }
    
    container.innerHTML = reports.map(r => `
        <div class="lab-report-card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <div>
                    <h3>${r.testName}</h3>
                    <p style="color: var(--gray-600);">
                        ${new Date(r.date).toLocaleDateString('en-US', { 
                            year: 'numeric', month: 'long', day: 'numeric' 
                        })}
                    </p>
                </div>
                <button class="btn btn-small btn-info">
                    <i class="fas fa-download"></i> Download
                </button>
            </div>
            
            <div class="report-values">
                ${r.results.map(result => `
                    <div class="report-value">
                        <div class="report-value-label">${result.parameter}</div>
                        <div class="report-value-number ${result.status}">
                            ${result.value} ${result.unit}
                        </div>
                        <div style="font-size: 0.8rem; color: var(--gray-500); margin-top: 4px;">
                            Range: ${result.range}
                        </div>
                    </div>
                `).join('')}
            </div>
            
            ${r.notes ? `
                <div style="margin-top: 16px; padding: 12px; background: var(--info-blue); color: white; border-radius: 8px;">
                    <strong>Notes:</strong> ${r.notes}
                </div>
            ` : ''}
        </div>
    `).join('');
}

function displayProgressCharts(vitalSigns) {
    if (vitalSigns.length === 0) return;
    
    // Blood Sugar Chart
    const sugarData = vitalSigns.slice(0, 10).reverse();
    const sugarCtx = document.getElementById('sugarChart').getContext('2d');
    new Chart(sugarCtx, {
        type: 'line',
        data: {
            labels: sugarData.map(v => new Date(v.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
            datasets: [{
                label: 'Blood Sugar (mg/dL)',
                data: sugarData.map(v => v.bloodSugar),
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } }
        }
    });
    
    // Blood Pressure Chart
    const bpCtx = document.getElementById('bpChart').getContext('2d');
    new Chart(bpCtx, {
        type: 'line',
        data: {
            labels: sugarData.map(v => new Date(v.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
            datasets: [
                {
                    label: 'Systolic',
                    data: sugarData.map(v => v.bloodPressure.systolic),
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Diastolic',
                    data: sugarData.map(v => v.bloodPressure.diastolic),
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
    
    // Weight Chart
    const weightCtx = document.getElementById('weightChart').getContext('2d');
    new Chart(weightCtx, {
        type: 'bar',
        data: {
            labels: sugarData.map(v => new Date(v.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
            datasets: [{
                label: 'Weight (kg)',
                data: sugarData.map(v => v.weight),
                backgroundColor: 'rgba(34, 197, 94, 0.8)',
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } }
        }
    });
}

function displayReminders(patientId) {
    const container = document.getElementById('remindersList');
    const pending = WhatsAppReminderSystem.getPendingReminders(patientId);
    const sent = WhatsAppReminderSystem.getSentReminders(patientId);
    
    container.innerHTML = `
        <h4 style="margin-bottom: 16px;">Pending Reminders (${pending.length})</h4>
        ${pending.length > 0 ? pending.map(r => `
            <div class="prescription-card">
                <div style="display: flex; justify-content: between; align-items: center;">
                    <div style="flex: 1;">
                        <strong>${r.type.toUpperCase()}</strong><br>
                        <span style="color: var(--gray-600);">Scheduled: ${new Date(r.scheduleDate).toLocaleString()}</span><br>
                        <p style="margin-top: 8px;">${r.message.substring(0, 100)}...</p>
                    </div>
                    <button class="btn btn-small btn-success" onclick="WhatsAppReminderSystem.sendReminder(${r.id})">
                        <i class="fas fa-paper-plane"></i> Send Now
                    </button>
                </div>
            </div>
        `).join('') : '<p style="color: var(--gray-500);">No pending reminders</p>'}
        
        <h4 style="margin: 24px 0 16px 0;">Sent Reminders (${sent.length})</h4>
        ${sent.map(r => `
            <div class="prescription-card" style="opacity: 0.7;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <strong>${r.type.toUpperCase()}</strong><br>
                        <span style="color: var(--gray-600);">Sent: ${new Date(r.sentAt).toLocaleString()}</span>
                        ${r.delivered ? '<span style="color: var(--success-green); margin-left: 12px;"><i class="fas fa-check-double"></i> Delivered</span>' : ''}
                    </div>
                </div>
            </div>
        `).join('')}
    `;
}

function switchTab(tabName) {
    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active class to clicked tab
    event.target.classList.add('active');
    document.getElementById(`${tabName}-tab`).classList.add('active');
}

function viewAllPatients() {
    const patients = window.HealthQueue.AppState.patients;
    console.log('All patients:', patients);
    window.HealthQueue.showNotification(`Found ${patients.length} patients`, 'info');
}

// Initialize
WhatsAppReminderSystem.init();

// Export
window.MedicalHistoryManager = MedicalHistoryManager;
window.WhatsAppReminderSystem = WhatsAppReminderSystem;

console.log('✅ Patient History Module Loaded');
