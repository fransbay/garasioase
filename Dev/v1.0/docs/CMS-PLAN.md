# GarasiOase CMS - Implementation Plan

## Overview
Build an admin Content Management System so non-technical staff can manage all website content (services, bookings, memberships, inquiries, images, site text) through a password-protected panel.

---

## 1. Backend Changes

### New Dependencies
- `multer` — file/image upload handling
- `bcryptjs` — password hashing
- `jsonwebtoken` — JWT auth tokens
- `uuid` — unique filenames for uploads

### New DB Tables (`backend/services/database.js`)

**admin_users**
| Column | Type | Notes |
|--------|------|-------|
| id | INTEGER PK AUTO | |
| username | TEXT UNIQUE | Login name |
| password_hash | TEXT | bcrypt hash |
| role | TEXT | 'admin' |
| createdAt | DATETIME | Auto |

**site_content**
| Column | Type | Notes |
|--------|------|-------|
| id | INTEGER PK AUTO | |
| section | TEXT | e.g. 'hero', 'about', 'faq', 'benefits' |
| key | TEXT | e.g. 'hero_title', 'about_text' |
| value | TEXT | The content |
| updatedAt | DATETIME | Auto |

**media**
| Column | Type | Notes |
|--------|------|-------|
| id | INTEGER PK AUTO | |
| filename | TEXT | Stored filename (uuid) |
| originalName | TEXT | Original uploaded name |
| mimeType | TEXT | image/jpeg etc |
| size | INTEGER | Bytes |
| alt | TEXT | Alt text |
| caption | TEXT | Display caption |
| section | TEXT | Gallery grouping |
| createdAt | DATETIME | Auto |

### New Backend Files

**`backend/middleware/auth.js`** — JWT verification middleware

**`backend/routes/auth.js`**
| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/auth/login` | POST | Login → returns JWT |
| `/api/auth/verify` | GET | Verify token |
| `/api/auth/seed` | POST | Create default admin (dev only) |

**`backend/routes/media.js`**
| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/media` | GET | List all images |
| `/api/media` | POST | Upload image (multer) |
| `/api/media/:id` | DELETE | Delete image |

**`backend/routes/content.js`**
| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/content` | GET | Get all site content |
| `/api/content` | PUT | Update site content |

### Modified Backend Files

**`backend/routes/services.js`** — Add POST, PUT, DELETE endpoints

**`backend/routes/bookings.js`** — Add PATCH for status update

**`backend/routes/memberships.js`** — Add PATCH for status/plan update

**`backend/routes/inquiries.js`** — Add PATCH for mark-as-read

**`backend/index.js`** — Register new routes + auth middleware

---

## 2. Frontend Admin Pages

### New Files

```
frontend/src/
├── pages/
│   └── admin/
│       ├── Login.jsx          — Admin login form
│       ├── Dashboard.jsx      — Overview stats chart
│       ├── Layout.jsx         — Admin layout with sidebar
│       ├── Services.jsx       — Services CRUD table + modal
│       ├── Bookings.jsx       — Bookings table + status update
│       ├── Memberships.jsx    — Members table + edit
│       ├── Inquiries.jsx      — Inquiry messages list
│       ├── Media.jsx          — Gallery uploader + grid
│       └── Content.jsx        — Site content editor
├── components/
│   └── admin/
│       ├── Sidebar.jsx        — Navigation sidebar
│       └── Modal.jsx          — Reusable modal component
```

### Admin Routes

| Route | Page | Auth |
|-------|------|------|
| `/admin/login` | Login | No |
| `/admin` | Dashboard | Yes |
| `/admin/services` | Services manager | Yes |
| `/admin/bookings` | Bookings manager | Yes |
| `/admin/memberships` | Memberships manager | Yes |
| `/admin/inquiries` | Inquiries viewer | Yes |
| `/admin/media` | Image gallery | Yes |
| `/admin/content` | Content editor | Yes |

---

## 3. Admin Capabilities

1. **Login** — username/password, JWT stored in localStorage
2. **Dashboard** — see counts of services, bookings, members, inquiries
3. **Services** — add new, edit name/price/description/category, delete
4. **Bookings** — view all, change status (pending → confirmed → completed → cancelled)
5. **Memberships** — view all members, update plan or status
6. **Inquiries** — read messages, mark as handled
7. **Images** — upload via drag-and-drop, preview grid, delete
8. **Content** — edit homepage hero, about text, benefits, FAQ via form fields

---

## 4. Design

- Follow existing dark theme (`bg-dark`, `bg-dark-surface`, gold `primary`)
- Admin at `/admin/*` with left sidebar navigation
- Table-based layouts with inline edit modals
- Responsive down to tablet
- JWT stored in `localStorage`, auto-redirect to login if expired

---

## 5. Implementation Order

1. Backend: install deps → DB schema → middleware → routes
2. Frontend: Layout/Sidebar → Login → Dashboard → Services → Bookings → Memberships → Inquiries → Media → Content
3. Integration: update App.jsx, index.js, verify all endpoints
