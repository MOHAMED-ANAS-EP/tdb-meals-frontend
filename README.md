# tdb-meals-frontend

Pure vegetarian meal coupon pre-order web application for the **Travancore Devaswom Board (TDB), Kerala** (Grade II React / TypeScript Assessment – Set 3).

## Stack

- **React 18 + TypeScript (`strict: true`)** built with **Vite 6**
- **Tailwind CSS v4** — responsive across `360px` phones, tablets, laptops, and wide desktops
- **Redux Toolkit (`cartSlice`)** — typed cart state with validated `localStorage` persistence & centre scoping
- **React Hook Form + Yup** — declarative schema-based inline validation with focus-on-first-error
- **React Router v6** — `/` (Order Meals) and `/orders` (Staff Orders) with URL-synced filters & server-style pagination
- **ESLint 9** (flat config) — strict TypeScript and React Hooks rules
- **5-language i18n (English, മലയാളം, தமிழ், ಕನ್ನಡ, हिन्दी)** — zero-bloat typed dictionary & `LanguageProvider` (`localStorage` persisted, updates `<html lang="en|ml|ta|kn|hi">`)
- **ErrorBoundary + typed `ApiError` + `try/catch`** — resilient error recovery everywhere
- **Vitest + React Testing Library + user-event** — label/role-based automated tests

## Getting Started

```bash
npm install
npm run dev
```

Open **`http://localhost:5003`** (configured via `strictPort: true` in `vite.config.ts`).

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite dev server on port `5003` |
| `npm run typecheck` | Run TypeScript strict type-checking (`tsc -b --noEmit`) |
| `npm run lint` | Run ESLint across the repository |
| `npm test` | Run all Vitest + React Testing Library tests once |
| `npm run build` | Type-check and build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally on port `5003` |

## Project Structure

```text
src/
├── api/            # In-memory mock API, latency/failure config, and TDB seed data
├── components/
│   ├── cart/       # CartPanel, OrderForm, OrderConfirmation, MobileCartBar
│   ├── layout/     # AppLayout (skip link, TDB header, nav, Mock API footer toggle)
│   ├── meals/      # CentreSelector, MealSearch, MealCard, MealsList
│   ├── orders/     # OrdersFilters, OrdersTable (cards + table), Pagination
│   └── ui/         # ErrorBoundary, NetworkBanner, ConfirmDialog, VegBadge, StatusBadge
├── pages/          # OrderPage ('/') and OrdersPage ('/orders')
├── store/          # Redux store, typed hooks, and localStorage-persisted cartSlice
├── types/          # Domain types and typed ApiError helper
├── utils/          # INR currency formatting, IST-safe date helpers, phone normalization, Yup schema
└── __tests__/      # API, P1, P2, P3, P4, and P5 keyboard/accessibility test suites
```

## Mock API

All backend calls live in `src/api/` and store data **in memory**:

- Random network latency: **200–1000 ms**
- Configurable failure rate: **default 10%** (adjust via `VITE_MOCK_FAILURE_RATE` env var or `setMockFailureRate()` in `src/api/config.ts`)
- Seeded data: **3 pilgrim centres** (*Sabarimala Sannidhanam*, *Pamba*, *Nilakkal*), **8–10 vegetarian meals per centre** (including inactive seasonal items), **2–3 dining halls per centre**, and **52 existing orders**
- Server-style pagination (`page`, `pageSize`) on `getOrders(query)`
- Idempotency key support on `createOrder(request)` scoped to payload fingerprint

## Key Assumptions

- Inactive meal types are excluded from the orderable menu so pilgrims only see active meals.
- An order belongs to one pilgrim centre; switching centres with items in the cart opens a confirmation dialog before clearing the cart.
- Phone validation normalizes spaces, hyphens, and optional `+91` / leading `0` prefixes to a 10-digit Indian mobile number (`^[6-9]\d{9}$`).
- Date validation compares against the user's **local** `YYYY-MM-DD` date (`getTodayLocalISO()`) instead of UTC `toISOString()` to avoid midnight–5:30 AM IST drift.
- Order cancellation uses a pessimistic update so staff never see a false `Cancelled` status when an API call fails.
- Out-of-range `?page=` query params on `/orders` are clamped and synced back into the URL.

## Keyboard Walkthrough (No Mouse)

1. Press `Tab` on load to reveal and activate **Skip to main content** (`#main-content`).
2. `Tab` to **Pilgrim Centre**, pick a centre using arrow keys.
3. `Tab` to **Search Meals**, type `lun` → live status announces `Showing 1 meal matching "lun"`.
4. `Tab` to **Add Veg Lunch Thali to cart** and press `Enter`.
5. `Tab` through the cart steppers (`-` / `+` / `Remove`) and into **Pilgrim Name**, **Phone Number**, **Dining Hall** (arrow keys), and **Meal Date**.
6. `Tab` to **Place order** and press `Enter`:
   - If invalid, focus jumps to the first invalid field and errors are announced via `role="alert"` + `aria-describedby`.
   - On success, focus moves to **Meal Coupon Confirmed** so the receipt is announced immediately.

## Pull Requests

| Problem | Branch | Pull Request |
| --- | --- | --- |
| P1 – Meals List | `feature/p1-meals-list` | [PR #1](https://github.com/MOHAMED-ANAS-EP/tdb-meals-frontend/pull/1) |
| P2 – Cart and Order Form | `feature/p2-cart-and-order-form` | [PR #2](https://github.com/MOHAMED-ANAS-EP/tdb-meals-frontend/pull/2) |
| P3 – Order Confirmation | `feature/p3-order-confirmation` | [PR #3](https://github.com/MOHAMED-ANAS-EP/tdb-meals-frontend/pull/3) |
| P4 – Orders List | `feature/p4-orders-list` | [PR #4](https://github.com/MOHAMED-ANAS-EP/tdb-meals-frontend/pull/4) |
| P5 – Mobile and Accessibility | `feature/p5-mobile-and-accessibility` | [PR #5](https://github.com/MOHAMED-ANAS-EP/tdb-meals-frontend/pull/5) |
