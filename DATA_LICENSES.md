# Data Licences, Source Provenance & Permitted Use Policy

**Last Audited:** 2026-12-09  
**Core Rule:** An open-source licence on NetaLens's application code does **not** grant a licence over third-party datasets. Every data source referenced or linked by NetaLens retains the licence and legal terms of its original publisher.

---

## 1. Primary Statutory & Government Sources

| Source ID | Publisher | URL | Source Type | Licence / Legal Basis | Commercial Use Status | Notes & Caveats |
|---|---|---|---|---|---|---|
| `ECI_AFFIDAVIT_PORTAL` | Election Commission of India (ECI) | `https://affidavit.eci.gov.in/` | **Primary** | Public Statutory Disclosure (Rule 4A, Conduct of Elections Rules, 1961; *Union of India v. ADR*, 2002) | Public record (verify Indian Government Open Data / ECI portal terms for bulk redistribution) | NetaLens links portal URLs where individual PDF permalinks are not yet indexed and marks such records `PARTIALLY_VERIFIED` rather than `VERIFIED`. |
| `DIGITAL_SANSAD_LS` | Lok Sabha Secretariat, Parliament of India | `https://sansad.in/ls` | **Primary** | Public Parliamentary Record | Public record (retain attribution) | Covers 543 Lok Sabha parliamentary seats. |
| `DIGITAL_SANSAD_RS` | Rajya Sabha Secretariat, Parliament of India | `https://sansad.in/rs` | **Primary** | Public Parliamentary Record | Public record (retain attribution) | Covers 233 elected Rajya Sabha seats (excludes 12 nominated members in elected counts). |
| `NEVA_LEGISLATURES` | Ministry of Parliamentary Affairs / State Legislatures | `https://neva.gov.in/` | **Primary** | Public Government Portal | Public record (retain attribution) | Covers 4,123 MLA and 426 MLC sanctioned seats; availability of attendance/debates varies widely by state. |
| `MOHUA_SEC_ULB` | Ministry of Housing & Urban Affairs & State Election Commissions (SECs) | `https://mohua.gov.in/` + 36 State SEC portals | **Primary** | Public Government Records (subject to individual State SEC notices) | Public record (verify state-specific SEC terms) | 98,220 is an indicative ward-position census, not a live verified headcount of serving councillors. Expired 2020–2025 SEC rolls are explicitly tagged `OUTDATED` / `HISTORICAL_TERM_ENDED`. |
| `MOPR_EGRAMSWARAJ` | Ministry of Panchayati Raj | `https://egramswaraj.gov.in/` | **Primary** | Public Government Portal | Public record (retain attribution) | ~24,04,000 rural PRI figure is an approximate reported headcount. |
| `PIB_GOV_IN` | Press Information Bureau (PIB) | `https://pib.gov.in/` | **Primary** | Public Government Press Releases | Public record (retain attribution) | Activity items without direct PRID release URLs are marked `UNVERIFIED`. |

---

## 2. Secondary Research Sources (Non-Commercial / Attribution-Bound)

| Source ID | Publisher | URL | Source Type | Licence / Restrictions | Commercial Use Status | NetaLens Compliance Action |
|---|---|---|---|---|---|---|
| `PRS_MP_TRACK` | PRS Legislative Research | `https://prsindia.org/mptrack` | **Secondary** | Research compilation; attribution required; commercial redistribution requires explicit PRS permission | **Restricted / Unclear** — verify written permission before commercial deployment | Clearly tagged `sourceType: 'secondary'` and `commercialUseAllowed: false` in `frontend/src/data/sourceRegistry.ts`. Missing metrics are stored as `null` (`NOT_REPORTED_BY_SOURCE`). |
| MyNeta / ADR | Association for Democratic Reforms | `https://myneta.info/` | **Secondary** | **Strictly Non-Commercial** | **Prohibited without licence** | **Not scraped or imported.** NetaLens links directly to official ECI Form 26 portals. |
| TCPD-CASI ULB & TCPD-PPI | Trivedi Centre for Political Data (Ashoka Univ.) | `https://github.com/tcpd/Urban_Local_Body`, `https://github.com/tcpd/ppi` | **Secondary / Academic** | **Non-Commercial Use Only** + mandatory dataset/codebook citation + no endorsement | **Prohibited** | **Not imported.** |
| DataMeet Maps & Municipal GIS | DataMeet India Community | `https://github.com/datameet/maps`, `https://github.com/datameet/Municipal_Spatial_Data` | **Secondary / Community** | **CC BY 4.0** default (specific city folders may be **CC BY-SA 2.5 India** or MIT) | Permitted under CC BY 4.0 with attribution (check per-folder CC BY-SA obligations) | **Not imported in this release.** |

---

## 3. Raw Snapshot Archival & Transformation Provenance

Before any cleaning or reconciliation transformations were executed during the 2026-12-09 audit, untouched copies of all four core JSON files were archived in:

- `data_snapshots/raw_2026-12-09/constitutionalRoster5325.json`
- `data_snapshots/raw_2026-12-09/verifiedNagarsevaksRoster.json`
- `data_snapshots/raw_2026-12-09/urbanLocalBodiesDirectory.json`
- `data_snapshots/raw_2026-12-09/municipalCorporationsIndia.json`
- `data_snapshots/raw_2026-12-09/baseline-audit-before.json` (exact pre-repair baseline audit)
- `data_snapshots/quarantined_ulb_rows.json` (4 quarantined header-bleed rows, 1 repaired district placeholder, 9 reconciled Maharashtra Municipal Corporations)

Reproducible scripts:
- `scripts/clean_reconcile_ulb_data.py`
- `scripts/audit_data_quality.py` (outputs `docs/data-quality-report.json`)
