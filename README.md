# 🦷 ToothTrack - Dental Clinic AI Management System

A modern, full-stack MERN application built for dental and orthodontic clinics to streamline their operations, manage their patient pipeline, and track medical records using an interactive odontogram.

## ✨ Features

* **Secure Authentication:** JWT-based user login and hashed password security.
* **Patient Management:** Create patient profiles and manage their demographics.
* **Interactive Odontogram:** Clickable 32-tooth dental chart to record and track clinical findings (Cavity, Missing, Filled, etc.).
* **Treatment Timeline:** Visual history of past clinical diagnoses and procedures.
* **Agenda & Scheduling:** Book appointments and view the weekly clinic schedule dynamically.
* **Invoicing & Billing:** Generate invoices, track payment status, and calculate sub-totals automatically.
* **Clinical Intelligence Dashboard:** Aggregated metrics for patients, revenue, and daily task tracking.

## 🛠️ Tech Stack

### Frontend (Vite + React)
* **Framework:** React 18, Vite
* **Styling:** Tailwind CSS, Framer Motion (for buttery smooth micro-animations)
* **Icons:** Lucide React
* **State & Routing:** Context API (AuthContext), React Router

### Backend (Node.js + Express)
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB (Mongoose ORM)
* **Security:** Bcrypt (hashing), JSON Web Tokens (JWT), Helmet, Morgan

## 🚀 Getting Started

To run this project locally, you will need to open two terminal windows (one for the frontend and one for the backend).

### Prerequisites
* Node.js (v18+)
* MongoDB Local Server running (`mongodb://localhost:27017`)

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Configure Backend Environment
Create a `.env` file in the `backend/` directory with the following variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/toothtrack
JWT_SECRET=your_super_secret_jwt_key_here
```

### 3. Start the Backend Server
```bash
npm run dev
```

### 4. Install Frontend Dependencies
Open a second terminal window:
```bash
cd frontend
npm install
```

### 5. Start the Frontend Vite Server
```bash
npm run dev
```

Once both servers are running, open your browser and navigate to `http://localhost:5173`. You can log in using `doctor@clinic.com` with the password `password123`.

## 📁 Repository Structure
```
ToothTrack/
├── backend/
│   ├── controllers/      # API Logic (auth, patients, invoices, etc.)
│   ├── models/           # Mongoose Database Schemas
│   ├── routes/           # Express API Endpoints
│   ├── .env.example      # Environment variables
│   └── index.js          # Entry point
│
└── frontend/
    ├── src/
    │   ├── components/   # Reusable UI elements & modals
    │   ├── pages/        # Main route views (Dashboard, Agenda)
    │   ├── utils/        # apiClient & helper functions
    │   └── App.jsx       # App routing and theme wrapper
    ├── index.html        
    └── vite.config.js    # Bundler & Proxy config
```

## 📜 License
This project is licensed under the MIT License.
