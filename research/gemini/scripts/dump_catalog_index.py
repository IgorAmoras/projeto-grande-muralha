"""Gera índice local de experiências e cidades de C021 + GEM-01 + GEM-02 para checagem rápida de duplicatas."""
import glob
import json
import pathlib
import sys

sys.stdout.reconfigure(encoding="utf-8")

BASE = pathlib.Path(r"C:\Users\igor.duarte\.gemini\antigravity\brain\dcdf83b6-3fd3-47a6-8f9b-c67d5ae269f8\scratch\repo\data")
GEM01 = pathlib.Path(r"C:\Users\igor.duarte\.gemini\antigravity\brain\dcdf83b6-3fd3-47a6-8f9b-c67d5ae269f8\gemini-01.json")
OUT = pathlib.Path(r"C:\Users\igor.duarte\Documents\GEM-02\catalog_index.txt")

lines = ["=== C021 EXPERIENCES ==="]
for f in sorted(BASE.glob("experiences/*/*.json")):
    d = json.loads(f.read_text(encoding="utf-8"))
    lines.append(f"{d['id']} | {d['city_id']} | {d['name'].get('pt','')} | {d['name'].get('zh','')}")

lines.append("\n=== GEM-01 EXPERIENCES ===")
g1 = json.loads(GEM01.read_text(encoding="utf-8"))
for d in g1.get("experiences", []):
    lines.append(f"{d['id']} | {d['city_id']} | {d['name'].get('pt','')} | {d['name'].get('zh','')}")

lines.append("\n=== C021 CITIES ===")
for f in sorted(BASE.glob("cities/*.json")):
    d = json.loads(f.read_text(encoding="utf-8"))
    nm = d["name"]["pt"] if isinstance(d.get("name"), dict) else str(d.get("name", ""))
    lines.append(f"{d['region_id']} | {d['id']} | {nm}")

OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"Wrote {len(lines)} lines to {OUT}")
