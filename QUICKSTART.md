# 🚀 QUICK START GUIDE - HealthQueue MVP

## Get Started in 3 Minutes!

### Step 1: Open the Project (1 minute)

**Option A: VS Code Live Server (Recommended)**
1. Open VS Code
2. Open folder: `c:\Users\singh\OneDrive\Desktop\hackthone 2\healthqueue`
3. Right-click `index.html` → **Open with Live Server**
4. Browser opens automatically at `http://127.0.0.1:5500`

**Option B: Python Server**
```powershell
cd "c:\Users\singh\OneDrive\Desktop\hackthone 2\healthqueue"
python -m http.server 8000
```
Then visit: `http://localhost:8000`

---

### Step 2: Load Demo Data (30 seconds)

1. Homepage loads → See orange **"Load Demo Data"** button in bottom-right corner
2. Click button → Confirm popup
3. Wait 2-3 seconds → 8 sample patients created with medical records!

---

### Step 3: Explore Features (90 seconds)

#### 🎫 Try Patient Registration
- Click **"Patient Registration"** button
- Fill form: Name, Age, Gender, Phone, Symptoms
- Click "Register" → Get token number!

#### 👩‍⚕️ Use Nurse Dashboard
- Click **"Nurse Dashboard"** button
- See patient queue with all demo data
- Click "Call Next" to call patients
- Click "Mark as Complete" to finish consultation

#### 🩺 View Patient History
- Click **"Patient History"** button
- Select patient from dropdown
- See timeline with consultations, prescriptions, lab reports
- Click "Add Consultation" to create new record

#### 👨‍⚕️ Search Doctor Directory
- Click **"Doctor Directory"** button
- Type disease (e.g., "diabetes", "heart", "pregnancy")
- See matching specialists with room numbers
- Click floor tabs to see floor maps

#### 🤰 Track Special Care
- Click **"Special Care Programs"** button
- **Pregnancy Tab**: See trimester progress, antenatal schedule
- **Diabetes Tab**: Log blood sugar, view chart
- **Chronic Care Tab**: Track medications, checkups

#### 📊 View Analytics
- Click **"Analytics"** (from nurse dashboard or directly)
- See charts: Patient flow, wait times, demographics
- View statistics and trends

---

## 🎯 Key Features at a Glance

| Page | What It Does | Key Actions |
|------|--------------|-------------|
| **Index** | Homepage with navigation | Access all features |
| **Patient Registration** | Generate tokens for new patients | Register, Get token |
| **Nurse Dashboard** | Manage patient queue | Call next, Mark complete |
| **Patient History** | Complete medical records | View timeline, Add records |
| **Doctor Directory** | Find specialists by disease | Search, Filter by floor |
| **Special Care** | Pregnancy/Diabetes/Chronic tracking | Log vitals, Schedule checkups |
| **Analytics** | Statistics and charts | View trends, Export data |

---

## 💾 Data Storage

All data saved in **browser LocalStorage** (no server needed!)

**To clear data:**
1. Open browser DevTools (F12)
2. Application tab → LocalStorage
3. Right-click → Clear

**To export data:**
- Patient History page → "Export History" button
- Analytics page → "Export Report" button

---

## 🔧 Troubleshooting

**Problem: Page shows "Cannot GET /"**
- ✅ Solution: Use Live Server or Python server (don't open HTML file directly)

**Problem: Demo data not loading**
- ✅ Solution: Check browser console (F12) for errors. Refresh page.

**Problem: Charts not showing**
- ✅ Solution: Internet connection needed for Chart.js CDN. Or download Chart.js locally.

**Problem: Changes not saving**
- ✅ Solution: Check if LocalStorage enabled. Some browsers disable in private mode.

---

## 📱 Test Scenarios

### Scenario 1: New Patient Visit
1. Patient Registration → Enter details → Get Token #1
2. Nurse Dashboard → See patient in queue
3. Call Next → Patient #1 called
4. Mark as Complete → Patient removed from queue

### Scenario 2: Follow-up Consultation
1. Patient History → Select "Ramesh Kumar"
2. View previous consultations and prescriptions
3. Add Consultation → Enter new diagnosis
4. Add Prescription → Enter medicines
5. Save → Timeline updates!

### Scenario 3: Pregnancy Tracking
1. Special Care → Pregnancy Care tab
2. See "Sunita Devi" at 28 weeks
3. View antenatal schedule
4. Check weight/BP charts
5. Mark milestone as complete

### Scenario 4: Find Specialist
1. Doctor Directory → Search "diabetes"
2. See Dr. Priya Singh - Endocrinology
3. Note: Floor 1, Room 103
4. Check availability: Available
5. Click floor map to see location

---

## 🎨 UI Features

✨ **Smooth animations** on page load  
🌐 **Multi-language** support (Hindi, English, Bengali, Tamil, Telugu)  
📱 **Responsive** design for tablets  
🎨 **Healthcare theme** with blue/green/white colors  
🔔 **Toast notifications** for actions  
📊 **Interactive charts** with Chart.js  

---

## 🚀 Ready to Go!

Your **HealthQueue MVP** is now running!

- ✅ 7 complete pages
- ✅ 6 JavaScript modules  
- ✅ 8 sample patients with medical records
- ✅ 50+ doctors in directory
- ✅ Specialized care programs
- ✅ Real-time analytics

**Next Steps:**
1. Customize colors in `css/styles.css`
2. Add more doctors in `js/doctor-directory.js`
3. Build WhatsApp backend API (optional)
4. Deploy to web server for production

---

## 📞 Need Help?

Check `README.md` for complete documentation.

**Happy Healthcare! 🏥❤️**
