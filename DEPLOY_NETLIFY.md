# Deploy Engineers Hub to Netlify Drop (Free)

1. **Configure Supabase (optional — works offline in local mode without it):**
   - Create a free project at `https://supabase.com`.
   - Open **SQL Editor**, paste the contents of `supabase_setup.sql`, and click **Run**.
   - Under **Authentication -> Providers -> Email**, keep **Confirm email** turned ON.
   - Under **Project Settings -> API**, copy your **Project URL** and **anon public** key (never use the `service_role` key).
   - Paste both values into `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `src/lib/supabase.ts`.

2. **Build the deploy folder:**
   ```bash
   npm install
   npm run build
   ```
   The deploy-ready folder is `dist/` — it automatically includes `dist/_headers` copied from `public/_headers`.

3. **Upload via Netlify Drop:**
   - Go to `https://app.netlify.com/drop` and drag the **`dist/`** folder into the browser.
   - After it goes live, copy your `https://....netlify.app` URL.
   - Back in Supabase **Authentication -> URL Configuration**, set **Site URL** and **Redirect URLs** to that Netlify URL.

No admin setup, payment gateway, or subscription keys are required—every feature is 100% free out of the box.
