# Project Backlog

---

## Session 2026-05-13 — Project Bootstrap

**Completed:**
- [x] Initialized persistent memory system (MEMORY.md + user_preferences.md + project_domain.md)
- [x] Established project rules: English-only code, SDD methodology, backlog tracking, best practices
- [x] Defined domain: AML data pipeline platform
- [x] Decided stack: pnpm + React 18 + TypeScript + Vite + Tailwind CSS v4
- [x] Set up CLAUDE.md with full architecture, tooling, and conventions

---

## Session 2026-05-14 — Phase 1: Portal Pages

**Completed:**
- [x] Scaffolded `frontend/` with Vite + React 18 + TypeScript + pnpm
- [x] Installed: react-router-dom v7, zod v4, @tanstack/react-query, lucide-react, clsx, tailwind-merge, date-fns
- [x] SDD schemas defined:
  - `schemas/user.schema.ts` — User, UserRole, ROLE_LABELS
  - `schemas/auth.schema.ts` — AuthSession, AuthToken, SSOProvider
  - `schemas/event.schema.ts` — GlobalEvent, PipelineEvent, EventSeverity
  - `schemas/pending-process.schema.ts` — PendingProcess, ProcessType, ProcessPriority
  - `schemas/metrics.schema.ts` — PipelineMetrics, PlatformMetricsSummary, PipelineStatus
- [x] Auth service (`services/auth.service.ts`) with localStorage session + SSO stub (OIDC/PKCE)
- [x] Mock data (`services/mock/mock-data.ts`) — realistic AML domain data
- [x] `hooks/useAuth.ts` — session load + isAuthenticated
- [x] Router: AppRouter (BrowserRouter) + ProtectedRoute guard
- [x] **Landing Page** (`/`) — portal-style, hero + 4 features, redirects authenticated users to dashboard
- [x] **Login Page** (`/login`) — split-panel, 3 SSO providers (AWS IAM IC, Azure AD, Okta), SSO flow stub
- [x] **Dashboard / Frontpage** (`/dashboard`) — protected, 5 panels:
  1. Platform metrics summary (4 KPI cards)
  2. Pending processes (code review, access approval, environment promotion)
  3. Pipeline metrics table
  4. Monitored pipeline events
  5. Global platform events
  - Plus: Feature tree (sidebar + main panel)
- [x] AppLayout with responsive sidebar, nav, user avatar, sign-out
- [x] Production build: ✓ (362 kB JS, 23 kB CSS)

**Pending / Next Steps:**
- [ ] Initialize git repository
- [ ] Set up ESLint + Prettier
- [ ] Add unit tests (Vitest + Testing Library)
- [ ] Pipeline creation wizard (Step 1 → 2 → 3 → Summary → Confirm) — awaiting user spec
- [ ] Projects list page
- [ ] Data catalog browser
- [ ] Business rules inventory standalone page
- [ ] Real API integration (replace mock data)
- [ ] Real SSO integration (AWS Cognito / Azure AD OIDC PKCE flow)
- [ ] Multi-account AWS account management
- [ ] Environment promotion workflow

---

## Session 2026-05-14 — Phase 2: Projects (List + Create Wizard)

**Completed:**
- [x] New schemas: `dataset.schema.ts`, `business-rule.schema.ts`, `pipeline.schema.ts`
- [x] Mock catalog: 6 datasets, 12 AML business rules, 7 full pipelines
- [x] Projects List (`/projects`): table with search, status/env/account filters, components column
- [x] Wizard Step 1 — Datasets & Project Info: name, description, AWS account, environment, searchable dataset catalog with schema preview
- [x] Wizard Step 2 — Transformations: add/remove operations (filter, join, aggregate, enrich, deduplicate, map) with source dataset tagging
- [x] Wizard Step 3 — Business Rules: searchable inventory with category + severity filters, regulation metadata
- [x] Summary + Confirm steps with loading animation and success state
- [x] Router: `/projects` and `/projects/new` routes; sidebar Projects nav enabled
- [x] Production build: ✓ (428 kB JS)

**Pending / Next Steps:**
- [ ] Project detail page (`/projects/:id`)
- [ ] Pipeline edit (update existing project)
- [ ] Detailed transformation config (expressions, join keys, aggregation functions)
- [ ] Environment promotion workflow UI
- [ ] Data catalog standalone page
- [ ] Real API + SSO integration
- [ ] Git repo, ESLint, tests

---
