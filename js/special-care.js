/* =====================================================
   SPECIAL CARE PROGRAMS MODULE
   Pregnancy, Diabetes, and Chronic Care Management
   ===================================================== */

// Special Care Data Models
class PregnancyTracker {
    constructor(patientId, lmp, edd) {
        this.patientId = patientId;
        this.lmp = new Date(lmp); // Last Menstrual Period
        this.edd = new Date(edd); // Expected Delivery Date
        this.currentWeek = this.calculateCurrentWeek();
        this.trimester = this.getCurrentTrimester();
        this.milestones = this.initializeMilestones();
        this.checkups = [];
    }
    
    calculateCurrentWeek() {
        const now = new Date();
        const diffTime = Math.abs(now - this.lmp);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return Math.floor(diffDays / 7);
    }
    
    getCurrentTrimester() {
        if (this.currentWeek <= 13) return 'first';
        if (this.currentWeek <= 27) return 'second';
        return 'third';
    }
    
    initializeMilestones() {
        return [
            {
                week: 8,
                title: 'First Antenatal Visit',
                description: 'Initial checkup, blood tests, and ultrasound',
                completed: this.currentWeek >= 8,
                dueDate: this.addWeeksToLMP(8)
            },
            {
                week: 12,
                title: 'First Trimester Screening',
                description: 'NT scan and blood tests',
                completed: this.currentWeek >= 12,
                dueDate: this.addWeeksToLMP(12)
            },
            {
                week: 16,
                title: 'Second Trimester Visit',
                description: 'Weight, blood pressure, fundal height',
                completed: this.currentWeek >= 16,
                dueDate: this.addWeeksToLMP(16)
            },
            {
                week: 20,
                title: 'Anomaly Scan',
                description: 'Detailed ultrasound examination',
                completed: this.currentWeek >= 20,
                dueDate: this.addWeeksToLMP(20)
            },
            {
                week: 24,
                title: 'Glucose Tolerance Test',
                description: 'Gestational diabetes screening',
                completed: this.currentWeek >= 24,
                dueDate: this.addWeeksToLMP(24)
            },
            {
                week: 28,
                title: 'Third Trimester Visit',
                description: 'Routine checkup, growth scan',
                completed: this.currentWeek >= 28,
                dueDate: this.addWeeksToLMP(28)
            },
            {
                week: 32,
                title: 'Weekly Monitoring Begins',
                description: 'Regular weekly checkups start',
                completed: this.currentWeek >= 32,
                dueDate: this.addWeeksToLMP(32)
            },
            {
                week: 36,
                title: 'Final Preparations',
                description: 'Birth plan discussion, position check',
                completed: this.currentWeek >= 36,
                dueDate: this.addWeeksToLMP(36)
            }
        ];
    }
    
    addWeeksToLMP(weeks) {
        const date = new Date(this.lmp);
        date.setDate(date.getDate() + (weeks * 7));
        return date;
    }
}

class DiabetesTracker {
    constructor(patientId, type, diagnosedDate) {
        this.patientId = patientId;
        this.type = type; // type1, type2, gestational
        this.diagnosedDate = new Date(diagnosedDate);
        this.sugarReadings = [];
        this.medications = [];
        this.dietPlan = this.generateDietPlan();
        this.checkupSchedule = this.generateCheckupSchedule();
    }
    
    addSugarReading(value, time, type) {
        const reading = {
            id: Date.now(),
            value: value,
            time: new Date(time),
            type: type, // fasting, post-meal, random
            status: this.evaluateSugarLevel(value, type),
            notes: ''
        };
        
        this.sugarReadings.unshift(reading);
        return reading;
    }
    
    evaluateSugarLevel(value, type) {
        if (type === 'fasting') {
            if (value < 70) return 'low';
            if (value <= 100) return 'normal';
            if (value <= 125) return 'prediabetic';
            return 'high';
        } else if (type === 'post-meal') {
            if (value < 70) return 'low';
            if (value <= 140) return 'normal';
            if (value <= 199) return 'prediabetic';
            return 'high';
        }
        // random
        if (value < 70) return 'low';
        if (value <= 140) return 'normal';
        return 'high';
    }
    
    generateDietPlan() {
        return {
            breakfast: {
                time: '7:00 - 8:00 AM',
                items: ['2 Chapatis', 'Vegetable curry', 'Buttermilk', '1 small fruit'],
                calories: 350,
                notes: 'Include high fiber foods'
            },
            midMorning: {
                time: '10:00 - 11:00 AM',
                items: ['Green tea', '1 handful nuts'],
                calories: 150,
                notes: 'Avoid sugary snacks'
            },
            lunch: {
                time: '12:30 - 1:30 PM',
                items: ['2 Chapatis', 'Dal', 'Green vegetables', 'Salad', 'Curd'],
                calories: 450,
                notes: 'Eat slowly, chew well'
            },
            evening: {
                time: '4:00 - 5:00 PM',
                items: ['Herbal tea', '2-3 crackers', 'Vegetables'],
                calories: 120,
                notes: 'Light and healthy'
            },
            dinner: {
                time: '7:00 - 8:00 PM',
                items: ['1 Chapati', 'Vegetable soup', 'Grilled fish/chicken', 'Salad'],
                calories: 400,
                notes: 'Avoid heavy meals at night'
            }
        };
    }
    
    generateCheckupSchedule() {
        const today = new Date();
        return [
            {
                type: 'HbA1c Test',
                dueDate: new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000),
                frequency: 'Every 3 months',
                status: 'pending'
            },
            {
                type: 'Foot Examination',
                dueDate: new Date(today.getTime() + 60 * 24 * 60 * 60 * 1000),
                frequency: 'Every 6 months',
                status: 'pending'
            },
            {
                type: 'Eye Checkup',
                dueDate: new Date(today.getTime() + 90 * 24 * 60 * 60 * 1000),
                frequency: 'Annually',
                status: 'pending'
            },
            {
                type: 'Kidney Function Test',
                dueDate: new Date(today.getTime() + 120 * 24 * 60 * 60 * 1000),
                frequency: 'Annually',
                status: 'pending'
            }
        ];
    }
}

// Special Care Manager
const SpecialCareManager = {
    pregnancyPatients: [],
    diabetesPatients: [],
    chronicPatients: [],
    
    init() {
        this.loadData();
        this.initializeSampleData();
    },
    
    loadData() {
        const pregnancy = localStorage.getItem('pregnancy_patients');
        const diabetes = localStorage.getItem('diabetes_patients');
        
        if (pregnancy) this.pregnancyPatients = JSON.parse(pregnancy);
        if (diabetes) this.diabetesPatients = JSON.parse(diabetes);
    },
    
    saveData() {
        localStorage.setItem('pregnancy_patients', JSON.stringify(this.pregnancyPatients));
        localStorage.setItem('diabetes_patients', JSON.stringify(this.diabetesPatients));
    },
    
    initializeSampleData() {
        // Sample pregnancy tracker
        if (this.pregnancyPatients.length === 0) {
            const samplePregnancy = new PregnancyTracker(
                1001,
                '2024-06-01',
                '2025-03-08'
            );
            this.pregnancyPatients.push(samplePregnancy);
        }
        
        // Sample diabetes tracker
        if (this.diabetesPatients.length === 0) {
            const sampleDiabetes = new DiabetesTracker(
                1002,
                'type2',
                '2023-01-15'
            );
            
            // Add sample readings
            sampleDiabetes.addSugarReading(95, new Date(), 'fasting');
            sampleDiabetes.addSugarReading(135, new Date(Date.now() - 86400000), 'post-meal');
            sampleDiabetes.addSugarReading(105, new Date(Date.now() - 172800000), 'fasting');
            sampleDiabetes.addSugarReading(142, new Date(Date.now() - 259200000), 'post-meal');
            sampleDiabetes.addSugarReading(88, new Date(Date.now() - 345600000), 'fasting');
            
            this.diabetesPatients.push(sampleDiabetes);
        }
        
        this.saveData();
    }
};

// UI Functions
function showCareModule(moduleName) {
    hideAllModules();
    
    const modules = {
        pregnancy: 'pregnancyModule',
        diabetes: 'diabetesModule',
        chronic: 'chronicModule'
    };
    
    const moduleId = modules[moduleName];
    document.getElementById(moduleId).classList.add('active');
    
    // Load module data
    if (moduleName === 'pregnancy') {
        loadPregnancyModule();
    } else if (moduleName === 'diabetes') {
        loadDiabetesModule();
    }
    
    // Scroll to module
    document.getElementById(moduleId).scrollIntoView({ behavior: 'smooth' });
}

function hideAllModules() {
    document.querySelectorAll('.care-module').forEach(module => {
        module.classList.remove('active');
    });
}

function loadPregnancyModule() {
    const tracker = SpecialCareManager.pregnancyPatients[0];
    if (!tracker) return;
    
    // Update current week
    document.getElementById('currentWeek').textContent = tracker.currentWeek;
    
    // Render milestones
    const milestonesList = document.getElementById('milestonesList');
    milestonesList.innerHTML = tracker.milestones.map(milestone => `
        <div class="milestone-card ${milestone.completed ? 'completed' : ''}">
            <div class="milestone-header">
                <div>
                    <strong style="font-size: 1.1rem;">Week ${milestone.week}: ${milestone.title}</strong>
                    <p style="color: var(--gray-600); margin-top: 4px;">${milestone.description}</p>
                </div>
                ${milestone.completed ? 
                    '<i class="fas fa-check-circle" style="font-size: 1.5rem; color: var(--success-green);"></i>' :
                    '<button class="btn btn-small btn-primary" onclick="markMilestoneComplete(' + milestone.week + ')">Mark Complete</button>'
                }
            </div>
            <div style="margin-top: 12px; font-size: 0.9rem; color: var(--gray-600);">
                <i class="fas fa-calendar"></i> Due: ${milestone.dueDate.toLocaleDateString()}
            </div>
        </div>
    `).join('');
    
    // Render checkups
    renderPregnancyCheckups();
}

function renderPregnancyCheckups() {
    const checkups = [
        {
            title: 'Routine Antenatal Checkup',
            date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            doctor: 'Dr. Neha Singh',
            status: 'pending'
        },
        {
            title: 'Ultrasound Scan',
            date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
            doctor: 'Dr. Kavita Mehta',
            status: 'pending'
        },
        {
            title: 'Blood Tests',
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
            doctor: 'Lab',
            status: 'completed'
        }
    ];
    
    const container = document.getElementById('pregnancyCheckups');
    container.innerHTML = checkups.map(checkup => `
        <div class="checkup-item">
            <div>
                <strong style="font-size: 1.1rem;">${checkup.title}</strong><br>
                <span style="color: var(--gray-600);">
                    <i class="fas fa-calendar"></i> ${checkup.date.toLocaleDateString()} | 
                    <i class="fas fa-user-md"></i> ${checkup.doctor}
                </span>
            </div>
            <div class="checkup-status ${checkup.status}">
                ${checkup.status}
            </div>
        </div>
    `).join('');
}

function loadDiabetesModule() {
    const tracker = SpecialCareManager.diabetesPatients[0];
    if (!tracker) return;
    
    // Render sugar readings
    renderSugarReadings(tracker.sugarReadings);
    
    // Render sugar trend chart
    renderSugarTrendChart(tracker.sugarReadings);
    
    // Render diet plan
    renderDietPlan(tracker.dietPlan);
    
    // Render checkup schedule
    renderDiabetesCheckups(tracker.checkupSchedule);
}

function renderSugarReadings(readings) {
    const container = document.getElementById('sugarReadings');
    
    container.innerHTML = readings.slice(0, 5).map(reading => `
        <div class="reading-card">
            <div>
                <strong>${reading.type.toUpperCase()}</strong><br>
                <span style="color: var(--gray-600); font-size: 0.9rem;">
                    ${reading.time.toLocaleString()}
                </span>
            </div>
            <div>
                <div class="reading-value ${reading.status}">
                    ${reading.value}
                </div>
                <span style="font-size: 0.85rem; color: var(--gray-600);">mg/dL</span>
            </div>
        </div>
    `).join('');
}

function renderSugarTrendChart(readings) {
    const ctx = document.getElementById('sugarTrendChart').getContext('2d');
    const data = readings.slice(0, 7).reverse();
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map(r => r.time.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
            datasets: [{
                label: 'Blood Sugar (mg/dL)',
                data: data.map(r => r.value),
                borderColor: '#f59e0b',
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'mg/dL'
                    }
                }
            }
        }
    });
}

function renderDietPlan(dietPlan) {
    const container = document.getElementById('dietPlan');
    
    const mealIcons = {
        breakfast: 'fa-sunrise',
        midMorning: 'fa-coffee',
        lunch: 'fa-sun',
        evening: 'fa-cloud-sun',
        dinner: 'fa-moon'
    };
    
    container.innerHTML = Object.entries(dietPlan).map(([meal, details]) => `
        <div class="meal-card">
            <div class="meal-header">
                <div class="meal-icon">
                    <i class="fas ${mealIcons[meal]}"></i>
                </div>
                <div>
                    <strong style="font-size: 1.1rem; text-transform: capitalize;">${meal.replace(/([A-Z])/g, ' $1')}</strong><br>
                    <span style="color: var(--gray-600);">${details.time}</span>
                </div>
            </div>
            <ul style="margin: 12px 0; padding-left: 20px; color: var(--gray-700);">
                ${details.items.map(item => `<li>${item}</li>`).join('')}
            </ul>
            <div style="display: flex; justify-content: space-between; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--gray-200);">
                <span style="font-weight: 600; color: var(--warning-yellow);">
                    <i class="fas fa-fire"></i> ${details.calories} cal
                </span>
                <span style="font-size: 0.9rem; color: var(--gray-600);">
                    ${details.notes}
                </span>
            </div>
        </div>
    `).join('');
}

function renderDiabetesCheckups(schedule) {
    const container = document.getElementById('diabetesCheckups');
    
    container.innerHTML = schedule.map(checkup => {
        const today = new Date();
        let status = 'pending';
        if (checkup.dueDate < today) status = 'overdue';
        
        return `
            <div class="checkup-item">
                <div>
                    <strong style="font-size: 1.1rem;">${checkup.type}</strong><br>
                    <span style="color: var(--gray-600);">
                        <i class="fas fa-calendar"></i> Due: ${checkup.dueDate.toLocaleDateString()} | 
                        <i class="fas fa-redo"></i> ${checkup.frequency}
                    </span>
                </div>
                <div class="checkup-status ${status}">
                    ${status}
                </div>
            </div>
        `;
    }).join('');
}

// Action Functions
function updatePregnancyWeek() {
    const newWeek = prompt('Enter current pregnancy week:');
    if (newWeek && !isNaN(newWeek)) {
        document.getElementById('currentWeek').textContent = newWeek;
        window.HealthQueue.showNotification('Pregnancy week updated!', 'success');
    }
}

function scheduleAntenatalVisit() {
    const date = prompt('Enter appointment date (YYYY-MM-DD):');
    if (date) {
        window.HealthQueue.showNotification('Antenatal visit scheduled for ' + date, 'success');
    }
}

function markMilestoneComplete(week) {
    window.HealthQueue.showNotification(`Week ${week} milestone marked as complete`, 'success');
    setTimeout(() => loadPregnancyModule(), 500);
}

function addSugarReading() {
    const value = prompt('Enter blood sugar reading (mg/dL):');
    if (!value || isNaN(value)) return;
    
    const type = prompt('Reading type: fasting, post-meal, or random:');
    if (!type) return;
    
    const tracker = SpecialCareManager.diabetesPatients[0];
    tracker.addSugarReading(parseInt(value), new Date(), type);
    SpecialCareManager.saveData();
    
    window.HealthQueue.showNotification('Sugar reading added successfully!', 'success');
    loadDiabetesModule();
}

function sendDietReminder() {
    if (!window.WhatsAppReminderSystem) {
        window.HealthQueue.showNotification('WhatsApp system not loaded', 'error');
        return;
    }
    
    const tracker = SpecialCareManager.diabetesPatients[0];
    const message = `🍽️ Diet Reminder\n\nYour personalized meal plan for today:\n\n` +
        `Breakfast (${tracker.dietPlan.breakfast.time}):\n${tracker.dietPlan.breakfast.items.join(', ')}\n\n` +
        `Lunch (${tracker.dietPlan.lunch.time}):\n${tracker.dietPlan.lunch.items.join(', ')}\n\n` +
        `Dinner (${tracker.dietPlan.dinner.time}):\n${tracker.dietPlan.dinner.items.join(', ')}\n\n` +
        `Stay healthy! 💪`;
    
    window.WhatsAppReminderSystem.scheduleReminder({
        patientId: tracker.patientId,
        patientName: 'Diabetes Patient',
        phone: '+91 9876543210',
        type: 'diet',
        message: message,
        scheduleDate: new Date()
    });
}

// Initialize
SpecialCareManager.init();

// Export
window.SpecialCareManager = SpecialCareManager;

console.log('✅ Special Care Module Loaded');
console.log(`👶 ${SpecialCareManager.pregnancyPatients.length} pregnancy patients`);
console.log(`💉 ${SpecialCareManager.diabetesPatients.length} diabetes patients`);
