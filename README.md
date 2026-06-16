# CoastalShip Logistics — Product Listing & Filter Component

A production-ready React + TypeScript implementation of the CoastalShip Marketplace shipping service listing and filter component, built for the Veridex front-end development task.

---

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm

### Install & Run

```bash
git clone <your-repo-url>
cd coastalship-listing
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Tech Stack

- **React 18** + **TypeScript** (Vite scaffold)
- **React Router v6** — for `useSearchParams` (URL-persisted filter state)
- **CSS Modules** — scoped styles per component, no external CSS framework

---

## Component Structure

```
src/
├── types/
│   └── index.ts              # ShippingService + FilterState interfaces
├── data/
│   └── mockServices.ts       # 12 mock services + derived constants (routes, price bounds)
├── hooks/
│   └── useFilters.ts         # Custom hook — filter state <-> URL query params
├── components/
│   ├── ShippingCard.tsx      # Individual service card (container, route, price, transit)
│   ├── ShippingCard.module.css
│   ├── FilterPanel.tsx       # Desktop sidebar + mobile collapsible drawer
│   ├── FilterPanel.module.css
│   ├── ListingGrid.tsx       # Responsive grid, loading skeletons, empty state
│   └── ListingGrid.module.css
├── App.tsx                   # Root: wires filters -> filtered list -> layout
└── App.module.css
```

### Key design decisions

**`useFilters` hook** — All filter state lives in the URL via `useSearchParams`. Reading and writing filters goes through a single hook that exposes typed `setFilter(key, value)` and `resetFilters()`. Components never touch `URLSearchParams` directly.

**`FilterPanel`** — Renders as a sticky sidebar on desktop (768px+) and a collapsible drawer on mobile. The drawer toggle shows a teal dot badge when filters are active, so mobile users always know the list is filtered even when the drawer is closed.

**`ShippingCard`** — The route visualizer (origin dot -> dashes -> ship SVG -> destination dot) is the signature UI element. Stats (price, transit time, departure frequency) are in a 3-column mono-font grid for fast scanning. Low slot count (5 or fewer) triggers an amber warning.

**`ListingGrid`** — Handles three states independently: loading skeletons (6 animated placeholders), empty state with context-aware copy, and the filled grid.

**Responsiveness** — CSS Grid with media queries at 768px (tablet) and 1024px (desktop). 3 columns -> 2 -> 1. No JS resize logic.

---

## Filter Logic

Filters are applied client-side inside a `useMemo` in `App.tsx`:

1. **Route** — exact string match against `service.route`
2. **Container type** — exact string match against `service.containerType`
3. **Price range** — inclusive `minPrice <= service.priceUSD <= maxPrice`

All three filters compose with AND logic. Defaults are omitted from the URL — a clean URL means no filters applied.

---

## Notes

- No backend or API calls — all data is from `src/data/mockServices.ts`
- Loading state is simulated with a 900ms timeout to demonstrate the skeleton UI
- Scope is strictly the listing + filter component as specified
