"""Validador cumulativo da Operação GEM-02 contra a cópia local do checkpoint C021 (+ GEM-01 opcional)."""
import json
import pathlib
import shutil
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

C021_REPO = pathlib.Path(r"C:\Users\igor.duarte\.gemini\antigravity\brain\dcdf83b6-3fd3-47a6-8f9b-c67d5ae269f8\scratch\repo")
GEM01_JSON = pathlib.Path(r"C:\Users\igor.duarte\.gemini\antigravity\brain\dcdf83b6-3fd3-47a6-8f9b-c67d5ae269f8\gemini-01.json")
GEM02_DIR = pathlib.Path(r"C:\Users\igor.duarte\Documents\GEM-02")
WORK_REPO = pathlib.Path(r"C:\Users\igor.duarte\.gemini\antigravity\brain\dcdf83b6-3fd3-47a6-8f9b-c67d5ae269f8\scratch\repo_gem02_sim")


def run_cmd(cmd, cwd):
    proc = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    return proc.returncode, proc.stdout, proc.stderr


def main():
    batches = sorted((GEM02_DIR / "batches").glob("G2-B*.json"))
    if not batches:
        print("Nenhum lote encontrado em batches/G2-B*.json")
        sys.exit(1)

    # Monta pacote consolidado GEM-02
    merged = {"regions": [], "cities": [], "experiences": [], "relations": [], "clusters": []}
    for b in batches:
        d = json.loads(b.read_text(encoding="utf-8"))
        for k in merged:
            if k in d:
                merged[k].extend(d[k])
    merged = {k: v for k, v in merged.items() if v}
    merged_path = GEM02_DIR / "gem02-consolidated.json"
    merged_path.write_text(json.dumps(merged, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    # Simulação limpa sobre C021 (sem alterar o repositório oficial)
    if WORK_REPO.exists():
        shutil.rmtree(WORK_REPO)
    shutil.copytree(C021_REPO, WORK_REPO)

    # 1. Simulação sequencial lote a lote sobre C021 (preservando dependências entre lotes)
    print(f"=== SIMULAÇÃO SEQUENCIAL DE {len(batches)} LOTE(S) SOBRE C021 ===")
    for b in batches:
        rc, out, err = run_cmd([sys.executable, "scripts/import_package.py", str(b)], WORK_REPO)
        print(f"[{b.name} dry-run] rc={rc}")
        if rc != 0:
            print(out)
            print(err)
            sys.exit(rc)
        rc, out, err = run_cmd([sys.executable, "scripts/import_package.py", str(b), "--apply"], WORK_REPO)
        if rc != 0:
            print(out)
            print(err)
            sys.exit(rc)

    # 2. Simulação cumulativa limpa: C021 + GEM-01 (para garantir 0 colisões com GEM-01) + GEM-02 consolidado
    print("\n=== SIMULAÇÃO CUMULATIVA (C021 + GEM-01 + GEM-02 CONSOLIDADO) ===")
    shutil.rmtree(WORK_REPO)
    shutil.copytree(C021_REPO, WORK_REPO)
    if GEM01_JSON.exists():
        rc, out, err = run_cmd([sys.executable, "scripts/import_package.py", str(GEM01_JSON), "--apply"], WORK_REPO)
        assert rc == 0, f"Falha ao aplicar GEM-01 na cópia de teste:\n{out}\n{err}"

    rc, out, err = run_cmd([sys.executable, "scripts/import_package.py", str(merged_path)], WORK_REPO)
    print(f"[Simulação consolidada sem --apply] rc={rc}")
    if rc != 0:
        print(out)
        print(err)
        sys.exit(rc)

    rc, out, err = run_cmd([sys.executable, "scripts/import_package.py", str(merged_path), "--apply"], WORK_REPO)
    assert rc == 0, f"Falha ao aplicar GEM-02 na cópia de teste:\n{out}\n{err}"

    fast_mode = "--fast" in sys.argv
    checks = [
        ("validate.py", [sys.executable, "scripts/validate.py"]),
        ("validate_images.py", [sys.executable, "scripts/validate_images.py"]),
    ]
    if not fast_mode:
        checks.extend([
            ("build.py", [sys.executable, "scripts/build.py"]),
            ("validate.py --published", [sys.executable, "scripts/validate.py", "--published"]),
            ("unittest", [sys.executable, "-m", "unittest", "discover", "-s", "tests"]),
        ])
    for label, cmd in checks:
        rc, out, err = run_cmd(cmd, WORK_REPO)
        summary = (out.strip().splitlines()[-1] if out.strip() else "") or (err.strip().splitlines()[-1] if err.strip() else "")
        print(f"[{label}] rc={rc} | {summary}")
        if rc != 0:
            print(out)
            print(err)
            sys.exit(rc)

    print(f"\nSUCESSO TOTAL: {len(merged.get('experiences', []))} experiências, {len(merged.get('relations', []))} relações, {len(merged.get('clusters', []))} conjuntos validados em {merged_path}")


if __name__ == "__main__":
    main()
