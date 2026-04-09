# Vercel Deployment Guide — JCP Website

This document covers everything needed to deploy the JCP website on Vercel.

---

## Prerequisites

- Node.js **v22.x** (set in Vercel project settings under "Node.js Version")
- pnpm **v10.4.1** (Vercel auto-detects via `packageManager` in `package.json`)
- A MySQL-compatible database (TiDB Cloud, PlanetScale, Railway MySQL, etc.)
- A Gmail account with an App Password enabled

---

## Step 1 — Import the Project on Vercel

1. Push the repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel will auto-detect the `vercel.json` and use it.

---

## Step 2 — Set Environment Variables

In **Vercel Dashboard → Project → Settings → Environment Variables**, add the following:

### Required

| Variable | Example Value | Notes |
|---|---|---|
| `DATABASE_URL` | `mysql://user:pass@host:3306/jcp` | MySQL/TiDB connection string |
| `JWT_SECRET` | `a3f9...` (32+ chars) | Run `openssl rand -hex 32` to generate |
| `GMAIL_USER` | `yourname@gmail.com` | Gmail address for sending emails |
| `GMAIL_APP_PASSWORD` | `abcd efgh ijkl mnop` | Google Account → Security → App Passwords |
| `VITE_SITE_URL` | `https://your-domain.vercel.app` | Public URL used in email links |

### Manus Platform (replace if not using Manus)

| Variable | Notes |
|---|---|
| `VITE_APP_ID` | Manus OAuth App ID — replace with your OAuth provider's client ID |
| `OAUTH_SERVER_URL` | Manus OAuth backend — replace with your OAuth provider's server URL |
| `VITE_OAUTH_PORTAL_URL` | Manus login portal — replace with your OAuth provider's login URL |
| `OWNER_OPEN_ID` | Admin user identifier from Manus — replace with your admin user ID |
| `OWNER_NAME` | Admin display name |
| `BUILT_IN_FORGE_API_URL` | Manus AI/storage API URL — replace with OpenAI/S3 endpoint |
| `BUILT_IN_FORGE_API_KEY` | Manus API key (server-side) — replace with your API key |
| `VITE_FRONTEND_FORGE_API_KEY` | Manus API key (client-side) — replace with your API key |
| `VITE_FRONTEND_FORGE_API_URL` | Manus API URL (client-side) |

### Optional

| Variable | Example | Notes |
|---|---|---|
| `VITE_ANALYTICS_ENDPOINT` | `https://analytics.umami.is` | Umami analytics script URL |
| `VITE_ANALYTICS_WEBSITE_ID` | `abc123-...` | Umami website ID |
| `NODE_ENV` | `production` | Auto-set by Vercel |

---

## Step 3 — Build & Output Settings

These are already configured in `vercel.json` but can be confirmed in the Vercel dashboard:

| Setting | Value |
|---|---|
| Build Command | `pnpm build` |
| Output Directory | `dist/public` |
| Install Command | `pnpm install` |
| Node.js Version | 22.x |

---

## Step 4 — Serverless API Adapter

The file `api/server.ts` wraps the Express app as a Vercel serverless function.
All requests to `/api/*` are routed to this function via `vercel.json` rewrites.
All other routes (`/*`) serve the static Vite build from `dist/public`.

### Important Limitations on Vercel

| Feature | Status on Vercel | Alternative |
|---|---|---|
| `node-cron` scheduled jobs | **Does not work** (serverless is stateless) | Use Vercel Cron Jobs in `vercel.json` |
| Long-running connections | Max 30s per function invocation | Use streaming or background jobs |
| File uploads to local disk | **Not persistent** | Already uses S3 — works fine |
| WebSockets | Not supported on Vercel | Use Pusher, Ably, or Vercel KV |

---

## Step 5 — Database Migration

After deploying, run the database migration once to create all tables:

```bash
# Run locally pointing at your production DATABASE_URL
DATABASE_URL="mysql://..." pnpm drizzle-kit migrate
```

Or connect to your database directly and run the SQL from `drizzle/migrations/`.

---

## Recommended: Deploy on Manus Instead

If you are already using Manus, the simplest path is to click **Publish** in the
Management UI. All platform variables are auto-injected, the database is managed,
and custom domains are supported via Settings → Domains. No manual configuration needed.
