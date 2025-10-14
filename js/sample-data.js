/* =====================================================
   SAMPLE DATA GENERATOR
   Populates system with realistic demo data
   ===================================================== */

function generateSampleData() {
    console.log('🎲 Generating sample data...');
    
    // Generate sample patients
    const samplePatients = [
        {
            name: 'Ramesh Kumar',
            age: 45,
            gender: 'male',
            phone: '+91 9876543210',
            symptoms: 'Chest pain and shortness of breath'
        },
        {
            name: 'Sunita Devi',
            age: 32,
            gender: 'female',
            phone: '+91 9876543211',
            symptoms: 'Regular antenatal checkup - 28 weeks pregnant'
        },
        {
            name: 'Anil Sharma',
            age: 58,
            gender: 'male',
            phone: '+91 9876543212',
            symptoms: 'Diabetes follow-up, high blood sugar'
        },
        {
            name: 'Priya Singh',
            age: 8,
            gender: 'female',
            phone: '+91 9876543213',
            symptoms: 'Fever and cough for 3 days'
        },
        {
            name: 'Mohit Verma',
            age: 35,
            gender: 'male',
            phone: '+91 9876543214',
            symptoms: 'Back pain after lifting heavy objects'
        },
        {
            name: 'Kavita Reddy',
            age: 28,
            gender: 'female',
            phone: '+91 9876543215',
            symptoms: 'Skin rash and itching'
        },
        {
            name: 'Rajesh Patel',
            age: 52,
            gender: 'male',
            phone: '+91 9876543216',
            symptoms: 'Severe headache and dizziness'
        },
        {
            name: 'Anjali Mehta',
            age: 42,
            gender: 'female',
            phone: '+91 9876543217',
            symptoms: 'Joint pain in knees'
        }
    ];
    
    // Register patients
    samplePatients.forEach((patientData, index) => {
        setTimeout(() => {
            const patient = window.HealthQueue.registerPatient(patientData);
            
            // Add medical history for some patients
            if (index % 2 === 0) {
                addSampleMedicalHistory(patient.id, patient.name);
            }
        }, index * 100);
    });
    
    console.log('✅ Sample patients generated');
}

function addSampleMedicalHistory(patientId, patientName) {
    // Add consultation
    window.MedicalHistoryManager.addConsultation(patientId, {
        doctorName: 'Dr. Rajesh Kumar',
        specialty: 'Cardiology',
        symptoms: 'Chest pain, shortness of breath',
        diagnosis: 'Angina Pectoris',
        treatment: 'Prescribed beta blockers and lifestyle changes',
        notes: 'Follow up in 2 weeks. Advised to reduce stress and avoid smoking.'
    });
    
    // Add prescription
    window.MedicalHistoryManager.addPrescription(patientId, {
        doctorName: 'Dr. Rajesh Kumar',
        medicines: [
            {
                name: 'Metoprolol',
                dosage: '50mg',
                frequency: 'Twice daily',
                duration: '30 days'
            },
            {
                name: 'Aspirin',
                dosage: '75mg',
                frequency: 'Once daily',
                duration: '30 days'
            },
            {
                name: 'Atorvastatin',
                dosage: '10mg',
                frequency: 'At bedtime',
                duration: '30 days'
            }
        ],
        duration: '30 days',
        instructions: 'Take medicines after meals. Avoid alcohol.'
    });
    
    // Add lab report
    window.MedicalHistoryManager.addLabReport(patientId, {
        testName: 'Complete Blood Count & Lipid Profile',
        results: [
            {
                parameter: 'Hemoglobin',
                value: '14.2',
                unit: 'g/dL',
                range: '13-17 g/dL',
                status: 'normal'
            },
            {
                parameter: 'Total Cholesterol',
                value: '245',
                unit: 'mg/dL',
                range: '<200 mg/dL',
                status: 'abnormal'
            },
            {
                parameter: 'LDL',
                value: '165',
                unit: 'mg/dL',
                range: '<100 mg/dL',
                status: 'abnormal'
            },
            {
                parameter: 'HDL',
                value: '45',
                unit: 'mg/dL',
                range: '>40 mg/dL',
                status: 'normal'
            }
        ],
        referenceRange: 'Standard',
        notes: 'Elevated cholesterol levels. Recommend lifestyle modifications and medication.'
    });
    
    // Add vital signs
    window.MedicalHistoryManager.addVitalSigns(patientId, {
        bp: { systolic: 140, diastolic: 90 },
        sugar: 110,
        weight: 75,
        temperature: 98.6,
        pulse: 78
    });
    
    // Schedule WhatsApp reminder
    window.WhatsAppReminderSystem.scheduleReminder({
        patientId: patientId,
        patientName: patientName,
        phone: '+91 9876543210',
        type: 'follow-up',
        message: window.WhatsAppReminderSystem.templates.followUp(
            patientName,
            new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString(),
            'Cardiac checkup and ECG'
        ),
        scheduleDate: new Date(Date.now() + 13 * 24 * 60 * 60 * 1000)
    });
}

// Add button to generate sample data
function addSampleDataButton() {
    const button = document.createElement('button');
    button.className = 'btn btn-warning';
    button.style.cssText = 'position: fixed; bottom: 20px; right: 20px; z-index: 9999; box-shadow: 0 4px 12px rgba(0,0,0,0.3);';
    button.innerHTML = '<i class="fas fa-database"></i> Load Demo Data';
    button.onclick = function() {
        if (confirm('Generate sample patient data? This will add 8 demo patients.')) {
            generateSampleData();
            this.style.display = 'none';
        }
    };
    
    document.body.appendChild(button);
}

// Auto-add button when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addSampleDataButton);
} else {
    addSampleDataButton();
}

// Export
window.generateSampleData = generateSampleData;

console.log('✅ Sample Data Generator Ready');
