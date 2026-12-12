# WP09R-C — Subsidiary Parent Register Clean-up Rules

**Goal**  
Convert the current 420-row Subsidiary Parent Register into a clean, typed set of registers so downstream matching is reliable.

## Target Structure After Clean-up

1. **Subsidiary Parent Register (cleaned)**  
   Only genuine subsidiaries.  
   Columns: SUB_ID | Subsidiary_Name | Parent_Institution | Stake_% | Stake_Date | Source_URL | Evidence_Gate | Notes

2. **Parent Institutions Register**  
   Top-level owners only (PIF, ADIA, Mubadala, ADQ/L’imad, QIA, etc.).

3. **Portfolio Holdings Register**  
   Minority / financial / co-owned stakes without control.

4. **Adviser Register**  
   Law firms, banks, consultants, placement agents — never part of ownership chain.

5. **Relationship Edges Table** (new)  
   Owner_ID | Held_Entity_ID | Relationship_Type | Stake_% | As_Of_Date | Source_URL | Evidence_Level

## Transformation Rules

### Keep in Subsidiary Parent Register
- Entity is majority-controlled or described as “subsidiary”, “wholly owned”, “100% owned”, or equivalent in an official source.
- Parent is identified and evidenced.

### Move to Parent Institutions Register
- Top-level sovereign funds and investment companies that are not themselves subsidiaries of another Gulf entity in scope.

### Move to Portfolio Holdings Register
- Stakes described as “investment”, “holding”, “strategic stake”, “minority”, or co-ownership without control language.
- Examples from handover: Masdar (multi-shareholder), ACWA (PIF 50% / QIA 50% style), GlobalFoundries (partial), etc.

### Move to Adviser Register
- Any law firm, investment bank, consulting firm, or individual adviser.
- Examples: Evercore, A&O Shearman, King & Spalding, Goldman Sachs (when acting as adviser).

### Mark “Not classified” / Needs Retry
- The 18 labels listed in the handover that still lack a source.
- Any row where ownership language is ambiguous.

## Processing Order

1. Finish typing the remaining ~320 labels (batches of 50).
2. Apply the classification rules above.
3. Build the Relationship Edges Table from the cleaned data.
4. Hand-check the original 49 PARENT_EVIDENCED rows for consistency.
5. Update the Institution Class Register to reflect the final counts.
6. Record final counts in Batch3 Handoff / QA tabs.

## Evidence Gate Vocabulary (keep existing)
OFFICIAL_PAGE | OFFICIAL_REPORT | OFFICIAL_ANNOUNCEMENT | OFFICIAL_ANNOUNCEMENT_REPRINT | OFFICIAL_IR_PAGE | OFFICIAL_MEMBER_PROFILE | OFFICIAL_MEMBER_ASSESSMENT | SECONDARY_REPORT

## Acceptance Criteria
- Zero mixing of Parent / Subsidiary / Portfolio / Adviser classes in the same register.
- Every retained subsidiary row has Parent + Source_URL.
- Relationship Edges Table is complete for all evidenced ownership links.