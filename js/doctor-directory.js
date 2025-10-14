/* =====================================================
   DOCTOR DIRECTORY & HOSPITAL MANAGEMENT MODULE
   Complete doctor search and floor mapping system
   ===================================================== */

// Doctor Database
class Doctor {
    constructor(id, name, specialty, floor, room, availability, contact, diseases) {
        this.id = id;
        this.name = name;
        this.specialty = specialty;
        this.floor = floor;
        this.room = room;
        this.availability = availability; // Array of time slots
        this.contact = contact;
        this.diseases = diseases; // Array of diseases treated
        this.currentStatus = 'available'; // available, busy, away
        this.experience = Math.floor(Math.random() * 20) + 5;
        this.languages = ['English', 'Hindi'];
    }
}

// Hospital Structure
const HospitalStructure = {
    floors: {
        ground: {
            name: 'Ground Floor',
            departments: ['Emergency', 'Reception', 'Pharmacy', 'Lab'],
            rooms: ['G101', 'G102', 'G103', 'G104', 'G105', 'G106']
        },
        first: {
            name: 'First Floor',
            departments: ['General Medicine', 'Pediatrics', 'Gynecology'],
            rooms: ['101', '102', '103', '104', '105', '106', '107', '108']
        },
        second: {
            name: 'Second Floor',
            departments: ['Cardiology', 'Neurology', 'Orthopedics'],
            rooms: ['201', '202', '203', '204', '205', '206']
        },
        third: {
            name: 'Third Floor',
            departments: ['Surgery', 'ICU', 'Dermatology'],
            rooms: ['301', '302', '303', '304', '305']
        }
    }
};

// Disease to Specialist Mapping
const DiseaseSpecialistMapping = {
    // Cardiovascular
    'heart attack': ['cardiology'],
    'chest pain': ['cardiology', 'general'],
    'high blood pressure': ['cardiology', 'general'],
    'heart disease': ['cardiology'],
    'stroke': ['neurology', 'cardiology'],
    
    // Respiratory
    'asthma': ['general', 'pediatrics'],
    'breathing problem': ['general', 'pediatrics'],
    'cough': ['general', 'pediatrics'],
    'pneumonia': ['general'],
    
    // Diabetes & Endocrine
    'diabetes': ['general', 'endocrinology'],
    'high sugar': ['general', 'endocrinology'],
    'thyroid': ['general', 'endocrinology'],
    
    // Neurological
    'headache': ['neurology', 'general'],
    'migraine': ['neurology'],
    'seizure': ['neurology'],
    'paralysis': ['neurology'],
    
    // Orthopedic
    'fracture': ['orthopedics'],
    'joint pain': ['orthopedics'],
    'back pain': ['orthopedics', 'general'],
    'arthritis': ['orthopedics'],
    
    // Pediatric
    'child fever': ['pediatrics'],
    'vaccination': ['pediatrics'],
    'growth problems': ['pediatrics'],
    
    // Gynecology
    'pregnancy': ['gynecology'],
    'menstrual': ['gynecology'],
    'fertility': ['gynecology'],
    'antenatal': ['gynecology'],
    
    // Dermatology
    'skin rash': ['dermatology'],
    'acne': ['dermatology'],
    'skin infection': ['dermatology'],
    
    // General
    'fever': ['general', 'pediatrics'],
    'cold': ['general', 'pediatrics'],
    'stomach pain': ['general'],
    'diarrhea': ['general'],
    'vomiting': ['general']
};

// Sample Doctors Database
const DoctorsDatabase = [
    // Cardiology
    new Doctor(1, 'Dr. Rajesh Kumar', 'Cardiology', 'second', '201', 
        ['9:00 AM - 11:00 AM', '3:00 PM - 5:00 PM'], '+91 98765-43210',
        ['heart attack', 'chest pain', 'high blood pressure', 'heart disease']),
    
    new Doctor(2, 'Dr. Priya Sharma', 'Cardiology', 'second', '202',
        ['10:00 AM - 1:00 PM', '4:00 PM - 6:00 PM'], '+91 98765-43211',
        ['heart disease', 'high blood pressure', 'stroke']),
    
    // Pediatrics
    new Doctor(3, 'Dr. Anjali Verma', 'Pediatrics', 'first', '101',
        ['8:00 AM - 12:00 PM', '2:00 PM - 5:00 PM'], '+91 98765-43212',
        ['child fever', 'vaccination', 'asthma', 'cough', 'cold']),
    
    new Doctor(4, 'Dr. Amit Patel', 'Pediatrics', 'first', '102',
        ['9:00 AM - 1:00 PM', '3:00 PM - 6:00 PM'], '+91 98765-43213',
        ['child fever', 'growth problems', 'vaccination']),
    
    // Gynecology
    new Doctor(5, 'Dr. Neha Singh', 'Gynecology', 'first', '103',
        ['9:00 AM - 2:00 PM'], '+91 98765-43214',
        ['pregnancy', 'antenatal', 'menstrual', 'fertility']),
    
    new Doctor(6, 'Dr. Kavita Mehta', 'Gynecology', 'first', '104',
        ['10:00 AM - 3:00 PM'], '+91 98765-43215',
        ['pregnancy', 'antenatal', 'fertility']),
    
    // Orthopedics
    new Doctor(7, 'Dr. Vikram Reddy', 'Orthopedics', 'second', '203',
        ['8:00 AM - 12:00 PM', '4:00 PM - 7:00 PM'], '+91 98765-43216',
        ['fracture', 'joint pain', 'back pain', 'arthritis']),
    
    new Doctor(8, 'Dr. Suresh Gupta', 'Orthopedics', 'second', '204',
        ['10:00 AM - 2:00 PM'], '+91 98765-43217',
        ['fracture', 'joint pain', 'back pain']),
    
    // Neurology
    new Doctor(9, 'Dr. Deepak Joshi', 'Neurology', 'second', '205',
        ['9:00 AM - 1:00 PM', '3:00 PM - 6:00 PM'], '+91 98765-43218',
        ['headache', 'migraine', 'seizure', 'paralysis', 'stroke']),
    
    new Doctor(10, 'Dr. Meera Iyer', 'Neurology', 'second', '206',
        ['8:00 AM - 12:00 PM'], '+91 98765-43219',
        ['headache', 'stroke', 'paralysis']),
    
    // Dermatology
    new Doctor(11, 'Dr. Pooja Malhotra', 'Dermatology', 'third', '301',
        ['10:00 AM - 2:00 PM', '4:00 PM - 7:00 PM'], '+91 98765-43220',
        ['skin rash', 'acne', 'skin infection']),
    
    // General Medicine
    new Doctor(12, 'Dr. Ramesh Nair', 'General Medicine', 'first', '105',
        ['8:00 AM - 2:00 PM'], '+91 98765-43221',
        ['fever', 'cold', 'cough', 'stomach pain', 'diabetes', 'high blood pressure']),
    
    new Doctor(13, 'Dr. Sunita Rao', 'General Medicine', 'first', '106',
        ['9:00 AM - 3:00 PM'], '+91 98765-43222',
        ['fever', 'cold', 'diarrhea', 'vomiting', 'diabetes']),
    
    new Doctor(14, 'Dr. Anil Kapoor', 'General Medicine', 'first', '107',
        ['10:00 AM - 4:00 PM'], '+91 98765-43223',
        ['fever', 'cold', 'stomach pain', 'high blood pressure'])
];

// Set random status for doctors
DoctorsDatabase.forEach(doctor => {
    const statuses = ['available', 'available', 'available', 'busy', 'away'];
    doctor.currentStatus = statuses[Math.floor(Math.random() * statuses.length)];
});

// Save to localStorage
localStorage.setItem('hospital_doctors', JSON.stringify(DoctorsDatabase));

// Doctor Directory Manager
const DoctorDirectoryManager = {
    doctors: DoctorsDatabase,
    currentSearchMode: 'name',
    currentFilter: null,
    
    init() {
        this.loadDoctors();
        this.renderSpecialtyFilter();
        this.renderFloorSelector();
        this.renderFloorMap('first');
        this.renderDoctorsList(this.doctors);
    },
    
    loadDoctors() {
        const stored = localStorage.getItem('hospital_doctors');
        if (stored) {
            this.doctors = JSON.parse(stored);
        }
    },
    
    searchByName(query) {
        return this.doctors.filter(doctor => 
            doctor.name.toLowerCase().includes(query.toLowerCase())
        );
    },
    
    searchBySpecialty(specialty) {
        return this.doctors.filter(doctor => 
            doctor.specialty.toLowerCase() === specialty.toLowerCase()
        );
    },
    
    searchByDisease(disease) {
        const lowerDisease = disease.toLowerCase();
        const specialties = [];
        
        // Find matching specialties
        for (const [key, specs] of Object.entries(DiseaseSpecialistMapping)) {
            if (key.includes(lowerDisease) || lowerDisease.includes(key)) {
                specialties.push(...specs);
            }
        }
        
        if (specialties.length === 0) {
            window.HealthQueue.showNotification('No specialists found for this disease', 'warning');
            return [];
        }
        
        // Find doctors with these specialties
        const results = this.doctors.filter(doctor => 
            specialties.some(spec => doctor.specialty.toLowerCase().includes(spec))
        );
        
        window.HealthQueue.showNotification(`Found ${results.length} specialists for ${disease}`, 'success');
        return results;
    },
    
    searchByLocation(floor, room) {
        let results = this.doctors;
        
        if (floor) {
            results = results.filter(doctor => doctor.floor === floor);
        }
        
        if (room) {
            results = results.filter(doctor => 
                doctor.room.toLowerCase().includes(room.toLowerCase())
            );
        }
        
        return results;
    },
    
    getDoctorsByFloor(floor) {
        return this.doctors.filter(doctor => doctor.floor === floor);
    },
    
    renderSpecialtyFilter() {
        const container = document.getElementById('specialtyFilter');
        const specialties = [...new Set(this.doctors.map(d => d.specialty))];
        
        container.innerHTML = `
            <div class="specialty-badge active" onclick="filterBySpecialty('all')">
                All Doctors
            </div>
            ${specialties.map(specialty => `
                <div class="specialty-badge" onclick="filterBySpecialty('${specialty}')">
                    ${specialty}
                </div>
            `).join('')}
        `;
    },
    
    renderFloorSelector() {
        const container = document.getElementById('floorSelector');
        
        container.innerHTML = Object.entries(HospitalStructure.floors).map(([key, floor]) => `
            <button class="floor-btn ${key === 'first' ? 'active' : ''}" onclick="selectFloor('${key}')">
                ${floor.name}
            </button>
        `).join('');
    },
    
    renderFloorMap(floorKey) {
        const container = document.getElementById('floorLayout');
        const floor = HospitalStructure.floors[floorKey];
        const doctorsOnFloor = this.getDoctorsByFloor(floorKey);
        
        container.innerHTML = floor.rooms.map(room => {
            const doctor = doctorsOnFloor.find(d => d.room === room);
            
            return `
                <div class="room-card ${doctor ? 'occupied' : 'available'}" 
                     onclick="${doctor ? `showDoctorDetails(${doctor.id})` : ''}">
                    <div class="room-number">${room}</div>
                    <div class="room-type">
                        ${doctor ? doctor.specialty : 'Available'}
                    </div>
                    ${doctor ? `
                        <div style="font-weight: 600; margin: 8px 0;">${doctor.name}</div>
                        <div class="room-status ${doctor.currentStatus}">
                            ${doctor.currentStatus}
                        </div>
                    ` : `
                        <div class="room-status available">Empty</div>
                    `}
                </div>
            `;
        }).join('');
    },
    
    renderDoctorsList(doctors) {
        const container = document.getElementById('doctorsGrid');
        const countElement = document.getElementById('doctorCount');
        
        countElement.textContent = `(${doctors.length} doctors)`;
        
        if (doctors.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 60px; color: var(--gray-500);">
                    <i class="fas fa-user-md" style="font-size: 4rem; margin-bottom: 20px; display: block;"></i>
                    <h3>No doctors found</h3>
                    <p>Try adjusting your search criteria</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = doctors.map(doctor => `
            <div class="doctor-card">
                <div class="doctor-header">
                    <div class="doctor-avatar">
                        ${doctor.name.split(' ')[1][0]}${doctor.name.split(' ')[2] ? doctor.name.split(' ')[2][0] : doctor.name.split(' ')[1][1]}
                    </div>
                    <div class="doctor-info">
                        <h3>${doctor.name}</h3>
                        <div class="doctor-specialty">${doctor.specialty}</div>
                        <div class="doctor-location">
                            <i class="fas fa-map-marker-alt"></i>
                            ${HospitalStructure.floors[doctor.floor].name} - Room ${doctor.room}
                        </div>
                    </div>
                </div>
                
                <div class="doctor-details">
                    <div class="detail-item">
                        <i class="fas fa-phone"></i>
                        ${doctor.contact}
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-award"></i>
                        ${doctor.experience} years exp.
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-language"></i>
                        ${doctor.languages.join(', ')}
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-stethoscope"></i>
                        ${doctor.diseases.length} specializations
                    </div>
                </div>
                
                <div class="doctor-schedule">
                    <h4><i class="fas fa-clock"></i> Available Today</h4>
                    <div class="schedule-slots">
                        ${doctor.availability.map(slot => `
                            <div class="time-slot">${slot}</div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="doctor-status ${doctor.currentStatus}">
                    <i class="fas fa-circle" style="font-size: 0.6rem;"></i>
                    ${doctor.currentStatus.toUpperCase()}
                </div>
                
                <div class="doctor-actions">
                    <button class="btn btn-primary" style="flex: 1;" onclick="bookAppointment(${doctor.id})">
                        <i class="fas fa-calendar-plus"></i> Book Appointment
                    </button>
                    <button class="btn btn-secondary" onclick="viewDoctorProfile(${doctor.id})">
                        <i class="fas fa-info-circle"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }
};

// UI Functions
function setSearchMode(mode) {
    DoctorDirectoryManager.currentSearchMode = mode;
    
    // Hide all search inputs
    document.querySelectorAll('.search-input-group').forEach(el => el.style.display = 'none');
    
    // Show selected
    const modeMap = {
        name: 'searchByName',
        specialty: 'searchBySpecialty',
        disease: 'searchByDisease',
        location: 'searchByLocation'
    };
    
    document.getElementById(modeMap[mode]).style.display = 'flex';
    
    // Update tabs
    document.querySelectorAll('.search-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
}

function searchDoctors() {
    const mode = DoctorDirectoryManager.currentSearchMode;
    let results = [];
    
    switch(mode) {
        case 'name':
            const name = document.getElementById('doctorNameSearch').value;
            results = DoctorDirectoryManager.searchByName(name);
            break;
            
        case 'specialty':
            const specialty = document.getElementById('specialtySelect').value;
            if (!specialty) {
                window.HealthQueue.showNotification('Please select a specialty', 'warning');
                return;
            }
            results = DoctorDirectoryManager.searchBySpecialty(specialty);
            break;
            
        case 'location':
            const floor = document.getElementById('floorSelect').value;
            const room = document.getElementById('roomSearch').value;
            results = DoctorDirectoryManager.searchByLocation(floor, room);
            break;
    }
    
    DoctorDirectoryManager.renderDoctorsList(results);
    
    // Scroll to results
    document.getElementById('doctorsGrid').scrollIntoView({ behavior: 'smooth' });
}

function searchByDisease() {
    const disease = document.getElementById('diseaseSearch').value;
    if (!disease) {
        window.HealthQueue.showNotification('Please enter a disease or symptom', 'warning');
        return;
    }
    
    const results = DoctorDirectoryManager.searchByDisease(disease);
    DoctorDirectoryManager.renderDoctorsList(results);
    
    document.getElementById('doctorsGrid').scrollIntoView({ behavior: 'smooth' });
}

function filterBySpecialty(specialty) {
    // Update badge styles
    document.querySelectorAll('.specialty-badge').forEach(badge => {
        badge.classList.remove('active');
    });
    event.target.classList.add('active');
    
    let results;
    if (specialty === 'all') {
        results = DoctorDirectoryManager.doctors;
    } else {
        results = DoctorDirectoryManager.searchBySpecialty(specialty);
    }
    
    DoctorDirectoryManager.renderDoctorsList(results);
}

function selectFloor(floorKey) {
    // Update button styles
    document.querySelectorAll('.floor-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    DoctorDirectoryManager.renderFloorMap(floorKey);
}

function showDoctorDetails(doctorId) {
    const doctor = DoctorDirectoryManager.doctors.find(d => d.id === doctorId);
    if (!doctor) return;
    
    window.HealthQueue.showNotification(`${doctor.name} - ${doctor.specialty}`, 'info');
}

function bookAppointment(doctorId) {
    const doctor = DoctorDirectoryManager.doctors.find(d => d.id === doctorId);
    if (!doctor) return;
    
    const appointmentDate = prompt(`Book appointment with ${doctor.name}\n\nEnter date (YYYY-MM-DD):`);
    if (!appointmentDate) return;
    
    const time = prompt('Enter preferred time:');
    if (!time) return;
    
    window.HealthQueue.showNotification(`Appointment booked with ${doctor.name} on ${appointmentDate} at ${time}`, 'success');
}

function viewDoctorProfile(doctorId) {
    const doctor = DoctorDirectoryManager.doctors.find(d => d.id === doctorId);
    if (!doctor) return;
    
    alert(`Doctor Profile:\n\nName: ${doctor.name}\nSpecialty: ${doctor.specialty}\nExperience: ${doctor.experience} years\nLocation: ${HospitalStructure.floors[doctor.floor].name} - Room ${doctor.room}\nContact: ${doctor.contact}\n\nTreats: ${doctor.diseases.join(', ')}`);
}

// Initialize
DoctorDirectoryManager.init();

// Export
window.DoctorDirectoryManager = DoctorDirectoryManager;
window.DiseaseSpecialistMapping = DiseaseSpecialistMapping;

console.log('✅ Doctor Directory Module Loaded');
console.log(`📊 ${DoctorsDatabase.length} doctors in database`);
