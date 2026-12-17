# PayTrack

See @AGENTS.md for Next.js version notes.

## Stack
- Next.js App Router, TypeScript, Tailwind, shadcn/ui (`src/components/ui`).
- State: Zustand store in `src/store`. All data comes from `src/store/useStore.ts`.
- No backend or database.

## Structure
- Pages in `src/app` stay thin.
- Feature UI lives in `src/components/<feature>/`.
- Components that use hooks are `"use client"`.

## Shared components
- Reuse `PageHeader`, `EmptyState`, `StatCard` and `StatusBadge`.
- Status colors come only from `StatusBadge`.

## Filters
- Filters live in the URL query string.
- Any component using `useSearchParams` must be wrapped in `<Suspense>`.

## After every task
1. Run `pnpm tsc --noEmit` and `pnpm lint`.
2. Fix what they report.
3. List the files you changed and why.

## Code style
- Keep code simple, with short comments where a decision isn't obvious.
- Do not add libraries without asking.
