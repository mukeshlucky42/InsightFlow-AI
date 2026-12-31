# InsightFlow AI — Smart Business Analytics Dashboard

A responsive SaaS analytics dashboard built with Next.js App Router, React, TypeScript, Tailwind CSS, Recharts and an optional OpenAI-powered assistant. It includes a demo login, protected pages, analytics visualizations, transaction data, API routes, testing setup and project documentation.

> **Demo-data notice:** All people, payments, revenue and metrics in this project are fictional sample data. This is an educational portfolio project, not a live financial system.

## Features
- Responsive overview dashboard with KPI cards, revenue/expense chart and acquisition chart.
- Analytics, transactions, AI reports and settings pages.
- HTTP-only cookie demo session and protected server-rendered pages/API routes.
- AI assistant API: uses OpenAI when `OPENAI_API_KEY` is configured; otherwise returns labelled deterministic demo insights.
- Input validation, bounded prompt length, safe server-side API key handling and user-facing provider errors.
- Accessible form labels, button names, semantic page structure and responsive navigation.

## Technology
Next.js 15 · React 19 · TypeScript · Tailwind CSS · Recharts · Lucide · Vitest · Testing Library · Playwright.

## Run locally
1. Install Node.js 20.9 or later.
2. Extract the ZIP and open the `insightflow-ai` folder in VS Code.
3. In the terminal run `npm install`.
4. Copy `.env.example` to `.env.local` (optional for demo mode).
5. Run `npm run dev`.
6. Open `http://localhost:3000`.
7. Sign in with `jordan@example.com` and any non-empty password.

No AI key is needed for demo mode. To enable live AI, set `OPENAI_API_KEY` in `.env.local` and optionally set `OPENAI_MODEL`. Never commit `.env.local` or expose a key in frontend code.

## Commands
- `npm run dev` — local development server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run typecheck` — TypeScript validation
- `npm test` — unit tests
- `npm run test:e2e` — Playwright browser tests (install browser with `npx playwright install chromium` first)

## Demo credentials
Email: `jordan@example.com`  
Password: any non-empty value.

This intentionally simplified authentication is for demonstration only. It is not real password verification and must be replaced with a production identity provider (e.g. Auth.js, Clerk or an organization-approved OIDC provider) before handling real users.

## API
### `POST /api/auth/login`
Body: `{ "email": "jordan@example.com", "password": "demo" }`. Sets an HTTP-only demo session cookie.

### `POST /api/auth/logout`
Clears the demo session cookie.

### `GET /api/transactions`
Returns sample transactions when authenticated; otherwise returns HTTP 401.

### `POST /api/ai`
Body: `{ "question": "What should I focus on this month?" }`. Requires a session and validates non-empty questions up to 1,000 characters. Uses the optional server-side OpenAI key or demo responses.

## Deployment (Vercel)
1. Push this project to a GitHub repository.
2. Import the repository into Vercel and keep the detected Next.js settings.
3. Add `OPENAI_API_KEY` and `OPENAI_MODEL` in Vercel Project Settings → Environment Variables if live AI is required. Add a strong `SESSION_SECRET` when production auth is implemented.
4. Deploy and open the generated HTTPS URL.
5. Verify login, protected pages, AI assistant and mobile layout. Do not claim production-grade authentication until demo auth is replaced.

## Project structure
```
app/                 Next.js routes, pages and API endpoints
components/          Shared navigation, charts and AI assistant
lib/                 Demo data, formatting and auth helpers
docs/                Architecture, design, testing and AI workflow notes
tests/               Unit and end-to-end tests
.github/workflows/   CI workflow
```

## Limitations and next steps
- Data is static and fictional; connect a verified database and real analytics provider for production.
- Demo sign-in accepts any non-empty password for one fixed email. Replace it with secure identity management, rate limiting and session rotation.
- The AI assistant has a narrow sample-metrics context. Add retrieval from authorized data sources, audit logging and privacy controls before production use.
- Reports and settings are presentational demo pages; no persistent editing or report export is implemented.
- Add database-backed pagination, role-based authorization, monitoring and automated accessibility audits for a production release.

## License
Educational demonstration. Add an appropriate license before public reuse.
