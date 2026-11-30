# wc2026-hub

White-label World Cup 2026 player engagement portal + Telegram broadcast hub for multi-brand, multi-market, multi-currency iGaming operators.

## Architecture

- **One codebase, N brands** — brand config drives theming, routing, and Telegram bots
- **Analytics-only data model** — no PII stored, engagement events keyed by opaque `player_id`
- **Path A brand isolation** — each player sees their own brand only
- **Distribution** — web portal (web push) + Telegram broadcast bot per brand

## Quick Start

```bash
cp .env.example .env
cp config/brands.example.json config/brands.local.json
cp config/markets.example.json config/markets.local.json
# Edit .env and config files with your values
npm install
npx prisma generate
npm run build
```

## Project Structure

| Directory | Purpose |
|-----------|---------|
| `src/ingestion/` | Score ingestion from sports APIs |
| `src/theming/` | Brand theming engine |
| `src/auth/` | Magic-link JWT auth |
| `src/portal/` | Next.js portal |
| `src/push/` | Web push notifications |
| `src/telegram/` | Telegram broadcast bots |
| `src/analytics/` | Analytics event tracking |
| `src/shared/` | Shared utilities |
| `config/` | Brand and market configuration |
| `prisma/` | Database schema |
| `tasks/` | Planning and tracking artifacts |

## Daily Digest

```bash
npm run digest
```

Sends a structured summary to Lark. Runs daily via cron once Phase 1 ships.

## Timeline

- **World Cup kickoff**: June 11, 2026
- **Soft launch**: June 8, 2026
