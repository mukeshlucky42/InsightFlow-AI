# Architecture and project planning

## Objective
Deliver a professional, responsive SaaS dashboard that demonstrates frontend architecture, API integration, AI-assisted workflows, testing and deployment readiness.

## Target users
Small-business owners, operators and analysts who need a quick overview of business performance and plain-language explanations of metrics.

## User stories
- As an owner, I can sign in and see headline KPIs.
- As an analyst, I can compare monthly revenue and expenses.
- As an operator, I can inspect transaction records and payment statuses.
- As a user, I can ask the AI assistant a question and receive a clearly labelled response.
- As an evaluator, I can run the project locally and inspect documented API behavior.

## Architecture
- **Presentation:** Next.js App Router pages, shared Shell navigation, reusable chart and AI components.
- **Styling:** Tailwind utility configuration plus a small set of shared CSS classes and responsive breakpoints.
- **Data:** Typed sample data in `lib/data.ts`; formatting centralized in `formatCurrency`.
- **Server/API:** Route handlers for login/logout, transactions and AI. Server-only environment variable access; no secret shipped to browser.
- **Access control:** HTTP-only, same-site demo cookie checked by server page/API helpers.
- **AI:** Optional server-to-server OpenAI Chat Completions request; deterministic fallback when no key exists.

## Folder conventions
`app/` owns routes; `components/` owns reusable UI; `lib/` owns shared types/data/helpers; `docs/` stores project evidence and rationale; `tests/` stores automated checks.

## Security and privacy decisions
- API key is read only on the server.
- AI route requires an authenticated demo session and caps question length.
- Session cookie is HTTP-only, SameSite=Lax, path-wide and Secure in production.
- No actual personal/customer data is used; all records are fictional.
- Demo authentication is explicitly not production-safe. Replace with a maintained identity provider and persistent user store.

## Design patterns
Reusable shell and navigation, typed data models, server components for protected page composition, client components only for interactive charts/forms, centralized formatting and API route separation.
