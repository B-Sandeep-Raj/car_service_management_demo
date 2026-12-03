# AutoCare

AutoCare is a frontend portfolio prototype for a vehicle service center management platform. It demonstrates role specific workflows for customers, administrators, and technicians with clearly labeled sample data. It does not contact a real service center or provide production authentication, invoicing, or payment processing.

## Run locally

Requirements: Node.js 20.19 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create the production bundle, run:

```bash
npm run build
npm run preview
```

Copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL` when a Spring Boot API is available. The current demo uses local browser storage and does not call that API.

## Demo accounts

| Role | Email |
| --- | --- | --- |
| Customer | `customer@autocare.demo` |
| Admin | `admin@autocare.demo` |
| Technician | `tech@autocare.demo` |

These accounts are only for local demonstration. Choose a role, use its email, and enter any password with at least eight characters. The frontend validates the email and field shape only; it does not verify a password or provide authentication security. Password fields are never saved. Demo session data is stored in local browser storage when Remember me is selected and in session storage otherwise. Clear site data to reset local changes.

## What is implemented

- Public home, services, about, contact, privacy, and terms pages.
- Customer, admin, and technician workspaces behind a role aware frontend route guard.
- Customer vehicle registration, service requests, problem reporting, bookings, estimate review, service tracking, invoices, history, and profile settings.
- Admin booking review and assignment, customer and vehicle lists, service catalog editing, technician overview, invoice records, analytics, and settings.
- Technician job list, inspection checklist, diagnosis and estimate views, repair updates, and completed jobs.
- Search and status filters for booking records, local demo persistence, toast feedback, and client side form validation.
- Responsive navigation, keyboard focus indicators, reduced motion handling, an accessible FAQ, and a custom not found page.

## Architecture

```text
src/
  components/       Shared UI and public site sections
  data/             Typed sample catalog and workflow records
  layouts/          Role aware dashboard shell
  pages/            Authentication and dashboard route content
  services/         Axios API boundary, demo storage, and demo auth
  types/            Shared domain models
  App.tsx           Public routes and role guarded workspace routes
  styles.css        Design tokens, typography, public page styles
  dashboard.css     Dashboard and workflow components
  responsive.css    Tablet, mobile, and reduced motion rules
```

The intended backend boundary is `src/services/api.ts`. Replace demo storage calls with typed repository functions that use the Axios client when the Spring Boot REST API is introduced. Keep authorization, validation, and business rules on the backend; the current route guard and local session exist only to demonstrate frontend flows.

## Current limitations

- Demo changes are stored per browser and are not shared across roles, devices, or users.
- Contact messages and registration profiles stay in the browser.
- Invoice and payment screens are mock interfaces. No financial transaction or file download is performed.
- Service prices, status totals, and sample records are fictional demo content, not service center claims.
- Backend integration, server side authentication, real file uploads, and production data validation are not included.

##public url

[**crser.netlify.app**](https://crser.netlify.app/)
