# GarasiOase v1.0 - Setup Guide

This is the full-stack implementation of GarasiOase web application as per the Product Requirement Document.

## Prerequisites
- Node.js v24 LTS or higher
- npm or yarn package manager
- Windows PowerShell users: use `npm.cmd` when `npm.ps1` is blocked

## Project Structure

```
v1.0/
  frontend/        - React + Vite + Tailwind CSS
  backend/         - Node.js + Express + SQLite
  .gitignore
  README.md
```

## Quick Start

### Backend Setup

1. Open a terminal and navigate to the backend folder:
```powershell
cd backend
npm.cmd install
npm.cmd run dev
```

2. Keep the backend terminal open. The backend should run on:
```
http://localhost:4000
```

### Frontend Setup

1. Open a second terminal and navigate to the frontend folder:
```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

2. Open this URL in your browser:
```
http://localhost:5173/
```

> Do not open `frontend/index.html` directly with `file://`. Use the Vite dev server URL above.

## API Endpoints

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get service by ID
- `GET /api/services/category/:category` - Get services by category

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/email/:email` - Get bookings by email

### Memberships
- `POST /api/memberships` - Create membership
- `GET /api/memberships` - Get all memberships
- `GET /api/memberships/email/:email` - Get membership by email

### Inquiries
- `POST /api/inquiries` - Create inquiry
- `GET /api/inquiries` - Get all inquiries

## Features Implemented

✅ Homepage with hero, featured services, benefits
✅ Service catalogue with filtering
✅ Booking system with form validation
✅ Membership registration and plans
✅ Contact page with inquiry form
✅ Customer dashboard
✅ Responsive design
✅ Floating WhatsApp button
✅ Database persistence with SQLite

## Database

SQLite database is created automatically on first run at `../database.sqlite`

## Deployment

Frontend: Deploy to Vercel/Netlify
Backend: Deploy to Railway/Render/Fly.io

## Development Notes

- Vite proxy is configured to route `/api/*` to `http://localhost:4000`
- Tailwind CSS is configured with custom GarasiOase colors
- Use `npm run dev` for development in both frontend and backend
- Database schema includes sample services on initialization
