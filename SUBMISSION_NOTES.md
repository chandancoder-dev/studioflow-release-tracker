# Submission Notes — StudioFlow Release Tracker

## Which one did you build?

Release Tracker.

## How did you build it and what UI/UX choices did you make?

I built StudioFlow in React with Vite and Tailwind CSS v4 as a dark charcoal, creative-studio "control room" for tracking music and film releases. Release state is centralized in a custom `useReleases` hook with `localStorage` persistence (`studioflow:releases:v1`), powering full CRUD workflows, timezone-safe upcoming/past separation, and combined search, type, and status filtering across views. On the UI/UX side, I focused on clear visual hierarchy, restrained status colors paired with readable labels, original CSS-based cover artwork so nothing relies on external image hosts, responsive mobile navigation, and accessible focus-trapped modals.

## Tools used

- Antigravity
- Visual Studio Code
- React
- Vite
- Tailwind CSS
- Lucide React
- GitHub
- Vercel *(once deployed)*

## Live Link & Supplementary Proof Checklist

- **Public GitHub Repository:** https://github.com/chandancoder-dev/studioflow-release-tracker
- **Live Vercel Deployment:** *(Add the live URL here after connecting and deploying on Vercel.)*
- **Optional Recording:** A 1–2 minute screen recording walking through Overview, Add/Edit/Delete, Search & Filters, refresh persistence, and mobile view can be included alongside the live link.
