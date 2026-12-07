# District enrollment, 2025-26

`california_district_enrollment_2025-26.csv` has one row per district in
`../california_district_funding_2025-26.csv` (926), keyed by `district_cds_code`.

- Source: California Department of Education, Census Day Enrollment file
  `cdenroll2526.txt` (posted April 16, 2026):
  https://www.cde.ca.gov/ds/ad/filesenrcensus.asp
- Filters: `AggregateLevel=D`, `ReportingCategory=TA` (all students), TK-12.
- `enrollment_total` includes charter schools reported under the district
  (`Charter=ALL`). `enrollment_non_charter` and `enrollment_charter` split it
  (`Charter=N` / `Y`). The funding file excludes separately reporting charters,
  so total enrollment can overstate the students a district's budget covers.
- The five combined budget units are the sum of their two member districts.
