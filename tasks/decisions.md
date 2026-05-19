# Decisions Log

Every non-trivial decision logged here for Ferr's daily review.

## Format
## [YYYY-MM-DD HH:MM] <decision title>
- **Context:** what was being decided
- **Options considered:** A, B, C
- **Chosen:** X
- **Reason:** why

---

## [2026-05-19 00:00] Code style: Prettier + ESLint defaults
- **Context:** Code formatting and linting rules for the project
- **Options considered:** (A) Tabs + double quotes, (B) 2-space + single quotes + semis, (C) Team vote
- **Chosen:** B — 2-space indent, single quotes, semicolons ON, trailing commas
- **Reason:** Ferr's bootstrap prompt specified these defaults. Consistent with most TS/React ecosystem conventions.

## [2026-05-19 00:01] Module system: ESM (type: module) + NodeNext
- **Context:** Whether to use CommonJS or ESM
- **Options considered:** (A) CommonJS, (B) ESM with NodeNext resolution
- **Chosen:** B
- **Reason:** ES2022 target, modern Node.js 20+. Next.js and all target deps support ESM natively.

## [2026-05-19 00:02] Database: PostgreSQL via Prisma
- **Context:** Database choice for engagement analytics
- **Options considered:** (A) SQLite, (B) PostgreSQL, (C) MongoDB
- **Chosen:** B — PostgreSQL via Prisma ORM
- **Reason:** Multi-brand indexed queries at scale, relational integrity for player→events, Ferr's existing infrastructure uses PG. Prisma provides type-safe queries and migration management.

## [2026-05-19 00:03] Primary market: PHP (Philippines)
- **Context:** Which market to launch first
- **Options considered:** TH, MY, PH simultaneously vs. PH first
- **Chosen:** PH first
- **Reason:** Ferr's direction. Other markets (TH, MY) follow after PH is stable.

## [2026-05-19 00:04] Hosting: New dedicated DigitalOcean droplet
- **Context:** Where to deploy wc2026-hub
- **Options considered:** (A) Existing VPS, (B) New dedicated droplet
- **Chosen:** B — New dedicated droplet, Ferr provisioning via DO console
- **Reason:** Clean separation from other services. Ferr authorizing spend directly.

## [2026-05-19 00:05] PII guard: pre-commit hook + schema grep
- **Context:** How to enforce PII-free data model
- **Options considered:** (A) Code review only, (B) Automated pre-commit grep, (C) Custom Prisma generator
- **Chosen:** B — Shell script grepping Prisma schema for PII column names, wired as pre-commit hook
- **Reason:** Simplest enforceable guard. Catches accidental additions at commit time. Low false-positive risk with the chosen keyword list.
