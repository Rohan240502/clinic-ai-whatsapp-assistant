# 🏥 AI Clinic WhatsApp Assistant

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

An end-to-end full-stack SaaS application designed for modern medical clinics to automate patient onboarding, report analysis, and appointment booking entirely through **WhatsApp**, supported by a highly-optimized Web Dashboard.

This repository currently contains the **Frontend MVP**, built with Next.js 14 App Router, Tailwind CSS, and a strict premium design system.

---

## ✨ Features

### 1. 🌐 Premium Patient Landing Page
A high-conversion frontend built for trust and elegance ("Blush & Stone" theme).
- **Hero & Services**: Dynamic scroll animations powered by Intersection Observers.
- **Interactive Doctors Grid**: A responsive roster of top dermatologists. Clicking "View Profile" opens a dynamic **Doctor Profile Modal** with real-time "Next Available Slot" booking chips that generate deep-linked WhatsApp messages.
- **Live Location Switching**: An interactive clinic locator that seamlessly swaps addresses, timings, and live Google Maps `iframe` embeds with zero page refreshes.
- **Interactive FAQs**: An animated accordion system for patient questions.

### 2. 🛡️ Staff Dashboard (SPA)
A hyper-fast Single Page Application (SPA) built for clinic administrators and front-desk staff to manage operations.
- **Dashboard Overview**: Live statistical cards, quick action buttons, and a real-time activity feed.
- **Appointments & Patients**: Searchable and filterable data tables for managing the clinic's CRM.
- **WhatsApp Chat Inbox**: A dual-pane interface to monitor live AI-to-patient WhatsApp conversations, featuring a "Human Takeover" mode.
- **Reports & Analytics**: Queues for AI-extracted medical reports and business metric tracking (Conversion Rates, Traffic Sources).

---

## 🎨 Design System

The application strictly adheres to a premium, conversion-focused color palette:
- **Primary Accent**: `#FF2D55` (Pink/Red)
- **Secondary Accent**: `#FF7A59` (Orange)
- **Backgrounds**: Crisp Whites `#FFFFFF`, Soft Pinks `#FFF5F7`, and Sleek Grays `#F9FAFB`
- **Typography**: Clean, sans-serif fonts using modern web standards.

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+) and npm installed.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rohan240502/clinic-ai-whatsapp-assistant.git
   cd clinic-ai-whatsapp-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **View the Application**
   - Landing Page: Open [http://localhost:3000](http://localhost:3000)
   - Staff Dashboard: Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard)

---

## 🗺️ Roadmap (Phase 2 & Backend)
- [ ] Set up Node.js / Express backend server.
- [ ] Integrate Meta's Official **WhatsApp Cloud API** Webhooks.
- [ ] Connect SQLite/Prisma Database for persistent Appointments, Patients, and Doctors.
- [ ] Implement AI logic (OpenAI) for reading uploaded PDF blood reports and routing patient symptoms.
- [ ] Add JWT Authentication for the Staff Dashboard.

---

*Designed and engineered for the future of healthcare automation.*
