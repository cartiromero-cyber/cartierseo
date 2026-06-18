# Your own booking system — setup (≈5 minutes)

This replaces Calendly. A small Google Apps Script runs **under your own Google account**, reads your **personal calendar's** free/busy times, and creates the booking event with a calendar invite to the guest. No servers, no paid tools, and no credentials ever leave your account.

Defaults are already set to: **45-minute calls, weekday mornings 9–11am ET.** (Edit anytime at the top of the script.)

## 1. Create the script
1. Go to **https://script.google.com** → **New project**.
2. Delete the sample code, then paste everything from **`booking-google-apps-script.gs`**.
3. Click the **gear (Project Settings)** → set **Time zone = (GMT-05:00) America/New York** so 9–11 means 9–11 *Eastern*.
4. (Optional) Edit the SETTINGS block — duration, hours, days, or add `NOTIFY_EMAIL` to get an email on every booking.

## 2. Deploy it as a web app
1. Top right: **Deploy → New deployment**.
2. Select type: **Web app**.
3. **Execute as:** `Me (your@gmail.com)`.
4. **Who has access:** `Anyone`.  ← required so your site visitors can book.
5. **Deploy** → approve the Google permission prompt (it's your own script accessing your own calendar).
6. Copy the **Web app URL** (ends in `/exec`).

## 3. Connect it to the site
1. Open `index.html`, find the `CONFIG` block near the bottom.
2. Paste your URL:
   ```js
   booking: "https://script.google.com/macros/s/AKfy…/exec",
   ```
3. Save and re-upload to tiny.host. Done — the booking modal is now live.

> Before you paste the URL, the page runs in **preview mode**: the modal shows sample morning times and a "connect your calendar to go live" note, so you can see the flow. Once the URL is in, it reads and writes your real calendar.

## How it behaves
- Visitor clicks any **"Schedule / Let's talk"** button → modal opens.
- Picks a **day**, then an **available time** (busy times on your calendar are hidden automatically).
- Enters name/email/phone → **Confirm** → event is created on your calendar and Google emails them the invite.
- Double-booking is prevented (the slot is re-checked at the moment of booking).

## Change your availability later
Edit these at the top of the script and **re-deploy** (Deploy → Manage deployments → edit → new version):
`DURATION_MIN`, `START_HOUR`, `END_HOUR`, `DAYS`, `LEAD_MIN`. Also mirror `work` in the site's `CONFIG` so the preview matches.

## Notes
- Want Google Meet links auto-added? That needs the Calendar **advanced service** — ask and I'll extend the script.
- The script only ever sees what visitors type in the form; it runs as you and writes to your calendar only.
