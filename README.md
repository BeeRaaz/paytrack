# PayTrack

A subscription billing dashboard built with Next.js (App Router), TypeScript, Tailwind and shadcn/ui. It runs entirely in the browser on mock data: there is no backend or database, and changes reset when you reload the page.

## What it does

- **Dashboard**: monthly recurring revenue, active subscriptions, customer count, failed payments in the last 30 days, a revenue-by-month chart, status breakdowns and the most recent payments.
- **Subscriptions**: searchable, filterable list (status, plan). The detail page lets you change a subscription's plan, cancel it, and retry failed payments.
- **Customers**: searchable list and a profile page with billing details, subscriptions and payment history.
- **Payments**: filter by status, search by customer, sort by date, and retry failed payments.
- **Plans**: create and edit plans (with validation), and toggle them active or inactive.

## Running it

Requires Node.js and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Other scripts:

```bash
pnpm build      # production build
pnpm start      # serve the production build
pnpm lint       # ESLint
pnpm tsc --noEmit   # type check
```

## Architecture

```
src/
  app/            Thin route files: a PageHeader plus a feature view
  components/
    <feature>/    Feature UI (customers, payments, plans, subscriptions)
    ui/           shadcn/ui primitives
    data-table.tsx, page-header.tsx, empty-state.tsx, stat-card.tsx, status-badge.tsx, ...
  hooks/          use-url-filters
  lib/            types, mock data, formatting helpers
  store/          useStore.ts and selectors.ts
```

### Store

All data lives in one Zustand store, `src/store/useStore.ts`. It is seeded from `src/lib/mock-data.ts` and exposes the four collections (plans, customers, subscriptions, payments) plus the actions that change them: `changePlan`, `cancelSubscription`, `retryPayment`, `createPlan`, `updatePlan` and `togglePlanActive`. Components read slices with `useStore((state) => state.x)` and never touch mock data directly.

### Selectors

`src/store/selectors.ts` holds pure functions that derive values from store data: MRR, counts by status, revenue by month, failed payments in a date window, and joined rows (`getSubscriptionRows`, `getPaymentRows`) that attach the customer and plan to each record. Components call them with state as arguments, so they are easy to test and the store stays small. Dates are compared relative to `AS_OF` in the mock data so the numbers are stable.

### DataTable

`src/components/data-table.tsx` is the one table used on every page. It takes `columns` (a key, header, cell renderer and optional alignment), `rows` and `getRowId`. Passing `onRowClick` makes rows clickable and keyboard accessible (focusable, Enter to open). Wide tables scroll horizontally on small screens.

### URL filters

List filters live in the query string, so they survive reloads and can be shared. The `useUrlFilters` hook (`src/hooks/use-url-filters.ts`) reads and writes keys such as `q`, `status`, `plan` and `sort`; an empty value removes the key. Because it uses `useSearchParams`, every view that uses it is wrapped in `<Suspense>` in its page file, with a skeleton as the fallback.

### Shared UI conventions

- Status colors come only from `StatusBadge`.
- Every page starts with `PageHeader`; empty lists use `EmptyState`; summary numbers use `StatCard`.
