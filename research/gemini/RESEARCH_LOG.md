# RESEARCH_LOG — OPERAÇÃO GEM-02

Registro cronológico e cumulativo de execução da **OPERAÇÃO GEM-02** (Censo Temático Nacional de Experiências na China, base local `C021` + `GEM-01`, diretório isolado `C:\Users\igor.duarte\Documents\GEM-02`).

## Sumário Executivo (`G2-C33`)

- **Checkpoint atual:** `G2-C33` (2026-12-21)
- **Lotes concluídos e validados:** **32 lotes** (`G2-B01` a `G2-B06` e `G2-B08` a `G2-B33`)
- **Lote adiado por bloqueio técnico:** `G2-B07` (enriquecimento de imagens Wikimedia Commons e coordenadas WGS84 — bloqueio HTTPS direto na VPN corporativa)
- **Experiências novas GEM-02:** **202** (IDs regionais `810–899`, 0 colisões e 0 duplicatas frente a `C021` [237] + `GEM-01` [8])
- **Total projetado do atlas:** **447 experiências** (`237 C021 + 8 GEM-01 + 202 GEM-02`)
- **Relações novas:** **175** (`rel-gem02-*`)
- **Conjuntos temáticos novos:** **44** (`group-gem02-*`)
- **Regiões novas criadas:** **4** (`QH`, `XJ`, `NM`, `XZ`), elevando o atlas de 29 para **33 regiões** (100% tocadas pela GEM-02)
- **Banco de candidatos adicionais (`DISCOVERIES.json`):** **353 candidatos** documentados (`status: "candidate_unverified"`) em 33 regiões e 39 frentes
- **Validação cumulativa (`validate_gem02.py`):** **100% aprovada (`rc=0`)** em todos os 32 lotes + `gem02-consolidated.json` (`import_package.py` dry-run/apply, `validate.py`, `validate_images.py`, `build.py`, `validate.py --published`, `unittest`)

---

## Histórico de Lotes

| Lote | Escopo / Frente Temática | Experiências | Status |
| :--- | :--- | :---: | :--- |
| `G2-B01` | Pequim (industrial, Guerra Fria, aviação, ferrovia, ciência) | 8 | Validado (`rc=0`) |
| `G2-B02` | Xangai e Delta do Yangtzé (brutalismo, indústria, arte, cinema) | 8 | Validado (`rc=0`) |
| `G2-B03` | Sudoeste — Chongqing, Sichuan, Guizhou, Yunnan (incl. correção `GZ-810` → Museu Provincial de Guizhou) | 6 | Validado (`rc=0`) |
| `G2-B04` | Grande Baía — Guangdong e Hong Kong (engenharia, cinema, cotidiano, subculturas) | 6 | Validado (`rc=0`) |
| `G2-B05` | Fronteiras Ocidentais e Norte — Qinghai (`QH`), Xinjiang (`XJ`), Mongólia Interior (`NM`), Tibete (`XZ`) | 8 | Validado (`rc=0`) |
| `G2-B06` | Regiões sub-representadas — Liaoning, Jilin, Guangxi, Anhui, Hainan, Macau | 6 | Validado (`rc=0`) |
| `G2-B07` | Enriquecimento de mídia (Wikimedia Commons) e coordenadas WGS84 | 0 | **Adiado** (bloqueio VPN HTTPS) |
| `G2-B08` | Patrimônio industrial nacional (Wuhan, Daqing, Anshan, Jingdezhen, Shantou, Tianjin) | 6 | Validado (`rc=0`) |
| `G2-B09` | Guerra Fria, Terceira Frente e bases científicas/militares | 6 | Validado (`rc=0`) |
| `G2-B10` | Automação, robótica, aeroespacial e manufatura avançada | 6 | Validado (`rc=0`) |
| `G2-B11` | Engenharia ferroviária, pontes monumentais e transporte público | 6 | Validado (`rc=0`) |
| `G2-B12` | Arquitetura brutalista, modernismo socialista e urbanismo | 6 | Validado (`rc=0`) |
| `G2-B13` | História da ciência, astronomia, água e instrumentação | 6 | Validado (`rc=0`) |
| `G2-B14` | Artes marciais, templos marciais e escolas tradicionais | 6 | Validado (`rc=0`) |
| `G2-B15` | Cinema experimental, estúdios históricos e cultura audiovisual | 6 | Validado (`rc=0`) |
| `G2-B16` | Filosofia, budismo, taoismo, confucionismo e escolas clássicas | 6 | Validado (`rc=0`) |
| `G2-B17` | Arqueologia regional pouco conhecida (Hemudu, Niuheliang, Liangzhu/Yinxu complementares) | 6 | Validado (`rc=0`) |
| `G2-B18` | História militar, política, Xibaipo, Zunyi e Revolução | 6 | Validado (`rc=0`) |
| `G2-B19` | Livrarias independentes, bibliotecas e campi universitários históricos | 6 | Validado (`rc=0`) |
| `G2-B20` | Urbanismo cyberpunk, exploração noturna e festivais de lanternas 2027 | 6 | Validado (`rc=0`) |
| `G2-B21` | Música independente, livehouses (DDC, VOX, Yuyintang, Mao, School) e subculturas urbanas | 6 | Validado (`rc=0`) |
| `G2-B22` | Teatro, óperas regionais (Kunqu, Yueju, Chuanju, Qinqiang, Cantonesa) e manifestações tradicionais | 6 | Validado (`rc=0`) |
| `G2-B23` | Gastronomia regional, mercados populares e antropologia alimentar | 6 | Validado (`rc=0`) |
| `G2-B24` | Geologia, carste, desfiladeiros e paisagens extraordinárias | 6 | Validado (`rc=0`) |
| `G2-B25` | Fauna, reservas Ramsar (Mai Po) e conservação ecológica | 6 | Validado (`rc=0`) |
| `G2-B26` | Cotidiano chinês, casas de chá, praças e cultura de bairro | 6 | Validado (`rc=0`) |
| `G2-B27` | Rota da Seda, grutas, oásis e intercâmbio euro-asiático | 6 | Validado (`rc=0`) |
| `G2-B28` | Eventos confirmados de fevereiro e março de 2027 (Ano-Novo Lunar 06/02/2027) | 6 | Validado (`rc=0`) |
| `G2-B29` | Experiências obscuras, nichos técnicos e acervos inesperados | 6 | Validado (`rc=0`) |
| `G2-B30` | Auditoria de cobertura regional (Hebei, Ningxia, Fujian, Jiangxi, Shandong, Shanxi) | 6 | Validado (`rc=0`) |
| `G2-B31` | Expansão autônoma — Pequim e Xangai (museus sem reserva, arquitetura, memória) | 6 | Validado (`rc=0`) |
| `G2-B32` | Expansão autônoma — Sul e Sudoeste (Guangdong, Sichuan, Chongqing, Yunnan, Hunan) | 6 | Validado (`rc=0`) |
| `G2-B33` | Expansão autônoma — Fechamento de lacunas nacionais e consolidação `G2-C33` | 6 | Validado (`rc=0`) |

---

## Correções e Auditorias Registradas

1. **Duplicata detectada e eliminada (`GZ-810`):** A auditoria automatizada de nomes chineses (`zh`) detectou colisão entre o rascunho inicial de `GZ-810` e `GZ-005` (`贵州省地质博物馆`). `GZ-810` foi substituído em `G2-B03.json` por `贵州省博物馆` (Museu Provincial de Guizhou), com atualização das relações `rel-gem02-21`, `rel-gem02-26` e do conjunto `group-gem02-paleontology-geology`.
2. **Auditoria final de duplicatas (`G2-C33`):** Verificação exata e por substring em chinês (`name.zh`) e por `id` de todas as 202 fichas GEM-02 contra as 237 fichas de `C021` + 8 fichas de `GEM-01` (245 existentes) e contra si mesmas: **0 colisões de ID, 0 correspondências exatas em chinês, 0 duplicatas internas e 0 correspondências parciais**.
3. **Ajustes de contrato de schema corrigidos durante a produção:**
   - `foreign_visitor_access`: `"open"` → `"allowed"` (`G2-B12`, `G2-B13`).
   - `entity_type`: `"architecture"` → `"architectural_complex"` (`G2-B13`).
   - `visit.event_date`: formato estrito `YYYY-MM-DD` (com intervalo completo preservado em `visit.seasonality`, `G2-B19`/`G2-B20`).
   - `sources[].source_type`: `"news"` → `"reference"` (`G2-B19`/`G2-B20`).
4. **Integridade do repositório oficial:** `git status --short` em `c:\Users\igor.duarte\Documents\projeto-grande-muralha` verificado e confirmado limpo (0 arquivos modificados ou não rastreados).


---

## Integração Direta no Repositório Oficial e Expansão `G2-B34` a `G2-B40` (`G2-C40`, 2026-12-21)

- **Diretório oficial permanente:** `C:\Users\igor.duarte\Documents\projeto-grande-muralha` (branch local `research/censo-china-20261221`, sem `commit`/`push`/`merge`/`reset`/`clean`).
- **Backup preservado:** `C:\Users\igor.duarte\Documents\GEM-02` mantido intacto.
- **Migração aplicada via `scripts/import_package.py --apply`:** `GEM-01` (8 fichas) + `GEM-02` `G2-C33` (202 fichas) = **447 fichas** integradas diretamente em `data/experiences/`, `data/regions/`, `data/cities/`, `data/relations/` e `data/clusters/`.
- **Controles do Risco em `research/`:** preservados intactos; controles Gemini centralizados em `research/gemini/`.
- **Expansão direta no repositório (`G2-B34` a `G2-B40`, +56 fichas → 503 experiências totais no atlas):**
  - `G2-B34` (8): `BJ-854` Estação de Pequim (1959, WGS84), `BJ-855` Palácio Cultural das Nacionalidades (1959), `SH-831` Museu do Vidro (WGS84), `SH-832` Museu das Telecomunicações, `HB-819` VLT Suspenso GoA4 Optics Valley, `CQ-817` Crown Escalator & Elevador Kaixuan, `HK-817` HK Science Museum, `MO-812` Centro de Ciência de Macau (I. M. Pei).
  - `G2-B35` (8): `HK-818` Rua Apliu, `HK-819` Broadway Cinematheque & Kubrick, `SH-833` SCoP West Bund, `SH-834` Orla Pós-Industrial de Yangpu, `CQ-818` Metrô Hongtudi (94,47 m), `CQ-819` Testbed 2 Eling, `HN-813` Museu Xie Zilong, `NM-812` Museu de Ordos (MAD) / Kangbashi.
  - `G2-B36` (8): `JS-817` Museu da Muralha de Nanquim & Porta Zhonghua, `LN-814` Forte Dongjiguanshan / Lüshun (`restricted`), `MO-813` Fortaleza da Guia & Túneis Militares, `GD-826` Museu da Guerra do Ópio & Fortes de Humen, `BJ-856` Templo Wuta / Museu de Pedra, `BJ-857` Zhoukoudian (WGS84), `SN-816` Museu Hanguangmen, `SN-817` Museu do Bronze de Baoji (*He Zun*).
  - `G2-B37` (8): `TJ-813` Museu Beijiang / Hoangho Paiho (1914, Teilhard de Chardin), `GD-827` Forno Nanfeng (500 anos), `GD-828` Nantou Ancient City, `MO-814` Estaleiros Lai Chi Vun, `HB-820` Museu de Jingzhou, `HB-821` Museu de Suizhou (Marquês Yi de Zeng), `SN-818` Palácio Daming, `HE-812` Estação Solar & Nova Área de Xiong'an.
  - `G2-B38` (8): `BJ-858` Museu da Grande Muralha Badaling (reaberto 24/10/2026, aberto segundas!), `BJ-859` Museu da Mídia CUC (`restricted` / fecha férias de inverno), `GD-829` Estação Subterrânea Futian, `SH-835` Balsa 2 CNY Huangpu (Dongjin/Dongfu), `HK-820` Peak Tram 1888, `HK-821` PMQ 1951, `NX-811` Estúdio Zhenbeibu, `CQ-820` Contratorpedeiro 166 Jianchuan.
  - `G2-B39` (8): `AH-812` Museu Histórico USTC (`restricted`), `SC-819` Centro de Lançamento de Xichang (`restricted`), `HB-822` Mina de Ferro de Daye / Huangshi, `CQ-821` Raffles City Crystal Skybridge, `CQ-822` Museu de História Natural de Chongqing (sem reserva), `SH-836` M50 Moganshan Rd, `HN-814` China Power Valley CRRC Zhuzhou (`unknown`), `QH-812` Parque General Building Golmud.
  - `G2-B40` (8): `BJ-860` Museu da Agricultura (1959), `BJ-861` Túmulo Subterrâneo Dingling (40 CNY inverno), `AH-813` Túnel Militar Subterrâneo de Cao Cao (Bozhou), `CQ-823` Mirante Nanshan Yikeshu, `HK-822` Hong Kong Heritage Museum (Mostra 25 anos HKFA até 29/03/2027), `SH-837` Bairros Shikumen Bugaoli & Jianyeli, `XZ-812` Ferrovia Qinghai–Tibete (5.072 m, `restricted`), `HI-811` Centro de Ciência Espacial de Wenchang (`allowed` para estrangeiros).
