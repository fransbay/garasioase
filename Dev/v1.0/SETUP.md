# SETUP INSTRUCTIONS - GarasiOase v1.0

## Prerequisites
- Node.js v24 LTS or higher installed
- npm or yarn package manager
- Git (optional)

> Windows PowerShell users: if `npm` is blocked by `npm.ps1`, use `npm.cmd` instead.

## Backend Installation & Setup

### Step 1: Install Backend Dependencies
```powershell
cd backend
npm.cmd install
```

### Step 2: Create Environment File
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Or create `.env` manually:
```
PORT=4000
NODE_ENV=development
```

### Step 3: Start Backend Server
```powershell
npm.cmd run dev
```

You should see:
```
Database initialized successfully
Server berjalan pada http://localhost:4000
```

### Step 4: Verify Backend
Open browser and visit: `http://localhost:4000/api/health`
You should see: `{"status":"OK"}`

---

## Frontend Installation & Setup

### Step 1: Install Frontend Dependencies
```powershell
cd frontend
npm.cmd install
```

### Step 2: Start Frontend Dev Server
```powershell
npm.cmd run dev
```

You should see output with the local dev server URL, typically:
```
Local:   http://localhost:5173/
```

### Step 3: Open in Browser
Visit `http://localhost:5173/` to view the application.

---

## Verify Full Application

1. Backend running on port 4000
2. Frontend running on port 5173
3. Try these user flows:
   - Click "Book Now" button
   - Fill and submit booking form
   - Check Services catalogue
   - Visit Membership page
   - Check Contact page
   - Visit Dashboard and search bookings by email

---

## Database

SQLite database file `database.sqlite` is created automatically in the backend folder on first run.

**Location**: `backend/database.sqlite`

To reset the database, delete this file and restart the backend server.

---

## Build for Production

### Frontend
```bash
cd frontend
npm run build
```
Creates `dist/` folder ready for deployment.

### Backend
Simply deploy `backend/` folder as-is (ensure Node.js runtime is available).

---

## Troubleshooting

**Error: Port 4000 already in use**
- Change PORT in `.env` to another port (e.g., 5000)
- Update proxy in `frontend/vite.config.js`

**Error: sqlite3 module not found**
```bash
npm install sqlite3
```

**Error: Module not found**
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
```

**Frontend can't reach backend**
- Ensure backend is running on port 4000
- Check `frontend/vite.config.js` proxy configuration
- In production, update API URLs to actual backend domain

---

## Next Steps

1. Test all form submissions (booking, membership, contact)
2. Verify data is stored in SQLite
3. Test dashboard by searching bookings by email
4. Customize colors, text, images
5. Add more services in database
6. Deploy to production

---

For more details, see `README.md` in root and PRD in docs folder.
