# WP09R-C — Function-Based Institutional Decision Map Schema

**Purpose**  
Produce evidence-only decision maps organised by function.  
Never infer decision-making authority or personal relationships from job titles alone.

## Required Columns (Decision Map Master)

| Column | Type | Rules |
|--------|------|-------|
| Map_ID | Text | DM-XXXX sequential |
| Institution_ID | Text | From cleaned Institution Class Register |
| Institution_Name | Text | Canonical name |
| Institution_Class | Enum | Parent / Subsidiary / Portfolio Holding / Adviser |
| Person_ID | Text | From People Intelligence Master |
| Full_Name | Text | As recorded |
| Current_Function | Enum | See Function Taxonomy below |
| Role_Title_as_Recorded | Text | Exact title from source |
| Vertical / Sector Focus | Text | AI, Climate, Healthcare, Infrastructure, Hospitality, Multi, Unknown |
| Appointment_Date | Date | YYYY-MM-DD or blank |
| Departure_Date | Date | YYYY-MM-DD or blank if current |
| Evidence_Source_URL | URL | Mandatory |
| Evidence_Type | Enum | OFFICIAL_PAGE / OFFICIAL_REPORT / OFFICIAL_ANNOUNCEMENT / SECONDARY_REPORT / OTHER |
| Evidence_Level | Enum | Documented Connection / Documented Role / Inferred Influence (flag only) / Unverified |
| Confidence | Enum | High / Medium / Low |
| Notes | Text | Free text; must not invent authority |
| Last_Verified | Date | YYYY-MM-DD |
| Source_Tab_Row | Text | e.g. People Role Evidence!A123 |

## Function Taxonomy (standardised)

- Governor / CEO / Managing Director
- Deputy Governor / Deputy CEO
- Chief Investment Officer (or equivalent)
- Head of International Investments
- Head of MENA / Regional Investments
- Head of Local / Domestic Investments
- Sector Head – AI / Technology
- Sector Head – Climate / Energy Transition
- Sector Head – Healthcare / Life Sciences
- Sector Head – Infrastructure / Real Estate
- Sector Head – Hospitality / Tourism
- Sector Head – Other
- Investment Committee Member
- Operating Partner
- Corporate Development / M&A Lead
- Portfolio Company Board Representative
- Chief of Staff / Board Secretary
- CFO / Head of Finance
- Other Executive (specify in Role_Title)
- Former Executive (use with Departure_Date)

## Output Rules

1. One row = one person + one institution + one function at a point in time.
2. If a person holds multiple concurrent functions, create separate rows.
3. Evidence_Level = “Documented Role” only when the source explicitly states the role.
4. Never promote a title to “decision authority” without explicit source language.
5. Sort order: Institution → Function hierarchy → Name.

## Acceptance Criteria

- Every row has a non-blank Evidence_Source_URL and Evidence_Type.
- No row claims decision authority unless the source language supports it.
- Coverage statement lists institutions and functions that remain blank.