# Content Management Dashboard

## Overview

A team-focused content management dashboard built with Next.js 16, Tailwind CSS v4, and React. Consolidates four core areas: content planning, kanban task management, timeline visualization, and analytics.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack, TypeScript)
- **Styling**: Tailwind CSS v4 with `@theme` design tokens + inline styles
- **State**: React Context API + localStorage persistence
- **Auth**: Simple email/password (demo: `demo@example.com` / `password123`)

## Folder Structure

```
content-dashboard/
├── app/
│   ├── (dashboard)/              # Protected route group
│   │   ├── layout.tsx            # Sidebar shell + auth guard
│   │   ├── content-planner/page.tsx
│   │   ├── kanban-board/page.tsx
│   │   ├── timeline/page.tsx
│   │   └── analytics-dashboard/page.tsx
│   ├── login/page.tsx            # Login form
│   ├── page.tsx                  # Auth-aware redirect
│   ├── layout.tsx                # Root layout + AuthProvider
│   └── globals.css               # @theme tokens + utility classes
├── components/
│   └── shared/
│       ├── sidebar.tsx           # Main navigation
│       └── page-header.tsx       # Module header
├── context/
│   └── auth-context.tsx          # Auth state + localStorage sync
├── lib/
│   ├── mock-data.ts              # Initial seed data
│   └── utils.ts                  # Formatters, color helpers
├── types/
│   └── index.ts                  # Shared TypeScript types
└── CLAUDE.md
```

## Modules

| Module | Route | Purpose |
|--------|-------|---------|
| Content Planner | `/content-planner` | Filter & manage planned content (15 mock items) |
| Kanban Board | `/kanban-board` | Tasks across Backlog → In Progress → In Review → Published (17 mock tasks) |
| Timeline | `/timeline` | Vertical timeline grouped by month |
| Analytics | `/analytics-dashboard` | KPIs, bar chart, performance table (30 days mock) |

## Design System

Defined in `app/globals.css` via Tailwind v4 `@theme`:

- **Surfaces**: `#060e20` (base) → `#1f2b49` (bright)
- **Accents**: `#a3a6ff` (primary), `#a28efc` (secondary), `#ffa5d9` (tertiary)
- **Semantic**: success/warning/error/info
- **Text**: 3-tier hierarchy

### Reusable classes

- `.btn-primary` — Gradient button
- `.btn-secondary` / `.btn-ghost` / `.btn-outline`
- `.card-base` — Bordered container
- `.input-base` — Form input

Most components use **inline styles** with CSS custom properties (e.g. `var(--color-primary)`) for instant theme propagation without a Tailwind class explosion.

## State & Persistence

| localStorage Key | Stores |
|--|--|
| `cms_user` | Authenticated user object |
| `cms_content` | Content items array |
| `cms_kanban` | Tasks array |
| `cms_metrics` | 30 days of metrics |

Mock data is seeded on first dashboard mount via `initializeMockData()` in `lib/mock-data.ts`.

## Authentication Flow

1. Visit `/` → auth check redirects to `/login` or `/content-planner`
2. Login validates email format + min 8 char password (no real verification)
3. User saved to `cms_user`; `(dashboard)/layout.tsx` enforces the guard
4. Logout clears `cms_user` and routes back to `/login`

## Component Conventions

- **`"use client"`** at the top of any page using hooks/state (most pages)
- **Page files** export default component named `<Module>Page`
- **Shared components** in `components/shared/`, named in PascalCase
- **Imports** use the `@/*` alias mapped to project root in `tsconfig.json`

## Running Locally

```bash
cd content-dashboard
npm install        # First time only
npm run dev        # Starts Turbopack dev server on :3000
```

Open http://localhost:3000 → log in with the demo credentials.

```bash
npm run build      # Production build
npm start          # Production server
npm run lint       # ESLint
```

## Key Decisions

| Decision | Why |
|---|---|
| **React Context** over Redux/Zustand | Simpler for MVP; localStorage sync is straightforward |
| **localStorage** over backend | No infra needed; can swap context implementations for API later |
| **Inline styles + CSS vars** over heavy Tailwind utilities | Tailwind v4 `@theme` tokens make this faster and avoids class brittleness in this layout-heavy UI |
| **Native HTML drag-drop deferred** | Kanban shows columns/cards now; full DnD can be added with `dnd-kit` later |
| **Route group `(dashboard)`** | Cleanly separates protected pages with a shared layout without affecting URLs |

## Future Enhancements

- Replace localStorage with a real API (Supabase, Postgres, etc.)
- Implement drag-and-drop on the Kanban board (`dnd-kit`)
- Add per-user roles (admin / editor / viewer)
- Real authentication (NextAuth, Clerk, or Supabase Auth)
- Content creation/edit modals
- Real-time collaboration (presence, comments)
- Notifications (toasts, email digests)
- Richer charts (line, area, multi-series) — consider Recharts
