# Engineers Hub — Security Review (28 Items, 100% Free Edition)

Honest status of every security item for a static Netlify Drop site backed by Supabase free plan (with zero payments, subscriptions, or admin panel).

| # | Security Item | Status | Notes |
|---|---------------|--------|-------|
| 1 | Proper authentication | Implemented | Supabase Email/Password Auth with email confirmation enabled. |
| 2 | Hide API keys | Implemented / N/A | Only the public Supabase `anon` key sits in client constants. No service keys, API secrets, or passwords exist in code. |
| 3 | Secure the database | Implemented | Row-Level Security (RLS) enabled on `public.profiles` so each user reads/edits strictly their own row (`auth.uid() = id`). |
| 4 | Enforce HTTPS | Implemented | Netlify serves HTTPS by default; `public/_headers` adds HSTS and `upgrade-insecure-requests`. |
| 5 | Hash passwords | Implemented | Handled server-side by Supabase Auth (bcrypt). App never stores plaintext passwords. |
| 6 | Validate forms server-side | Implemented | SQL `CHECK` constraints (`name_len`, `year_valid`, `app_data_size` 512 KB cap) + trigger guarding immutable `id`/`email`. |
| 7 | Protect against XSS | Implemented | React escapes all rendered text by default; zero `dangerouslySetInnerHTML`, `innerHTML`, or `eval`. External AI News, offer, and job links validated for `https:`/`http:`/`mailto:`. |
| 8 | Log & monitor suspicious activity | Managed by Supabase | Supabase Dashboard provides Auth event logs for sign-ups, logins, and password resets. |
| 9 | Lock down admin routes | N/A (Removed) | No admin panel or privileged RPC routes exist because every feature is 100% free. |
| 10 | Parameterized queries | Implemented | Supabase PostgREST endpoints bind all parameters; zero raw SQL string concatenation. |
| 11 | Check environment variables | Implemented | Public constants clearly marked in `src/lib/supabase.ts`; placeholder values safely trigger local storage mode instead of crashing. |
| 12 | Rate limiting | Managed by Supabase | Supabase Auth applies built-in rate limits on login, signup, and password reset. Static hosting cannot rate-limit static page loads. |
| 13 | Restrict CORS | Managed by Supabase | Restrict Allowed Origins / Redirect URLs in Supabase Dashboard -> Authentication -> URL Configuration to your Netlify domain. |
| 14 | Security headers | Implemented | `public/_headers` sets CSP (`script-src 'self' https://cdn.jsdelivr.net`, `connect-src 'self' https://*.supabase.co`), `nosniff`, `DENY`, HSTS, Referrer-Policy, Permissions-Policy. |
| 15 | Secure session cookies | N/A (Bearer token) | Static SPA uses Supabase short-lived JWT access tokens + refresh tokens via HTTPS `Authorization: Bearer` header. |
| 16 | CSRF protection | Implemented | Bearer token authorization is not auto-sent by browsers on cross-site requests, removing classic cookie-CSRF risk. |
| 17 | Password reset links expire | Implemented | Uses Supabase `/auth/v1/recover` expiring links (configure 1h expiry in Supabase Auth settings). |
| 18 | Restrict upload types/sizes | Implemented | No binary file upload; Backup/Restore accepts JSON text only, validated against schema checks and capped at 256 KB on client (512 KB DB check). |
| 19 | Verify prices & payments | N/A (100% Free) | All subscriptions, payments, and Pro gating have been removed; no money is collected inside or via the app. |
| 20 | Disable production debug mode | Implemented | Vite production build strips dev helpers; no stack traces or tokens logged to `console`. |
| 21 | Update vulnerable dependencies | Lean deps | Minimal dependencies (`react`, `react-dom`, `lucide-react`); run `npm audit` locally before deploying and pin exact versions in `package.json`. |
| 22 | Remove unused packages | Verified | Unused libraries omitted from app bundle (`src/` imports only React, Lucide icons, and native browser APIs). |
| 23 | Check for exposed files | Verified | Deploy only the `dist/` folder to Netlify Drop. Never upload `.env`, `.git`, or `supabase_setup.sql`. |
| 24 | Scan Git history for secrets | Manual step | Run `gitleaks` or inspect `git log -p` before pushing to any public Git repository. |
| 25 | Revoke & replace compromised keys | Manual step | If an anon key ever needs rotation, rotate immediately in Supabase Dashboard -> Project Settings -> API. |
| 26 | Thorough security review | Completed | Reviewed Supabase client, SQL schema, `_headers`, URL validator, JSON restore validator, and React rendering sinks. |
| 27 | Test protections | Partially tested | Verified TypeScript, build, and lint here. Live Supabase RLS test (attempting to read another user's row) is **untested** until you run `supabase_setup.sql` on your live project. |
| 28 | Report of findings & fixes | Completed | This file. Removing Pro/admin/payment code reduced overall attack surface significantly. |
