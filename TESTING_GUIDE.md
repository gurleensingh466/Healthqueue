# 🧪 Testing Guide - Section Separation System

## Quick Visual Testing Reference

---

## 🎯 5-Minute Quick Test

### Test 1: Patient Portal Token Lookup (2 minutes)

```
Step 1: Open nurse-dashboard.html
        ↓
Step 2: Add a test patient (or note an existing token like "A001")
        ↓
Step 3: Open patient-portal.html in a new tab
        ↓
Step 4: Enter the token number
        ↓
Step 5: Click "Check Status"
        ↓
✅ PASS: Should display wait time, position, and time slot
❌ FAIL: Shows "Token not found" → Check if patient exists in queue
```

**Expected Result:**
```
┌──────────────────────────────────────────────────┐
│  Token A001 Queue Status                         │
│                                                   │
│  ⏱️ Wait Time: 15 mins                           │
│  📊 Position: 3rd in queue                        │
│  ⌚ Time Slot: 10:30 AM                           │
│  ━━━━━━━━━━━━━━━━━━━━━━ 60%                    │
│                                                   │
│  👤 Patient: John Doe                            │
│  🔢 Token: A001                                   │
│  📱 [Enable WhatsApp Updates]                    │
└──────────────────────────────────────────────────┘
```

---

### Test 2: Navigation System (1 minute)

```
Step 1: Open index.html
        ↓
Step 2: Look at the top of the page
        ↓
✅ PASS: Navigation bar appears with [Home] [Nurse Section] [Patient Section]
❌ FAIL: No navigation bar → Check console for JavaScript errors

Step 3: Click "Nurse Section"
        ↓
✅ PASS: Redirects to nurse-dashboard.html
        "Nurse Section" link is highlighted in blue
❌ FAIL: Doesn't navigate → Check link URLs

Step 4: Click "Patient Section"
        ↓
✅ PASS: Redirects to patient-portal.html
        "Patient Section" link is highlighted in blue
❌ FAIL: Doesn't navigate → Check link URLs

Step 5: Click "Home"
        ↓
✅ PASS: Redirects back to index.html
        "Home" link is highlighted
❌ FAIL: Doesn't navigate → Check link URLs
```

**Expected Navigation Bar:**
```
┌─────────────────────────────────────────────────────────┐
│ 🏥 HealthQueue | Home | Nurse Section | Patient Section | 🌐 EN | ❓ │
└─────────────────────────────────────────────────────────┘
                   └──┘ (highlighted in blue based on current page)
```

---

### Test 3: Nurse Dashboard Features (2 minutes)

```
Step 1: Open nurse-dashboard.html
        ↓
Step 2: Click "Add Patient" button
        ↓
Step 3: Fill in patient details and submit
        ↓
✅ PASS: Patient appears in queue with time controls
❌ FAIL: Patient not added → Check console for errors

Step 4: Look for time control buttons on patient row:
        • [Edit Time] button
        • [+5 mins] [-5 mins] buttons
        • [Start] button for consultation
        ↓
✅ PASS: All time controls visible and clickable
❌ FAIL: Controls missing → Check if time-manager.js loaded

Step 5: Click [Edit Time] and change wait time
        ↓
✅ PASS: Time updates immediately in display
❌ FAIL: Time doesn't change → Check TimeManager integration

Step 6: Add a break delay (e.g., 15 minutes)
        ↓
✅ PASS: All patients' wait times increase by 15 minutes
❌ FAIL: Times don't change → Check QueueTimeUpdater
```

---

## 📋 Detailed Test Scenarios

### Scenario 1: Complete Patient Journey

**Goal:** Test a patient from registration to queue status check

```
1. REGISTER
   Open: patient-registration.html
   Action: Fill form and submit
   Expected: Token generated (e.g., "A005")
   
2. CHECK NURSE VIEW
   Open: nurse-dashboard.html
   Expected: New patient appears in queue
   
3. CHECK PATIENT VIEW
   Open: patient-portal.html
   Action: Enter token "A005"
   Expected: Status displays with wait time
   
4. ENABLE WHATSAPP
   Action: Click "Enable WhatsApp Updates"
   Expected: Confirmation message appears
   
5. WAIT AND AUTO-REFRESH
   Action: Wait 30 seconds
   Expected: Status refreshes automatically
```

**Success Criteria:**
- ✅ Token generated successfully
- ✅ Patient visible in nurse dashboard
- ✅ Patient status viewable in patient portal
- ✅ WhatsApp enrollment works
- ✅ Auto-refresh updates status

---

### Scenario 2: Navigation Across All Pages

**Goal:** Verify navigation works on every page

```
┌─────────────────────────────────────────────────────┐
│  Page                        | Navigation Appears?  │
├──────────────────────────────┼─────────────────────┤
│  index.html                  | [ ] YES  [ ] NO      │
│  nurse-dashboard.html        | [ ] YES  [ ] NO      │
│  analytics.html              | [ ] YES  [ ] NO      │
│  patient-portal.html         | [ ] YES  [ ] NO      │
│  patient-registration.html   | [ ] YES  [ ] NO      │
│  patient-history.html        | [ ] YES  [ ] NO      │
│  doctor-directory.html       | [ ] YES  [ ] NO      │
│  special-care.html           | [ ] YES  [ ] NO      │
└──────────────────────────────┴─────────────────────┘

✅ ALL YES: Navigation system working perfectly
❌ ANY NO: Check if section-navigation.js is included in <head>
```

---

### Scenario 3: Time Management Integration

**Goal:** Verify time system works with section separation

```
1. ADD PATIENT VIA NURSE DASHBOARD
   Open: nurse-dashboard.html
   Add: Patient "Test User" with token "T001"
   
2. CHECK INITIAL TIME
   Expected: Calculated wait time appears (e.g., "10 mins")
   
3. VIEW IN PATIENT PORTAL
   Open: patient-portal.html
   Search: Token "T001"
   Expected: Same wait time displays
   
4. EDIT TIME IN NURSE DASHBOARD
   Action: Change wait time to 25 minutes
   
5. REFRESH PATIENT PORTAL
   Expected: Updated time (25 mins) now displays
   
6. ADD BREAK DELAY
   Action: Add 15-minute break in nurse dashboard
   
7. CHECK PATIENT PORTAL AGAIN
   Expected: Time now shows 40 minutes (25 + 15)
```

**Success Criteria:**
- ✅ Times calculate correctly
- ✅ Times sync between nurse and patient views
- ✅ Break delays affect all patients
- ✅ Auto-refresh picks up changes

---

### Scenario 4: Mobile Responsiveness

**Goal:** Test on mobile devices

```
Device Testing Checklist:

📱 iPhone (Safari)
   - [ ] Navigation bar responsive
   - [ ] Patient portal usable
   - [ ] Token input easy to tap
   - [ ] Cards stack vertically
   - [ ] Text readable without zoom

📱 Android (Chrome)
   - [ ] Navigation bar responsive
   - [ ] Patient portal usable
   - [ ] Token input easy to tap
   - [ ] Cards stack vertically
   - [ ] Text readable without zoom

💻 Tablet (iPad)
   - [ ] Navigation bar horizontal
   - [ ] Patient portal layout optimal
   - [ ] Cards in 2-column grid
   - [ ] Touch-friendly buttons

🖥️ Desktop
   - [ ] Navigation bar horizontal
   - [ ] Patient portal full layout
   - [ ] Cards in grid
   - [ ] Hover effects work
```

**How to Test Without Devices:**

```
Browser DevTools → Toggle Device Toolbar (F12 → Ctrl+Shift+M)

Test These Viewports:
1. iPhone SE (375x667) - Small phone
2. iPhone 12 Pro (390x844) - Modern phone
3. iPad Air (820x1180) - Tablet
4. Desktop (1920x1080) - Large screen
```

---

## 🔍 Debugging Checklist

### Problem: Navigation bar doesn't appear

**Check List:**
```
1. [ ] Open browser console (F12)
2. [ ] Look for JavaScript errors
3. [ ] Check if section-navigation.js is loaded:
   • Network tab → Search for "section-navigation.js"
   • Should show 200 OK status
4. [ ] Verify script tag in HTML:
   • View page source
   • Search for '<script src="js/section-navigation.js">'
5. [ ] Check file path:
   • Ensure js/section-navigation.js exists
   • Verify no typos in filename
```

**Console Test:**
```javascript
// Type in browser console:
console.log(window.SectionNavigation);

// Expected: SectionNavigation object with methods
// If undefined: Script not loaded or initialization failed
```

---

### Problem: Token lookup shows "Not Found"

**Check List:**
```
1. [ ] Verify patient exists in queue:
   • Open nurse-dashboard.html
   • Look for patient in queue table
   • Note the exact token (e.g., "A001")

2. [ ] Check token format:
   • Ensure exact match (case-sensitive)
   • No extra spaces
   • Include any prefix (A, B, C)

3. [ ] Verify HealthQueue is loaded:
   • Browser console: console.log(window.HealthQueue)
   • Should show HealthQueue object with queue array

4. [ ] Check queue data:
   • Console: console.log(window.HealthQueue.queue)
   • Should show array of patients
   • Verify your token is in the list

5. [ ] Test with different token:
   • Try a token you KNOW exists
   • If that works, original token doesn't exist
```

**Console Test:**
```javascript
// Type in browser console on patient-portal.html:
console.log(window.HealthQueue.queue);

// Expected output:
[
  {tokenNumber: "A001", name: "John Doe", ...},
  {tokenNumber: "A002", name: "Jane Smith", ...},
  ...
]

// Try lookup manually:
window.HealthQueue.queue.find(p => p.tokenNumber === 'A001');
// Should return patient object if exists
```

---

### Problem: Wait times don't update

**Check List:**
```
1. [ ] Verify TimeManager is loaded:
   • Console: console.log(window.TimeManager)
   • Should show TimeManager object

2. [ ] Check if times are calculating:
   • Console: window.TimeManager.updateAllTimes()
   • Should update times for all patients

3. [ ] Verify auto-refresh is working:
   • Wait 30 seconds on patient portal
   • Console should show "Auto-refreshing status..."
   • If not, check setInterval in patient-portal.html

4. [ ] Check QueueTimeUpdater:
   • Console: console.log(window.QueueTimeUpdater)
   • Should show updater object
   • Check if sync is running

5. [ ] Test manual update:
   • On patient portal, refresh page (F5)
   • Should show updated times
```

**Console Test:**
```javascript
// Get patient time data:
const patientId = 1; // Use actual patient ID
const timeData = window.TimeManager.getPatientTimeData(patientId);
console.log(timeData);

// Expected output:
{
  waitTime: "15 mins",
  position: 3,
  timeSlot: "10:30 AM",
  progress: 60,
  estimatedCallTime: "10:30:00"
}
```

---

## 📊 Test Results Template

### Copy and fill this out during testing:

```
┌─────────────────────────────────────────────────────────────────┐
│               HEALTHQUEUE TESTING RESULTS                        │
├─────────────────────────────────────────────────────────────────┤
│ Test Date: ________________                                      │
│ Tester Name: ________________                                    │
│ Browser: ________________                                        │
│ Device: ________________                                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│ PATIENT PORTAL                                                   │
│   [ ] Token lookup works                          Pass / Fail    │
│   [ ] Wait time displays correctly                Pass / Fail    │
│   [ ] Position shows accurately                   Pass / Fail    │
│   [ ] Auto-refresh works (30s)                    Pass / Fail    │
│   [ ] WhatsApp enrollment works                   Pass / Fail    │
│   [ ] Quick action cards link correctly           Pass / Fail    │
│                                                                  │
│ NAVIGATION SYSTEM                                                │
│   [ ] Navigation appears on all pages             Pass / Fail    │
│   [ ] Active section highlights correctly         Pass / Fail    │
│   [ ] Section switching works                     Pass / Fail    │
│   [ ] Language toggle functions                   Pass / Fail    │
│   [ ] Help modal displays                         Pass / Fail    │
│   [ ] Mobile responsive                           Pass / Fail    │
│                                                                  │
│ NURSE DASHBOARD                                                  │
│   [ ] Can add patients                            Pass / Fail    │
│   [ ] Can edit wait times                         Pass / Fail    │
│   [ ] Can schedule breaks                         Pass / Fail    │
│   [ ] Can start consultations                     Pass / Fail    │
│   [ ] Time controls visible                       Pass / Fail    │
│   [ ] Statistics update                           Pass / Fail    │
│                                                                  │
│ INTEGRATION                                                      │
│   [ ] Times sync between views                    Pass / Fail    │
│   [ ] LocalStorage persists data                  Pass / Fail    │
│   [ ] No console errors                           Pass / Fail    │
│   [ ] All existing features work                  Pass / Fail    │
│                                                                  │
│ MOBILE RESPONSIVENESS                                            │
│   [ ] Works on phone (375px)                      Pass / Fail    │
│   [ ] Works on tablet (768px)                     Pass / Fail    │
│   [ ] Works on desktop (1920px)                   Pass / Fail    │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│ OVERALL RESULT:                          [ ] PASS  [ ] FAIL      │
├─────────────────────────────────────────────────────────────────┤
│ ISSUES FOUND:                                                    │
│                                                                  │
│ 1. _______________________________________________________      │
│                                                                  │
│ 2. _______________________________________________________      │
│                                                                  │
│ 3. _______________________________________________________      │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│ NOTES:                                                           │
│                                                                  │
│ ____________________________________________________________    │
│                                                                  │
│ ____________________________________________________________    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Command Reference

### Browser Console Commands

```javascript
// Check if all systems loaded
console.log(window.HealthQueue);       // Core system
console.log(window.TimeManager);       // Time calculations
console.log(window.SectionNavigation); // Navigation
console.log(window.QueueTimeUpdater);  // Auto-sync

// View current queue
console.log(window.HealthQueue.queue);

// Get patient by token
window.HealthQueue.queue.find(p => p.tokenNumber === 'A001');

// Get time data for patient
window.TimeManager.getPatientTimeData(1); // Use actual ID

// Force time update
window.TimeManager.updateAllTimes();

// Check queue stats
window.TimeManager.getQueueStats();

// Manual section detection
window.SectionNavigation.detectSection();

// View current section
window.SectionNavigation.currentSection;
```

### LocalStorage Inspection

```javascript
// View stored data
localStorage.getItem('healthQueueData');

// Parse and view
JSON.parse(localStorage.getItem('healthQueueData'));

// Clear all data (for testing)
localStorage.clear();

// Reload page to reset
location.reload();
```

---

## ✅ Success Indicators

**You'll know the system is working when:**

```
✅ Navigation bar appears on EVERY page
✅ Active section is highlighted in BLUE
✅ Token lookup returns results in < 1 second
✅ Wait times update automatically every 30 seconds
✅ No red errors in browser console
✅ Nurse dashboard shows all time controls
✅ Patient portal displays countdown timer
✅ Progress bar animates smoothly
✅ Mobile view stacks elements vertically
✅ All links navigate correctly
✅ Language toggle switches text
✅ Help modal shows different content per section
```

---

## 🎯 Priority Testing Order

### High Priority (Test First)
1. ✅ Patient portal token lookup
2. ✅ Navigation system appears
3. ✅ Nurse dashboard time controls
4. ✅ No console errors

### Medium Priority (Test Second)
5. ✅ Auto-refresh works
6. ✅ Times sync between views
7. ✅ Mobile responsiveness
8. ✅ Help modal content

### Low Priority (Test Last)
9. ✅ Language toggle
10. ✅ WhatsApp enrollment
11. ✅ Analytics page
12. ✅ Edge cases

---

**Ready to test? Start with the 5-Minute Quick Test at the top!** 🚀
