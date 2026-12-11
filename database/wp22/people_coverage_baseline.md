# WP-22B — People Intelligence coverage baseline

This file records exact-label readback of `database/wp09rc/people_role_evidence.csv`. The original 12-manager seed remains shown below; WP-22A now contains 122 candidate organisations, and the two new manager teams shown after the table have been appended to the shared PI master. This is a gap register, not a new people database.

| Manager | Role evidence rows | Unique names | Initial interpretation |
|---|---:|---:|---|
| Investcorp | 67 | 67 | Existing records; temporal QA required |
| Gulf Capital | 35 | 26 | Existing records; duplicate/multiple-role review and temporal QA |
| Jadwa Investment | 39 | 20 | Existing records; duplicate/multiple-role review and temporal QA |
| Shorooq | 41 | 28 | Existing records; temporal QA required |
| Waha Capital | 14 | 14 | Existing records; temporal QA required |
| Arcapita | 28 | 25 | Existing records; temporal QA required |
| Global Ventures | 6 | 6 | Existing records; temporal QA required |
| Fajr Capital | 4 | 4 | Existing records; temporal QA required |
| BECO Capital | 4 | 4 | Existing records; temporal QA required |
| NBK Capital Partners | 0 | 0 | No exact-label role rows found; investigate |
| Aliph Capital | 1 | 1 | Very thin coverage; investigate |
| Raed Ventures | 0 | 0 | No exact-label role rows found; investigate |

| Phaze Ventures | 7 | 7 | Newly appended from official team page; currentness date unconfirmed; not approach-eligible |
| Rasmal Ventures | 5 | 5 | Newly appended from official team page; currentness date unconfirmed; not approach-eligible |

**Current canonical totals after append:** 2,167 people-master records and 2,607 role-evidence rows. WP-22C added 31 new identities and 53 role-evidence rows across Phaze Ventures (7), Rasmal Ventures (5), Jadwa Investment (13), Arcapita (18) and Shorooq (10). New identities use PI-002137 through PI-002167. New official-roster role rows are `CURRENT_ROSTER_DATE_UNCONFIRMED` (Rasmal advisor: `CURRENT_ADVISORY_ROSTER_DATE_UNCONFIRMED`); no new row is current-confirmed or approach-eligible, and contact permission is not established.

| Phaze Ventures | 7 | 7 | Newly appended from official team page; currentness date unconfirmed; not approach-eligible |
| Rasmal Ventures | 5 | 5 | Newly appended from official team page; currentness date unconfirmed; not approach-eligible |

**Current canonical totals after append:** 2,148 people-master records and 2,566 role-evidence rows. The 12 new rows use PI-002137 through PI-002148. They carry `CURRENT_ROSTER_DATE_UNCONFIRMED` (Rasmal advisor: `CURRENT_ADVISORY_ROSTER_DATE_UNCONFIRMED`), identity review status, no LinkedIn verification and no contact permission.

## Rules for completion

- Do not interpret zero exact-label rows as proof that no relevant people exist.
- Search institution aliases and legal entities through the persistent institution label crosswalk before concluding a gap.
- Do not create new PI IDs until checking existing names, aliases and source evidence; preserve existing IDs.
- Record people at manager/fund level and portfolio-company level, with explicit relationship type.
- Current appointment requires a current official source or recent independently corroborated professional evidence. A roster without a date remains roster-listed, currentness unconfirmed.
- Historical or stale roles are useful for institutional history but cannot become approach recommendations.
- Contact permission remains `NOT_ESTABLISHED` unless separately evidenced.
- Do not infer nationality, residence or decision authority.

## Baseline sources
- `database/wp09rc/people_master.csv`
- `database/wp09rc/people_role_evidence.csv`
- `database/wp09rc/canonical_label_crosswalk.json`
- `database/wp19a/regional_transactions_run1.json`
- `database/wp19a/regional_transactions_run2.json`
- `database/wp19a/regional_transactions_run3.json`
