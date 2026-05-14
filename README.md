# AI WhatsApp Clinic Assistant

This project is the full implementation of the "AI WhatsApp Clinic Assistant MVP" based on the provided specifications.

## Project Structure

The project is divided into two main components:
1. **Frontend:** A Next.js application handling the patient entry points (landing page) and the clinic management dashboard.
2. **Backend:** A Node.js + Express + TypeScript server handling the WhatsApp webhook API, backend business logic, and PostgreSQL database operations using Prisma.

### Directory Layout

```text
AI Clinic in Whatsapp/
├── AI WhatsApp Clinic Assistant.txt    # Original requirements document
├── frontend/                           # Next.js Application
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── src/
│       └── app/
│           ├── globals.css
│           ├── layout.tsx
│           ├── page.tsx                # Patient Landing Page
│           └── dashboard/
│               └── page.tsx            # Clinic Management Dashboard
└── backend/                            # Express Backend
    ├── package.json
    ├── tsconfig.json
    ├── .env
    ├── prisma/
    │   └── schema.prisma               # Database Schema (Clinics, Doctors, Patients, Appointments, etc.)
    └── src/
        └── server.ts                   # Express server and WhatsApp Webhook API
```

## How to Run

### 1. Setup Backend
```bash
cd backend
npm install
# Configure your PostgreSQL DATABASE_URL in .env
npx prisma generate
npx prisma db push
npm run dev
```
The backend server will run on port `5000`.

### 2. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```
The frontend application will be available at `http://localhost:3000`.

- Visit `http://localhost:3000/` to see the Patient Landing Page.
- Visit `http://localhost:3000/dashboard` to see the Clinic Management Dashboard.

## Key Features Implemented

- **Patient Entry Point (Landing Page):** A modern, dark-themed UI for the clinic with a "Chat on WhatsApp" CTA that acts as the entry point.
- **Clinic Dashboard UI:** A dashboard interface for the clinic staff to view today's appointments, WhatsApp leads, pending AI reports, and recent activities.
- **WhatsApp Webhook:** An Express API endpoint (`/api/webhook/whatsapp`) setup to handle verification and incoming messages from the Meta WhatsApp Business API.
- **Database Schema:** Full Prisma schema implementation including models for `Clinic`, `Doctor`, `Patient`, `Appointment`, `Slot`, `Report`, `Message`, and `Followup`.
