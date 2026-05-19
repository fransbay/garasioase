# GarasiOase Website Application

## 1. Project Overview

GarasiOase is a specialist automotive workshop focused on suspension and chassis systems. The goal of this project is to evolve the existing landing page into a full website application that supports:
- Online service booking
- Service catalogue browsing
- Membership management
- Customer account access
- Workshop contact and support

This document defines the product requirements, user needs, system features, and implementation guidance for a complete GarasiOase digital experience.

## 2. Vision

Create a modern, trust-building web app for GarasiOase that converts visitors into customers by making it easy to book services, explore offerings, and join the membership program.

The application should feel professional, easy to use, mobile-friendly, and aligned with the existing GarasiOase brand.

## 3. Objectives

- Increase bookings through a streamlined online appointment flow.
- Present the service catalogue with clear pricing and benefits.
- Encourage repeat business via a membership program.
- Capture customer information securely and clearly.
- Serve as the primary digital touchpoint for GarasiOase customers.

## 4. Key Stakeholders

- GarasiOase owner / manager
- Workshop technicians
- Customers (car owners)
- Development team
- Marketing team

## 5. User Personas

### Persona 1: Aji, 30, Car Owner
- Needs quick, trustworthy service for suspension noise.
- Wants to book an appointment online and understand costs.
- Prefers mobile-friendly access and quick WhatsApp contact.

### Persona 2: Rini, 40, Busy Professional
- Wants membership benefits for regular maintenance.
- Values convenience and transparency.
- Needs clear service packages and loyalty offers.

### Persona 3: Rudi, 25, Car Enthusiast
- Wants detailed service information and add-on upsells.
- Looks for car care packages and premium repair options.

## 6. Scope

### In Scope
- Responsive website/app
- Service catalogue with categories and pricing
- Online booking form with date/time selection
- Customer membership registration and management
- Customer account dashboard
- Contact details, map, WhatsApp integration
- Admin content editing plan (basic content-driven approach)

### Out of Scope (for MVP)
- Full admin panel for workshop staff
- Real-time schedule conflict resolution with live calendar
- Payment gateway integration (unless requested)

## 7. Functional Requirements

### 7.1 Homepage

The homepage must:
- Present GarasiOase brand, hero section, and core value proposition.
- Offer clear navigation to Service Catalogue, Booking, Membership, and Contact.
- Display featured services, benefits, and customer trust signals.
- Include CTA buttons for booking and WhatsApp consultation.

### 7.2 Service Catalogue

The service catalogue must:
- List service categories such as suspension inspection, shock absorber replacement, wheel alignment, brake service, and packages.
- Show service details for each item: description, price range, estimated duration, benefits, and prerequisite notes.
- Allow customers to filter or browse by service type and package.
- Provide “Book Now” and “Add to inquiry” actions.

### 7.3 Booking

The booking system must:
- Collect customer name, phone, email, vehicle make/model, license plate, service selection, preferred date, preferred time window, and notes.
- Validate required fields and prevent incomplete submissions.
- Show available appointment types and approximate durations.
- Provide a confirmation screen after submission with appointment details.
- Send booking information to the workshop via email and/or WhatsApp link.
- Optionally allow selection of membership benefits or promo codes.

### 7.4 Membership

The membership system must:
- Explain membership benefits: discounted service rates, priority booking, periodic checkups, and loyalty rewards.
- Allow users to register as members with name, phone, email, vehicle details, and membership plan.
- Store membership status and join date.
- Show membership benefits clearly on the public page.
- Include membership FAQ and terms.

### 7.5 Customer Account / Dashboard

A basic customer account experience should include:
- Access to booking history.
- View membership status.
- Update personal and vehicle information.
- Download or view booking confirmation details.

### 7.6 Contact & Support

The contact section must:
- Show workshop address, phone, WhatsApp, operating hours, and a Google Maps embed or link.
- Provide a form or CTA for direct inquiry.
- Include a floating WhatsApp button on all pages.

### 7.7 Content & SEO

The website must:
- Use Indonesian language and local keywords relevant to GarasiOase services.
- Include meta tags for title, description, and open graph.
- Be indexable by search engines.
- Include sections for testimonials, FAQ, and trust indicators.

## 8. User Flows

### 8.1 New Visitor → Booking

1. Visitor lands on homepage.
2. Visitor reads service benefits.
3. Visitor clicks "Book Now".
4. Visitor completes booking form.
5. Visitor receives confirmation and WhatsApp prompt.

### 8.2 Visitor → Membership

1. Visitor navigates to membership section.
2. Visitor reads program benefits.
3. Visitor registers for membership.
4. Visitor receives membership confirmation.

### 8.3 Returning Customer → Account

1. Customer logs in or accesses member area.
2. Sees upcoming bookings and membership status.
3. Updates vehicle details or books new service.

## 9. Pages and Components

### 9.1 Public Pages
- Homepage
- Service Catalogue
- Booking Page
- Membership Page
- About Us
- FAQ
- Contact

### 9.2 Shared Components
- Navbar with anchor links
- Hero section
- Service cards
- Booking form
- Membership benefit cards
- Testimonials section
- FAQ accordion
- Footer with contact info and WhatsApp button

### 9.3 Customer Pages
- Account dashboard
- Booking details page
- Membership status page

## 10. Data Model

### Entities
- Customer
  - id
  - name
  - phone
  - email
  - password (if account login is implemented)
  - membershipStatus
  - membershipStartDate
  - vehicleList
- Vehicle
  - id
  - customerId
  - make
  - model
  - year
  - licensePlate
- Service
  - id
  - name
  - category
  - description
  - priceRange
  - durationEstimate
  - benefits
- Booking
  - id
  - customerId
  - vehicleId
  - serviceId
  - preferredDate
  - preferredTime
  - createdAt
  - status
  - notes
- MembershipPlan
  - id
  - name
  - description
  - price
  - benefits
- Inquiry
  - id
  - customerName
  - phone
  - email
  - message
  - submittedAt

## 11. Technical Requirements

### Recommended Tech Stack
- Frontend: HTML/CSS/JavaScript, or React/Vue if building a SPA.
- Styling: Tailwind CSS (already in use), custom CSS for branding.
- Backend: Node.js/Express, PHP/Laravel, or Next.js with API routes.
- Database: SQLite/MySQL/PostgreSQL for bookings, membership, and customer data.
- Messaging: WhatsApp link integration, email notification service.

### Suggested Folder Structure
```
GarasiOase/
  docs/
    Product-Requirement-Document.md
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

## 12. Non-functional Requirements

- Responsive design for mobile and desktop.
- Fast loading speed, optimized images and assets.
- Secure handling of customer contact data.
- Accessible forms and navigation.
- Clear error messages and validation.
- Reliable booking submission and notification delivery.

## 12a. Detailed Specification

### 12a.1 Page and Component Specification

#### Homepage
- Hero block with headline, subheadline, and primary actions.
- Service highlights section with 4–6 featured cards.
- Why choose GarasiOase section with icons for "Profesional", "Harga Transparan", "Cepat", and "Garansi".
- Membership teaser block with benefits and CTA.
- Testimonials or trust section with 3 customer quotes.
- FAQ preview and contact CTA.

#### Service Catalogue
- Filter bar with categories: "Inspeksi Suspensi", "Ganti Shock Absorber", "Wheel Alignment", "Perawatan Rem", "Paket Servis".
- Service grid with card elements showing:
  - service name
  - category label
  - main features
  - price range
  - estimated duration
  - CTA button to book or inquire
- Service detail drawer/modal or page for expanded description.

#### Booking Page
- Multi-step or single-page booking form with sections:
  1. Customer details
  2. Vehicle details
  3. Service selection
  4. Preferred schedule
  5. Confirmation summary
- Required fields:
  - Nama lengkap
  - Nomor telepon
  - Email
  - Merek kendaraan
  - Model kendaraan
  - Nomor polisi
  - Pilih layanan
  - Tanggal preferensi
  - Waktu preferensi
- Optional fields:
  - Catatan tambahan
  - Kode promo / keanggotaan
- Form feedback:
  - Inline validation for missing required fields
  - Date picker that blocks past dates
  - Time choices grouped by morning/afternoon

#### Membership Page
- Membership overview with plans:
  - Silver, Gold, Platinum or a single membership plan.
- Benefit cards for discounted services, priority booking, check-up reminders, and member-only offers.
- Registration form with fields:
  - nama, telepon, email, kendaraan, plan pilihan.
- Terms section and FAQ for membership.

#### Contact Page
- Address, phone, WhatsApp, operating hours, and map embed.
- Quick contact form or WhatsApp/chat CTA.
- Social proof: image or short text on workshop location.

#### Customer Dashboard (Future Specification)
- Overview card showing membership status and next scheduled booking.
- Recent bookings list with status labels: "Dijadwalkan", "Selesai", "Dibatalkan".
- Edit profile and edit vehicle information.
- Button to create new booking.

### 12a.2 Interaction Specification

#### Booking Flow
- User selects a service from catalogue or direct booking button.
- Service selection pre-fills booking form with service name.
- Booking form validates required fields before submission.
- On submit:
  - save booking record in backend
  - send confirmation message to customer via on-screen modal
  - trigger email to workshop admin and WhatsApp notification link
- Confirmation page includes booking summary and contact options.

#### Membership Flow
- User reads benefits and selects a plan.
- Registration form validates contact and vehicle data.
- On submit:
  - create membership record
  - display confirmation message with plan details
  - optionally append member ID or discount code

#### WhatsApp Integration
- Floating button always visible.
- `wa.me` link should include prefilled text:
  "Halo GarasiOase, saya ingin info booking layanan [service] untuk mobil saya."
- Booking confirmation page includes direct WhatsApp option to contact the workshop.

### 12a.3 API / Integration Specification

#### Public API Endpoints

- `GET /api/services`
  - returns list of available services and packages.
- `GET /api/services/:id`
  - returns service detail.
- `POST /api/bookings`
  - request body: customer, vehicle, serviceId, preferredDate, preferredTime, notes, membershipId(optional)
  - response: bookingId, status, confirmation messages.
- `POST /api/memberships`
  - request body: name, phone, email, vehicle, planId, notes.
  - response: membershipId, plan details, start date.
- `GET /api/members/:id/bookings`
  - returns booking history for a member.

#### Administrative / Notification API
- `POST /api/inquiries`
  - request body: name, phone, email, message.
- `POST /api/notifications/whatsapp`
  - optional backend hook to generate WhatsApp text links.

### 12a.4 Data Schema Details

#### Customer
- id: UUID or auto-increment integer
- name: string, required
- phone: string, required
- email: string, required, valid email format
- passwordHash: string, optional (for future login)
- membershipStatus: enum ["none", "active", "expired"]
- membershipStartDate: date
- membershipPlanId: foreign key
- createdAt: datetime
- updatedAt: datetime

#### Vehicle
- id: UUID or integer
- customerId: FK
- make: string, required
- model: string, required
- year: number, optional
- licensePlate: string, required
- notes: string optional

#### Service
- id: UUID or integer
- name: string, required
- category: string, required
- shortDescription: string
- fullDescription: string
- priceFrom: number
- priceTo: number
- durationMinutes: number
- benefits: string[] or text
- icon: string or asset path
- createdAt / updatedAt

#### Booking
- id: UUID or integer
- customerId: FK optional
- name: string, required
- phone: string, required
- email: string, required
- vehicleMake: string
- vehicleModel: string
- licensePlate: string
- serviceId: FK
- serviceName: string
- preferredDate: date
- preferredTime: string
- status: enum ["pending", "confirmed", "completed", "cancelled"]
- notes: string
- createdAt: datetime
- updatedAt: datetime

#### MembershipPlan
- id: UUID or integer
- name: string, required
- description: string
- monthlyPrice: number or null
- annualPrice: number or null
- benefits: text array or string
- validForMonths: number
- createdAt / updatedAt

#### Inquiry
- id: UUID or integer
- customerName: string
- phone: string
- email: string
- message: string
- sourcePage: string optional
- submittedAt: datetime

### 12a.5 Validation and Error Handling

#### Booking Validation
- `name`: must not be empty
- `phone`: must be numeric and 9–15 digits
- `email`: valid email format
- `licensePlate`: required
- `preferredDate`: cannot be in the past
- `serviceId`: must reference a valid service
- `preferredTime`: must match allowed time options

#### Membership Validation
- `planId`: must reference an active plan
- `email`: valid email format
- `phone`: valid format
- duplicate membership: if email or phone already exists, prompt user to update existing membership instead of creating a duplicate

#### Error Responses
- 400 Bad Request: invalid form data
- 404 Not Found: service or membership plan missing
- 500 Internal Server Error: unexpected backend failure
- Client should show user-friendly messages and allow retry.

### 12a.6 Security and Privacy

- Use HTTPS for all web traffic.
- Do not store raw passwords in plaintext.
- Sanitize input to prevent injection attacks.
- Keep personal data limited to necessary fields.
- If using email notifications, avoid exposing sensitive details in public links.
- Add a simple privacy statement on booking membership forms.

### 12a.7 Deployment and Hosting

- Static frontend can be hosted on Netlify, Vercel, or shared hosting.
- Backend can be hosted on a simple Node.js provider, PHP host, or serverless functions.
- For early MVP, use a local JSON file or SQLite database for service content and bookings, then migrate to MySQL/PostgreSQL.
- Support future upgrade to authenticated user sessions using JWT or session cookies.

### 12a.8 Development Tasks and Stories

#### Story 1: Homepage and Service Catalogue
- Build homepage components and service grid.
- Load service data from static JSON or API.
- Add CTA buttons linking to booking and membership.

#### Story 2: Booking Form
- Create booking page and form.
- Implement client-side validation.
- Submit booking data to backend endpoint.
- Show confirmation screen and notification link.

#### Story 3: Membership Registration
- Build membership page with plan cards.
- Add registration form and validations.
- Store membership data and show confirmation.

#### Story 4: Contact and WhatsApp Integration
- Add contact page with mapped location.
- Implement floating WhatsApp button.
- Prefill WhatsApp message from service selection.

#### Story 5: Backend Data Persistence
- Implement API endpoints for services, bookings, and memberships.
- Persist data with database or flat files.
- Add email/WhatsApp notification integration.

### 12a.9 Metrics and Tracking

- Track form submissions for bookings and memberships.
- Track clicks on WhatsApp CTAs.
- Track page views for service catalogue and membership pages.
- Use Google Analytics or a privacy-friendly tracker.

## 13. MVP Definition

### Minimum Viable Product
- Homepage with clear branding and service highlights.
- Service catalogue with descriptions and prices.
- Online booking form with basic validation.
- Membership description page and registration form.
- Contact section with WhatsApp CTA.
- Mobile-responsive layout.

### Future Enhancements
- Customer login and dashboard.
- Admin dashboard for managing bookings and members.
- Payment gateway integration.
- Real-time calendar availability.
- Automated email/SMS confirmations.
- Analytics dashboard.

## 14. Acceptance Criteria

- Users can view service details and booking options on desktop and mobile.
- Booking submissions can be sent to the workshop and display confirmation.
- Membership registration collects required member information.
- Contact and WhatsApp buttons are visible on all pages.
- The website uses the existing brand style and offers polished visual presentation.

## 15. Risks and Mitigations

- Risk: Booking demand exceeds manual handling.
  - Mitigation: Start with a simple booking form and add schedule management later.
- Risk: Customers do not trust online bookability.
  - Mitigation: Display testimonials, transparent pricing, and contact options.
- Risk: Data privacy concerns.
  - Mitigation: Keep data collection minimal and use secure server practices.

## 16. Next Steps

1. Review this PRD with the GarasiOase team.
2. Confirm the list of service offerings and membership benefits.
3. Choose the technical implementation approach (static site vs web app).
4. Build the homepage, catalogue, and booking form as the first iteration.
5. Add membership and account features after the booking flow is validated.

---

*Document created to support the expansion of GarasiOase from a landing page into a full service and membership website.*
