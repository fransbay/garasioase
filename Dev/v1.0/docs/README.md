# GarasiOase Project Guide

## Purpose

This document recommends a future-proof technology stack for GarasiOase and provides a learning path for a System Analyst / Business Analyst who wants to start developing the application independently.

## Recommended Technology Stack

### 1. Frontend

- **HTML5 + CSS3 + JavaScript**
  - Why: The foundation of every web application and essential for understanding how web pages work.
  - Use it for structure, styling, and interactivity.

- **Tailwind CSS**
  - Why: A utility-first CSS framework that accelerates styling while keeping a consistent design system.
  - Good for learning modern responsive design without heavy CSS architecture.

- **React**
  - Why: A widely used JavaScript library for building dynamic user interfaces.
  - Good learning path: virtual DOM, component design, state management.
  - Future-proof: React skills transfer to many modern web products and ecosystems.

### 2. Backend

- **Node.js**
  - Why: JavaScript runtime for backend development, which means you can use one language across frontend and backend.
  - Good for beginners because the ecosystem is large and learning resources are abundant.

- **Express.js**
  - Why: A minimal server framework for Node.js that makes building APIs straightforward.
  - Good for learning REST APIs, middleware, and routing.

### 3. Database

- **SQLite** (for early development / MVP)
  - Why: Simple, file-based database that works without installation.
  - Good for learning SQL and data modeling.

- **PostgreSQL** (for production or growth)
  - Why: Powerful, reliable, and widely adopted relational database.
  - Future-proof: works for small apps and enterprise-level systems.

### 4. Hosting and Deployment

- **Vercel** or **Netlify** for frontend
  - Why: Easy deployment for React and static sites, free tiers available.

- **Railway**, **Render**, or **Fly.io** for backend
  - Why: Beginner-friendly Node.js hosting with easy database connections.

### 5. Version Control

- **Git**
  - Why: Essential tool for tracking changes, collaborating, and deploying code.
  - Use GitHub to store your project and share the source.

## Why This Stack is a Good Choice

- **Single language**: JavaScript for both frontend and backend reduces the learning curve.
- **Modern and popular**: React + Node.js is a standard stack in web development.
- **Scalable**: Start with simple static pages and grow into a full app with APIs and database support.
- **Career-friendly**: These tools are in high demand and useful beyond this project.

## Suggested Learning Path

### Step 1: Web Basics

- Learn HTML structure, semantic tags, forms, and navigation.
- Learn CSS basics, responsive design, and Tailwind CSS utilities.
- Learn vanilla JavaScript: DOM manipulation, events, fetch API.

### Step 2: React Fundamentals

- Understand React components and JSX.
- Learn state and props.
- Build small UI components: navbar, cards, forms.
- Learn React Router for page navigation.

### Step 3: Backend Basics

- Learn Node.js runtime and npm package management.
- Learn Express.js routing and middleware.
- Build simple API endpoints for services, bookings, and membership.

### Step 4: Database and Persistence

- Learn SQL basics and relational data modeling.
- Start with SQLite for local development.
- Connect Express to SQLite using a lightweight library.

### Step 5: Deployment and Project Workflow

- Learn Git basics: commit, branch, push.
- Deploy frontend to Vercel or Netlify.
- Deploy backend to Railway/Render and connect database.
- Learn environment variables and simple configuration.

## Recommended Project Structure

```
GarasiOase/
  docs/
    Product-Requirement-Document.md
    README.md
  public/
    images/
      Garasi Oase Logo.jpeg
      Garasi Oase-1.jpeg
      Garasi Oase-2.jpeg
  src/
    components/
    pages/
    styles/
    data/
  server/
    api/
    models/
    services/
  GarasiOase.html
```

## Tools and Resources

- **Visual Studio Code**: code editor
- **Chrome DevTools**: debugging and inspection
- **Tailwind Play**: experiment with Tailwind styles
- **React documentation**: react.dev
- **Node.js documentation**: nodejs.org
- **Express guide**: expressjs.com
- **SQL/tutorials**: SQLite documentation and PostgreSQL docs

## Recommended Starter Setup

1. Create a Git repository: `git init`
2. Build a small React app using Vite or Create React App.
3. Add Tailwind CSS and set up a clean design system.
4. Create a simple Express backend with one `/api/services` endpoint.
5. Use SQLite to store sample service and booking data.

## Final Note

This stack gives you a strong foundation as a System Analyst / Business Analyst moving into development. It keeps the learning path manageable while still being practical for real application development.
