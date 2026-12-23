# tdb-meals-frontend

Pure vegetarian meal coupon pre-order web application for the **Travancore Devaswom Board (TDB), Kerala** (Grade II React / TypeScript Assessment – Set 3).

## Stack

- **React 18 + TypeScript (strict mode)** built with **Vite 6**
- **Tailwind CSS v4** (responsive from `360px` mobile up to wide desktop)
- **Redux Toolkit** for typed cart state with safe `localStorage` persistence
- **React Hook Form + Yup** for schema-based inline form validation
- **React Router v6** for routing (`/`, `/orders`) and URL-synced staff filters & pagination
- **ESLint 9** (flat config) for strict code quality
- **Vitest + React Testing Library + user-event** for automated testing

## Getting Started

```bash
npm install
npm run dev
```

The development server runs on **`http://localhost:5003`**.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite dev server on port `5003` |
| `npm run typecheck` | Run TypeScript strict type-checking (`tsc -b --noEmit`) |
| `npm run lint` | Run ESLint across the repository |
| `npm test` | Run Vitest + React Testing Library tests once |
| `npm run build` | Type-check and build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally on port `5003` |

## Mock API

All backend calls live in `src/api/` and store data **in memory**:

- Random network latency: **200–1000 ms**
- Configurable failure rate: **default 10%** (override via `VITE_MOCK_FAILURE_RATE` or the footer **Mock API fail rate** selector)
- Seeded data: **3 pilgrim centres** (*Sabarimala Sannidhanam*, *Pamba*, *Nilakkal*), **8–10 vegetarian meal types per centre** (including inactive items), **2–3 dining halls per centre**, and **52 existing orders**
- Server-style pagination (`page`, `pageSize`) on `getOrders(query)`
- Idempotency key support on `createOrder(request)` to prevent duplicate orders

## Pull Requests

| Problem | PR | Status |
| --- | --- | --- |
| P1 – Meals List | _Pending_ | Planned |
| P2 – Cart and Order Form | _Pending_ | Planned |
| P3 – Order Confirmation | _Pending_ | Planned |
| P4 – Orders List | _Pending_ | Planned |
| P5 – Mobile and Accessibility | _Pending_ | Planned |
