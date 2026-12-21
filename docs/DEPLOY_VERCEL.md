# Deploying to Vercel (off Manus)

The site runs on Vercel as static files on the CDN plus one Node function
(SSR pages, API, Editions proxy, admin). Data lives in Supabase (Postgres +
Storage). `pnpm build:vercel` produces `.vercel/output/` (Build Output API v3).

## What changed from Manus

| Was (Manus)                         | Now                                                        |
| ----------------------------------- | ---------------------------------------------------------- |
| MySQL database                      | Supabase Postgres (`drizzle/pg/` migration)                |
| Manus OAuth sign-in                 | Email + password at `/login` (`ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`) |
| Manus storage (`/manus-storage/*`)  | Supabase Storage; old links redirect to the `media` bucket |
| Encrypted Editions 2027 images      | Supabase `private` bucket, read server-side                |
| Forge AI (blog writer, images, transcription) | Off: those admin actions return "AI features are turned off" |
| Manus owner notifications           | Skipped; demo requests still email via Gmail SMTP          |
| In-process timers                   | Vercel Cron, once a day at 09:00 IST (`/api/cron/daily`)   |
| Slack jobs via manus-mcp-cli        | Not run (needs a Slack bot token to bring back)            |

The daily cron sends newsletters whose scheduled time has passed and runs the
scrape/refresh cycle (if the scheduler is enabled in admin). On the Hobby plan
a newsletter scheduled for 14:00 goes out with the next morning's run.

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Name                        | Value                                                                 |
| --------------------------- | --------------------------------------------------------------------- |
| `DATABASE_URL`              | Supabase → Connect → **Transaction pooler** URI (port 6543)           |
| `SUPABASE_URL`              | `https://<project-ref>.supabase.co`                                   |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API keys → `service_role` (secret)      |
| `JWT_SECRET`                | **Same value as on Manus**, or the Editions 2027 images can't decrypt |
| `ADMIN_EMAIL`               | The admin's email address                                             |
| `ADMIN_PASSWORD_HASH`       | Output of `pnpm hash-password`                                        |
| `CRON_SECRET`               | Any long random string (`openssl rand -hex 32`)                       |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Same as on Manus (demo-request emails, newsletters)            |
| `VITE_GA4_MEASUREMENT_ID`   | Same as on Manus, if set                                              |

Optional: `SUPABASE_STORAGE_BUCKET` (default `media`), `SUPABASE_PRIVATE_BUCKET`
(default `private`).

## One-time setup

1. **Supabase**: create a project. In Storage, create a **public** bucket
   `media` and a **private** bucket `private`.
2. **Tables**: with the *session* pooler or direct URL (port 5432) in
   `DATABASE_URL`, run `pnpm drizzle-kit migrate`.
3. **Data and files from Manus**: copy table rows and stored files across
   (to be scripted once the Manus `DATABASE_URL` is available).
4. **Vercel**: `npm i -g vercel`, `vercel login`, then from this folder
   `vercel link` and add the variables above. Deploy with `vercel deploy`
   (preview) or `vercel deploy --prod`. Connecting the GitHub repo in Vercel
   also works: `vercel.json` sets the build command.

## Local

- `pnpm dev`: dev server with Vite (needs `.env` with the variables above)
- `pnpm build && pnpm start`: production server, same as before
- `pnpm build:vercel`: Vercel output in `.vercel/output/`
