# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Project Overview

**AML DataPlatform** — A governed data pipeline platform specialized in Anti-Money Laundering (AML).
Enables data teams (engineers, analysts, scientists, architects, governors, curators) to create,
validate, monitor, and promote Spark-based pipelines through a controlled lifecycle:
`study → development → staging → production`.

## Architecture

```
data-plataform/
├── frontend/          # React 18 + TypeScript + Vite SPA
│   └── src/
│       ├── schemas/   # Zod schemas — SDD source of truth
│       ├── types/     # TS types inferred from schemas
│       ├── services/  # Auth (SSO) + API services
│       ├── hooks/     # React hooks (useAuth, useDashboard, ...)
│       ├── components/
│       │   ├── ui/       # Base UI: Badge, Button, Card
│       │   ├── layout/   # AppLayout, Sidebar
│       │   └── dashboard/ # GlobalEvents, PipelineEvents, PendingProcesses, MetricsPanel, FeatureTree
│       ├── pages/     # LandingPage, LoginPage, DashboardPage
│       └── router/    # AppRouter, ProtectedRoute
└── BACKLOG.md         # Session-by-session task log
```

## Methodology

**Schema-Driven Development (SDD):** Define Zod schemas first → infer TypeScript types → implement logic.
All data shapes are validated at schema level. Schemas live in `src/schemas/`.

## Development Setup

```bash
# Install dependencies
cd frontend && pnpm install

# Run dev server
pnpm dev

# Type-check
pnpm exec tsc --noEmit

# Build
pnpm build
```

## Key Conventions

- **Language:** All code, variables, functions, comments in English.
- **Schemas first:** Every new domain entity starts with a Zod schema in `src/schemas/`.
- **No premature abstractions:** Build for current requirements only.
- **Auth:** SSO via OIDC/PKCE. Currently mocked in `src/services/auth.service.ts`.
  Replace `initiateSSO()` stub with real provider URLs when integrating.
- **Mock data:** `src/services/mock/mock-data.ts`. Replace with real API calls via React Query.
- **Routing:** React Router v7. Protected routes require valid session in localStorage.
- **Styling:** Tailwind CSS v4. Dark theme (slate-950 bg). No custom CSS unless required.

## AWS Account Model

- **Consumer accounts:** Lab/experimental. Free user usage for study + dev environments.
- **Producer accounts:** Production purpose. Tool-controlled only — no direct user intervention.

## User Roles

`data_engineer` | `data_analyst` | `data_scientist` | `data_architect` |
`data_governor` | `data_curator` | `platform_admin`

## Pipeline Lifecycle

`study → development → staging (homologação) → production`

Each promotion requires approval workflow (pending processes).

## Common Commands

```bash
# Run dev server
cd frontend && pnpm dev

# Type check
cd frontend && pnpm exec tsc --noEmit

# Build for production
cd frontend && pnpm build
```
