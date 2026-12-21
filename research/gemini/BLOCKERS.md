# BLOCKERS — OPERAÇÃO GEM-02

Registro transparente de limitações técnicas reais e restrições de acesso identificadas até o checkpoint `G2-C33` (2026-12-21). Nenhuma limitação foi simulada e nenhum dado não confirmado foi inventado.

## 1. Bloqueio Técnico de Infraestrutura (VPN Corporativa)

- **Escopo:** Requisições HTTPS diretas originadas de Python/Git (`github.com`, `commons.wikimedia.org`, `en.wikipedia.org`) sofrem *timeout* na rede corporativa.
- **Impacto concreto:**
  1. **`G2-B07` (Enriquecimento de mídia e coordenadas WGS84) adiado:** Todas as 202 fichas GEM-02 mantêm `images: []`, `coordinates: {"latitude": null, "longitude": null, "system": "WGS84"}` e `research_status: "partial"`.
  2. **Sem `git push` ou sincronização remota:** Toda a operação foi executada localmente em `C:\Users\igor.duarte\Documents\GEM-02`, preservando intacto o repositório oficial `c:\Users\igor.duarte\Documents\projeto-grande-muralha`.
- **Contorno adotado sem perda de rigor:** Uso intensivo de `search_web` em mandarim e inglês para verificação factual, horários, preços, políticas de 2025–2026 e datas de eventos de 2027, mantendo estritamente `null` / `[]` onde o contrato permite dado pendente.

---

## 2. Experiências com Acesso Restrito a Estrangeiros (`foreign_visitor_access: "restricted"`, 8 fichas)

Estas fichas exigem autorização prévia, guia credenciado, anfitrião acadêmico ou têm restrição formal para portadores de passaporte estrangeiro:

| ID | Experiência | Nome em Chinês | Motivo da Restrição |
| :--- | :--- | :--- | :--- |
| `QH-811` | Memorial da Cidade Atômica de Qinghai (Antiga Base Nuclear 221) | 青海原子城纪念馆（国营221基地） | Sítio sensível ligado ao programa nuclear; verificar autorização local antes do deslocamento. |
| `XZ-810` | Palácio de Potala no Inverno (Lhasa) | 布达拉宫 | Exige *Tibet Travel Permit* (TTP) emitido via agência licenciada; entrada gratuita confirmada no *Winter Tour Tibet* (15/10/2026–15/03/2027). |
| `XZ-811` | Templo Jokhang e Circuito de Peregrinação Barkhor | 大昭寺与八廓街 | Exige *Tibet Travel Permit* (TTP) e acompanhamento de guia autorizado na Região Autônoma do Tibete. |
| `AH-811` | Ilha da Ciência de Hefei · Museu de Ciência Moderna / Tokamak EAST | 合肥科学岛与合肥现代科技馆（EAST人造太阳展区） | Acesso ao laboratório/sala de controle do EAST exige convite institucional/agendamento de grupo; museu de divulgação tem regras específicas. |
| `HK-813` | Reserva Natural de Mai Po (Sítio Ramsar) | 米埔自然保護區 | Área fechada de fronteira; exige visita guiada WWF-Hong Kong ou permissão AFCD prévia. |
| `SH-819` | Museu de Ciência e Tecnologia da Água de Xangai (Estação Yangshupu) | 上海自来水科技馆（杨树浦水厂） | Planta ativa; abertura restrita (terças-feiras com agendamento telefônico prévio). |
| `GD-819` | Campus Sul Histórico da Universidade Sun Yat-sen | 中山大学南校园（康乐园早期建筑群） | Sistema WeChat exige documento chinês; estrangeiros necessitam convite interno ou anfitrião acadêmico. |
| `BJ-841` | Museu Aeroespacial da China (CALT, Donggaodi) | 中国航天博物馆 | Localizado em complexo da Academia de Veículos de Lançamento; sujeito a controles de segurança e restrições para estrangeiros. |

*Nota adicional (`BJ-831`, Universidade de Pequim — `allowed` com ressalva):* O mini-programa WeChat aceita apenas ID chinês; visitantes estrangeiros devem solicitar entrada por e-mail (`pkuvisit@pku.edu.cn`) com pelo menos 7 dias de antecedência.

---

## 3. Experiências com Acesso a Estrangeiros Não Confirmado (`foreign_visitor_access: "unknown"`, 21 fichas)

Mantidas honestamente como `"unknown"` até verificação direta na janela de pré-viagem (final de 2026 / janeiro de 2027):

`ZJ-810`, `BJ-815`, `CQ-810`, `GZ-810`, `NM-810`, `NM-811`, `JL-810`, `HB-811`, `HL-811`, `BJ-824`, `BJ-829`, `ZJ-812`, `GZ-811`, `LN-811`, `HE-811`, `SC-814`, `BJ-840`, `BJ-844`, `SC-816`, `HN-811`, `YN-815`.

---

## 4. Pendências de Dados nos Candidatos (`DISCOVERIES.json`)

- Os **353 candidatos** registrados em `DISCOVERIES.json` estão marcados como `status: "candidate_unverified"` e **não** foram incluídos no pacote de importação `gem02-consolidated.json`. Servem exclusivamente como banco estruturado para futuras rodadas (`G2-B34+`).
