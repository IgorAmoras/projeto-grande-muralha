# GEM-04 · Bloqueios e Pendências Residuais Honestas (`BLOCKERS.md`)

Atualizado em: 2026-12-22 (`G4-B059` — Fechamento 33/33 regiões)

## 1. Acesso HTTPS Direto no Terminal Python
- **Diagnóstico observado:** `urllib.request.urlopen` para domínios externos no shell do workspace sofre `TimeoutError` devido à política de rede/VPN corporativa (mantido sem contorno).
- **Contorno legítimo adotado:** `search_web` e subagente `browser` sobre Wikidata, Wikimedia Commons, Wikipedia e OpenStreetMap.

## 2. Coordenadas Mantidas Honestamente como `null` (`13/726` · `98,21%` coberto)
- **`BJ-864`, `BJ-870`, `HK-021`, `SC-019`, `SC-023`:** experiências temáticas/itinerantes sem endereço pontual único ou com pontos distribuídos.
- **`GZ-815`, `HB-828`, `LN-007`, `LN-009`, `SH-840`, `SH-843`, `SN-827`, `TJ-004`:** ausência de pino exato inequívoco no Wikidata/OSM sem recorrer a centroides municipais/distritais ou homônimos ambíguos.

## 3. Ausência Honesta de Fotografias Verificáveis no Wikimedia Commons (`67/726` · `90,77%` coberto)
- `AH-003, AH-815, BJ-007, BJ-818, BJ-819, BJ-833, BJ-864, BJ-865, BJ-866, BJ-870, BJ-872, BJ-878, CQ-815, CQ-819, CQ-823, CQ-825, GD-833, GS-005, GS-816, GZ-815, HA-811, HB-004, HB-814, HB-828, HL-003, HL-818, HL-819, HL-828, LN-007, LN-009, LN-810, LN-815, LN-816, LN-817, LN-820, LN-823, NM-811, NM-817, NX-005, QH-812, QH-815, SC-813, SC-818, SC-826, SC-827, SD-813, SD-815, SD-816, SH-012, SH-818, SH-838, SH-839, SH-840, SH-841, SH-843, SH-849, SH-854, SH-855, SN-007, SN-825, SN-827, TJ-816, XJ-818, YN-818, ZJ-817, ZJ-822, ZJ-823` (candidatos ambíguos ou fora de entidade foram rejeitados em `IMAGE_AUDIT.json`).

## 4. Acesso de Estrangeiros (`28/726` mantidos `unknown` · `661` `allowed` · `37` `restricted`)
- Mantidos honestamente como `unknown` onde não há regra publicada verificável de recepção a passaporte estrangeiro (`HB-004, HB-828, HL-003, HL-811, HL-819, HL-830, HN-814, JL-002, JL-003, JL-810, JL-812, JL-817, JS-825, LN-007, LN-811, NM-815, NM-820, QH-815, SC-012, SC-014, SC-814, SN-007, SN-009, SN-010, SN-820, ZJ-810, ZJ-812, ZJ-817`).

## 5. Outras Lacunas Residuais Documentadas
- `missing_opening_hours: 1` (`BJ-007`); `missing_cost_min: 10`; `missing_cost_max: 14`; `missing_reservation_required: 21`; `missing_best_time: 15`; `fewer_than_2_sources: 3`; `time_hours.*` preservado `null` em `440` fichas sem origem documental fixa.
