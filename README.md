# BloodConnect Olongapo - IT ELECTIVE 2 Project

A centralized blood donor communication system connecting donors, hospitals, and the City Health Office in Olongapo City. The system sends urgent email alerts to matching donors during emergencies, tracks donations, and provides real-time analytics.

**Course**: IT ELECTIVE 2  
**Project Type**: Blood Donation Management System  
**Technology**: Next.js, TypeScript, Prisma, Tailwind CSS

## 🩸 Key Features

- **Donor Registration & Database**: Centralized donor database with blood typing and location tracking
- **Emergency Alert System**: Bulk Gmail/email alerts to matching donors during blood emergencies
- **Hospital Request System**: Streamlined blood request logging for hospital staff
- **Real-time Analytics**: Dashboard for City Health Office with donor statistics and availability
- **Donor Self-Service Portal**: Allows donors to update contact information and donation history
- **Data Privacy Compliant**: Secure handling according to Philippine Data Privacy Act

## 🚀 Technology Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: SQLite (development) / PostgreSQL (production)
- **Authentication**: NextAuth.js
- **Email**: Nodemailer with Gmail SMTP
- **UI Components**: Headless UI, Heroicons, Lucide React

## ⚙️ Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   Copy `.env.local` and update with your Gmail SMTP settings

3. **Initialize database**
   ```bash
   npm run db:generate
   npm run db:push
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)**

## 🏥 System Overview

### For Donors
- Register with blood type and location
- Update personal information
- Receive emergency email alerts
- Track donation eligibility

### For Hospitals
- Log urgent blood requests
- Send alerts to matching donors
- Track request fulfillment

### For City Health Office
- Monitor donor statistics
- View analytics dashboard
- Oversee city-wide coordination

## 📊 Analytics Features

- Donor counts by blood type and barangay
- Emergency response tracking
- Historical donation patterns
- Resource planning insights

## 🔒 Privacy & Security

Compliant with Philippine Data Privacy Act (RA 10173):
- Secure data handling
- Consent management
- Role-based access controls
- Audit trails

## 🚀 Deployment

Ready for deployment on Vercel, Netlify, or any Node.js hosting platform.

---

**BloodConnect Olongapo** - IT ELECTIVE 2 Project - Saving lives through efficient blood donation coordination. 🩸❤️
