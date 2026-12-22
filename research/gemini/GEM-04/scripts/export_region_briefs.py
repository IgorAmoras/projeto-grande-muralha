#!/usr/bin/env python3
"""G4-B002: Exporta fichas resumidas por regiao e constroi consultas multilingues."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "scripts"))
from catalog import read, dumps  # noqa: E402

GEM04 = ROOT / "research" / "gemini" / "GEM-04"


def export_region(region_id: str) -> list[dict]:
    folder = ROOT / "data" / "experiences" / region_id
    items = []
    for p in sorted(folder.glob("*.json")):
        e = read(p)
        c = e["coordinates"]
        v = e["visit"]
        items.append({
            "id": e["id"],
            "name": e["name"],
            "entity_type": e["entity_type"],
            "city_id": e["city_id"],
            "parent_id": e["parent_id"],
            "has_coords": c["latitude"] is not None,
            "coords": c if c["latitude"] is not None else None,
            "images_count": len(e["images"]),
            "duration_hours": e["duration_hours"],
            "time_hours": e["time_hours"],
            "cost": e["cost"],
            "opening_hours": v["opening_hours"],
            "closed_days": v["closed_days"],
            "reservation_required": v["reservation_required"],
            "reservation_url": v["reservation_url"],
            "foreign_visitor_access": v["foreign_visitor_access"],
            "best_time": v["best_time"],
            "availability": v["availability"],
            "effort": e["effort"],
            "highlights_count": len(e["highlights"]),
            "has_historical_context": bool(e["historical_context"]),
            "sources_count": len(e["sources"]),
            "summary": e["summary"],
        })
    return items


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("region_id")
    args = ap.parse_args()
    rows = export_region(args.region_id.upper())
    out = GEM04 / "batches" / f"region_{args.region_id.upper()}_index.json"
    out.write_text(dumps(rows), encoding="utf8")
    print(f"{args.region_id.upper()}: {len(rows)} fichas -> {out.relative_to(ROOT)}")
