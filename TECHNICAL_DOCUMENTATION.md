# HealthQueue Technical Documentation

## Project Overview
HealthQueue is a comprehensive Rural Telehealth Queue & Follow-up System designed for Primary Health Centers (PHCs) in rural areas. It provides efficient patient queue management, automated follow-up reminders, and analytics for healthcare operations.

## Project Structure Analysis

```
healthqueue/
├── index.html                           # Main landing page with navigation and features overview
├── nurse-dashboard.html                 # Nurse interface for queue management and patient operations
├── analytics.html                       # Analytics dashboard with charts and performance metrics
├── patient-registration.html            # Patient registration form with token generation
├── patient-history.html                 # Patient medical history and records viewer
├── doctor-directory.html                # Doctor search and directory with specialty filtering
├── special-care.html                    # Special care tracking (pregnancy, diabetes management)
├── patient-portal.html                  # Patient portal for appointment management
├── css/
│   ├── styles.css                       # Main stylesheet with responsive design
│   ├── animations.css                   # CSS animations and transitions
│   └── time-controls.css                # Time management UI components
├── js/
│   ├── app.js                           # Core application logic and data management
│   ├── animations.js                    # Animation utilities and effects
│   ├── sample-data.js                   # Sample data for development and testing
│   ├── special-care.js                  # Special care module (pregnancy/diabetes tracking)
│   ├── doctor-directory.js              # Doctor directory functionality
│   ├── patient-history.js               # Patient history management
│   ├── nurse-time-control.js            # Nurse time control interface
│   ├── patient-time-display.js          # Patient time display components
│   ├── time-manager.js                  # Time management utilities
│   ├── time-notifications.js            # Time-based notifications system
│   ├── queue-time-updater.js            # Queue time updating logic
│   └── section-navigation.js            # Section navigation utilities
└── *.md files                           # Documentation files (README, guides, etc.)
```

## Technology Stack Breakdown

### Frontend Technologies
- **HTML5**: Semantic markup, form validation, local storage API
- **CSS3**: Flexbox, Grid layouts, CSS variables, media queries, animations
- **JavaScript ES6+**: Classes, modules, async/await, arrow functions, template literals
- **Progressive Web App (PWA)**: Service workers, web app manifest, offline capabilities

### External Libraries & APIs
- **Font Awesome 6.4.0**: Icon library for UI elements
- **Google Fonts (Poppins)**: Typography with multiple weights
- **Chart.js 4.4.0**: Data visualization for analytics and charts
- **Local Storage API**: Client-side data persistence
- **Web Notifications API**: Browser notifications for alerts

### Backend Technologies
- **None (Frontend-only)**: All data stored in browser localStorage
- **Future Backend Options**: Python Flask or Node.js Express for server-side features

### Data Storage
- **LocalStorage**: Patient data, queue information, settings
- **SessionStorage**: Temporary session data
- **JSON Files**: Sample data and configuration

### Deployment & Hosting
- **Static Hosting**: GitHub Pages, Netlify, Vercel
- **Requirements**: HTTPS for PWA features, modern browser support

## File-by-File Documentation

### HTML Files

#### `index.html`
- **Purpose**: Main landing page showcasing features and providing navigation to all app sections
- **Technologies Used**: HTML5, CSS3, JavaScript ES6+
- **Key Functions**: Hero section, feature grid, quick stats, navigation
- **Dependencies**: `css/styles.css`, `css/animations.css`, `js/app.js`, `js/animations.js`, `js/sample-data.js`
- **Configuration**: None required

#### `nurse-dashboard.html`
- **Purpose**: Nurse interface for managing patient queue, viewing stats, and performing actions
- **Technologies Used**: HTML5, CSS3, JavaScript ES6+
- **Key Functions**: Queue display, patient actions, stats dashboard, search functionality
- **Dependencies**: `css/styles.css`, `css/animations.css`, `js/app.js`, `js/animations.js`
- **Configuration**: None required

#### `analytics.html`
- **Purpose**: Analytics dashboard with charts showing wait times, patient flow, and performance metrics
- **Technologies Used**: HTML5, CSS3, JavaScript ES6+, Chart.js
- **Key Functions**: Chart rendering, data visualization, performance metrics
- **Dependencies**: `css/styles.css`, `css/animations.css`, `js/app.js`, `js/animations.js`, Chart.js CDN
- **Configuration**: None required

#### `patient-registration.html`
- **Purpose**: Patient registration form with token generation and queue entry
- **Technologies Used**: HTML5, CSS3, JavaScript ES6+
- **Key Functions**: Form validation, token generation, patient data storage
- **Dependencies**: `css/styles.css`, `css/animations.css`, `js/app.js`, `js/animations.js`
- **Configuration**: None required

#### `patient-history.html`
- **Purpose**: View and manage patient medical history, consultations, and records
- **Technologies Used**: HTML5, CSS3, JavaScript ES6+, Chart.js
- **Key Functions**: History display, chart visualization, record management
- **Dependencies**: `css/styles.css`, `css/animations.css`, `js/app.js`, `js/animations.js`, `js/patient-history.js`, Chart.js CDN
- **Configuration**: None required

#### `doctor-directory.html`
- **Purpose**: Search and browse doctors by specialty, location, and availability
- **Technologies Used**: HTML5, CSS3, JavaScript ES6+
- **Key Functions**: Doctor search, filtering, directory display
- **Dependencies**: `css/styles.css`, `css/animations.css`, `js/app.js`, `js/animations.js`, `js/doctor-directory.js`
- **Configuration**: None required

#### `special-care.html`
- **Purpose**: Specialized care tracking for pregnancy and diabetes management
- **Technologies Used**: HTML5, CSS3, JavaScript ES6+, Chart.js
- **Key Functions**: Care tracking, milestone monitoring, progress charts
- **Dependencies**: `css/styles.css`, `css/animations.css`, `js/app.js`, `js/animations.js`, `js/special-care.js`, Chart.js CDN
- **Configuration**: None required

#### `patient-portal.html`
- **Purpose**: Patient-facing portal for appointment management and self-service
- **Technologies Used**: HTML5, CSS3, JavaScript ES6+
- **Key Functions**: Appointment booking, status checking, notifications
- **Dependencies**: `css/styles.css`, `css/animations.css`, `js/app.js`, `js/animations.js`
- **Configuration**: None required

### CSS Files

#### `css/styles.css`
- **Purpose**: Main stylesheet containing all primary styling, responsive design, and component styles
- **Technologies Used**: CSS3, Flexbox, Grid, CSS Variables, Media Queries
- **Key Functions**: Global styles, component styling, responsive breakpoints
- **Dependencies**: None
- **Configuration**: CSS custom properties for theming

#### `css/animations.css`
- **Purpose**: CSS animations, transitions, and visual effects
- **Technologies Used**: CSS3 Animations, Transitions, Keyframes
- **Key Functions**: Fade effects, slide animations, hover transitions
- **Dependencies**: None
- **Configuration**: Animation timing variables

#### `css/time-controls.css`
- **Purpose**: Specific styling for time management and control components
- **Technologies Used**: CSS3, Flexbox
- **Key Functions**: Time display styling, control button styles
- **Dependencies**: `css/styles.css`
- **Configuration**: None

### JavaScript Files

#### `js/app.js`
- **Purpose**: Core application logic, data management, and shared utilities
- **Technologies Used**: JavaScript ES6+, LocalStorage API
- **Key Functions**: HealthQueue namespace, data persistence, utility functions
- **Dependencies**: None
- **Configuration**: None

#### `js/animations.js`
- **Purpose**: Animation utilities and visual effects management
- **Technologies Used**: JavaScript ES6+, CSS3
- **Key Functions**: Animation triggers, scroll effects, UI enhancements
- **Dependencies**: None
- **Configuration**: Animation settings

#### `js/sample-data.js`
- **Purpose**: Sample data for development, testing, and demonstration
- **Technologies Used**: JavaScript ES6+
- **Key Functions**: Mock patient data, sample records
- **Dependencies**: `js/app.js`
- **Configuration**: None

#### `js/special-care.js`
- **Purpose**: Special care module for pregnancy and diabetes tracking
- **Technologies Used**: JavaScript ES6+, Chart.js
- **Key Functions**: Care milestone tracking, progress visualization
- **Dependencies**: `js/app.js`, Chart.js
- **Configuration**: None

#### `js/doctor-directory.js`
- **Purpose**: Doctor directory functionality and search features
- **Technologies Used**: JavaScript ES6+
- **Key Functions**: Doctor search, filtering, data display
- **Dependencies**: `js/app.js`
- **Configuration**: None

#### `js/patient-history.js`
- **Purpose**: Patient history management and visualization
- **Technologies Used**: JavaScript ES6+, Chart.js
- **Key Functions**: History display, chart rendering
- **Dependencies**: `js/app.js`, Chart.js
- **Configuration**: None

#### `js/nurse-time-control.js`
- **Purpose**: Nurse interface for time management controls
- **Technologies Used**: JavaScript ES6+
- **Key Functions**: Time adjustment, queue timing
- **Dependencies**: `js/app.js`, `js/time-manager.js`
- **Configuration**: None

#### `js/patient-time-display.js`
- **Purpose**: Patient-facing time display components
- **Technologies Used**: JavaScript ES6+
- **Key Functions**: Time display, countdown timers
- **Dependencies**: `js/app.js`, `js/time-manager.js`
- **Configuration**: None

#### `js/time-manager.js`
- **Purpose**: Core time management utilities and calculations
- **Technologies Used**: JavaScript ES6+
- **Key Functions**: Time calculations, scheduling, formatting
- **Dependencies**: None
- **Configuration**: None

#### `js/time-notifications.js`
- **Purpose**: Time-based notification system
- **Technologies Used**: JavaScript ES6+, Web Notifications API
- **Key Functions**: Notification scheduling, alerts
- **Dependencies**: `js/time-manager.js`
- **Configuration**: Notification permissions

#### `js/queue-time-updater.js`
- **Purpose**: Queue time updating and synchronization logic
- **Technologies Used**: JavaScript ES6+
- **Key Functions**: Queue updates, time synchronization
- **Dependencies**: `js/app.js`, `js/time-manager.js`
- **Configuration**: None

#### `js/section-navigation.js`
- **Purpose**: Section navigation utilities and routing
- **Technologies Used**: JavaScript ES6+
- **Key Functions**: Page navigation, section switching
- **Dependencies**: None
- **Configuration**: None

## Library and Dependency Audit

### External Libraries
- **Font Awesome 6.4.0**: Icon library for UI elements
  - Purpose: Visual icons throughout the application
  - Alternatives: Material Icons, Bootstrap Icons
- **Google Fonts (Poppins)**: Web font for typography
  - Purpose: Consistent, modern typography
  - Alternatives: System fonts, other Google Fonts
- **Chart.js 4.4.0**: JavaScript charting library
  - Purpose: Data visualization in analytics and history views
  - Alternatives: D3.js, Highcharts, ApexCharts

### Browser APIs
- **LocalStorage API**: Client-side data persistence
- **SessionStorage API**: Temporary session data
- **Web Notifications API**: Browser notifications
- **Geolocation API**: Location services (future use)

### No Backend Dependencies
The application is currently frontend-only with no server-side dependencies.

## Architecture Documentation

### System Architecture
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   User Interface│    │  Application    │    │   Data Storage  │
│   (HTML/CSS/JS) │◄──►│  Logic (app.js) │◄──►│ (LocalStorage)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Navigation    │    │   Modules       │    │   Persistence   │
│   (section-nav) │    │   (special-care,│    │   (automatic)   │
│                 │    │    history, etc)│    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Data Flow
1. **User Interaction** → HTML elements trigger JavaScript events
2. **Event Handling** → app.js processes events and updates data
3. **Data Persistence** → Changes saved to LocalStorage automatically
4. **UI Updates** → DOM manipulation reflects data changes
5. **Notifications** → Time-based alerts via Web Notifications API

### Component Relationships
- **Core**: app.js manages global state and utilities
- **Modules**: Specialized JS files handle specific features
- **UI**: HTML files provide structure, CSS for styling
- **Data**: LocalStorage for persistence, sample-data.js for defaults

### API Endpoints (Future)
No current APIs, but planned for:
- WhatsApp integration for reminders
- SMS/IVR for notifications
- Cloud backup for data synchronization

### Database Schema (LocalStorage)
```javascript
{
  patients: [
    {
      id: "string",
      token: "string",
      name: "string",
      age: number,
      gender: "string",
      phone: "string",
      symptoms: "string",
      status: "waiting|in-progress|completed",
      registrationTime: "ISO string",
      followUps: [...]
    }
  ],
  followUps: [...],
  settings: {...}
}
```

## Setup and Deployment

### Prerequisites
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+)
- HTTPS support for PWA features (required for production)

### Installation
1. Clone repository
2. Open `index.html` in browser or serve via local server
3. For development: `python -m http.server 8000`

### Configuration
No configuration required - all settings are client-side.

### Deployment
- **Static Hosting**: Upload files to any web server
- **PWA Features**: Requires HTTPS in production
- **Offline Support**: Service worker automatically caches resources

## Development Guidelines

### Code Style
- JavaScript: ES6+ features, consistent naming
- CSS: BEM methodology, CSS variables for theming
- HTML: Semantic markup, accessibility considerations

### Adding New Features
1. Create HTML structure
2. Add CSS styling to styles.css
3. Implement JavaScript logic in appropriate module
4. Update navigation if needed
5. Test across browsers

### Testing
- Manual testing across different browsers
- Responsive design testing on mobile devices
- LocalStorage data persistence verification
- PWA functionality testing

This documentation provides comprehensive technical details for understanding, modifying, and deploying the HealthQueue application.
