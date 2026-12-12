# WP09R-C — Import & Merge Instructions

**Purpose**  
Load the offline assets into the live Unified Source of Truth the moment sheet access / quota is restored.  
All offline files live in the local workspace folder `WP09R-C/`.

---

## 1. Pre-flight (do this first)

1. Confirm live sheet ID: `1qbHnffN0tS5hkC17l7yOl3w4fekTAVN2HzYoWWTO25E`
2. Take a full snapshot or export of current tabs (People Intelligence Master, People Role Evidence, Subsidiary Parent Register, Institution Class Register, Batch3 Handoff, Batch3 QA).
3. Confirm no concurrent editors.
4. Open the Ready-to-Run Checklist (`05_Ready_to_Run_Checklist.md`) and work through it in order.

---

## 2. Institution typing (Priority)

**Source files**
- `WP09R-C_Institution_Seed_List_REFINED.csv` (341 labels with Refined_Class + Confidence)
- `WP09R-C_Type_These_First_Shortlist.csv` (83 remaining Review / Multi labels prioritised)

**Action**
1. Finish typing the remaining ~320 labels, starting with P0 then P1 from the shortlist.
2. Apply the classification rules in `02_Subsidiary_Parent_Register_Cleanup_Rules.md`.
3. Move pure Advisers into a dedicated Adviser register (seed already exists: `WP09R-C_Adviser_Register_Draft.csv` – 106 firms).
4. Build / update the Relationship Edges table using:
   - Ownership edges from cleaned Subsidiary Parent Register
   - Adviser-Client edges from `WP09R-C_Relationship_Edges_Adviser_Client.csv` (423 rows) and the Gulf subset.
5. Update Institution Class Register final counts and Batch3 Handoff / QA tabs.

---

## 3. Decision Maps

**Source files**
- Schema: `01_Decision_Map_Schema.md` + header CSV
- Public-source skeleton: `WP09R-C_Decision_Map_Skeleton_Public_Sources.csv` (25 high-confidence rows covering all 8 core Parents)

**Action**
1. Create a new tab (or export file) using the Decision Map schema.
2. Import the public-source skeleton as the starting layer (Evidence_Level = Documented Role, high confidence).
3. Populate additional rows from the live People Role Evidence tab:
   - Map free-text titles to the Function Taxonomy.
   - Apply Evidence_Level and Confidence strictly (no inference of authority from titles alone).
4. Generate coverage statistics by institution and function.
5. Flag gaps (functions still sparse, institutions with no decision-maker evidence).

---

## 4. People-to-Institution Linkage

**Source files**
- Rules: `03_People_to_Institution_Linkage_Rules.md`
- Header: `People_Institution_Linkage_Headers.csv`
- Seed: `WP09R-C_Named_Lawyers_Extract.csv` (270 unique individuals – adviser channel only)

**Action**
1. Normalise free-text institution labels in People Role Evidence.
2. Run exact + synonym matching against the cleaned Institution Class Register (use the synonym starter table in the rules file and extend as needed).
3. Produce the Linkage Table and the Unlinked Institutions Queue.
4. Target ≥ 90% match rate on records that carry an institution label; document any shortfall.

---

## 5. Accessibility Pathway Notes

**Source file**
- `WP09R-C_Accessibility_Pathway_Notes_Draft.md` (already covers the 8 core Parents)

**Action**
1. Link each pathway note to the Decision Map rows for that institution (named functions).
2. Add any additional documented channels discovered during live work.
3. Keep the explicit non-introduction caveat on every note.

---

## 6. Final report & handover

1. Compile the WP09R-C Final Report using the template in `04_Deliverable_Templates.md`.
2. Include the Coverage & Gap Statement.
3. Update the master planning register.
4. Mark residual open items clearly.
5. Recommend next package (WP09R-D Competitive Differentiation or WP09R-E Client Matching).

---

## Strict rules (never relax)

- Reuse existing evidence only. No new personnel collection.
- No inference of decision authority or personal relationships from job titles alone.
- Every claim must carry Source URL + Evidence Type.
- Unverifiable = blank or explicitly flagged.
- Public-source skeleton rows are already Documented Role; treat them as high-confidence starting points, not final coverage.

---

## Quick file map

| Asset | File |
|-------|------|
| Decision Map schema | 01_Decision_Map_Schema.md |
| Subsidiary clean-up rules | 02_Subsidiary_Parent_Register_Cleanup_Rules.md |
| People linkage rules | 03_People_to_Institution_Linkage_Rules.md |
| Deliverable templates | 04_Deliverable_Templates.md |
| Ready-to-run checklist | 05_Ready_to_Run_Checklist.md |
| This instruction set | 06_Import_and_Merge_Instructions.md |
| Refined institution seed | WP09R-C_Institution_Seed_List_REFINED.csv |
| Type-first shortlist | WP09R-C_Type_These_First_Shortlist.csv |
| Adviser register draft | WP09R-C_Adviser_Register_Draft.csv |
| Relationship edges | WP09R-C_Relationship_Edges_*.csv |
| Named lawyers seed | WP09R-C_Named_Lawyers_Extract.csv |
| Accessibility notes | WP09R-C_Accessibility_Pathway_Notes_Draft.md |
| Decision Map skeleton | WP09R-C_Decision_Map_Skeleton_Public_Sources.csv |

End of instructions.