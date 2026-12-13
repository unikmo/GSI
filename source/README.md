# Source

This is the only research location. Drive is a copy, not a second master. `database/` and `research/` have been removed.

The transaction master is `master/GSI_Research_Master.csv`. It is the v9.8 file: 651 records. Every v9.5 and v9.6 master id is already in it, so those files were not kept.

| Folder | What it is |
|---|---|
| `master/` | The transaction master |
| `people/` | 2,136 people, 2,554 role rows, 2,407 linkage rows |
| `intelligence/` | Decision maps, advisers, lawyers and relationship edges |
| `pe/` | Gulf private managers and funds |
| `commercial/` | Mandate register and client-case notes |
| `registers/` | Older ledgers, the coverage register and the v9.7 crosswalk |
| `proposals/` | Proposed rows from 1950 onward. Not in the master. Not decision-grade |
| `fund-profiles/` | Draft profiles |

The verification queue was closed on 13 December 2026. See `monitor/CLOSE_2026-12-13.md`. Closed does not mean confirmed. `monitor/check_sources.py` checks the stored source pages once a day.

