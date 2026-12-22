#!/usr/bin/env python3
"""Detecta potenciais duplicidades ou sobreposicoes no catalogo pelo nome chines/ingles."""
from __future__ import annotations

import json
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "scripts"))
from catalog import read, dumps  # noqa: E402

GEM04 = ROOT / "research" / "gemini" / "GEM-04"


def find_overlaps() -> dict:
    exps = [read(p) for p in sorted((ROOT / "data" / "experiences").rglob("*.json"))]
    by_zh = defaultdict(list)
    by_en = defaultdict(list)
    for e in exps:
        zh = (e["name"].get("zh") or "").strip()
        en = (e["name"].get("en") or "").strip().lower()
        if zh:
            by_zh[zh].append((e["id"], e["name"]["pt"], e["region_id"]))
        if en:
            by_en[en].append((e["id"], e["name"]["pt"], e["region_id"]))

    exact_zh = {k: v for k, v in by_zh.items() if len(v) > 1}
    exact_en = {k: v for k, v in by_en.items() if len(v) > 1}

    # Substring checks within same region (for zh length >= 4)
    same_region_substrings = []
    by_reg = defaultdict(list)
    for e in exps:
        by_reg[e["region_id"]].append(e)
    for rid, rows in sorted(by_reg.items()):
        for i in range(len(rows)):
            for j in range(i + 1, len(rows)):
                z1 = (rows[i]["name"].get("zh") or "").strip()
                z2 = (rows[j]["name"].get("zh") or "").strip()
                if len(z1) >= 4 and len(z2) >= 4 and z1 != z2:
                    if (z1 in z2 or z2 in z1) and rows[i]["parent_id"] != rows[j]["id"] and rows[j]["parent_id"] != rows[i]["id"]:
                        same_region_substrings.append({
                            "region_id": rid,
                            "a": {"id": rows[i]["id"], "zh": z1, "pt": rows[i]["name"]["pt"]},
                            "b": {"id": rows[j]["id"], "zh": z2, "pt": rows[j]["name"]["pt"]},
                        })

    report = {
        "exact_zh_duplicates": exact_zh,
        "exact_en_duplicates": exact_en,
        "same_region_zh_substrings": same_region_substrings,
    }
    (GEM04 / "reports" / "OVERLAPS_AUDIT.json").write_text(dumps(report), encoding="utf8")
    return report


if __name__ == "__main__":
    r = find_overlaps()
    print("Exact ZH:", len(r["exact_zh_duplicates"]))
    for k, v in r["exact_zh_duplicates"].items():
        print(" ", k, "->", v)
    print("Exact EN:", len(r["exact_en_duplicates"]))
    for k, v in r["exact_en_duplicates"].items():
        print(" ", k, "->", v)
    print("Same-region ZH substrings:", len(r["same_region_zh_substrings"]))
    for item in r["same_region_zh_substrings"]:
        print(" ", item["region_id"], item["a"]["id"], item["a"]["zh"], "<->", item["b"]["id"], item["b"]["zh"])
