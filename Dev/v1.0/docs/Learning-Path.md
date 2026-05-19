# GarasiOase Learning Path

This guide teaches you the first two development steps in a comprehensive, practical way.

## Step 1: Web Basics

### 1.1 What You Will Learn
- HTML structure and semantic tags
- CSS styling and responsive layout
- Tailwind CSS basics
- JavaScript for interactivity
- How pages, styles, and scripts work together

### 1.2 Why It Matters
These are the fundamentals of every website. Mastering them first gives you a strong base for building GarasiOase as a real web application.

### 1.3 Recommended Setup
- Install Visual Studio Code
- Install a browser: Chrome or Edge
- Install Live Server extension in VS Code
- Create a project folder:
  - `GarasiOase/step1/`
- Add files:
  - `index.html`
  - `styles.css`
  - `script.js`

### 1.4 HTML Basics

#### Structure
Use this basic HTML template:

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GarasiOase - Step 1</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header>
    <h1>GarasiOase</h1>
    <p>Bengkel spesialis kaki-kaki mobil.</p>
  </header>

  <main>
    <section id="services">
      <h2>Layanan</h2>
      <div class="service-card">Inspeksi suspensi</div>
      <div class="service-card">Wheel alignment</div>
    </section>
  </main>

  <script src="script.js"></script>
</body>
</html>
```

#### Semantic tags to learn
- `header`, `nav`, `main`, `section`, `article`, `footer`
- `h1`..`h6`, `p`, `a`, `button`, `form`, `input`, `label`

### 1.5 CSS Basics

#### Simple styles

```css
body {
  margin: 0;
  font-family: 'Plus Jakarta Sans', sans-serif;
  background: #0f171a;
  color: #e2e8f0;
}

header {
  padding: 2rem;
  text-align: center;
}

.service-card {
  background: #162125;
  border-radius: 1rem;
  padding: 1rem;
  margin: 0.5rem 0;
}
```

#### Responsive layout

```css
#services {
  display: grid;
  gap: 1rem;
}

@media (min-width: 768px) {
  #services {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
```

### 1.6 Tailwind Quick Start

Use Tailwind CDN for learning:

```html
<script src="https://cdn.tailwindcss.com"></script>
```

Example:

```html
<div class="bg-slate-900 text-white p-6 rounded-3xl shadow-xl">
  <h2 class="text-3xl font-bold">Layanan</h2>
  <p class="mt-3 text-slate-300">Pilih servis mobil Anda.</p>
</div>
```

### 1.7 JavaScript Basics

#### DOM selection and event

```js
const button = document.querySelector('#bookButton');
button.addEventListener('click', () => {
  alert('Form booking akan segera hadir.');
});
```

#### Simple form validation example

```html
<form id="bookingForm">
  <label for="name">Nama</label>
  <input type="text" id="name" required>
  <button type="submit">Submit</button>
</form>
```

```js
const form = document.querySelector('#bookingForm');
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  if (!name) {
    alert('Nama harus diisi.');
    return;
  }
  alert(`Terima kasih, ${name}!`);
});
```

### 1.8 Practice Tasks
- Build a homepage section with a hero, service cards, and contact CTA.
- Create a responsive card grid using CSS or Tailwind.
- Add a simple booking form with validation.
- Add a floating WhatsApp button.

### 1.9 Learning Resources
- MDN Web Docs for HTML/CSS/JS
- Tailwind documentation
- FreeCodeCamp or W3Schools for basics

---

## Step 2: React Fundamentals

### 2.1 What You Will Learn
- React component architecture
- JSX syntax
- Props and state
- Event handling in React
- Building reusable UI pieces
- Single-page navigation with React Router

### 2.2 Why It Matters
React helps you build modern web apps with reusable components. It is a strong next step after HTML/CSS/JS and is widely used in professional projects.

### 2.3 Recommended Setup
- Install Node.js (include npm)
- In the project root, create a React app using Vite:

```bash
npm create vite@latest garasioase-react -- --template react
cd garasioase-react
npm install
npm run dev
```

### 2.4 React Project Structure
- `src/App.jsx` — main app component
- `src/main.jsx` — app entry point
- `src/index.css` — global styles
- `src/components/` — reusable UI pieces
- `src/pages/` — page components

### 2.5 JSX and Components

#### Counter example

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Tambah</button>
    </div>
  );
}

export default Counter;
```

#### Using component in App

```jsx
import Counter from './components/Counter';

function App() {
  return (
    <div className="app">
      <h1>GarasiOase React</h1>
      <Counter />
    </div>
  );
}

export default App;
```

### 2.6 Props

```jsx
function ServiceCard({ title, description }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <ServiceCard title="Inspeksi Suspensi" description="Cek kondisi kaki-kaki mobil" />
      <ServiceCard title="Wheel Alignment" description="Atur sudut roda agar stabil" />
    </div>
  );
}
```

### 2.7 State and Events

```jsx
import { useState } from 'react';

function BookingForm() {
  const [name, setName] = useState('');

  const handleSubmit = event => {
    event.preventDefault();
    alert(`Booking untuk ${name} berhasil.`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Nama:
        <input value={name} onChange={e => setName(e.target.value)} />
      </label>
      <button type="submit">Kirim</button>
    </form>
  );
}
```

### 2.8 React Router for Pages

Install router:

```bash
npm install react-router-dom
```

Use routes:

```jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Booking from './pages/Booking';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/booking">Booking</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### 2.9 Fetching Data in React

Create a JSON file in `public/services.json` and fetch it:

```jsx
import { useEffect, useState } from 'react';

function ServiceList() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch('/services.json')
      .then(response => response.json())
      .then(data => setServices(data));
  }, []);

  return (
    <div>
      {services.map(service => (
        <div key={service.id}>{service.name}</div>
      ))}
    </div>
  );
}
```

### 2.10 Tailwind with React

Install Tailwind in Vite:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Configure `tailwind.config.js` and add Tailwind directives to `src/index.css`.

### 2.11 Practice Tasks
- Build a React homepage with reusable components.
- Implement a service catalogue page.
- Create a booking form component with state and validation.
- Add a membership page with plan cards.

### 2.12 Learning Resources
- React documentation: https://react.dev
- Vite documentation: https://vitejs.dev
- React Router docs: https://reactrouter.com
- Tailwind React guide

---

## Step 3: Backend Basics

### 3.1 What You Will Learn
- Node.js runtime and npm package management
- Express.js server and routing
- REST API design and endpoints
- Middleware, JSON body parsing, and CORS
- Simple server-side validation and error handling

### 3.2 Why It Matters
Backend skills let you store data, process bookings, and connect your frontend with real business logic. It is the next natural step after React and makes your app functional instead of static.

### 3.3 Recommended Setup
- In the project root, create a server folder:
  - `GarasiOase/server/`
- Initialize npm:

```bash
cd GarasiOase/server
npm init -y
npm install express cors
npm install -D nodemon
```

- Add `start` and `dev` scripts to `package.json`:

```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

### 3.4 Express Server Example

Create `server/index.js`:

```js
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const services = [
  { id: 1, name: 'Inspeksi Suspensi', price: 200000 },
  { id: 2, name: 'Wheel Alignment', price: 150000 }
];

app.get('/api/services', (req, res) => {
  res.json(services);
});

app.post('/api/bookings', (req, res) => {
  const booking = req.body;
  // validation would happen here
  booking.id = Date.now();
  booking.status = 'pending';
  res.status(201).json({ message: 'Booking diterima', booking });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Server berjalan pada http://localhost:${port}`);
});
```

### 3.5 Testing the API
- Run the server: `npm run dev`
- Visit `http://localhost:4000/api/services`
- Use Postman, Insomnia, or browser dev tools to test POST requests.
- Example POST body for `/api/bookings`:

```json
{
  "name": "Nico",
  "phone": "081234567890",
  "email": "nico@example.com",
  "serviceId": 1,
  "preferredDate": "2026-06-01",
  "preferredTime": "10:00"
}
```

### 3.6 Routing and API Design
- `GET /api/services` → list services
- `GET /api/services/:id` → service detail
- `POST /api/bookings` → create booking
- `POST /api/memberships` → register member
- `POST /api/inquiries` → send contact message

### 3.7 Server-side Validation
- Check required fields and return `400 Bad Request` when data is missing.
- Example validation in Express:

```js
function validateBooking(data) {
  const required = ['name', 'phone', 'email', 'serviceId', 'preferredDate'];
  return required.every(field => Boolean(data[field]));
}

app.post('/api/bookings', (req, res) => {
  if (!validateBooking(req.body)) {
    return res.status(400).json({ error: 'Data booking tidak lengkap.' });
  }
  // continue processing
});
```

### 3.8 Useful Concepts
- Middleware: code that runs before route handlers
- Request body: JSON data sent from the frontend
- Response status codes: 200, 201, 400, 404, 500
- Environment variables: `process.env.PORT`, `process.env.NODE_ENV`

---

## Step 4: Database and Persistence

### 4.1 What You Will Learn
- Database concepts and relational modeling
- SQLite for fast local development
- Creating tables and inserting records
- Querying data from Express routes
- How to keep application data persistent

### 4.2 Why It Matters
A real application needs to save bookings, customer data, and membership records. A database adds durability and makes your app useful beyond temporary in-memory storage.

### 4.3 Recommended Setup
- Install SQLite package:

```bash
npm install sqlite3
```

- Create a database file in the server folder:
  - `server/database.sqlite`

### 4.4 Database Schema Design
Create a `server/db.js` helper:

```js
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

export async function openDb() {
  return open({
    filename: './database.sqlite',
    driver: sqlite3.Database
  });
}
```

Create tables with migration logic in `server/setup.js`:

```js
import { openDb } from './db.js';

async function init() {
  const db = await openDb();
  await db.exec(`
    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY,
      name TEXT,
      category TEXT,
      price INTEGER,
      duration INTEGER,
      description TEXT
    );
  `);
  await db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY,
      name TEXT,
      phone TEXT,
      email TEXT,
      serviceId INTEGER,
      preferredDate TEXT,
      preferredTime TEXT,
      status TEXT,
      notes TEXT
    );
  `);
  await db.exec(`
    CREATE TABLE IF NOT EXISTS memberships (
      id INTEGER PRIMARY KEY,
      name TEXT,
      phone TEXT,
      email TEXT,
      plan TEXT,
      joinDate TEXT
    );
  `);
}

init();
```

### 4.5 Using the Database from Express
In `server/index.js`, connect and query:

```js
import express from 'express';
import cors from 'cors';
import { openDb } from './db.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/services', async (req, res) => {
  const db = await openDb();
  const services = await db.all('SELECT * FROM services');
  res.json(services);
});

app.post('/api/bookings', async (req, res) => {
  const db = await openDb();
  const { name, phone, email, serviceId, preferredDate, preferredTime, notes } = req.body;
  const result = await db.run(
    'INSERT INTO bookings (name, phone, email, serviceId, preferredDate, preferredTime, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [name, phone, email, serviceId, preferredDate, preferredTime, 'pending', notes]
  );
  res.status(201).json({ bookingId: result.lastID });
});
```

### 4.6 Data Access Patterns
- Use query functions for each entity:
  - `getServices()`
  - `createBooking()`
  - `getBookingsByEmail()`
- Keep data logic separate from route handlers.

### 4.7 Example Repository Functions

```js
export async function getServices() {
  const db = await openDb();
  return db.all('SELECT * FROM services');
}

export async function createBooking(booking) {
  const db = await openDb();
  const result = await db.run(
    'INSERT INTO bookings (name, phone, email, serviceId, preferredDate, preferredTime, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [booking.name, booking.phone, booking.email, booking.serviceId, booking.preferredDate, booking.preferredTime, 'pending', booking.notes]
  );
  return result.lastID;
}
```

### 4.8 Database Practice
- Insert sample services into the `services` table.
- Build an API route that returns services from the database.
- Build an API route that stores a booking record.
- Read booking history by customer email or phone.

### 4.9 Future Upgrade Path
- Use PostgreSQL when you need a more powerful database.
- Learn ORM tools later: Prisma, Sequelize, or Objection.
- Add database migrations and seed scripts for repeatable setup.

---

## Step 5: Deployment and Project Workflow

### 5.1 What You Will Learn
- Git version control and repository management
- Deploying frontend and backend separately
- Setting environment variables in production
- Building a project workflow for development and release

### 5.2 Why It Matters
Deployment turns your code into a real app users can access. Version control and workflow practices make development safer, easier to track, and more professional.

### 5.3 Git and GitHub Basics
- Initialize repository:

```bash
git init
```

- Create `.gitignore`:

```
node_modules
.env
database.sqlite
/dist
```

- Make initial commit:

```bash
git add .
git commit -m "Initial project setup"
```

- Create a GitHub repository and push:

```bash
git remote add origin https://github.com/username/garasioase.git
git branch -M main
git push -u origin main
```

### 5.4 Frontend Deployment
- Build React production app:

```bash
npm run build
```

- Deploy to Vercel or Netlify with the project folder.
- Set the build command to `npm run build` and publish directory to `dist` for Vite.

### 5.5 Backend Deployment
- Use Railway, Render, or Fly.io for Node.js apps.
- Connect the deployment service to your GitHub repository.
- Set environment variables in the hosting dashboard.
- Ensure the backend can reach the database or use a hosted database service.

### 5.6 Environment Variables
- Create a `.env` file for local development:

```
PORT=4000
NODE_ENV=development
```

- Use `process.env` in Express:

```js
const port = process.env.PORT || 4000;
```

- Never commit `.env` to source control.

### 5.7 Full-Stack Workflow
- Develop frontend and backend separately, then connect with API calls.
- Use React `fetch()` or Axios to call `http://localhost:4000/api/...`
- When deployed, update frontend API URLs to production backend.

### 5.8 Example Full-Stack API Call in React

```jsx
useEffect(() => {
  fetch('http://localhost:4000/api/services')
    .then(res => res.json())
    .then(data => setServices(data));
}, []);
```

### 5.9 Testing and Validation
- Test frontend UI in the browser.
- Test backend API endpoints with Postman or Insomnia.
- Validate form data before submission.
- Confirm bookings are stored in the database.

### 5.10 Project Organization
- Keep `src/components` small and reusable.
- Keep API logic in `server/` separate from frontend.
- Keep documentation in `docs/` updated.
- Plan features in small tasks: homepage, catalogue, booking, membership.

### 5.11 Continuous Learning Tips
- Read code examples and build small features.
- Learn from debugging errors in the browser and server logs.
- Use online tutorials to deepen understanding of each step.
- Keep the project simple and iterate gradually.

---

## How to Use This Guide

1. Complete Step 1 before starting Step 2.
2. Practice each example in a real project folder.
3. Compare your work with GarasiOase design needs.
4. Build incrementally: homepage → catalogue → form → membership.
