# GarasiOase v1.0 - File Guide

This guide explains the purpose of each file in the project.

---

## 📂 Root Level Files

### `README.md`
- Quick start guide for the project
- Lists available API endpoints
- Shows project structure overview

### `SETUP.md` ⭐ **START HERE**
- Step-by-step setup instructions
- Prerequisites and installation steps
- Troubleshooting guide
- Production deployment info

### `PROJECT-SUMMARY.md`
- Complete overview of what's been built
- Features by page
- Technology stack details
- File structure explanation

### `.gitignore`
- Prevents committing unnecessary files (node_modules, .env, database.sqlite, etc.)

---

## 🎨 Frontend Folder (`frontend/`)

### Configuration Files

#### `package.json`
- Lists npm dependencies (React, React Router, Tailwind)
- Defines build and dev scripts
- Version and metadata

#### `vite.config.js`
- Vite build configuration
- Configures proxy to backend (`/api` → `http://localhost:4000`)
- Plugin settings

#### `tailwind.config.js`
- Tailwind CSS configuration
- Custom color scheme for GarasiOase
- Theme extensions

#### `postcss.config.js`
- PostCSS configuration for Tailwind and autoprefixer
- Required for CSS processing

#### `index.html`
- Entry point HTML file
- Meta tags for SEO
- Links Google Fonts
- Root div where React mounts

### Source Folder (`src/`)

#### `main.jsx`
- React application entry point
- Imports and renders App component
- Initializes React DOM

#### `App.jsx`
- Main application component
- Sets up React Router with all routes
- Wraps app with Navbar, Footer, and FloatingWhatsApp

#### `index.css`
- Global styles and Tailwind directives
- Custom CSS classes for components
- Font family and base styling

### Components Folder (`src/components/`)

Each component is a reusable piece of UI:

#### `Navbar.jsx`
- Navigation bar (fixed at top)
- Logo, menu links, "Book Now" button
- Responsive design

#### `Footer.jsx`
- Page footer with contact info
- Links to all pages
- Copyright notice

#### `FloatingWhatsApp.jsx`
- Fixed floating button for WhatsApp
- Opens WhatsApp chat with prefilled message
- Visible on all pages

#### `ServiceCard.jsx`
- Card component displaying individual service
- Shows price, duration, benefits
- "Book" action button

### Pages Folder (`src/pages/`)

Each page is a complete screen:

#### `Home.jsx`
- Homepage/landing page
- Hero section
- Featured services preview
- Benefits showcase
- Membership teaser
- FAQ preview

#### `Services.jsx`
- Service catalogue page
- Category filter buttons
- Grid of all services
- Service cards with details

#### `Booking.jsx`
- Booking form page
- Form sections: personal info, vehicle, service, schedule
- Validation and submission
- Success confirmation
- WhatsApp quick contact

#### `Membership.jsx`
- Membership page
- 3 membership plan cards
- Registration form
- Plan selection functionality

#### `Contact.jsx`
- Contact information display
- Contact inquiry form
- WhatsApp direct link
- Map placeholder

#### `Dashboard.jsx`
- Customer dashboard
- Email search form
- Booking history display
- Membership status overview

### Public Folder (`public/`)

#### `images/`
- Folder for image assets (logos, service photos, etc.)
- Currently empty - add images here

---

## 🔧 Backend Folder (`backend/`)

### Configuration Files

#### `package.json`
- Lists npm dependencies (Express, SQLite, CORS)
- Defines start and dev scripts
- Version info

#### `index.js`
- Main server file
- Creates Express app
- Sets up middleware (CORS, JSON parsing)
- Imports and uses all route files
- Initializes database
- Starts server on port 4000

#### `config.js`
- Configuration utilities
- Database path constant

#### `.env.example`
- Template for environment variables
- Shows required variables (PORT, NODE_ENV)
- Copy to `.env` and edit

### Services Folder (`backend/services/`)

#### `database.js`
- SQLite database connection
- Database initialization function
- Schema creation for all tables
- Sample data seeding
- Opens database connection on startup

### Routes Folder (`backend/routes/`)

Each file handles API routes for a specific resource:

#### `services.js`
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get single service
- `GET /api/services/category/:category` - Filter by category

#### `bookings.js`
- `POST /api/bookings` - Create new booking
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/email/:email` - Get bookings by customer email
- Includes validation and error handling

#### `memberships.js`
- `POST /api/memberships` - Register new member
- `GET /api/memberships` - Get all members
- `GET /api/memberships/email/:email` - Get member by email
- Prevents duplicate registrations

#### `inquiries.js`
- `POST /api/inquiries` - Submit contact inquiry
- `GET /api/inquiries` - Get all inquiries
- Simple form submission handler

### Models Folder (`backend/models/`)
- Currently empty
- Future location for database model helpers

---

## 🗄️ Database

### `database.sqlite` (Created on first run)
- SQLite database file
- Contains 4 tables: services, bookings, memberships, inquiries
- Automatically initialized with schema and sample data
- Can be deleted to reset (will recreate on next run)

**Location**: `backend/database.sqlite`

---

## 📋 How to Find Things

### "I want to change the homepage"
→ `frontend/src/pages/Home.jsx`

### "I want to add a new API endpoint"
→ Create new file in `backend/routes/` and import in `backend/index.js`

### "I want to change colors"
→ `frontend/tailwind.config.js` (colors section)

### "I want to modify the database schema"
→ `backend/services/database.js` (the `initDatabase` function)

### "I want to add new form fields to booking"
→ `frontend/src/pages/Booking.jsx` (form) + `backend/routes/bookings.js` (validation)

### "I want to customize footer"
→ `frontend/src/components/Footer.jsx`

### "I want to change WhatsApp number"
→ `frontend/src/components/FloatingWhatsApp.jsx` (look for wa.me link)
→ Also in other pages where WhatsApp links exist

### "I want to add environment variables"
→ Create `.env` file in backend from `.env.example`
→ Access via `process.env.VARIABLE_NAME` in code

---

## 🔄 Data Flow

### Creating a Booking

1. **User fills form** → `frontend/src/pages/Booking.jsx`
2. **Form submitted** → Frontend makes POST to `/api/bookings`
3. **Backend receives** → `backend/routes/bookings.js` validates
4. **Database stores** → Data inserted into `bookings` table
5. **Response sent** → Success message shown to user
6. **Data persists** → Can be retrieved via Dashboard

---

## 🚀 Development Workflow

1. **Make changes** to any `.jsx` file in frontend → Auto-refreshes in browser
2. **Make changes** to any `.js` file in backend → Nodemon auto-restarts
3. **Check browser console** for frontend errors
4. **Check terminal** for backend errors
5. **Test forms** to ensure data submits correctly
6. **Check Dashboard** to verify data was stored

---

## 📦 Important Dependencies

### Frontend
- `react` - UI framework
- `react-dom` - React rendering
- `react-router-dom` - Page routing
- `tailwindcss` - Styling

### Backend
- `express` - Web server framework
- `sqlite3` - Database driver
- `cors` - Cross-origin headers
- `nodemon` (dev) - Auto-restart on changes

---

## 💡 Tips

- Keep components small and reusable
- Each page should be independent and self-contained
- API responses should follow consistent JSON structure
- Always validate user input on both frontend and backend
- Use meaningful variable and function names
- Comment complex logic
- Test forms with various inputs (empty, invalid, valid)

---

**Last Updated**: May 17, 2026
