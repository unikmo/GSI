# WP09R-C — Ready-to-Run Checklist

Use this the moment sheet access / quota is restored.

## Pre-flight
- [ ] Confirm live sheet ID: 1qbHnffN0tS5hkC17l7yOl3w4fekTAVN2HzYoWWTO25E
- [ ] Snapshot or export current tabs (People Intelligence Master, People Role Evidence, Subsidiary Parent Register, Institution Class Register, Batch3 Handoff, Batch3 QA)
- [ ] Confirm no concurrent editors

## Phase 1 — Finish Institution Typing
- [ ] Process remaining ~320 labels in batches of 50
- [ ] Retry the 18 “Not classified” labels listed in handover
- [ ] Append results to Institution Class Register
- [ ] Update Batch3 Handoff row and QA tab
- [ ] Record final class counts

## Phase 2 — Clean Subsidiary Parent Register
- [ ] Apply classification rules (Subsidiary / Parent / Portfolio / Adviser)
- [ ] Move rows to correct registers
- [ ] Build Relationship Edges Table
- [ ] Hand-check original 49 PARENT_EVIDENCED rows
- [ ] Zero mixed classes remaining

## Phase 3 — Decision Maps
- [ ] Create new tab or export file using schema in 01_Decision_Map_Schema.md
- [ ] Populate from People Role Evidence + cleaned institutions
- [ ] Apply Function Taxonomy
- [ ] Tag Evidence_Level and Confidence strictly
- [ ] Generate coverage statistics by function and institution

## Phase 4 — Accessibility Pathways
- [ ] Extract documented channels for priority institutions
- [ ] Write Accessibility Pathway Notes (template in 04)
- [ ] Add explicit non-introduction caveat to every note

## Phase 5 — People Linkage
- [ ] Normalise free-text institution labels
- [ ] Run exact + synonym matching
- [ ] Produce Linkage Table and Unlinked Queue
- [ ] Achieve ≥ 90% match rate or document shortfall

## Phase 6 — Professional Relationship View
- [ ] Build only from co-occurrence in same official source or same transaction
- [ ] No inference

## Phase 7 — Final Report & Handover
- [ ] Compile WP09R-C Final Report using template in 04
- [ ] Include Coverage & Gap Statement
- [ ] Update master planning register
- [ ] Mark WP09R-C as complete (or list residual open items)
- [ ] Recommend next package: WP09R-D (Competitive Differentiation) or WP09R-E (Client Matching)

## Strict Rules Throughout
- Reuse existing evidence only
- No new personnel collection
- No inference of authority or personal relationships
- Every claim carries source URL + evidence type
- Unverifiable = blank or explicitly flagged

---
End of checklist. All supporting schemas and templates are in the same folder.