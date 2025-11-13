# 🚢 Cruzera - Professional Cruise Management System

Modern cruise fleet operations, passenger booking, and maritime management platform

"Sail Smarter, Manage Better"

---

## 🛥️ About Cruzera

Cruzera Maritime Solutions provides a comprehensive web application for managing cruise operations, fleet logistics, passenger experiences, and administrative workflows with responsive, modern design.

### Key Features
- 🧭 Cruise & Itinerary Management
- 🚢 Fleet & Ship Operations
- 👨‍👩‍👧‍👦 Passenger Booking & Profiles
- 👩‍✈️ Crew & Access Control
- 📊 Operations Dashboard & Analytics
- 🔒 Secure Authentication & Role-Based Access
- 📱 Mobile-Responsive UI
- ⚡ Real-time Updates

---

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Start the Application
```bash
npm start
```

### Access the System
- Homepage: `http://localhost:3000/index.html`
- Booking: `http://localhost:3000/booking.html`
- Dashboard: `http://localhost:3000/dashboard.html`
- Admin Login: `http://localhost:3000/admin-login.html`
- Admin Panel: `http://localhost:3000/admin.html`
- Auth Pages: `http://localhost:3000/login.html`, `http://localhost:3000/signup.html`

---

## 🛠️ Technology Stack

- Backend: Node.js, Express.js
- Frontend: HTML5, CSS3, JavaScript
- Database: Firebase Firestore
- Authentication: Firebase Auth
- Real-time: Firebase (as needed)
- Styling: Modern CSS with responsive design
- Icons: Font Awesome

---

## 📁 Project Structure

```
cruzera-maritime-management/
├── src/
│   ├── app.js              # Main server file
│   └── routes/             # API routes
├── public/
│   ├── index.html          # Homepage
│   ├── booking.html        # Booking flow
│   ├── dashboard.html      # User dashboard
│   ├── admin-login.html    # Admin authentication
│   ├── admin.html          # Admin panel
│   ├── login.html          # User login
│   ├── signup.html         # User registration
│   ├── 404.html            # Error page
│   ├── js/                 # JavaScript files
│   ├── styles.css          # Base styles
│   └── dashboard-styles.css# Dashboard styles
├── package.json            # Scripts & dependencies
└── README.md               # Project documentation
```

---

## 🔥 Firebase Integration

This project uses Firebase for:
- Authentication – User and admin login/registration
- Firestore – Persisting booking, passenger, and operational data
- Optional Hosting – Deploy static assets and app
- Security Rules – Protect data access with role-based controls

### Firebase Setup
1. Create a Firebase project
2. Enable Authentication and Firestore
3. Configure Firebase SDK in `public/js/config.js`
4. Optionally set environment variables for server-side use

---

## 🌐 Deployment

### Environment Variables (example)
```
NODE_ENV=production
PORT=3000
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_domain
FIREBASE_PROJECT_ID=your_project_id
APP_NAME=Cruzera
COMPANY_NAME=Cruzera Maritime Solutions
```

### Hosting Options
- Firebase Hosting
- Vercel
- Netlify
- Heroku
- Railway
- DigitalOcean

### Typical Deploy Steps
```bash
# If using Firebase
firebase login
firebase init
firebase deploy
```

---

## 🎯 Features Overview

### For Operations/Admin
- Manage cruises, itineraries, and ports
- Fleet and ship details with status tracking
- Passenger analytics and operational insights
- Role-based access and security controls
- Notifications and messaging (optional)

### For Passengers
- Browse cruises and itineraries
- Book and manage reservations
- View tickets, invoices, and travel details
- Update profiles and preferences

### For Crew/Staff
- Access assigned ship and voyage information
- Review manifests and schedules
- Support ticketing and communications

---

## 📞 Support

For support or inquiries, contact Cruzera Maritime Solutions at `support@cruzera.com`.

---

**© 2024 Cruzera Maritime Solutions. All rights reserved.**
