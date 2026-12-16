# Gather booking UI

A frontend-only booking workspace built with React, TypeScript, and Vite that matches the Figma design specification. The app features a sign-in flow and comprehensive booking dashboard with availability management. All authentication and booking data is managed locally with demo state; no backend is required.

## Features

- **Sign-in flow** with email/password validation, show/hide password toggle, and Google sign-in button
- **Dashboard overview** with key metrics:
  - Upcoming sessions count
  - Hours in session tracking
  - Client count with avatars
  - Weekly earnings summary
- **Bookings management** with:
  - Interactive booking table with client info, service type, date/time, amount, and status
  - Search functionality to find bookings by name, email, or service
  - Filter by booking status (Confirmed, Pending, Cancelled)
  - Date range filter (This week, Next week, This month)
  - Add new booking modal with form validation
- **Availability settings** with:
  - Weekly hours configuration (enable/disable days, set times)
  - Unavailable dates management (add/remove blocked dates)
  - Booking rules configuration (minimum notice, advance booking window, session duration, buffer time)
- **Full responsive design** optimized for desktop, tablet, and mobile
- **Accessibility** with ARIA labels, semantic HTML, and keyboard navigation
- **Toast notifications** for user feedback

## Run locally

```sh
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

**Demo login:**
- Email: any valid email format (e.g., `demo@studio.com`)
- Password: any password with 4+ characters (e.g., `password`)
- Or click "Continue with Google" to skip authentication

## Production build

```sh
npm run build
npm run preview
```

The optimized build will be in the `dist/` folder, ready for deployment.

## Tech stack

- **React** 18.3 — UI framework
- **TypeScript** 5.6 — Type safety
- **Vite** 6.4 — Build tool and dev server
- **lucide-react** — Icon library
- **CSS** — Custom styling with no CSS-in-JS framework

## Project structure

```
src/
  App.tsx          — Main component with Login, Dashboard, BookingModal, AvailabilitySettings
  styles.css       — Global styling with responsive breakpoints
  main.tsx         — React entry point
index.html         — HTML template
```

## Deployment

### Vercel (recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel automatically detects and deploys the Vite app

### Render
1. Create a new Static Site on Render
2. Connect your GitHub repository
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Other static hosts
Any host that serves static files can deploy this app. Upload the contents of the `dist/` folder after running `npm run build`.

## Component overview

**Login Component**
- Email and password inputs with validation
- Show/hide password toggle
- "Keep me signed in" checkbox
- Sign-in and Google buttons
- Link to create account (UI only)

**Dashboard Component**
- Main workspace with sidebar navigation
- Five pages: Overview, Bookings, Calendar, Clients, Availability
- Topbar with breadcrumb, notifications, and profile menu
- Dynamic page content rendering

**Overview Page**
- Stats cards (upcoming sessions, hours, clients, earnings)
- Bookings table with search and filter tools
- Empty state when no bookings match filters

**AvailabilitySettings Page**
- Weekly hours configuration grid
- Unavailable dates management with tag interface
- Booking rules configuration panel
- Save button with confirmation feedback

**BookingModal Component**
- Form for adding new bookings
- Client name and email fields
- Session type dropdown
- Date and time selection
- Session price input
- Form validation and submit handler

## Browser compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Notes for reviewers

- No external state management library (Redux, Zustand, etc.) — uses React hooks
- All demo data is in memory; refreshing the page resets state
- Form validation includes email format and required field checks
- Responsive design tested at 320px, 680px, 900px, 1160px, and 1500px breakpoints
- Accessibility features include keyboard focus states, ARIA labels, and semantic HTML

