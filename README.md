# GSI: Gulf Sovereign Intelligence (structure test)

The research now lives in one place: `source/`. See `source/README.md`.

`database/`, `proposals/` and `research/` have been merged into `source/`. The v9.8 master already contained every v9.5 and v9.6 record, so those older masters were not kept as separate files. Files in `source/proposals/` are still proposed and are not part of the master.

- `baseline/gsi-public-2026-12-11/`: the extract the brief reads. Not a second master.
- `fund-profiles/` moved to `source/fund-profiles/`.
- `CLAUDE.md`: project rules and strategy.

## Test application

A minimal Next.js app that checks the connection to Supabase. Structure test only.

- `app/page.js`: status page, shows up to five test rows.
- `app/api/health/route.js`: returns app and database status.
- `supabase/schema.sql`: one test table, `gsi_master_test`.
- `.env.example`: the two variables to set (Supabase URL and anon key).

Run locally: `npm install`, copy `.env.example` to `.env.local`, then `npm run dev`. It deploys to Vercel as a standard Next.js project. Without the variables it reports "not configured".
