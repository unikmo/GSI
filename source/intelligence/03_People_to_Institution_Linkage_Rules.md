# WP09R-C — People-to-Institution Linkage Rules

**Problem**  
People tabs (People Intelligence Master, People Role Evidence, Batch3 Evidence) contain free-text institution labels.  
These must be joined cleanly to the typed Institution Class Register.

## Linkage Method

1. Normalise free-text labels (trim, standardise common variants: “PIF”, “Public Investment Fund”, “Saudi Public Investment Fund” → canonical “Public Investment Fund (PIF)”).
2. Exact match against Institution_Name in the cleaned Institution Class Register.
3. Where exact match fails, use a controlled synonym table (maintain as a separate tab or CSV).
4. Unmatched labels go to an “Unlinked Institutions Queue” for manual review — never force a match.

## Required Output Columns (Linkage Table)

| Column | Description |
|--------|-------------|
| Person_ID | From People Master |
| Role_Evidence_Row | Source row reference |
| Free_Text_Institution | Original label |
| Matched_Institution_ID | From Class Register |
| Matched_Institution_Name | Canonical |
| Match_Type | Exact / Synonym / Unmatched |
| Match_Confidence | High / Medium / Low |
| Review_Flag | Y/N |
| Notes | |

## Synonym Table Starter (extend as needed)

| Variant | Canonical |
|---------|-----------|
| PIF | Public Investment Fund (PIF) |
| Public Investment Fund | Public Investment Fund (PIF) |
| ADIA | Abu Dhabi Investment Authority |
| Mubadala | Mubadala Investment Company |
| ADQ | ADQ (Abu Dhabi) |
| L'imad / Limad | L’imad |
| QIA | Qatar Investment Authority |
| KIA / KIO | Kuwait Investment Authority |
| OIA | Oman Investment Authority |
| Mumtalakat | Bahrain Mumtalakat Holding Company |

## Acceptance Criteria
- ≥ 90% of people records with an institution label achieve Exact or Synonym match after one pass.
- Unmatched list is short, documented, and prioritised.
- No silent overwrites of original free-text labels.