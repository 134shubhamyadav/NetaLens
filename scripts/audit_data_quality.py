#!/usr/bin/env python3
"""
NetaLens Reproducible Data-Quality & Integrity Audit Pipeline
=============================================================
Audits every structured dataset and TypeScript seed file in the repository for:
  - Duplicate identities & duplicate constituency assignments
  - Malformed ULB/corporation rows (header bleed, literal 'district', missing names)
  - Zero/null ward counts & missing/future election years
  - Municipal Corporation count reconciliation (directory vs dedicated corporations file)
  - Constitutional roster vacant seats, placeholder MLA seats, and missing districts
  - Nagarsevak multi-cycle expired terms (e.g. 2020-2025)
  - Fabricated splits/defaults in TypeScript seed builders (e.g. 55/45 split, default attendance)

Outputs a deterministic, machine-readable JSON report to `docs/data-quality-report.json`.
"""

from __future__ import annotations

import json
import re
import sys
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "frontend" / "src" / "data"
REPORT_PATH = ROOT / "docs" / "data-quality-report.json"

CURRENT_YEAR = 2026


def load_json(path: Path) -> list[dict[str, Any]]:
    with path.open("r", encoding="utf-8") as fh:
        data = json.load(fh)
    if not isinstance(data, list):
        raise ValueError(f"Expected JSON array in {path}")
    return data


def audit_constitutional_roster(rows: list[dict[str, Any]]) -> dict[str, Any]:
    by_chamber = Counter(r.get("c", "UNKNOWN") for r in rows)
    vacant = []
    missing_district = 0
    placeholder_seats = []
    seat_keys: Counter[tuple[str, str, str]] = Counter()
    name_state_keys: Counter[tuple[str, str, str]] = Counter()

    for idx, r in enumerate(rows):
        name = str(r.get("n", "")).strip()
        party = str(r.get("p", "")).strip().upper()
        state = str(r.get("s", "")).strip()
        district = str(r.get("d", "")).strip()
        chamber = str(r.get("c", "")).strip()
        cn = str(r.get("cn", "")).strip()

        is_vacant = party == "VAC" or "vacant" in name.lower()
        if is_vacant:
            vacant.append({"index": idx, "chamber": chamber, "state": state, "seat": cn, "name": name})
        if not district:
            missing_district += 1
        if re.search(r"\bAssembly Seat \d+\b", cn, re.IGNORECASE) or re.search(r"\bSeat \d+\b", name, re.IGNORECASE):
            placeholder_seats.append({"index": idx, "state": state, "seat": cn, "name": name})

        if chamber in {"LS", "VS"} and cn:
            seat_keys[(chamber, state.lower(), cn.lower())] += 1
        if not is_vacant and name:
            name_state_keys[(chamber, state.lower(), name.lower())] += 1

    duplicate_seats = [
        {"chamber": k[0], "state": k[1], "constituency": k[2], "count": v}
        for k, v in seat_keys.items()
        if v > 1
    ]
    duplicate_members = [
        {"chamber": k[0], "state": k[1], "name": k[2], "count": v}
        for k, v in name_state_keys.items()
        if v > 1
    ]

    return {
        "total_rows": len(rows),
        "by_chamber": dict(by_chamber),
        "vacant_seats_count": len(vacant),
        "missing_district_count": missing_district,
        "placeholder_mla_seats_count": len(placeholder_seats),
        "placeholder_mla_seats_sample": placeholder_seats[:15],
        "duplicate_ls_vs_seat_assignments_count": len(duplicate_seats),
        "duplicate_ls_vs_seat_assignments_sample": duplicate_seats[:10],
        "duplicate_member_name_same_chamber_state_count": len(duplicate_members),
    }


def audit_nagarsevaks(rows: list[dict[str, Any]]) -> dict[str, Any]:
    by_cycle = Counter(str(r.get("yr", "") or "MISSING").strip() for r in rows)
    expired_terms = []
    missing_district = 0
    missing_party = 0
    ward_keys: Counter[tuple[str, str, str]] = Counter()

    for idx, r in enumerate(rows):
        yr = str(r.get("yr", "") or "").strip()
        # Check if term end year < CURRENT_YEAR (e.g., 2020-2025)
        match = re.search(r"(\d{4})\s*[–-]\s*(\d{4})", yr)
        if match:
            end_year = int(match.group(2))
            if end_year < CURRENT_YEAR:
                expired_terms.append({
                    "index": idx,
                    "name": r.get("n"),
                    "ulb": r.get("ulb"),
                    "state": r.get("s"),
                    "cycle": yr,
                })
        if not str(r.get("d", "")).strip():
            missing_district += 1
        if not str(r.get("p", "")).strip():
            missing_party += 1
        ward_keys[(str(r.get("s", "")).lower(), str(r.get("ulb", "")).lower(), str(r.get("w", "")).lower())] += 1

    duplicate_wards = [
        {"state": k[0], "ulb": k[1], "ward": k[2], "count": v}
        for k, v in ward_keys.items()
        if v > 1
    ]

    return {
        "total_rows": len(rows),
        "by_election_cycle": dict(sorted(by_cycle.items())),
        "expired_historical_term_count": len(expired_terms),
        "missing_district_count": missing_district,
        "missing_party_count": missing_party,
        "duplicate_ward_slot_count": len(duplicate_wards),
    }


def audit_ulb_datasets(
    ulb_rows: list[dict[str, Any]],
    corp_rows: list[dict[str, Any]],
) -> dict[str, Any]:
    malformed = []
    zero_wards = 0
    null_wards = 0
    missing_election_year = 0
    future_election_rows = []
    ulb_corps = []

    header_bleed_patterns = re.compile(
        r"^(municipal\s*corporations?|nagar\s*panchayats?|municipal\s*councils?|district|state)$",
        re.IGNORECASE,
    )

    for idx, r in enumerate(ulb_rows):
        name = str(r.get("name", "")).strip()
        district = str(r.get("district", "")).strip()
        state = str(r.get("state", "")).strip()
        ulb_type = str(r.get("type", "")).strip()
        wards = r.get("wards")
        last_elec = r.get("lastElection")

        if header_bleed_patterns.match(name) or header_bleed_patterns.match(district) or not name or not state:
            malformed.append({"index": idx, "name": name, "district": district, "state": state, "type": ulb_type})

        if wards is None:
            null_wards += 1
        elif isinstance(wards, (int, float)) and wards <= 0:
            zero_wards += 1

        last_elec_str = str(last_elec or "").strip()
        if not last_elec_str or last_elec_str.upper() in {"TBD", "N/A", "UNKNOWN"}:
            missing_election_year += 1
        else:
            years = [int(y) for y in re.findall(r"\b(20\d{2})\b", last_elec_str)]
            if any(y > CURRENT_YEAR for y in years):
                future_election_rows.append({
                    "index": idx,
                    "name": name,
                    "state": state,
                    "lastElection": last_elec_str,
                })

        if ulb_type == "Municipal Corporation":
            ulb_corps.append((state.lower(), name.lower(), name, state))

    corp_keys = {(str(c.get("state", "")).lower(), str(c.get("name", "")).lower()) for c in corp_rows}
    ulb_corp_keys = {(s, n) for s, n, _, _ in ulb_corps}
    missing_from_corp_file = sorted(list(ulb_corp_keys - corp_keys))
    extra_in_corp_file = sorted(list(corp_keys - ulb_corp_keys))

    return {
        "ulb_directory_total": len(ulb_rows),
        "municipal_corporations_in_directory": len(ulb_corps),
        "municipal_corporations_dedicated_file_total": len(corp_rows),
        "reconciliation_gap": abs(len(ulb_corps) - len(corp_rows)),
        "missing_from_corporations_file_count": len(missing_from_corp_file),
        "missing_from_corporations_file": missing_from_corp_file,
        "extra_in_corporations_file_count": len(extra_in_corp_file),
        "malformed_rows_count": len(malformed),
        "malformed_rows": malformed,
        "zero_wards_count": zero_wards,
        "null_wards_count": null_wards,
        "missing_election_year_count": missing_election_year,
        "future_election_year_count": len(future_election_rows),
        "future_election_rows_sample": future_election_rows[:10],
    }


def audit_ts_code_heuristics() -> dict[str, Any]:
    """Static check for known prohibited data-fabrication patterns in frontend TypeScript files."""
    checks: dict[str, bool] = {}

    all_india_pol = (DATA_DIR / "allIndiaPoliticians.ts").read_text(encoding="utf-8")
    checks["has_55_45_spouse_split"] = bool(re.search(r"\*\s*0\.55|\*\s*0\.45", all_india_pol))
    checks["has_fabricated_attendance_defaults"] = bool(
        re.search(r"attendancePct\s*\?\?\s*\d+", all_india_pol)
    )
    checks["has_fabricated_debates_defaults"] = bool(
        re.search(r"debatesCount\s*\?\?\s*\d+", all_india_pol)
    )
    checks["has_fabricated_questions_defaults"] = bool(
        re.search(r"questionsCount\s*\?\?\s*\d+", all_india_pol)
    )
    checks["has_missing_bills_as_declared_zero"] = bool(
        re.search(r"billsCount\s*\?\?\s*0", all_india_pol)
    )
    checks["has_unavailable_spouse_liabilities_as_declared_zero"] = bool(
        re.search(r"₹0 \(Declared Nil\).*Part A, Item 9\(ii\)", all_india_pol)
    )

    registry_ts = (DATA_DIR / "allIndiaRegistry.ts").read_text(encoding="utf-8")
    checks["substitutes_state_for_missing_district"] = bool(
        re.search(r"districtName:\s*row\.d\s*\|\|\s*canonicalState", registry_ts)
    )

    six_cat_ts = (DATA_DIR / "verifiedSixCategoryRepresentatives.ts").read_text(encoding="utf-8")
    checks["marks_not_reported_metric_as_verified"] = bool(
        re.search(
            r"notReportedMetric[\s\S]{0,400}verificationStatus:\s*'VERIFIED'",
            six_cat_ts,
        )
    )

    scanner_route = (ROOT / "frontend" / "src" / "app" / "api" / "v1" / "scan" / "poster" / "route.ts").read_text(
        encoding="utf-8"
    )
    checks["scanner_uses_filename_for_matching"] = bool(
        re.search(r"\[posterText,\s*fileName\]|matchPoliticianFromTokens\([^)]*fileName", scanner_route)
    )

    return checks


def compute_quality_score(report: dict[str, Any]) -> dict[str, Any]:
    deductions = []
    score = 100

    code_flags = report["code_integrity_checks"]
    for flag, present in code_flags.items():
        if present:
            score -= 8
            deductions.append({"rule": flag, "penalty": 8, "severity": "CRITICAL"})

    ulb = report["ulb_datasets"]
    if ulb["malformed_rows_count"] > 0:
        score -= 10
        deductions.append({"rule": "malformed_ulb_rows", "penalty": 10, "severity": "HIGH"})
    if ulb["reconciliation_gap"] > 0:
        score -= 6
        deductions.append({"rule": "corporation_count_mismatch", "penalty": 6, "severity": "HIGH"})
    if ulb["zero_wards_count"] > 0:
        score -= 6
        deductions.append({"rule": "zero_wards_instead_of_null", "penalty": 6, "severity": "MEDIUM"})
    if ulb["future_election_year_count"] > 0:
        score -= 4
        deductions.append({"rule": "future_last_election_year", "penalty": 4, "severity": "MEDIUM"})

    const = report["constitutional_roster"]
    if const["missing_district_count"] > 0:
        # Honest missing districts are an upstream completeness gap (not fabrication once not substituted)
        score -= 4
        deductions.append({"rule": "upstream_missing_districts_in_roster", "penalty": 4, "severity": "INFO"})

    nag = report["nagarsevaks_roster"]
    if nag["expired_historical_term_count"] > 0:
        score -= 3
        deductions.append({"rule": "historical_expired_ulb_cycles_present", "penalty": 3, "severity": "INFO"})

    return {
        "score": max(0, score),
        "max_score": 100,
        "critical_fabrication_flags": sum(1 for v in code_flags.values() if v),
        "deductions": deductions,
    }


def main() -> int:
    const_rows = load_json(DATA_DIR / "constitutionalRoster5325.json")
    nag_rows = load_json(DATA_DIR / "verifiedNagarsevaksRoster.json")
    ulb_rows = load_json(DATA_DIR / "urbanLocalBodiesDirectory.json")
    corp_rows = load_json(DATA_DIR / "municipalCorporationsIndia.json")

    report: dict[str, Any] = {
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "constitutional_roster": audit_constitutional_roster(const_rows),
        "nagarsevaks_roster": audit_nagarsevaks(nag_rows),
        "ulb_datasets": audit_ulb_datasets(ulb_rows, corp_rows),
        "code_integrity_checks": audit_ts_code_heuristics(),
    }
    report["data_quality_summary"] = compute_quality_score(report)

    REPORT_PATH.parent.mkdir(parents=True, exist_ok=True)
    REPORT_PATH.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(json.dumps(report["data_quality_summary"], indent=2))
    print(f"Report written to {REPORT_PATH.relative_to(ROOT)}")

    if "--strict" in sys.argv:
        if report["data_quality_summary"]["critical_fabrication_flags"] > 0:
            print("FAIL: Critical data-fabrication flags detected!", file=sys.stderr)
            return 1
        if report["ulb_datasets"]["malformed_rows_count"] > 0:
            print("FAIL: Malformed ULB rows detected!", file=sys.stderr)
            return 1
        if report["ulb_datasets"]["reconciliation_gap"] > 0:
            print("FAIL: Municipal corporation count reconciliation gap!", file=sys.stderr)
            return 1
        if report["ulb_datasets"]["zero_wards_count"] > 0:
            print("FAIL: Zero ward counts found instead of null!", file=sys.stderr)
            return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
