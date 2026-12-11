#!/usr/bin/env python3
"""
NetaLens ULB Dataset Cleaning & Reconciliation Pipeline
=======================================================
Reads untouched raw snapshots from `data_snapshots/raw_2026-12-09/`, quarantines
malformed header-bleed rows into `data_snapshots/quarantined_ulb_rows.json`,
converts unknown 0-ward values to explicit `null`, separates future/scheduled
election years from historical `lastElection`, and reconciles
`municipalCorporationsIndia.json` with `urbanLocalBodiesDirectory.json` without
fabricating any ward counts, populations, or election results.
"""

from __future__ import annotations

import json
import re
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "data_snapshots" / "raw_2026-12-09"
DATA_DIR = ROOT / "frontend" / "src" / "data"
QUARANTINE_PATH = ROOT / "data_snapshots" / "quarantined_ulb_rows.json"

CURRENT_YEAR = 2026
HEADER_BLEED_RE = re.compile(
    r"^(municipal\s*corporations?|nagar\s*panchayats?|municipal\s*councils?|district|state)$",
    re.IGNORECASE,
)


def normalize_election_fields(raw_val: Any) -> tuple[str | None, str | None]:
    """Return (lastElection, scheduledElection). Never store future years or TBD as lastElection."""
    s = str(raw_val or "").strip()
    if not s or s.upper() in {"TBD", "N/A", "UNKNOWN", "-", "—"}:
        return None, None
    years = [int(y) for y in re.findall(r"\b(20\d{2})\b", s)]
    if years and max(years) > CURRENT_YEAR:
        return None, s
    return s, None


def normalize_wards(raw_val: Any) -> int | None:
    if raw_val is None:
        return None
    try:
        n = int(raw_val)
        return n if n > 0 else None
    except (TypeError, ValueError):
        return None


def main() -> int:
    raw_ulbs = json.loads((RAW_DIR / "urbanLocalBodiesDirectory.json").read_text(encoding="utf-8"))
    raw_corps = json.loads((RAW_DIR / "municipalCorporationsIndia.json").read_text(encoding="utf-8"))

    cleaned_ulbs: list[dict[str, Any]] = []
    quarantined: list[dict[str, Any]] = []
    fixed_records: list[dict[str, Any]] = []

    for idx, row in enumerate(raw_ulbs):
        name = str(row.get("name", "")).strip()
        district = str(row.get("district", "")).strip()
        state = str(row.get("state", "")).strip()
        ulb_type = str(row.get("type", "")).strip()

        # Quarantine header-bleed rows where the name itself is a table header
        if HEADER_BLEED_RE.match(name) or not name or not state:
            quarantined.append({
                "source_file": "urbanLocalBodiesDirectory.json",
                "original_index": idx,
                "reason": "Malformed table-header bleed or empty required name/state",
                "original_row": row,
            })
            continue

        # Repair Buxar Municipal Council where district was literally "district"
        if HEADER_BLEED_RE.match(district):
            if name.lower().startswith("buxar"):
                fixed_records.append({
                    "original_index": idx,
                    "name": name,
                    "field": "district",
                    "old_value": district,
                    "new_value": "Buxar",
                    "reason": "Literal placeholder 'district' repaired to headquarters district Buxar (Bihar)",
                })
                district = "Buxar"
            else:
                fixed_records.append({
                    "original_index": idx,
                    "name": name,
                    "field": "district",
                    "old_value": district,
                    "new_value": "",
                    "reason": "Literal placeholder cleared to empty string (district unverified)",
                })
                district = ""

        wards = normalize_wards(row.get("wards"))
        last_election, scheduled_election = normalize_election_fields(row.get("lastElection"))
        ruling_party = str(row.get("rulingParty", "") or "").strip() or None

        item: dict[str, Any] = {
            "name": name,
            "type": ulb_type,
            "district": district,
            "state": state,
            "wards": wards,
            "lastElection": last_election,
            "rulingParty": ruling_party,
        }
        if scheduled_election:
            item["scheduledElection"] = scheduled_election
        if wards is None or last_election is None:
            item["dataStatus"] = "INCOMPLETE"
        cleaned_ulbs.append(item)

    # Clean existing municipalCorporationsIndia.json entries
    cleaned_corps: list[dict[str, Any]] = []
    corp_index: set[tuple[str, str]] = set()
    for row in raw_corps:
        name = str(row.get("name", "")).strip()
        state = str(row.get("state", "")).strip()
        if HEADER_BLEED_RE.match(name) or not name or not state:
            continue
        wards = normalize_wards(row.get("wards"))
        last_election, scheduled_election = normalize_election_fields(row.get("lastElection"))
        ruling_party = str(row.get("rulingParty", "") or "").strip() or None
        population = str(row.get("population", "") or "").strip() or None

        item = {
            "name": name,
            "city": str(row.get("city", "") or "").strip() or name.replace(" Municipal Corporation", ""),
            "district": str(row.get("district", "") or "").strip(),
            "state": state,
            "wards": wards,
            "population": population,
            "lastElection": last_election,
            "rulingParty": ruling_party,
        }
        if scheduled_election:
            item["scheduledElection"] = scheduled_election
        if wards is None or last_election is None:
            item["dataStatus"] = "INCOMPLETE"
        cleaned_corps.append(item)
        corp_index.add((state.lower(), name.lower()))

    # Reconcile: add valid Municipal Corporations present in directory but absent from corporations file
    added_corps: list[dict[str, Any]] = []
    for ulb in cleaned_ulbs:
        if ulb["type"] != "Municipal Corporation":
            continue
        key = (ulb["state"].lower(), ulb["name"].lower())
        if key not in corp_index:
            reconciled_entry: dict[str, Any] = {
                "name": ulb["name"],
                "city": ulb["name"].replace(" Municipal Corporation", "").strip(),
                "district": ulb["district"],
                "state": ulb["state"],
                "wards": ulb["wards"],
                "population": None,
                "lastElection": ulb["lastElection"],
                "rulingParty": ulb["rulingParty"],
                "dataStatus": "INCOMPLETE",
            }
            if ulb.get("scheduledElection"):
                reconciled_entry["scheduledElection"] = ulb["scheduledElection"]
            cleaned_corps.append(reconciled_entry)
            corp_index.add(key)
            added_corps.append({"state": ulb["state"], "name": ulb["name"], "district": ulb["district"]})

    # Write cleaned datasets & quarantine ledger
    (DATA_DIR / "urbanLocalBodiesDirectory.json").write_text(
        json.dumps(cleaned_ulbs, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    (DATA_DIR / "municipalCorporationsIndia.json").write_text(
        json.dumps(cleaned_corps, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    QUARANTINE_PATH.write_text(
        json.dumps(
            {
                "generated_at_utc": datetime.now(timezone.utc).isoformat(),
                "raw_snapshot_dir": "data_snapshots/raw_2026-12-09",
                "quarantined_rows_count": len(quarantined),
                "quarantined_rows": quarantined,
                "repaired_fields": fixed_records,
                "reconciled_added_corporations_count": len(added_corps),
                "reconciled_added_corporations": added_corps,
            },
            indent=2,
            ensure_ascii=False,
        )
        + "\n",
        encoding="utf-8",
    )

    print(
        json.dumps(
            {
                "cleaned_ulbs": len(cleaned_ulbs),
                "quarantined_ulbs": len(quarantined),
                "repaired_fields": len(fixed_records),
                "cleaned_corporations": len(cleaned_corps),
                "added_corporations": len(added_corps),
            },
            indent=2,
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
