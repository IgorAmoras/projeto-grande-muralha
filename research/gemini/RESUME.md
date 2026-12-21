# RESUME — OPERAÇÃO GEM-02 (Checkpoint `G2-C40` — Repositório Oficial)

- **Repositório oficial e permanente:** `C:\Users\igor.duarte\Documents\projeto-grande-muralha`
- **Branch local ativa:** `research/censo-china-20261221` (base `C021` `d9fc67f`; sem `commit`/`push`/`merge`/`reset`/`clean`)
- **Backup preservado:** `C:\Users\igor.duarte\Documents\GEM-02`
- **Controles Gemini:** `research/gemini/` (controles do Risco em `research/` preservados intactos)

## Estado Vivo do Catálogo (`G2-C40`)

- **Total de experiências no repositório:** **503** (`237 C021 + 8 GEM-01 + 258 GEM-02`)
- **Lotes GEM-02 aplicados:** **39 lotes** (`G2-B01..G2-B06`, `G2-B08..G2-B40`)
- **Relações GEM-02 aplicadas:** **200** (`rel-gem02-01` a `rel-gem02-200`)
- **Conjuntos temáticos GEM-02 aplicados:** **44** (`group-gem02-*`)
- **Regiões no catálogo:** **33** (`4` novas: `QH`, `XJ`, `NM`, `XZ`) | **Cidades novas GEM-02:** **45**
- **Candidatos em `research/gemini/DISCOVERIES.json`:** **55 promovidos**, **298 restantes** para `G2-B41+`

## Próxima Ação para Retomada (`G2-B41+` / `G2-B07`)

1. **Continuar promoção de candidatos (`G2-B41+`):** Ler `research/gemini/DISCOVERIES.json` filtrando `status == "candidate_unverified"` (298 restantes), pesquisar via `search_web`, salvar em `research/gemini/batches/G2-B41.json` e aplicar diretamente via `python scripts/import_package.py research/gemini/batches/G2-B41.json --apply`.
2. **Executar `G2-B07` fora da VPN restritiva:** Preencher fotografias licenciadas (Wikimedia Commons) e coordenadas WGS84 pendentes diretamente nos arquivos em `data/experiences/`.
3. **A cada 5 lotes:** Rodar `python scripts/validate.py`, `python scripts/validate_images.py`, `python scripts/build.py`, `python scripts/validate.py --published` e `python -m unittest discover -s tests`.
