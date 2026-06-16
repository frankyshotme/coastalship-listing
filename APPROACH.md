# APPROACH.md

## State Management Choices

Filter state lives entirely in the URL via React Router's `useSearchParams`, encapsulated in a single `useFilters` custom hook. Components read `filters` and call `setFilter(key, value)` — they never touch `URLSearchParams` directly. This solves the persistence-on-refresh requirement without any external state library: the URL *is* the state. Active filters serialize as query params (`?route=Lagos+%E2%86%92+Rotterdam&maxPrice=4000`); defaults are omitted to keep URLs clean and shareable. The filtered list derives from `useMemo` in `App.tsx`, recomputing only when `filters` or the mock array changes.

## Trade-off vs. Zustand

The main alternative would be a Zustand store with a separate `syncToURL` effect. That approach scales better — you can add sort order, pagination, and server state without the URL becoming unwieldy — but it introduces a dependency and splits state across two sources of truth (store + URL), requiring deliberate sync logic. For a scoped listing + filter component with three filter keys, URL-first via `useSearchParams` is lighter, more testable, and zero-dependency. The hook boundary means swapping it for Zustand later is a one-file change.

## What I'd Improve with More Time

Add debouncing to the price range sliders to avoid excessive URL writes on drag, introduce sort-by (price asc/desc, transit time), and replace the simulated loading delay with a real `useQuery` integration (React Query or SWR) so the skeleton state reflects actual network latency.
