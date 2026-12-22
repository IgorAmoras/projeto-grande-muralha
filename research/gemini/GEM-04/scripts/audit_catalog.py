#!/usr/bin/env python3
"""G4-B001: Auditoria completa do catalogo GREAT WALL para a Missao GEM-04."""
from __future__ import annotations

import json
import math
import sys
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "scripts"))

from catalog import dumps, read  # noqa: E402

GEM04 = ROOT / "research" / "gemini" / "GEM-04"
REPORTS = GEM04 / "reports"

# Bounding box aproximada da China continental + HK + MO (WGS84)
CHINA_LAT_MIN, CHINA_LAT_MAX = 17.5, 54.0
CHINA_LON_MIN, CHINA_LON_MAX = 73.0, 135.5


def fast_load() -> dict:
    base = ROOT / "data"
    data = {}
    for folder in ("regions", "cities", "experiences", "clusters", "relations"):
        data[folder] = [read(p) for p in sorted((base / folder).rglob("*.json"))]
    return data


def haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    r = 6371.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lon2 - lon1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.atan2(math.sqrt(a), math.sqrt(1 - a))


def run_audit() -> dict:
    data = fast_load()
    exps = data["experiences"]
    cities = {c["id"]: c for c in data["cities"]}
    regions = {r["id"]: r for r in data["regions"]}
    now_iso = datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds")

    # 1. Gaps globais e por regiao
    total = len(exps)
    gap_counters = Counter()
    region_stats = defaultdict(lambda: {
        "total": 0,
        "missing_coords": 0,
        "missing_images": 0,
        "missing_both_coords_images": 0,
        "missing_duration_any": 0,
        "missing_cost_min": 0,
        "missing_cost_max": 0,
        "missing_opening_hours": 0,
        "missing_reservation_required": 0,
        "foreign_access_unknown": 0,
        "foreign_access_allowed": 0,
        "foreign_access_restricted": 0,
        "missing_best_time": 0,
        "missing_historical_context": 0,
        "missing_highlights": 0,
        "highlights_lt_3": 0,
        "missing_effort_any": 0,
        "missing_time_travel": 0,
        "missing_time_waiting": 0,
        "missing_time_total": 0,
        "fewer_than_2_sources": 0,
        "images_count": 0,
        "wgs84_count": 0,
        "ids": [],
    })

    # Estruturas auxiliares para auditorias especificas
    coord_buckets = defaultdict(list)
    city_coords = defaultdict(list)
    image_url_buckets = defaultdict(list)
    image_source_buckets = defaultdict(list)

    for e in exps:
        c = e["coordinates"]
        if c["latitude"] is not None and c["longitude"] is not None:
            key = (round(c["latitude"], 5), round(c["longitude"], 5))
            coord_buckets[key].append(e["id"])
            if e["city_id"]:
                city_coords[e["city_id"]].append((e["id"], c["latitude"], c["longitude"]))
        for im in e["images"]:
            if im.get("remote_url"):
                image_url_buckets[im["remote_url"]].append((e["id"], im["id"]))
            if im.get("source_url"):
                image_source_buckets[im["source_url"]].append((e["id"], im["id"]))

    geo_records = {}
    image_records = {}
    duration_records = {}
    geo_anomalies = []
    image_anomalies = []

    for e in exps:
        eid = e["id"]
        rid = e["region_id"]
        rs = region_stats[rid]
        rs["total"] += 1
        rs["ids"].append(eid)

        c = e["coordinates"]
        has_coord = c["latitude"] is not None and c["longitude"] is not None
        partial_coord = (c["latitude"] is None) != (c["longitude"] is None)
        has_img = len(e["images"]) > 0

        if not has_coord:
            gap_counters["without_coords"] += 1
            rs["missing_coords"] += 1
        elif c["system"] == "WGS84":
            gap_counters["wgs84_coords"] += 1
            rs["wgs84_count"] += 1

        if not has_img:
            gap_counters["without_images"] += 1
            rs["missing_images"] += 1
        else:
            gap_counters["with_images"] += 1
            rs["images_count"] += len(e["images"])

        if not has_coord and not has_img:
            gap_counters["without_coords_and_images"] += 1
            rs["missing_both_coords_images"] += 1

        if len(e["images"]) >= 3:
            gap_counters["with_3plus_images"] += 1

        dur = e["duration_hours"]
        if dur["minimum"] is None or dur["recommended"] is None or dur["deep_dive"] is None:
            gap_counters["missing_duration_any"] += 1
            rs["missing_duration_any"] += 1
        if dur["recommended"] is None:
            gap_counters["missing_duration_recommended"] += 1

        th = e["time_hours"]
        if th["travel"] is None:
            gap_counters["missing_time_travel"] += 1
            rs["missing_time_travel"] += 1
        if th["waiting"] is None:
            gap_counters["missing_time_waiting"] += 1
            rs["missing_time_waiting"] += 1
        if th["total"] is None:
            gap_counters["missing_time_total"] += 1
            rs["missing_time_total"] += 1
        if th["travel"] is None and th["waiting"] is None and th["total"] is None:
            gap_counters["missing_all_time_hours"] += 1

        cost = e["cost"]
        if cost["minimum"] is None:
            gap_counters["missing_cost_min"] += 1
            rs["missing_cost_min"] += 1
        if cost["maximum"] is None:
            gap_counters["missing_cost_max"] += 1
            rs["missing_cost_max"] += 1

        v = e["visit"]
        if not v["opening_hours"]:
            gap_counters["missing_opening_hours"] += 1
            rs["missing_opening_hours"] += 1
        if v["reservation_required"] is None:
            gap_counters["missing_reservation_required"] += 1
            rs["missing_reservation_required"] += 1
        fva = v["foreign_visitor_access"]
        gap_counters[f"foreign_access_{fva}"] += 1
        rs[f"foreign_access_{fva}"] += 1
        if not v["best_time"]:
            gap_counters["missing_best_time"] += 1
            rs["missing_best_time"] += 1

        if not e["historical_context"]:
            gap_counters["missing_historical_context"] += 1
            rs["missing_historical_context"] += 1
        if not e["highlights"]:
            gap_counters["missing_highlights"] += 1
            rs["missing_highlights"] += 1
        if len(e["highlights"]) < 3:
            gap_counters["highlights_lt_3"] += 1
            rs["highlights_lt_3"] += 1
        if not e["description"]:
            gap_counters["missing_description"] += 1
        if not e["why_visit"]:
            gap_counters["missing_why_visit"] += 1

        eff = e["effort"]
        if eff["physical"] is None or eff["cognitive"] is None or eff["emotional"] is None:
            gap_counters["missing_effort_any"] += 1
            rs["missing_effort_any"] += 1
        if eff["physical"] is None and eff["cognitive"] is None and eff["emotional"] is None:
            gap_counters["missing_all_effort"] += 1

        if len(e["sources"]) < 2:
            gap_counters["fewer_than_2_sources"] += 1
            rs["fewer_than_2_sources"] += 1
        if not any(s.get("url") for s in e["sources"]):
            gap_counters["without_external_source_url"] += 1

        # Auditoria Geografica por ficha
        flags = []
        if partial_coord:
            flags.append("partial_null_coord")
        if has_coord:
            lat, lon = c["latitude"], c["longitude"]
            if lat == 0 and lon == 0:
                flags.append("zero_zero")
            if lat > lon and lat > 54:
                flags.append("possible_inverted_lat_lon")
            if not (CHINA_LAT_MIN <= lat <= CHINA_LAT_MAX and CHINA_LON_MIN <= lon <= CHINA_LON_MAX):
                flags.append("outside_china_bbox")
            if c["system"] != "WGS84":
                flags.append(f"non_wgs84:{c['system']}")
            dup_ids = coord_buckets[(round(lat, 5), round(lon, 5))]
            if len(dup_ids) > 1:
                flags.append(f"shared_coord_with:{','.join(x for x in dup_ids if x != eid)}")
            if not any(s.get("url") and "coordinates" in s.get("supports", []) for s in e["sources"]):
                flags.append("missing_coord_source_support")
            # Distancia da mediana da cidade (se cidade tiver >= 3 coords)
            if e["city_id"] and len(city_coords[e["city_id"]]) >= 3:
                lats = sorted(x[1] for x in city_coords[e["city_id"]])
                lons = sorted(x[2] for x in city_coords[e["city_id"]])
                med_lat = lats[len(lats) // 2]
                med_lon = lons[len(lons) // 2]
                dist_km = haversine_km(lat, lon, med_lat, med_lon)
                if dist_km > 120:
                    flags.append(f"far_from_city_median_km:{round(dist_km, 1)}")
        if flags:
            geo_anomalies.append({"id": eid, "name_pt": e["name"]["pt"], "coords": c, "flags": flags})

        coord_sources = [s["url"] for s in e["sources"] if s.get("url") and "coordinates" in s.get("supports", [])]
        geo_records[eid] = {
            "id": eid,
            "region_id": rid,
            "city_id": e["city_id"],
            "name": e["name"],
            "previous_coordinates": c,
            "proposed_coordinates": c if has_coord else None,
            "reference_system": c["system"],
            "point_nature": "existing_catalog_point" if has_coord else None,
            "sources": coord_sources,
            "match_evidence": "preexisting_catalog" if has_coord else None,
            "confidence": "existing_unreverified" if has_coord else "missing",
            "flags": flags,
            "pending": ["reverify_wgs84_and_point_nature"] if has_coord else ["geolocate_wgs84"],
            "checked_at": now_iso[:10],
        }

        # Auditoria Fotografica por ficha
        img_entries = []
        for im in e["images"]:
            im_flags = []
            if not im.get("verified"):
                im_flags.append("unverified")
            if not im.get("license") or not im.get("license_url"):
                im_flags.append("missing_license")
            rurl = im.get("remote_url")
            if rurl and len(image_url_buckets[rurl]) > 1:
                others = [f"{x[0]}:{x[1]}" for x in image_url_buckets[rurl] if x[0] != eid]
                if others:
                    im_flags.append(f"duplicate_remote_url:{','.join(others)}")
            surl = im.get("source_url")
            if surl and len(image_source_buckets[surl]) > 1:
                others = [f"{x[0]}:{x[1]}" for x in image_source_buckets[surl] if x[0] != eid]
                if others:
                    im_flags.append(f"duplicate_source_url:{','.join(others)}")
            if im_flags:
                image_anomalies.append({"experience_id": eid, "image_id": im["id"], "flags": im_flags})
            img_entries.append({
                "image_id": im["id"],
                "type": im["type"],
                "source_url": im["source_url"],
                "remote_url": im.get("remote_url"),
                "local_path": im.get("local_path"),
                "author": im["author"],
                "license": im["license"],
                "season": im["season"],
                "verified": im["verified"],
                "status": "approved_existing" if im["verified"] and not im_flags else "needs_review",
                "flags": im_flags,
            })

        image_records[eid] = {
            "id": eid,
            "region_id": rid,
            "name": e["name"],
            "existing_count": len(e["images"]),
            "approved": img_entries,
            "rejected": [],
            "pending": [] if len(e["images"]) >= 3 else ["seek_cover_and_gallery_images" if not e["images"] else "seek_complementary_images"],
        }

        # Auditoria de Duracao
        d_flags = []
        if dur["minimum"] is None or dur["recommended"] is None or dur["deep_dive"] is None:
            d_flags.append("incomplete_duration")
        elif dur["recommended"] and dur["deep_dive"] and dur["deep_dive"] == 2 * dur["recommended"]:
            d_flags.append("exact_2x_deep_dive_ratio")
        duration_records[eid] = {
            "id": eid,
            "entity_type": e["entity_type"],
            "duration_hours": dur,
            "time_hours": th,
            "flags": d_flags,
            "status": "needs_review",
        }

    total_images = sum(len(e["images"]) for e in exps)
    total_sources = sum(len(e["sources"]) for e in exps)

    # Ranking de regioes por deficit (coordenadas + imagens)
    region_ranking = []
    for rid, rs in region_stats.items():
        deficit = rs["missing_coords"] + rs["missing_images"]
        region_ranking.append({
            "region_id": rid,
            "region_name": regions[rid]["name"],
            "total": rs["total"],
            "missing_coords": rs["missing_coords"],
            "missing_images": rs["missing_images"],
            "missing_both": rs["missing_both_coords_images"],
            "missing_effort_any": rs["missing_effort_any"],
            "missing_time_total": rs["missing_time_total"],
            "missing_cost_min": rs["missing_cost_min"],
            "missing_opening_hours": rs["missing_opening_hours"],
            "foreign_access_unknown": rs["foreign_access_unknown"],
            "foreign_access_allowed": rs["foreign_access_allowed"],
            "deficit_score": deficit,
        })
    region_ranking.sort(key=lambda x: (-x["deficit_score"], -x["total"], x["region_id"]))

    coverage = {
        "operation": "GEM-04",
        "checkpoint": "G4-B001",
        "computed_at": now_iso,
        "catalog_totals": {
            "experiences": total,
            "main": sum(e["parent_id"] is None for e in exps),
            "children": sum(e["parent_id"] is not None for e in exps),
            "events": sum(e["entity_type"] == "event" for e in exps),
            "regions": len(data["regions"]),
            "cities": len(data["cities"]),
            "relations": len(data["relations"]),
            "clusters": len(data["clusters"]),
            "total_image_refs": total_images,
            "experiences_with_images": gap_counters["with_images"],
            "experiences_with_3plus_images": gap_counters["with_3plus_images"],
            "total_source_refs": total_sources,
        },
        "gaps": {
            "without_coords": gap_counters["without_coords"],
            "wgs84_coords": gap_counters["wgs84_coords"],
            "without_images": gap_counters["without_images"],
            "without_coords_and_images": gap_counters["without_coords_and_images"],
            "missing_duration_any": gap_counters["missing_duration_any"],
            "missing_duration_recommended": gap_counters["missing_duration_recommended"],
            "missing_cost_min": gap_counters["missing_cost_min"],
            "missing_cost_max": gap_counters["missing_cost_max"],
            "missing_opening_hours": gap_counters["missing_opening_hours"],
            "missing_reservation_required": gap_counters["missing_reservation_required"],
            "foreign_access_unknown": gap_counters["foreign_access_unknown"],
            "foreign_access_allowed": gap_counters["foreign_access_allowed"],
            "foreign_access_restricted": gap_counters["foreign_access_restricted"],
            "missing_best_time": gap_counters["missing_best_time"],
            "missing_historical_context": gap_counters["missing_historical_context"],
            "missing_highlights": gap_counters["missing_highlights"],
            "highlights_lt_3": gap_counters["highlights_lt_3"],
            "missing_description": gap_counters["missing_description"],
            "missing_why_visit": gap_counters["missing_why_visit"],
            "missing_effort_any": gap_counters["missing_effort_any"],
            "missing_all_effort": gap_counters["missing_all_effort"],
            "missing_time_travel": gap_counters["missing_time_travel"],
            "missing_time_waiting": gap_counters["missing_time_waiting"],
            "missing_time_total": gap_counters["missing_time_total"],
            "missing_all_time_hours": gap_counters["missing_all_time_hours"],
            "fewer_than_2_sources": gap_counters["fewer_than_2_sources"],
            "without_external_source_url": gap_counters["without_external_source_url"],
        },
        "coverage_pct": {
            "coords": round(100 * (total - gap_counters["without_coords"]) / total, 2),
            "images": round(100 * gap_counters["with_images"] / total, 2),
            "images_3plus": round(100 * gap_counters["with_3plus_images"] / total, 2),
            "duration_complete": round(100 * (total - gap_counters["missing_duration_any"]) / total, 2),
            "cost_min": round(100 * (total - gap_counters["missing_cost_min"]) / total, 2),
            "opening_hours": round(100 * (total - gap_counters["missing_opening_hours"]) / total, 2),
            "reservation_required": round(100 * (total - gap_counters["missing_reservation_required"]) / total, 2),
            "foreign_access_known": round(100 * (total - gap_counters["foreign_access_unknown"]) / total, 2),
            "best_time": round(100 * (total - gap_counters["missing_best_time"]) / total, 2),
            "effort_complete": round(100 * (total - gap_counters["missing_effort_any"]) / total, 2),
            "time_total": round(100 * (total - gap_counters["missing_time_total"]) / total, 2),
            "sources_2plus": round(100 * (total - gap_counters["fewer_than_2_sources"]) / total, 2),
        },
        "anomalies_count": {
            "geo_anomalies": len(geo_anomalies),
            "image_anomalies": len(image_anomalies),
        },
        "regions_by_deficit": region_ranking,
        "by_region": dict(sorted(region_stats.items())),
    }

    GEM04.mkdir(parents=True, exist_ok=True)
    REPORTS.mkdir(parents=True, exist_ok=True)
    (GEM04 / "batches").mkdir(exist_ok=True)

    (GEM04 / "COVERAGE.json").write_text(dumps(coverage), encoding="utf8")
    (GEM04 / "GEO_AUDIT.json").write_text(
        dumps({
            "operation": "GEM-04",
            "updated_at": now_iso,
            "summary": {
                "total": total,
                "with_coords": total - gap_counters["without_coords"],
                "without_coords": gap_counters["without_coords"],
                "anomalies_count": len(geo_anomalies),
            },
            "anomalies": geo_anomalies,
            "records": geo_records,
        }),
        encoding="utf8",
    )
    (GEM04 / "IMAGE_AUDIT.json").write_text(
        dumps({
            "operation": "GEM-04",
            "updated_at": now_iso,
            "summary": {
                "total_experiences": total,
                "with_images": gap_counters["with_images"],
                "without_images": gap_counters["without_images"],
                "total_image_refs": total_images,
                "anomalies_count": len(image_anomalies),
            },
            "anomalies": image_anomalies,
            "records": image_records,
        }),
        encoding="utf8",
    )
    (GEM04 / "DURATION_AUDIT.json").write_text(
        dumps({
            "operation": "GEM-04",
            "updated_at": now_iso,
            "summary": {
                "total_experiences": total,
                "missing_duration_any": gap_counters["missing_duration_any"],
                "missing_all_time_hours": gap_counters["missing_all_time_hours"],
            },
            "records": duration_records,
        }),
        encoding="utf8",
    )

    # Relatorio legivel
    lines = [
        "# GEM-04 · Auditoria Inicial do Catálogo (`G4-B001`)",
        "",
        f"- **Data:** `{now_iso}`",
        f"- **Total de experiências:** **{total}** ({coverage['catalog_totals']['main']} principais, {coverage['catalog_totals']['children']} subexperiências, {coverage['catalog_totals']['events']} eventos)",
        f"- **Regiões:** **{coverage['catalog_totals']['regions']}** | **Cidades:** **{coverage['catalog_totals']['cities']}** | **Relações:** **{coverage['catalog_totals']['relations']}** | **Conjuntos:** **{coverage['catalog_totals']['clusters']}**",
        f"- **Referências fotográficas:** **{total_images}** em **{gap_counters['with_images']}** experiências",
        "",
        "## Lacunas Verificadas",
        "",
        "| Indicador | Quantidade | Cobertura |",
        "| --- | ---: | ---: |",
        f"| Sem coordenadas | {gap_counters['without_coords']} | {coverage['coverage_pct']['coords']}% |",
        f"| Sem fotografias | {gap_counters['without_images']} | {coverage['coverage_pct']['images']}% |",
        f"| Sem coordenadas e sem fotografias | {gap_counters['without_coords_and_images']} | — |",
        f"| Sem alguma duração (`duration_hours`) | {gap_counters['missing_duration_any']} | {coverage['coverage_pct']['duration_complete']}% |",
        f"| Sem `cost.minimum` | {gap_counters['missing_cost_min']} | {coverage['coverage_pct']['cost_min']}% |",
        f"| Sem `cost.maximum` | {gap_counters['missing_cost_max']} | — |",
        f"| Sem `opening_hours` | {gap_counters['missing_opening_hours']} | {coverage['coverage_pct']['opening_hours']}% |",
        f"| Sem `reservation_required` | {gap_counters['missing_reservation_required']} | {coverage['coverage_pct']['reservation_required']}% |",
        f"| `foreign_visitor_access == unknown` | {gap_counters['foreign_access_unknown']} | {coverage['coverage_pct']['foreign_access_known']}% |",
        f"| `foreign_visitor_access == allowed` (a auditar) | {gap_counters['foreign_access_allowed']} | — |",
        f"| Sem `best_time` | {gap_counters['missing_best_time']} | {coverage['coverage_pct']['best_time']}% |",
        f"| Sem `historical_context` | {gap_counters['missing_historical_context']} | — |",
        f"| Sem `highlights` | {gap_counters['missing_highlights']} | — |",
        f"| `highlights` < 3 itens | {gap_counters['highlights_lt_3']} | — |",
        f"| Sem `effort` completo | {gap_counters['missing_effort_any']} | {coverage['coverage_pct']['effort_complete']}% |",
        f"| Sem `time_hours.total` | {gap_counters['missing_time_total']} | {coverage['coverage_pct']['time_total']}% |",
        f"| Menos de 2 fontes | {gap_counters['fewer_than_2_sources']} | {coverage['coverage_pct']['sources_2plus']}% |",
        "",
        f"## Anomalias Detectadas na Auditoria Automática",
        f"- **Geográficas:** {len(geo_anomalies)} fichas sinalizadas",
        f"- **Fotográficas:** {len(image_anomalies)} imagens sinalizadas",
        "",
        "## Prioridade Regional por Déficit (Coordenadas + Imagens)",
        "",
        "| Região | Total | Sem Coord | Sem Foto | Sem Ambas | Esforço Ausente | Acesso Desc. |",
        "| --- | ---: | ---: | ---: | ---: | ---: | ---: |",
    ]
    for r in region_ranking:
        lines.append(
            f"| {r['region_id']} ({r['region_name']}) | {r['total']} | {r['missing_coords']} | {r['missing_images']} | {r['missing_both']} | {r['missing_effort_any']} | {r['foreign_access_unknown']} |"
        )
    (REPORTS / "BASELINE_AUDIT.md").write_text("\n".join(lines) + "\n", encoding="utf8")
    return coverage


if __name__ == "__main__":
    cov = run_audit()
    print(json.dumps(cov["catalog_totals"], ensure_ascii=False, indent=2))
    print(json.dumps(cov["gaps"], ensure_ascii=False, indent=2))
    print("Anomalies:", cov["anomalies_count"])
