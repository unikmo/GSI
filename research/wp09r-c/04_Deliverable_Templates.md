# WP09R-C — Deliverable Templates

## 1. Function-Based Institutional Decision Map (CSV / Sheet)

See schema in `01_Decision_Map_Schema.md`.  
Export as: `WP09R-C_Decision_Maps_YYYY-MM-DD.csv`

## 2. Evidence-Linked Professional Relationship View

Columns:
- Relationship_ID
- Person_A_ID / Name / Role
- Person_B_ID / Name / Role (if applicable)
- Shared_Institution_ID / Name
- Relationship_Type (Colleague / Former Colleague / Board Colleague / Adviser-Client / Documented Co-Investment Participant)
- Evidence_Source_URL
- Evidence_Level (Documented only)
- Notes
- Last_Verified

Rule: Only relationships that appear in the same official source document or the same transaction record are allowed. No network inference.

## 3. Institutional Accessibility Pathway Notes

One section per priority institution:

**Institution:** [Name]  
**Class:** Parent / Subsidiary / etc.  
**Documented Engagement Channels:**  
- International offices (city, source)  
- External manager / LP application process (if public)  
- Supplier / localisation portals (MUSAHAMA, Financial Investor Gateway, etc.)  
- Historical partnership patterns with comparable companies (source)  

**Explicit Caveat:** These are publicly documented channels only. No introductions, privileged access, or facilitation are offered or implied.

## 4. Coverage & Gap Statement (required in final report)

Template:

```
WP09R-C Coverage Statement — [Date]

Institutions fully mapped (decision functions + accessibility): X
Institutions with partial function coverage: Y
Institutions with no decision-maker evidence yet: Z

Functions with strong coverage: Governor, Deputy, International Investments Head …
Functions still sparse: Sector Heads (AI, Climate, Healthcare), Operating Partners, IC membership

People records successfully linked to typed institutions: A / B (%)
Unlinked free-text labels remaining: C

Known weak / stale points carried forward: [list from handover]

No new personnel research performed. All outputs derived from existing evidence only.
```

## 5. Final WP09R-C Report Structure

1. Executive summary (what was delivered, what remains)
2. Decision Map statistics by institution class and function
3. Accessibility notes summary
4. Relationship view statistics
5. Coverage & Gap Statement
6. Recommended next package (WP09R-D or WP09R-E)
7. Appendix: full schemas and transformation rules used