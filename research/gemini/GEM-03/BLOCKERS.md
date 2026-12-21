# GEM-03 · Bloqueios Técnicos e Pendências Operacionais

Atualizado em: 2026-12-21 (`G3-C032`)

## 1. Status Atual dos Scripts de Construção e Validação
- `python scripts/validate.py` → **OK · 726 fichas · 0 registros de voto**
- `python scripts/build.py` → **OK · regenerado com sucesso para 726 fichas (`dist/` e `vault/`)**
- `python scripts/validate.py --published` → **OK · 726 fichas · 0 registros de voto**
- `python scripts/validate_images.py` → **OK · 228 referências · 0 locais · 228 remotas**
- `node tests/client.js` → **OK** (catálogo, filtros, fichas, preferências 1–10, descoberta, planejamento, cenários, grafo agrupado/local/global expandido 500+/filtrado/escala 1.500+ nós)
- `python -m unittest discover -s tests` → **OK · 5 testes executados sem falhas**

## 2. Acesso Direto à Wikimedia Commons e Coordenadas WGS84 via Ambiente Corporativo
- **Diagnóstico observado:** O ambiente corporativo conectado via VPN restringe solicitações diretas automatizadas de rede para download/verificação de mídia externa e geocodificação direta em WGS84.
- **Conduta adotada:** Em respeito absoluto ao contrato (`AGENTS.md` e Seção 22), todas as novas fichas preservam `images: []` (`532` fichas sem imagem no catálogo) e `coordinates.latitude: null / longitude: null` (`577` fichas sem WGS84 verificado), evitando copiar coordenadas GCJ-02/BD-09 de mapas chineses rotuladas falsamente como WGS84 ou cadastrar fotografias sem licença/URL validada.

## 3. Fechamentos e Restrições Críticas Descobertas ou Confirmadas para Fev–Mar 2027
- **Proibição ou restrição rigorosa a estrangeiros:** Cidade Atômica de Jinyintan / Base 221 (`QH-817`, vedada a passaportes estrangeiros); Cidade das Duas Bombas em Zitong (`SC-826`, restrição severa/aprovação formal prévia); Reserva Nacional de Gaoligongshan (`YN-819`, exige aprovação administrativa prévia municipal/florestal); Ilha da Ciência / Tokamak EAST em Hefei (`AH-811`, sem acesso avulso em fevereiro — apenas Dia Público da Ciência em maio ou ofício formal); Estaleiro Jiangnan (`SH-839`); Estação de Xinglong (`HE-815`); Síncrotron SSRF (`SH-848`); Supercomputador de Changsha (`HN-815`); iFlytek (`AH-815`); Zhongguancun Demo Center (`BJ-865`); regime TTP + guia (e provável janela de fechamento pré-março) no Tibete (`XZ-810`, `XZ-813`, `XZ-814`, `XZ-815`, `XZ-816`).
- **Fechamentos permanentes / mudanças reais de endereço:** `Beijing Kubrick Bookstore (MOMA)` fechada em 05/10/2025; `Hangzhou Oneway Space (JoyCity)` fechada em 26/07/2026; filial Fangqin de `Chengdu Little Bar` encerrada (permanece Yulin).
- **Cortes sazonais em fevereiro:** Longmen Night Tour fechado até fim de fev (`HA-005`); Cinco Picos de Wutai interditados (`SX-815`); Portão Norte de Zhangye Danxia fechado para obras (`GS-003`); Grande Salão do Povo / Tiananmen com restrições severas no início de março (*Duas Sessões*); Museu Agrícola Dongfanghong (`HA-818`) fechado aos sábados/domingos/feriados; Festival de Lanternas de Zigong (`SC-014`) fechado na véspera do Ano Novo Chinês.
