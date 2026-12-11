# WP-22 — Regional PE/VC universe and integrated People Intelligence

**Status:** WP-22A BOUNDED DISCOVERY COMPLETE — six-country scope, provenance, entity layers and explicit coverage gaps staged; legal-entity/current-mandate QA remains open  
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

## Current WP-22A discovery and verification position

The canonical discovery register contains **141 candidate rows** covering Saudi Arabia, UAE, Qatar, Kuwait, Bahrain and Oman, plus international managers with evidenced Gulf activity. A further **56 regulatory leads** are separately staged (with overlap) for source-driven follow-up. This is a bounded, source-attributed discovery universe, **not** a claim that 141 active independent PE/VC GPs have been verified.

A separate regulatory register contains **56 regulatory leads** (Saudi Arabia 16, Kuwait 15, Bahrain 15, UAE 10). These overlap with the discovery register and must not be added as if they were 56 new firms. These overlap with the 141 discovery rows and must not be added as if they were 48 new firms. They include investment companies and fund managers whose PE/VC mandate is not established by registration alone.

### Candidate and regulatory layers

- **141 discovery candidates** across six GCC countries, with stable IDs and row-level evidence/status.
- **20 official manager, investor or platform identity/strategy profiles**; these confirm the stated entity role and strategy, not current appetite or dry powder.
- **39 names** identified in the FY2025 SVC fund/manager panels; exact legal entity, current fund status and current mandate still require verification.
- **16 direct PE investors** reported active in the FY2025 SVC/MAGNiTT Saudi PE report; these are not automatically third-party GPs.
- **4 public/sovereign-backed capital providers** in a separate layer.
- **Saudi Arabia: 71 candidate rows**, including the SVC fund/investor evidence, CMA-licensed manager leads and separate public/direct-investor layers.
- **UAE: 29 candidate rows**, including 9 additional ADGM regulated fund-management entities; the universe separately labels independent GPs, public platforms, direct investors, venture builders, angel platforms and corporate venture arms.
- **Kuwait: 10 candidate rows** and 15 regulatory leads; six CMA fund-manager entries are verified at the register level, while PE/VC strategy remains unknown.
- **Qatar: 9 candidate rows**, including Rasmal, five manager/ecosystem leads not verified as selected QIA/QDB managers, and three public programmes.
- **Oman: 8 candidate rows**, including seven private manager/fund vehicles and the sovereign-backed Future Fund Oman.
- **Bahrain: 13 candidate rows** and 15 regulatory leads; the CBB July 2025 register and current official manager pages are separately recorded.
- **56 regulatory leads** (Saudi Arabia 16, Kuwait 15, Bahrain 15, UAE 10) are stored separately. They overlap with discovery candidates and are not additive.
- Public programmes, sovereign-backed venture platforms, corporate venture arms, angel platforms, venture builders, fund vehicles and historical predecessors are separately classified and excluded from independent PE/VC GP counts.
- Five candidate rows remain at the lowest discovery-only verification state: MENA Venture Investments, The VC Fund, Chimera Capital, Almoayed Ventures and Tharawat Investment House.


### Material entity and ownership reconciliations

- **NBK Capital Partners is not a current independent GP.** Janus Henderson completed its acquisition on 19 September 2024; the business was renamed **Janus Henderson Emerging Markets Private Investments Limited**. Current matching must use the successor; retain NBKCP as a historical predecessor.
- **Waha Capital is not a sovereign fund.** ADX identifies it as an Abu Dhabi-listed investment management company and Mubadala as an anchor shareholder. The ownership percentage is not populated from the cited issuer profile.
- **Gulf Capital** is confirmed by its official pages as an alternative investment manager spanning private equity, private debt and real estate. Its ADGM and DFSA legal entities must be mapped separately to funds and investments.
- **Tanami Capital:** Mumtalakat announced a strategic investment on 2 November 2026. Amount, stake, legal investing vehicle and completion/funding evidence are undisclosed. Tanami's own disclosures identify the Bahrain parent and wholly owned Saudi subsidiary; the Mumtalakat announcement does not establish a sovereign-owned GP.
- **Oman:** ITHCA's 2024 annual report records shareholdings in Oman Technology Fund Holding Company (78.6%), Phaze Ventures Fund I (21.7%), Cyfr Fund I (20%), Salica Oryx Fund (6.17%) and Jasoor Ventures (15.46%), all as of 31 December 2024. These are historical ownership facts, not guaranteed current stakes.
- **Saudi Arabia:** the 2025 SVC reports distinguish fund managers from active PE investors and direct portfolio companies. The 48 direct investee companies in the PE report are not manager candidates.
- **Qatar:** QIA's USD 3bn Fund of Funds programme and QDB's Q Fund/Q Capital are public LP/programme layers. Public pages do not establish every participating manager or each manager's QIA/QDB commitment.

### Country coverage and confidence

See `country_coverage_matrix_v1.json` for the six-country gap register and source index. See `manager_universe_reconciliation_v1.json` for row-level classification, source provenance, next action and PE/VC suitability eligibility. See `regulatory_manager_leads_v1.json` for the 56 regulatory leads.

| Country | Discovery position | Main unresolved gap |
|---|---|---|
| Saudi Arabia | Strong discovery | CMA-licensed new managers, current fund vehicles and fund-level mandates |
| UAE | Moderate discovery | Complete ADGM/DFSA pass and legal entity/vehicle reconciliation |
| Kuwait | Moderate regulatory discovery | Separate PE/VC/private credit from ordinary investment and public-market funds |
| Bahrain | Moderate but stale | Refresh CBB July 2025 register and validate current manager status |
| Qatar | Limited manager identification | QIA/QDB selected GP identities and exact LP commitments |
| Oman | Strong public/private partnership evidence | Refresh ITHCA ownership and map current fund deployments |

### Verification limits

- **5 of 141 candidate rows remain at discovery-candidate / legal-entity-not-verified status.** Another 39 are identified in FY2025 SVC fund/manager panels but still need legal-entity and current-fund verification; 16 are direct PE investors reported active in 2025, not verified GPs. Six Kuwait CMA fund-manager entries, nine ADGM fund-management permissions and four Bahrain CBB fund-register entries are verified at the regulatory level, but their PE/VC strategy or current activity is not automatically certified.
- A regulator entry verifies the named permission or fund-register entry only; it does not establish a PE/VC mandate, investment period, available capital or appetite.
- Fund size, programme size, AUM and historic commitments are not current dry powder.
- Current appetite remains `NOT_ESTABLISHED` unless evidenced independently.
- No candidate is decision-grade solely because it appears in this register.
- The exact 2025 SVC report publication dates and several candidate source dates are not captured; the source URLs are retained and date verification remains open.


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
1. Continue WP-22B: reconcile exact manager legal entities, fund vehicles, LPs, co-investors, capital commitments and deployments.
2. Continue WP-22C: verify current manager teams and add portfolio-company executives to the shared PI master.
3. Close the named regulatory and country gaps in the coverage matrix without restarting broad discovery.
4. Complete WP-22D/E: integrated capital-suitability and commercial-partnership outputs, separately ranked.
5. Run WP-21 and WP-22 regression together; preserve QIAGEN/QIA, stale-role and undisclosed-cheque negative controls.


## WP-22B — Fund and vehicle reconciliation (bounded first pass)

**Status:** PARTIAL / PROVISIONAL — 46 fund, vehicle, LP-programme and LP-commitment records staged, plus one separately typed manager-capital relationship. Not deployment-certified and not accepted as complete.  
**As of:** 2026-12-11  
**Register:** `fund_vehicle_relationships_v1.json` (schema 1.1)

### Work completed

- Preserved the seven pre-existing records and appended 39 additional relationship records.
- Linked 44 of 46 relationship records to existing WP-22 manager candidate IDs. The two records without a manager candidate ID are QIA's sovereign LP programme and the HOF Capital fund in which Derayah is an LP; Derayah is separately linked as investor on the HOF record.
- Added fund/vehicle evidence for Jadwa, Investcorp, Aliph Capital, Rasmal Ventures, Shorooq, Merak Capital, Impact46, Kamco Invest and Arcapita.
- Added Markaz's aggregate PE/VC LP programme and Kamco's audited aggregate uncalled PE-fund commitments without inventing underlying fund names.
- Added the KAMCO KPEOF liquidation status from audited 2025 financial statements, the $45m JEDI Fund's almost-fully-deployed status, and the KSA Logistics Fund III close.
- Added a separate Tanami manager-capital relationship for Mumtalakat. It is not treated as an LP commitment to a Tanami fund.
- Kept target size, announced fund size, first-close commitments, investor commitments, planned investment capacity, called/deployed capital and individual LP amounts distinct.
- Preserved undisclosed amounts as null. No aggregate programme or platform amount is allocated to an underlying fund without source evidence.

### Coverage represented

The 46 records include fund/vehicle records, one sovereign LP programme, one fund platform, LP-programme/commitment aggregates and one separately typed LP commitment. Geographic labels overlap and are not additive.

| Coverage layer | Evidence now represented |
|---|---|
| Oman | Phaze, IDG, eWTP and Templewater fund/platform relationships |
| Qatar | QIA Fund of Funds programme and Rasmal Innovation Fund I |
| Saudi Arabia / GCC | Jadwa, Investcorp, Aliph, Merak, Impact46 and Arcapita fund vehicles |
| UAE / ADGM | Aliph, Shorooq and cross-border fund platforms |
| Kuwait | Kamco's named PE/VC funds, JEDI Fund and audited aggregate uncalled LP commitments; Markaz's 54-fund aggregate programme |
| Bahrain | KAMCO Global Fund (Bahrain vehicle), Arcapita manager relationship and Tanami's Mumtalakat strategic investment |
| Cross-border | Investcorp Golden Horizon, GMFA, Presight–Shorooq and manager LP-programme aggregates |

### Material fund-level relationships now evidenced

- **Jadwa GCC Private Equity Fund 1:** SAR 1.0bn total commitments at first close (19 November 2024); first three investments reported but not named in the release.
- **Jadwa GCC Diversified Private Credit Fund:** target up to SAR 750m; first close above SAR 300m; initial deployments reported with Lendo and JeelPay; individual amounts undisclosed.
- **Investcorp Saudi Pre-IPO Growth Fund:** $500m fund; Jada Fund of Funds (PIF subsidiary) commitment confirmed, amount undisclosed; TruKKer and NourNet identified in Investcorp releases.
- **Investcorp Golden Horizon Cooperation Fund:** $750m final-close platform; LPs named include CIC, Jada, SVC, Silk Road Fund and Bank of China; no individual commitments disclosed. Do not double-count its linked SPIPO platform.
- **Aliph Fund I:** $250m target; ADQ commitment of $125m; Jada and SVC investments confirmed with amounts undisclosed; The Petshop, Sanipex and Al Rayan Medical Colleges listed as Fund I portfolio companies.
- **Rasmal Innovation Fund I:** QIA strategic funding confirmed; Rasmal's $100m figure is a commitment goal, not confirmed closed capital or QIA's contribution. Rasmal's source describes QIA's programme at $1bn; the current QIA page in the earlier record reports $3bn. These are source/time-specific programme references, not Rasmal's fund commitment.
- **Presight–Shorooq Fund I:** $100m planned investment capacity announced; not recorded as closed commitments. Presight and Shorooq are disclosed as principal investors, without amounts.
- **Shorooq Nahda Fund II:** Badir Fund (Arab Fund for Economic and Social Development) investment confirmed; amount and fund size undisclosed.
- **Merak Capital:** official timeline identifies Technology Ventures Fund (SAR 131.25m), Gaming Fund (SAR 306m) and Fashion Fund (SAR 300m, with Cultural Development Fund support). Current called/deployed amounts and LP schedules are not established.
- **Impact46:** Fund III and Gaming Fund are reported as actively investing; ticket sizes are not fund sizes. The SAR 150m gaming-fund site highlight is not attributed to the named Gaming Fund record pending confirmation.
- **Kamco Invest:** seven fund/vehicle or LP records added. KPEOF was established in 2004 and is marked under liquidation in the 2025 audited group statements; Kamco held 72.82%. JEDI Fund is reported at $45m and almost fully deployed as at 20 October 2025, with Mercury, MaintainX, Kepler and Deel identified as investments. The audited statements disclose KD 242,887 of aggregate uncalled commitments to PE funds at 31 December 2025 (2024: KD 1,310,657); this is an LP obligation, not dry powder.
- **Markaz:** reports investment in 54 funds across buyout, VC, fund-of-funds and mezzanine strategies, with aggregate PE commitments of $150m. Underlying fund names and individual LP tickets are not disclosed.
- **Arcapita KSA Logistics Fund III:** SAR 1.8bn ($500m) close; an unidentified GCC sovereign wealth fund and other institutions participated. Substantial deployment reported, amount and LP identity undisclosed.
- **Tanami:** Mumtalakat strategic investment in the manager/platform confirmed on 2 November 2026; amount, stake and investing vehicle undisclosed. It is not recorded as a fund LP commitment.

### Open reconciliation gaps

1. Obtain fund constitutive names, legal vehicles, registration identifiers and manager-to-fund mandates for records where only the brand or programme is public.
2. Identify exact LP entities and commitment amounts where not disclosed; do not infer them from sovereign programme sizes.
3. Refresh current fund status, investment period, calls, deployed capital, exits and remaining capacity.
4. Attribute portfolio companies to the exact fund rather than the manager or umbrella platform; resolve SPIPO / Golden Horizon overlap before any capital aggregation.
5. Map the remaining 141-candidate manager universe in bounded batches; this pass materially improves Kuwait and Bahrain coverage but does not close all fund-level gaps.
6. Obtain a distinct human or separate-model QA challenge before marking WP-22B accepted. The current review was a sequential pass by the same model and is not independent.

### Acceptance state

**PROVISIONAL.** The current register is a materially expanded sourced first pass, not a complete regional fund universe. Current appetite, dry powder, fund investment periods and unreported LP commitments remain unknown. No decision-grade promotion, Supabase write, main-branch merge, publication or investor outreach has been performed.


### Additional manager-to-fund mapping — Batch 2 (11 December 2026)

A further 16 records (WP22-FUND-031 to WP22-FUND-046) were added after checking official manager, investor and regulatory disclosures.

- **TVM Capital Healthcare — Afiyah Fund LP:** approximately $250m closed; Jada (PIF subsidiary) led the LP group. The separately stated $400m–$500m mobilisation includes expected co-investments and is not the fund's committed capital. First investments named: Baraya Extended Care, DEBx Medical and neurocare Group.
- **Olive Rock Partners — Fund I:** launched November 2021 after a $350m debut-fund target was announced; Abu Dhabi Catalyst Partners was named anchor investor, SVC's $30m investment is confirmed, and Jada backing is disclosed. Final fund size and individual LP amounts remain unknown.
- **MEVP — MEVF IV:** $150m launch target, $67m first close and $27m EIB commitment. MEVP's current fund page reports $105m; EIB's project page reports $96m. Conflicting current fund-size values are retained separately, not silently reconciled.
- **Arzan VC — AVC Funds I–III:** vintages 2015, 2019 and 2023. Fund sizes and current remaining capital are undisclosed.
- **STV — Emerging Tech & AI Fund:** Google, SAB and Arcapita identified as investors; STV reports tens of millions in new commitments, without a precise total or individual LP amounts. Four investees named: Sawt, Clarity, Signit and Stream. STV's manager-wide $800m fund/AUM references are not assigned to this vehicle.
- **500 Global — 500 Falcons:** $15m first close against a $30m target; Qatar Science and Technology Park and Oman Investment Fund named as LPs. Historical vehicle; current residual capital unknown. A separate Sanabil 500 MENA Seed Accelerator Fund partnership is recorded without assuming an LP commitment amount.
- **BECO Capital — Fund IV and Growth Fund I:** both identified as current live vehicles. Manager-wide $820m across five funds is not allocated to either. Published ticket ranges are kept separate from fund sizes.
- **Derayah:** CMA prospectus identifies Derayah Global Ventures Fund (2021) and Derayah Ventures Asian Fund (2019). Derayah's 2026 issuer notice confirms a binding commitment up to SAR 244m to HOF Capital Strategic Opportunities Fund II; SAR 97.5m was called at close and the remaining 60% is expected over 24 months. Derayah's 3Q2026 presentation identifies AI Fund 2 (SAR 180m target raise) as launched YTD and a Local VC Fund (SAR 300m target raise) as planned for 4Q26, not confirmed launched in this check.

### Updated reconciliation counts

- 46 relationship records: seven preserved originals plus 39 additions.
- 44 records link to manager candidate IDs. The QIA sovereign LP programme and the HOF fund (where Derayah is the investor) do not have a GCC manager-candidate ID.
- One manager-capital relationship remains separate from fund LP relationships.
- The 46 records are not 46 active deployable funds. Historical, planned, LP and aggregate records are explicitly typed.

### New evidence and remaining limits

- MEVF IV published fund-size values differ by source ($150m target at launch; $105m current manager page; $96m EIB project page). GP confirmation is required.
- TVM Afiyah's $400m–$500m anticipated mobilisation includes expected co-investments; only the approximately $250m fund close is recorded as fund capital.
- The $244m Derayah/HOF commitment is a Derayah LP commitment, not a Derayah-managed fund or HOF's fund deployment.
- No current dry powder is inferred for any vehicle from announced size, first close or ticket range.


### Additional manager-to-fund mapping — Batch 3 (11 December 2026)

Eight further fund/vehicle records were added, plus one separately typed manager-capital relationship.

| Manager | Fund / platform | Verified capital evidence | Important qualification |
|---|---|---|---|
| Nuwa Capital | Nuwa Venture Fund I | $100m; 2021 vintage; 45% deployed as at DFDF's 2023 annual report | Historical deployment only; no current dry powder inferred |
| Raed Ventures | Raed III L.P. | SVC fund investment confirmed | Fund size and SVC ticket undisclosed |
| Khwarizmi | Fund I | $70m; 2021 vintage | 80% deployment reported in 2025; dated manager statement |
| Khwarizmi | Fund II | First close >SAR 270m / $70m; $100m–$120m reported target; SVC investor confirmed | SVC amount undisclosed; at least 50% allocation to Saudi companies |
| Vision Ventures | Saqr Fund II | $90m target; SVC $15m commitment | Final close and current deployment unknown |
| SEEDRA Ventures | Fund II | Jada commitment and SVC investment confirmed; first close Q2 2024; oversubscribed reported | Fund size and LP amounts undisclosed |
| ewpartners | Technology Innovation Fund II | $1bn fund; OIA committed $150m | OIA amount is LP commitment, not total deployed capital |
| Gulf Capital | GC Equity Partners III | $550m target; $750m historical close | 2014 fund; no current capacity inferred |

**Fajr Capital** is separately recorded with more than $700m of founding platform capital committed at its 2009 financial close, backed by named sovereign and institutional shareholders/investors. This is not assigned to a specific fund.

**Oasis Capital** remains in the manager universe as a Bahrain CBB Category-1 principal direct PE platform. Its public materials disclose direct portfolio investments and >$2bn combined enterprise value of transactions, but no named commingled fund or LP schedule in this bounded review. It is not assigned an invented fund.

**SEEDRA legal-entity correction:** SAR 7m is the company's share capital, not Fund II's size. Its CMA licence and commercial registration are captured in the manager discovery register.

**Oman fund linkage correction:** WP22-FUND-003/004/005 now explicitly identify IDG Capital / eWTP Arabia Capital / Templewater as the managers and link them to WP-22 manager candidate IDs 104/105/106 respectively.

The register now contains 54 relationship records: seven original records plus 47 additions. Khwarizmi Fund II's reported first close is **greater than** SAR 270m / $70m; stored values are lower bounds, not exact close totals. It is not a count of 54 active funds; the records include historical funds, LP commitments, aggregate programmes and platform-level capital. Current fund capacity remains unknown unless explicitly disclosed.
