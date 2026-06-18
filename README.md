# cartierseo

Founder authority site for **Cartier Romero — Business Growth Architect** (Middle Georgia).

A single, self-contained premium page: hero with embedded portrait, "Search Has Changed" animated ecosystem, founder story, philosophy, process, client transformations (Rush Martial Arts, OrthoPro Services, Comfort May'd Easy, Brothers Stucco), trust pillars, agency-vs-Cartier, proof, and a custom **Google-Calendar booking system** (no Calendly).

## Files
- `index.html` — the entire site (inline CSS/JS; portrait embedded as base64).
- `booking-google-apps-script.gs` — backend that runs under your Google account and books onto your personal calendar.
- `BOOKING-SETUP.md` — 5-minute booking setup.
- `images/` — image notes (project heroes load live from each site's CDN).

## Run it
Open `index.html` in a browser, or host the folder anywhere static (GitHub Pages, tiny.host, Netlify, Vercel).

## Booking
Deploy the Apps Script, paste its `/exec` URL into the `CONFIG.booking` value in `index.html`, re-upload. See `BOOKING-SETUP.md`.

## Deploy with GitHub Pages
Push to `main`, then in the repo: **Settings → Pages → Source: Deploy from a branch → `main` / root**. Your site goes live at `https://cartiromero-cyber.github.io/cartierseo/`.
