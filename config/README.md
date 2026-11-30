# Config

Brand and market configuration files. Runtime loads `*.local.json` (gitignored).

- `brands.schema.ts` — TypeScript interface for brand config
- `brands.example.json` — example with 3 brands across 3 markets
- `brands.local.json` — actual brand config (gitignored, copy from example)
- `markets.schema.ts` — TypeScript interface for market config
- `markets.example.json` — seed with TH, MY, PH
- `markets.local.json` — actual market config (gitignored, copy from example)

Brand count and market count are always dynamic. Code iterates loaded config, never hardcodes.
