# WP-22 — Regional PE/VC universe and integrated People Intelligence

**Status:** IMPLEMENTATION_OPEN — seed reconciliation completed; universe coverage and role verification not certified  
**Canonical branch:** `research/v9-8-historical-and-consortium-2026-11-15`  
**Relationship to WP-21:** WP-22 is a parallel coverage and intelligence layer. It must not weaken, replace, or delay WP-21 commercial acceptance.

## Objective

For every prospective client thesis, GSI must compare sovereign/government-backed capital and independent or sovereign-backed regional PE/VC/private-capital managers on the same requirements, then explain which category and specific institution/vehicle is the stronger evidenced fit.

The system must be able to say that a sovereign investor is probably not the best option and explain why a named PE/VC manager is more plausible. It must also identify portfolio-company commercial opportunities and relevant people, with evidence and uncertainty made explicit.

## Architecture

1. **Layer 1 — Sovereign and government-backed institutions:** retain the existing sovereign institution, subsidiary, vehicle, transaction, appetite, access and people intelligence.
2. **Layer 2 — Private capital managers:** regional and international PE, VC, growth equity, infrastructure, private credit and special-situations managers with a demonstrable Gulf investment mandate or activity. Keep independent managers distinct from sovereign-owned/backed platforms; record ownership and sponsorship rather than collapsing them.
3. **Layer 3 — People and commercial ecosystem:** one shared People Intelligence master covering both layers, fund/vehicle teams, operating partners, advisers where relevant, and executives at current portfolio companies.

No separate people master is to be created. Preserve existing PI identifiers, institution label IDs, transaction IDs and unresolved/ambiguous exceptions. Append only; never renumber or merge on name similarity.

## Current verified starting point

The current branch contains three staged WP-19A regional evidence files with **83 rows** and **8 distinct managers** represented in those transaction/portfolio evidence batches: Investcorp, Gulf Capital, Jadwa Investment, Shorooq, Arcapita, Fajr Capital, Aliph Capital and Raed Ventures.

The original 12-manager discovery seed was: Investcorp, Gulf Capital, Jadwa Investment, Shorooq, Waha Capital, Arcapita, Global Ventures, Fajr Capital, BECO Capital, NBK Capital Partners, Aliph Capital and Raed Ventures.

The 12 were a seed list, **not a complete GCC universe**. WP-22A has now added a deduplicated discovery register of **122 candidate organisations** from 134 source mentions. This is deliberately broader than confirmed PE/VC GPs: it also contains sovereign/public LP programmes, government-backed platforms, corporate venture arms and regulated investment companies whose PE/VC strategy remains unverified. It is a discovery universe, not a claim that 122 active private-equity managers have been verified. Exact-name duplicates are merged; brand/legal-entity aliases remain open. Five priority official-source manager strategy profiles and seven fund/sovereign-LP relationship records have also been staged. The fund map explicitly separates announced fund size, commitments, deployment and sovereign LP attribution. The 83 staged WP-19A rows are not all completed transactions: they include announced, acquired/reported, portfolio-listed and historical evidence, and are not decision-grade by default.

Existing People Intelligence readback before WP-22C additions was 2,136 people and 2,554 role rows. **Current readback after WP-22C: 2,167 people and 2,607 role rows.** WP-22C has appended 31 new person identities and 53 role-evidence rows across Phaze Ventures, Rasmal Ventures, Jadwa Investment, Arcapita and Shorooq. Existing PI identifiers were reused for updated role evidence; new identities use PI-002137 through PI-002167. Newly added roster rows remain `CURRENT_ROSTER_DATE_UNCONFIRMED` (except Rasmal advisor, marked advisory roster date unconfirmed); they are not current-confirmed or approach-eligible, and contact permission remains `NOT_ESTABLISHED`.
- Manager-specific role rows/unique names (label-exact matching): Investcorp 67/67; Gulf Capital 35/26; Jadwa Investment 39/20; Shorooq 41/28; Waha Capital 14/14; Arcapita 28/25; Global Ventures 6/6; Fajr Capital 4/4; BECO Capital 4/4; Aliph Capital 1/1; NBK Capital Partners 0/0; Raed Ventures 0/0.
- These are recorded role-evidence rows, **not verified current decision-makers**. Many carry historical, announced or roster-not-current-confirmed temporal states.
- People master identity status is predominantly review/seed status; contact permission is not established by mere inclusion.

## Work packages

### WP-22A — Regional manager universe
- Establish a manager universe across Saudi Arabia, UAE, Qatar, Kuwait, Bahrain and Oman.
- Include independent and sovereign-backed PE/VC platforms, buyout/control PE, growth equity, VC, infrastructure, private credit and special situations.
- Add international managers only where a documented Gulf mandate, office, fund, investment or portfolio exposure exists.
- Record legal manager, brand, parent/owner, domicile, operating geography, strategy, stage, sector, cheque range (only when disclosed), fund/vehicle names, fundraising/deployment status, source/date and verification state.
- Discover from regulator registers, official manager pages, fund announcements, portfolio pages, LP/GP filings and reputable industry sources. Directory entries are discovery leads, not proof.
- Reconcile duplicates, legacy names, acquired managers, inactive funds and managers with no current Gulf mandate.

### WP-22B — Fund and vehicle mapping
- Map manager → legal entity → fund/vehicle → investment → portfolio company.
- Distinguish manager AUM, fund size, target fund size, committed capital, called/deployed capital and transaction enterprise value.
- Record LPs/co-investors and sovereign backing only when explicitly evidenced.
- Never attribute fund size or deal headline value to an individual LP/investor without evidence.

### WP-22C — People Intelligence second layer
- Extend existing `database/wp09rc/people_master.csv` and `database/wp09rc/people_role_evidence.csv`; do not create a parallel master.
- Preserve PI IDs and append new person/role evidence with stable IDs.
- Cover managing partners, CIOs, partners, investment directors, principals, sector leads, deal-team members and operating partners at managers/funds.
- Cover CEOs, CFOs, commercial/business-development directors, corporate-development leads and procurement/supply-chain leaders at current portfolio companies where relevant to commercial opportunities.
- Record institution label, parent/vehicle/portfolio-company relationship, role, geography, source URL, publication/observation date, role start/end where evidenced, temporal status, identity confidence and contact permission.
- Distinguish current confirmed, current roster but date unconfirmed, announced appointment, historical, departed, conflicting and unverified. A stale role is never an approach recommendation.
- Do not infer nationality, residence, authority, contact details or relationship from name/location.

### WP-22D — Investor suitability and recommendation engine
For each client thesis, score separately:
1. mandate/strategy fit;
2. stage and instrument fit;
3. cheque-size fit (unknown remains unknown);
4. sector and geography fit;
5. control/minority and ownership fit;
6. fund/vehicle availability and investment period;
7. demonstrated comparable investments;
8. access/decision-path evidence;
9. commercial ecosystem value through portfolio companies.

Produce separate **capital suitability** and **commercial partnership suitability** rankings. Do not combine them into one opaque score. Compare sovereign and PE/VC candidates using the same evidence rubric, but preserve investor-type distinctions.

Recommendation states:
- **STRONGER EVIDENCED FIT** — multiple material fit dimensions supported by current, attributable evidence.
- **POTENTIAL FIT — VERIFY** — plausible but material dimensions remain unknown or stale.
- **WEAK FIT / NOT PRIORITY** — evidenced mismatch on a material client requirement.
- **INSUFFICIENT EVIDENCE** — no responsible ranking possible.

Every recommendation must state why a sovereign is or is not suitable, why a PE/VC manager may be more suitable, what remains unknown, and which evidence supports the comparison. Do not turn inferred appetite into a fact.

### WP-22E — Portfolio-company commercial opportunity layer
- Identify current portfolio relationships separately from historical/exited holdings.
- Link portfolio company to manager, exact fund/vehicle if known, investment status/date, ownership/stake if disclosed, geography, sector and source.
- Identify plausible customer, supplier, distributor, acquisition, JV, technology or co-investment opportunities only when supported by the client thesis and company evidence.
- Identify relevant portfolio-company executives from public professional sources; current role verification required before an approach recommendation.
- Do not label a portfolio company a commercial opportunity merely because it appears in a portfolio list.

## Release gates
1. Manager universe has explicit scope, source provenance and deduplicated coverage by country and strategy; unknown coverage is disclosed.
2. All seed managers are reconciled; missing transaction evidence is explicitly marked rather than silently treated as no activity.
3. Fund/vehicle mapping distinguishes manager, fund, sovereign LP, co-investor and direct investor.
4. People layer is integrated into the existing master with preserved IDs and auditable role dates/statuses.
5. Current-role and stale-role controls pass; no stale/unverified person is recommended for outreach.
6. QIAGEN/QIA negative control and undisclosed-cheque control remain intact in WP-21.
7. At least one end-to-end client thesis demonstrates a PE/VC recommendation outranking a sovereign for evidenced reasons, and another demonstrates a sovereign outranking PE/VC where evidence supports it. These are test cases, not predetermined answers.
8. Capital suitability and commercial partnership suitability are separately reported.
9. No decision-grade promotion without explicit source QA and independent corroboration where required.

## Non-goals and controls
- No broad historical research restart; close identified coverage gaps in bounded batches.
- No main-branch merge, Supabase write, publication, investor outreach or contact export as part of this work package.
- No invented cheque sizes, appetite, LP commitments, ownership, current roles or portfolio status.
- Gulf private funds/managers remain a distinct layer from sovereign funds, even when sovereign-backed.
- Preserve source dates, URLs, evidence grade, conflicts, freshness and unknown values.

## Immediate execution order
1. Reconcile all 12 seed managers against the current institution crosswalk and people-role evidence.
2. Add Raed Ventures role/people coverage as a gap to investigate, not by guessing names.
3. Validate temporal status and source freshness for all manager-specific people records.
4. Build the six-country manager discovery and gap register.
5. Map fund/vehicle and portfolio relationships.
6. Implement integrated suitability outputs and test cases.
7. Run WP-21 and WP-22 regression together without weakening either acceptance standard.
