# FinTrack

FinTrack is a personal-finance web application for recording transactions, setting financial goals, tracking bill reminders, reviewing monthly reports, calculating ITR and mutual-fund projections, monitoring an Indian stock portfolio, and asking a built-in AI assistant for guidance.

## Live Demo

- **Frontend (Vercel):** [https://fintrack-hs-uya.vercel.app](https://fintrack-hs-uya.vercel.app)
- **Backend API (Render):** [https://fintrack-rgqa.onrender.com](https://fintrack-rgqa.onrender.com)
- **Health Check:** [https://fintrack-rgqa.onrender.com/api/health](https://fintrack-rgqa.onrender.com/api/health)

> **Note:** The backend runs on Render's free tier, so the first request after ~15 minutes of inactivity may take 30–50 seconds to wake up.

## Features

- INR-based income and expense tracking
- Financial goals and bill reminders (with optional scheduled email reminders)
- Monthly income and expense charts
- ITR and mutual-fund calculators
- NSE/BSE portfolio tracking
- Google sign-in and session-based accounts
- AI assistant for financial-planning questions

## Tech stack

- React + Vite (deployed on Vercel)
- Node.js + Express (deployed on Render)
- MongoDB + Mongoose
- Passport Google OAuth (`express-session` + `connect-mongo`)
- Chart.js
- Gemini API (`@google/generative-ai`)
- `yahoo-finance2`

## Run locally

### 1. Install dependencies

```bash
cd client
npm install

cd ../server
npm install
```

### 2. Configure environment variables

Copy `server/.env.example` to `server/.env` and fill in your credentials (`MONGODB_URI`, `SESSION_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GEMINI_API_KEY`, and optional SMTP settings). Add `CLIENT_URL` if running against a custom frontend origin:

```env
CLIENT_URL=http://localhost:5173
```

For the frontend, set `VITE_API_URL` in `client/.env` (or in Vercel Environment Variables for production):

```env
VITE_API_URL=http://localhost:5000
```

Do not commit `server/.env`, `client/.env`, or any real credentials.

### 3. Start the app

Run these commands in two separate terminals:

```bash
cd server
npm run dev
```

```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser.

## Main pages

| Page | Path |
| --- | --- |
| Dashboard overview | `/dashboard` |
| Transactions | `/transactions` |
| Goals | `/goals` |
| Reminders | `/reminders` |
| Monthly reports | `/reports` |
| ITR and mutual-fund calculators | `/calculators` |
| Portfolio | `/portfolio` |
| AI assistant | `/ai-chat` |

## Deployment & known notes

- **Cross-domain auth & routing:** Vercel uses `client/vercel.json` to rewrite SPA routes to `index.html`. Render runs with `trust proxy`, `sameSite: 'none'`, and `secure: true` session cookies, paired with global `axios` defaults (`baseURL` and `withCredentials: true`) on the client.
- **Stock verification on cloud hosting:** Live stock verification uses `yahoo-finance2`. Because Render's free tier shares outbound IPs, Yahoo Finance may occasionally return `429 Too Many Requests` (`Failed to get crumb`), which can temporarily block adding new NSE/BSE holdings in production.
- **Production checklist:** Restrict Google sign-in as needed, require an authenticated session on every API route, use HTTPS, and keep all secrets in the deployment environment.