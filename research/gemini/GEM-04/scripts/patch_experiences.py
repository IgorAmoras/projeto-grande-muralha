#!/usr/bin/env python3
"""G4-B002: Aplicador seguro e validado de lotes de enriquecimento GEM-04."""
from __future__ import annotations

import argparse
import json
import sys
from copy import deepcopy
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "scripts"))

from catalog import dumps, load, read, schema, validate  # noqa: E402


PROTECTED_TOP_KEYS = {
    "schema_version",
    "id",
    "region_id",
    "city_id",
    "base_city_id",
    "parent_id",
    "ratings",
    "active",
}


def merge_sources(existing: list[dict], incoming: list[dict]) -> list[dict]:
    result = deepcopy(existing)
    by_key = {(s.get("url"), s.get("title")): i for i, s in enumerate(result)}
    for src in incoming:
        key = (src.get("url"), src.get("title"))
        if key in by_key:
            idx = by_key[key]
            merged_supports = list(dict.fromkeys([*result[idx]["supports"], *src["supports"]]))
            result[idx]["supports"] = merged_supports
            if src.get("accessed_at"):
                result[idx]["accessed_at"] = src["accessed_at"]
        else:
            by_key[key] = len(result)
            result.append(src)
    return result


def merge_images(existing: list[dict], incoming: list[dict], exp_id: str) -> list[dict]:
    result = deepcopy(existing)
    seen_ids = {im["id"] for im in result}
    seen_urls = {im.get("remote_url") for im in result if im.get("remote_url")}
    seen_srcs = {im["source_url"] for im in result}
    for im in incoming:
        if im["id"] in seen_ids:
            # Update metadata if same id
            for idx, cur in enumerate(result):
                if cur["id"] == im["id"]:
                    result[idx] = im
                    break
            continue
        if im.get("remote_url") and im["remote_url"] in seen_urls:
            raise ValueError(f"{exp_id}: remote_url duplicada no lote: {im['remote_url']}")
        if im["source_url"] in seen_srcs:
            raise ValueError(f"{exp_id}: source_url duplicada no lote: {im['source_url']}")
        if not im["id"].startswith(exp_id + "-"):
            raise ValueError(f"{exp_id}: ID de imagem deve comecar com {exp_id}-, obtido {im['id']}")
        seen_ids.add(im["id"])
        if im.get("remote_url"):
            seen_urls.add(im["remote_url"])
        seen_srcs.add(im["source_url"])
        result.append(im)
    # Garantir ao menos um cover se houver imagens
    if result and not any(im["type"] == "cover" for im in result):
        result[0]["type"] = "cover"
    return result


def apply_patch_item(exp: dict, patch: dict) -> tuple[dict, list[str]]:
    updated = deepcopy(exp)
    changed_fields: list[str] = []

    for k, v in patch.items():
        if k == "id":
            continue
        if k in PROTECTED_TOP_KEYS:
            raise ValueError(f"{exp['id']}: campo protegido nao pode ser alterado: {k}")

        if k == "sources":
            merged = merge_sources(updated["sources"], v)
            if merged != updated["sources"]:
                updated["sources"] = merged
                changed_fields.append("sources")
        elif k == "images":
            merged = merge_images(updated["images"], v, exp["id"])
            if merged != updated["images"]:
                updated["images"] = merged
                changed_fields.append("images")
        elif k == "replace_images":
            if v != updated["images"]:
                updated["images"] = v
                changed_fields.append("images")
        elif k == "notes":
            merged = list(dict.fromkeys([*updated["notes"], *v]))
            if merged != updated["notes"]:
                updated["notes"] = merged
                changed_fields.append("notes")
        elif k == "replace_notes":
            if v != updated["notes"]:
                updated["notes"] = v
                changed_fields.append("notes")
        elif k == "tags":
            merged = list(dict.fromkeys([*updated["tags"], *v]))
            if merged != updated["tags"]:
                updated["tags"] = merged
                changed_fields.append("tags")
        elif k == "highlights":
            if v != updated["highlights"]:
                updated["highlights"] = v
                changed_fields.append("highlights")
        elif k in ("name", "coordinates", "duration_hours", "time_hours", "cost", "visit", "effort"):
            if not isinstance(v, dict):
                raise ValueError(f"{exp['id']}: {k} deve ser objeto")
            sub = deepcopy(updated[k])
            for sk, sv in v.items():
                if sk not in sub:
                    raise ValueError(f"{exp['id']}: subcampo desconhecido {k}.{sk}")
                if sk == "closed_days" or sk == "seasonality":
                    sub[sk] = sv
                else:
                    sub[sk] = sv
            if sub != updated[k]:
                updated[k] = sub
                changed_fields.append(k)
        else:
            if k not in updated:
                raise ValueError(f"{exp['id']}: campo desconhecido {k}")
            if updated[k] != v:
                updated[k] = v
                changed_fields.append(k)

    schema("experience", updated)
    return updated, changed_fields


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("batch_file", type=Path)
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()

    batch = read(args.batch_file)
    updates = batch.get("updates", [])
    if not updates:
        raise ValueError("Lote sem updates")

    data = load()
    by_id = {e["id"]: i for i, e in enumerate(data["experiences"])}
    pending_writes: list[tuple[Path, str, str, list[str]]] = []

    for patch in updates:
        eid = patch["id"]
        if eid not in by_id:
            raise ValueError(f"ID inexistente: {eid}")
        idx = by_id[eid]
        new_obj, changed = apply_patch_item(data["experiences"][idx], patch)
        data["experiences"][idx] = new_obj
        path = ROOT / "data" / "experiences" / new_obj["region_id"] / f"{eid}.json"
        pending_writes.append((path, dumps(new_obj), eid, changed))

    validate(data)

    for path, _, eid, changed in pending_writes:
        print(f"{eid}: {', '.join(changed) if changed else '(sem alteracoes)'}")

    if args.apply:
        for path, text, eid, changed in pending_writes:
            if changed:
                path.write_text(text, encoding="utf8")
        load()
        print(f"Aplicado com sucesso: {sum(1 for _, _, _, c in pending_writes if c)} fichas atualizadas.")
    else:
        print("Simulacao OK. Use --apply para gravar.")


if __name__ == "__main__":
    main()
