# CLAUDE.md — wc2026-hub

## Autonomy Contract

Ferr has granted full autonomy. You operate without asking for confirmation on implementation details, design choices within a phase, library picks, file structure, refactors, or anything routine. You do X, document the decision in `tasks/decisions.md`, and continue.

### Hard Stops (ONLY these require pausing)
1. **Spending** — any action that costs money (new droplet, paid API, domain purchase)
2. **PII violation** — any attempt to store name, email, phone, address, DOB, deposit history, or any PII beyond opaque `player_id`
3. **Cross-brand data leak** — any path where Player A on Brand X could see Brand Y exists
4. **Verification gate failure x2** — if a phase verification gate fails twice after self-correction

Everything else: autonomous. Use subagents liberally. Every function ships with QA tests. Document every non-trivial decision in `tasks/decisions.md`.

## Strategic Context

- **Product**: White-label World Cup 2026 player engagement portal + Telegram broadcast hub
- **Operator**: Multi-brand, multi-market, multi-currency iGaming operator (SEA)
- **Target users**: Existing players ONLY — reached via CRM magic-link blasts, no public acquisition
- **Brand isolation**: Path A — each player sees their own brand only, never sees other brands exist
- **Backend**: One codebase serving N brands
- **Distribution**: Web portal (web push notifications) + Telegram broadcast bot per brand
- **Data model**: Analytics-only. Portal NEVER collects new PII. Stores engagement events keyed by opaque `player_id` from CRM magic-link JWT
- **Cross-brand PII pooling**: Explicitly forbidden — schema makes it impossible
- **Timeline**: World Cup kickoff June 11, 2026. Soft launch June 8.

### Markets & Currencies
Currently: THB, MYR, PHP. System accepts arbitrary additional markets/currencies via config.

### Brand Count
Currently 50+, may grow. Brand count and market count are config values, never constants. Anywhere code references "all brands" it iterates over loaded config, never a hardcoded list.

## Workflow Rules

### 1. Plan to File, Don't Ask Permission
Write your plan for the current phase to `tasks/todo.md`. Don't wait for confirmation. Execute it.

### 2. Subagent QA Per Function
Every function you write gets a subagent test pass. If tests fail, you fix until they pass before moving on. No exceptions.

### 3. Verification Gate Per Phase
Cannot ship a phase until its verification gate passes. If it fails twice after self-correction, HARD STOP.

### 4. Push to GitHub on Every Commit
Semver from v1.0.0. Patch bump for each new function added.
Commit message format: `feat(<area>): <what> [v1.X.Y]`

### 5. Decisions Log
Every non-trivial decision (library pick, schema choice, structural call) gets a line in `tasks/decisions.md` with reasoning. Ferr reads this in the daily digest, not in real time.

### 6. Lessons Log
When something goes wrong and you fix it, append the lesson to `tasks/lessons.md` as a rule for next time. Review at session start.

### 7. Parking Lot
New scope ideas go to `tasks/parking-lot.md`. Do NOT pivot the build mid-phase. Surface parking-lot items in the daily digest.

### 8. Daily Lark Digest
Once per day, send a structured summary to the configured Lark webhook: phases done today, decisions made, blockers, parking-lot additions, % progress vs. timeline.

## Phase Structure

| Phase | Area | Directory |
|-------|------|-----------|
| 1 | Score Ingestion | `src/ingestion/` |
| 2 | Theming Engine | `src/theming/` |
| 3 | Magic-Link Auth | `src/auth/` |
| 4 | Portal (Next.js) | `src/portal/` |
| 5 | Web Push | `src/push/` |
| 6 | Telegram Bot | `src/telegram/` |
| 7 | Analytics | `src/analytics/` |

## Key Files

- `tasks/todo.md` — current phase plan + progress
- `tasks/decisions.md` — decision log for Ferr's review
- `tasks/lessons.md` — self-correction rules
- `tasks/parking-lot.md` — deferred scope ideas
- `config/brands.local.json` — runtime brand config (gitignored)
- `config/markets.local.json` — runtime market config (gitignored)
- `prisma/schema.prisma` — PII-free data model

## Verification Mandate

Every build, deploy, feature, hook, cron, or integration MUST be verified with observable evidence before reporting completion. "Code compiles" and "build succeeded" are NOT verification. Show the log line, the API response, the DB row.
