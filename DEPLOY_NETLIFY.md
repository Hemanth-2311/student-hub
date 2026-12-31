# Deploy Engineers Hub to Netlify Drop (Free)

Engineers Hub is a **100% free, local-device-only** static React + Vite app. There is no database, no login server, no API key, and no environment variable setup required.

1. **Install dependencies and build:**
   ```bash
   npm install
   npm run build
   ```
   This creates the deploy-ready **`dist/`** folder. Vite automatically copies `public/_headers` (strict security headers & CSP) and `public/_redirects` (SPA route fallback) into `dist/`.

2. **Upload via Netlify Drop:**
   - Open `https://app.netlify.com/drop` in your browser.
   - Drag and drop the **`dist/`** folder (not the whole project folder) onto the page.
   - Netlify publishes your site immediately over HTTPS at a free `https://....netlify.app` URL.

3. **Optional — verify after deploy:**
   - Open your live URL on mobile and desktop and check that tabs, study resources, DSA sheet, flashcards, mock tests, and JSON backup export/import all work smoothly.
   - Every student's progress stays privately on their own device in browser `localStorage`, with one-tap **Export JSON / Import File / Copy JSON / Paste JSON** backup in the Profile tab.

Zero login walls, zero subscriptions, zero environment secrets, and zero backend maintenance required.
