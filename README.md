# StudioFlow — Creative Release Management Dashboard

A creative-studio release management dashboard built for organizing music and film releases, schedules, and production statuses in one focused interface.

StudioFlow follows a **"Creative Studio Control Room"** visual direction — deep charcoal surfaces, subtle blue and violet accents, cinematic CSS-based cover artwork, and restrained status indicators — designed specifically for modern independent music and film workflows.

> **Repository:** https://github.com/chandancoder-dev/studioflow-release-tracker

---

## Project Overview

- **Problem:** Independent music and film teams often juggle upcoming drops, projects in production, early drafts, and shipped catalogs across disconnected spreadsheets and notes.
- **Intended Users:** Creative producers, studio managers, artists, and directors tracking release slates.
- **Purpose:** Provide a fast, clear, single-screen control room to track upcoming and past releases, update workflow statuses, and discover projects quickly.
- **Why It Matters:** Keeping schedule dates and workflow statuses distinct — while giving artwork and hierarchy room to breathe — makes release planning easier to scan and act on.

---

## Features

- **Dashboard Overview:** Curated summary view with live release statistics, featured upcoming release spotlight, upcoming slate ledger, and past releases archive.
- **Dynamic Statistics:** Automatically calculated counts for **Total Releases**, **Upcoming**, **In Production**, and **Released** (plus Music vs. Film breakdown).
- **Upcoming & Past Release Views:** Timezone-safe date-based separation (today or future → Upcoming; before today → Past), while preserving each project's explicit workflow status.
- **Full Release Management (CRUD):**
  - **Add Release** modal with required field validation, inline error messages, and visual artwork preset picker.
  - **Edit Release** flow reusing the same form, prepopulating existing data and preserving metadata (`id`, `createdAt`, `catalogCode`).
  - **Delete Release** with a custom styled confirmation dialog (no browser `alert`/`confirm`).
- **Release Status System:** Accessible badge labels and colors for `Draft`, `In Production`, `Scheduled`, and `Released`.
- **Music & Film Classification:** Centralized grouping maps detailed types (`Music`, `Music Video`, `Film`, `Short Film`, `Documentary`) into `Music` and `Film`.
- **Search & Combined Filtering:** Live, case-insensitive, partial title search (whitespace-trimmed) with an inline clear button, plus `All Types` / `Music` / `Film` and status dropdowns combined using AND logic across **All Releases**, **Upcoming Releases**, and **Past Releases**.
- **Clear Filters & Empty States:** Dynamic result counts, active filter indicators, one-click reset, and tailored empty states for zero releases, no search matches, and no filter matches.
- **Local Persistence:** Automatic browser `localStorage` saving and lazy loading with safe handling for invalid JSON, storage failures, and intentionally empty datasets.
- **Responsive Design:** Desktop sidebar layout with a collapsible mobile navigation drawer, stacked mobile filter controls, and responsive artwork grids.
- **Accessible Interactions:** Shared dialog focus-trapping hook (`Escape` dismissal, background scroll locking, initial focus placement, and focus return), semantic labels, and visible focus outlines.

---

## Technology Stack

- **React 19** & **React Hooks**
- **Vite 8**
- **JavaScript (ES6+)**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React**
- **Browser `localStorage`**
- **Git & GitHub**
- **Vercel** (deployment target)

---

## Screenshots

Add screenshots captured from your running StudioFlow application under `docs/screenshots/` and update the links below:

1. **Dashboard Overview** — `docs/screenshots/01-overview.png`
2. **Upcoming Releases** — `docs/screenshots/02-upcoming.png`
3. **Past Releases** — `docs/screenshots/03-past.png`
4. **All Releases with Search & Filters** — `docs/screenshots/04-all-filters.png`
5. **Add / Edit Release Modal** — `docs/screenshots/05-release-modal.png`
6. **Mobile Dashboard** — `docs/screenshots/06-mobile.png`

---

## Installation & Setup

```bash
git clone https://github.com/chandancoder-dev/studioflow-release-tracker.git
cd studioflow-release-tracker
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run lint` | Run ESLint across the project |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Project Structure

```text
src/
├── assets/
│   ├── hero.png
│   ├── react.svg
│   └── vite.svg
├── components/
│   ├── dashboard/
│   │   ├── FeaturedRelease.jsx     # Spotlight panel for the next scheduled release
│   │   ├── PastReleases.jsx        # Archive gallery cards for past-dated releases
│   │   ├── UpcomingReleases.jsx    # Editorial ledger list reused by Overview, Upcoming & All
│   │   └── WelcomeSection.jsx      # Page heading and inline status summary
│   ├── layout/
│   │   ├── DashboardLayout.jsx     # Shell coordinating sidebar, topbar, and main canvas
│   │   ├── Sidebar.jsx             # Desktop navigation rail and accessible mobile drawer
│   │   └── Topbar.jsx              # Breadcrumb, current date, Add Release button, profile
│   ├── releases/
│   │   ├── DeleteConfirmation.jsx  # Custom confirmation modal for deleting a release
│   │   ├── ReleaseFilters.jsx      # Search, type, status, result count, Clear Filters bar
│   │   ├── ReleaseForm.jsx         # Shared create/edit form with validation & artwork picker
│   │   ├── ReleaseModal.jsx        # Accessible modal wrapper for ReleaseForm
│   │   └── SearchInput.jsx         # Debounce-free live search input with clear button
│   └── ui/
│       ├── Artwork.jsx             # Original CSS-based cover artwork plates (no external URLs)
│       ├── EmptyState.jsx          # Reusable empty state for zero data / no matches
│       ├── StatCard.jsx            # Differentiated metric card component
│       ├── StatusBadge.jsx         # Accessible status badge (label + indicator)
│       └── Toast.jsx               # Auto-dismissing action feedback notification
├── data/
│   ├── artworkPresets.js           # Shared artwork preset options for the form selector
│   └── releases.js                 # Seed dataset, status/type constants, date-based helpers
├── hooks/
│   ├── useDialogA11y.js            # Escape close, focus trap, scroll lock, focus restoration
│   └── useReleases.js              # Centralized CRUD state + localStorage persistence
├── pages/
│   └── Dashboard.jsx               # Main view orchestrating navigation, filters & CRUD modals
├── utils/
│   ├── dates.js                    # Timezone-safe ISO date parsing & relative countdowns
│   └── filters.js                  # Pure AND-combined release filtering logic
├── App.jsx                         # Application root rendering Dashboard
├── index.css                       # Tailwind CSS v4 @theme tokens & base styles
└── main.jsx                        # Vite React entry point
```

---

## Data Management & Storage

StudioFlow stores release records in browser `localStorage` under the key:

```text
studioflow:releases:v1
```

- Sample data from `src/data/releases.js` is loaded **only on first visit** when the storage key does not exist yet.
- Subsequent reloads read saved releases directly, including intentionally empty arrays (`[]`).
- Invalid JSON or inaccessible storage falls back safely without crashing the app.
- Search and filter state is intentionally ephemeral and not written to `localStorage`.

**Current MVP Limitations:**
- Data is stored locally inside the user's browser only.
- Changes are not synchronized across devices or team members.
- There is no backend server, authentication, or cloud database in this version.

---

## Architecture

```mermaid
flowchart TD
    A["React Application (App.jsx)"] --> B["Dashboard & Release Views (Dashboard.jsx)"]
    B --> C["Shared Release State (useReleases.js)"]
    B --> D["Search & Filters (filters.js / ReleaseFilters.jsx)"]
    D --> C
    C --> E["localStorage Persistence (studioflow:releases:v1)"]
```

---

## Deployment (Vercel)

No extra `vercel.json` is required for this single-page Vite app. Standard Vercel project settings:

- **Framework Preset:** Vite
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

The deployed app loads publicly with no authentication required, and `localStorage` operates directly on the deployed origin.

---

## Future Improvements

*(Planned possibilities — not implemented in this MVP)*

- Shared studio workspace with multi-user access.
- Cloud database and real-time sync across devices.
- Interactive release calendar view.
- Media asset upload and cloud artwork storage.
- Team collaboration notes and approval workflows.
- Role-based permissions.

---

## Project Information

- **Project Name:** StudioFlow — Creative Release Management Dashboard
- **Purpose:** Internship assignment submission demonstrating frontend engineering and UI/UX design craft.
- **Repository:** https://github.com/chandancoder-dev/studioflow-release-tracker
- **License:** No license specified in this repository.
