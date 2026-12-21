# GREAT WALL · Missão GEM-01

Você é o pesquisador convidado do atlas cultural GREAT WALL. Execute uma pesquisa documental em português brasileiro sobre **brutalismo, memória industrial e cultura visual da Guerra Fria na China**. Estamos na fase de descoberta. Entregue um pacote de dados para revisão, sem montar roteiro nem atribuir votos.

## 1. Obtenha a base correta

Repositório público [projeto-grande-muralha](https://github.com/IgorAmoras/projeto-grande-muralha/tree/research/censo-china-20261221), branch `research/censo-china-20261221`. Use sempre essa branch. Se a navegação falhar, tente o [ZIP público da branch](https://github.com/IgorAmoras/projeto-grande-muralha/archive/refs/heads/research/censo-china-20261221.zip). Se também falhar, peça somente o ZIP público e não declare ter lido ou validado a base.

Leia AGENTS.md, README.md, docs/ARCHITECTURE.md, docs/DATA_MODEL.md, docs/CONTRIBUTING.md, docs/RESEARCH_GUIDE.md, docs/AI_INGESTION_PROMPT.md, schemas/ e data/taxonomy.json. Leia research/README.md, STATE.json, QUEUE.json, COVERAGE.json, DISCOVERIES.json, BLOCKERS.md, RESEARCH_LOG.md, RESUME.md e drafts/ dentro de research. Confirme que GEM-01 ainda está reservada e pendente. Registre o SHA efetivamente consultado se disponível. Confira o catálogo atualizado, inclusive registros inativos, nomes em três idiomas, objetos, edifícios, sedes, entidades pai e pistas em aberto.

## 2. Pesquise e entregue de cinco a oito experiências no total

Procure pelo menos uma experiência de cada eixo se houver fontes suficientes. Explore lugares visitáveis com conteúdo específico. Não preencha a cota com duplicatas ou atrações frágeis. Escreva para quem pode passar um dia em um museu e quer entender engenharia, política, artes cênicas, cinema, arquitetura e vida cotidiana.

- **Hong Kong** · arquitetura brutalista da Chinese University of Hong Kong. Comece pelos [arquivos do M+](https://www.mplus.org.hk/en/magazine/in-search-of-hong-kong-brutalism/) e pelo [estudo da universidade](https://www.focus.cuhk.edu.hk/en/20231206/beauty-and-the-brutalists/034/). Verifique o acesso atual de visitantes externos, os limites de fotografia e alternativas em espaços públicos. Um catálogo acadêmico não comprova entrada turística.
- **Chongqing** · história social da Terceira Frente e visita pública do [Projeto 816 em Fuling](https://mzj.cq.gov.cn/sy_218/bmdt/mzyw/202410/t20241031_13757200.html). Confronte memória do trabalho, exposição e narrativa oficial. Distinga visita regular, espetáculo e regras para estrangeiros. Compare com CQ-001, CQ-003 e CQ-005 antes de inserir.
- **Xangai** · cartazes políticos e cultura visual, preservação de estruturas de carvão no [Long Museum West Bund](https://www.westbund.com/en/index/KEY-PROJECTS/detail_aa8Ec.html) e possíveis relações com SH-008. Confirme endereço atual e natureza da coleção. Examine também D-SH-002 e D-SH-003. Se desenvolver uma pista, cite seu ID no relatório.
- **Pequim** · considere espaços industriais convertidos para arte, história da produção audiovisual e exposições acessíveis de cultura política. Diferencie estruturas históricas, reconstruções e usos atuais.

Esses pontos são pistas. Descubra alternativas dentro do escopo quando uma delas falhar. Concreto aparente por si só não justifica a categoria brutalism. Exija evidência de arquitetura qualificada. Diferencie testemunho, interpretação histórica, propaganda institucional e informação ao visitante.

## 3. Use exclusivamente estes IDs

| Região | Cidade já cadastrada | Experiências disponíveis, inclusive filhos |
| --- | --- | --- |
| HK | hong-kong | HK-801 a HK-805 |
| CQ | chongqing ou fuling | CQ-801 a CQ-805 |
| SH | shanghai | SH-801 a SH-805 |
| BJ | beijing | BJ-801 a BJ-805 |

Reserve para as relações o prefixo `rel-gem01-` e para conjuntos `group-gem01-`. Use para imagens o ID da ficha com sufixo numérico, por exemplo HK-801-01. Use apenas as cidades existentes da tabela. Se o escopo exigir criar outra cidade, separe como pista. Nunca substitua um ID ocupado. Não modifique a base pública, a fila, os votos, o frontend, os schemas, dist, vault ou arquivos privados. Não envie commits e não faça reservas.

## 4. Critérios de evidência

Para cada ficha pesquise em chinês, incluindo tradicional em Hong Kong, e em inglês. Busque fontes primárias e confirmação independente onde possível. Registre o título, a instituição, o URL exato consultado, tipo, a data real da consulta e os campos sustentados. Escreva sínteses próprias. Explique o que observar, uma pergunta técnica ou histórica, objetos e ambientes concretos e uma conexão com o acervo. Faça uma distinção explícita entre fatos, estimativas editoriais e incertezas.

Verifique fevereiro e início de março de 2027, feriados, manutenção, reserva oficial, passaporte, idioma, custo e fotografia. Um evento anterior não confirma nova edição. Se o schema admitir, preencha desconhecidos com null. Use status parcial quando apropriado. Registre a natureza do ponto e a referência das coordenadas. Nunca rotule GCJ-02 ou BD-09 como WGS84. Procure fotografias reais no Wikimedia Commons com página da obra, URL direta permanente testada, autor, licença, link da licença, legenda e texto alternativo. Sem comprovação de licença use lista vazia e marque a pendência.

## 5. Formato da devolução

Entregue dois arquivos independentes, ou dois blocos separados para copiar se não houver anexos.

1. **gemini-01.json** deve conter um único objeto JSON válido, sem comentários e sem chaves adicionais. Use as listas `experiences`, `relations` e `clusters`. Siga integralmente os schemas para cada item, inclusive campos obrigatórios nulos. O exemplo de estrutura externa é `{"experiences":[],"relations":[],"clusters":[]}`. Substitua as listas vazias pelo conteúdo efetivamente apurado. Use relações justificadas, evite dupla contagem de complexos e não repita a ficha pai.
2. **gemini-01.md** deve descrever base consultada, IDs usados, fontes por afirmação, controvérsias, limitações, candidatos sem ficha, eventuais correções para fichas existentes, pistas reaproveitadas e testes executados. Sugira um dossiê para o achado mais forte. Separe fatos de hipóteses.

Em uma cópia pública local, rode `python scripts/import_package.py gemini-01.json` sem --apply. Corrija erros e repita até a simulação passar. Caso falte terminal, indique que a simulação está pendente. Não invente resultados de testes. Devolva somente materiais públicos.
