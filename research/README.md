# Censo da China · relatório de passagem

**21 de dezembro de 2026 · C021** · Dados consolidados em [C020](batches/C020.json). Fase de descoberta. A coleta está pausada para coordenação. Este checkpoint sincroniza as projeções e organiza o trabalho em aberto. Não acrescenta experiências ao catálogo.

[Instruções para o Gemini](GEMINI.md) · [Como retomar](RESUME.md) · [Estado](STATE.json) · [Fila](QUEUE.json) · [Cobertura](COVERAGE.json) · [Pistas](DISCOVERIES.json) · [Diário](RESEARCH_LOG.md) · [Bloqueios](BLOCKERS.md) · [Rascunhos](drafts/README.md)

## O que mudou

A única branch encontrada na primeira inspeção foi main. Os quatro commits anteriores estão descritos no [diário](RESEARCH_LOG.md). Os sete arquivos de controle ainda não existiam. A reconstrução da [base pública](https://github.com/IgorAmoras/projeto-grande-muralha/commit/21aab8f956063e0ac5371ca0ac15c9ba9ec6dcfe) reproduziu o HTML original. O [C000](https://github.com/IgorAmoras/projeto-grande-muralha/commit/c03329cd1f5a5db41ade5270c634ef3c8211e4b2) iniciou a fila, o cálculo de cobertura e as conferências na branch research/censo-china-20261221. A integração seguiu a ordem de validação dos lotes paralelos.

| Indicador | Base | C021 | Variação |
| --- | ---: | ---: | ---: |
| Regiões com fichas | 2 | 29 | +27 |
| Localidades cadastradas | 12 | 110 | +98 |
| Fichas totais | 50 | 237 | +187 |
| Fichas sem pai, incluindo eventos | 49 | 230 | +181 |
| Experiências sem pai, excluídos eventos | 48 | 221 | +173 |
| Fichas vinculadas, incluindo eventos | 1 | 7 | +6 |
| Eventos em qualquer nível | 2 | 13 | +11 |
| Relações editoriais | 9 | 145 | +136 |
| Conjuntos | 18 | 77 | +59 |
| Registros de fonte | 92 | 872 | +780 |
| URLs distintas de fontes | 42 | 786 | +744 |
| Fotografias remotas referenciadas | 54 | 214 | +160 |
| Referências WGS84 | 37 | 138 | +101 |

A soma sem sobreposição é **221 experiências principais + 3 subexperiências + 13 eventos**. Nove eventos são raiz e quatro são filhos. Há 105 candidatos na fila de descobertas. As 12 fichas em preparação podem coincidir com candidatos. As fontes incluem o inventário inicial. URLs diferentes podem pertencer à mesma instituição. Nenhuma cópia de foto foi incorporada ao repositório. Uma referência WGS84 pode representar uma câmera ou o centro de um sítio.

As 50 fichas originais permanecem no catálogo. O [lote C014](batches/C014.json) aprofundou 13 fichas, sendo sete localizações em Shaanxi, quatro nomes de exposições em Xangai e duas festas anteriores ao censo, HK-022 e SC-014. As demais revisões do material inicial continuam na fila.

## Achados e perguntas para explorar

- [Lanzhou e a Rota da Seda](sources/gs.md) · GS-005 reúne dois documentos de madeira com postos e distâncias. Como unir as duas sequências sem contar duas vezes o mesmo trecho?
- [Changchun](sources/hl.md) · o antigo complexo imperial de Puyi chegou a abrigar a escola técnica da FAW. O que uma sala de corte reconstruída revela ou omite sobre os outros ocupantes?
- [Guangzhou](sources/gd.md) · a fabricante associa a fundição a 167 componentes e divulga inspeção visual. O que provaria que as medições voltam ao processo? Verificar acesso com passaporte antes de contar com a visita.
- [Yuanyang](sources/yn.md) · uma negociação de direitos de água pode ganhar forma em entalhes de madeira. O dossiê distingue o acordo da vazão efetivamente obtida.
- [Pequim](sources/bj.md) · a galeria dos relógios permite estudar um autômato calígrafo. A exibição da peça e as demonstrações precisam de confirmação.
- [Xangai](sources/sh.md) e [calendário de inverno](sources/inverno.md) · distinguir temporada divulgada, horário de cada dia e acesso. A mostra de som foi anunciada até 14/02/2027. O fim calculado do evento de Yuyuan depende de confirmação.

## Hipóteses de viagens dentro da viagem

| Pergunta | Fichas para comparar |
| --- | --- |
| Como se mede o céu antes da eletrônica? | HA-007, BJ-003, JS-003, GZ-001 |
| Quem controla a água? | SC-011, YN-003, CQ-001, HB-002 |
| Como o conhecimento circula? | HA-003, HN-003, GS-005, BJ-004, ZJ-007 |
| O que acontece a uma fábrica quando a produção termina? | LN-001, TJ-001, FJ-004, JX-002, SH-008 |

São comparações temáticas. A execução em um dia, as conexões ferroviárias e a sequência de cidades permanecem em aberto.

## Registro de entregas

Os manifestos registram os IDs e as referências. A coluna de total acumula somente inserções. As projeções foram geradas pelo código do projeto. C007 e C014 publicaram versões intermediárias. C021 atualiza o HTML e o cofre para C020.

| Lote | Dossiê | Novas | Total | Commit |
| --- | --- | ---: | ---: | --- |
| [C001](batches/C001.json) | [Shaanxi](sources/sn.md) | 10 | 60 | [45a51788](https://github.com/IgorAmoras/projeto-grande-muralha/commit/45a517881d8c797bbcf158224916df316b413010) |
| [C002](batches/C002.json) | [Hunan](sources/hn.md) | 10 | 70 | [664060be](https://github.com/IgorAmoras/projeto-grande-muralha/commit/664060bed6516fa294a3a24b7d6d0e8caef1476d) |
| [C003](batches/C003.json) | [Henan](sources/ha.md) | 10 | 80 | [50cc79b9](https://github.com/IgorAmoras/projeto-grande-muralha/commit/50cc79b918d064f4bd6cdeb3f300076bb665ef26) |
| [C004](batches/C004.json) | [Heilongjiang, Jilin](sources/hl.md) | 11 | 91 | [709ed674](https://github.com/IgorAmoras/projeto-grande-muralha/commit/709ed6746ffba4c3376c8ad3f05ca1d7937bc6f1) |
| [C005](batches/C005.json) | [Liaoning](sources/ln.md) | 10 | 101 | [e3b072f8](https://github.com/IgorAmoras/projeto-grande-muralha/commit/e3b072f875e176de09dddf5db0109e13204b407e) |
| [C006](batches/C006.json) | [Chongqing, Hubei](sources/cq.md) | 11 | 112 | [8516cb02](https://github.com/IgorAmoras/projeto-grande-muralha/commit/8516cb02208992ee48634d71419822e24d86ce3b) |
| [C007](batches/C007.json) | [Pequim](sources/bj.md) | 8 | 120 | [74cb75b0](https://github.com/IgorAmoras/projeto-grande-muralha/commit/74cb75b06ea2be81a02b47433ab51fbe3e0b7fd7) |
| [C008](batches/C008.json) | [Hebei, Tianjin](sources/he.md) | 9 | 129 | [9b75cb53](https://github.com/IgorAmoras/projeto-grande-muralha/commit/9b75cb532c5913b26715c4b74e64b4bd9c091be0) |
| [C009](batches/C009.json) | [Guangdong](sources/gd.md) | 10 | 139 | [efd84b92](https://github.com/IgorAmoras/projeto-grande-muralha/commit/efd84b92a6e477317c84870f3dacb09a2ed8af87) |
| [C010](batches/C010.json) | [Xangai](sources/sh.md) | 14 | 153 | [a502f4d5](https://github.com/IgorAmoras/projeto-grande-muralha/commit/a502f4d581cfc554df82ef06feb379286d8de958) |
| [C011](batches/C011.json) | [Jiangsu](sources/js.md) | 9 | 162 | [b120ab2d](https://github.com/IgorAmoras/projeto-grande-muralha/commit/b120ab2d744ee3ae2a1b1728418186c0f40823d4) |
| [C012](batches/C012.json) | [Shanxi](sources/sx.md) | 9 | 171 | [d6129281](https://github.com/IgorAmoras/projeto-grande-muralha/commit/d6129281cc5c7ea7b6df80088b8ca9e263955c2a) |
| [C013](batches/C013.json) | [Shandong](sources/sd.md) | 9 | 180 | [9afff545](https://github.com/IgorAmoras/projeto-grande-muralha/commit/9afff545b755e069cd462cff42e0dc0517541f6f) |
| [C014](batches/C014.json) | [Inverno, cartografia e exposições](sources/inverno.md) | 1 | 181 | [419e9619](https://github.com/IgorAmoras/projeto-grande-muralha/commit/419e9619fc6646fc24a214727192cae8c4e83f7c) |
| [C015](batches/C015.json) | [Macau](sources/mo.md) | 6 | 187 | [1d81b047](https://github.com/IgorAmoras/projeto-grande-muralha/commit/1d81b047808fac96be9e4728f580a17f6b244bee) |
| [C016](batches/C016.json) | [Zhejiang](sources/zj.md) | 8 | 195 | [21a2f029](https://github.com/IgorAmoras/projeto-grande-muralha/commit/21a2f02974debe1c1e9f227c841439ebec47c54f) |
| [C017](batches/C017.json) | [Yunnan](sources/yn.md) | 9 | 204 | [200d54e9](https://github.com/IgorAmoras/projeto-grande-muralha/commit/200d54e93ddb62216b7f684d2c0a0201dd2c464c) |
| [C018](batches/C018.json) | [Guangxi, Guizhou, Hainan](sources/gz.md) | 11 | 215 | [ec34d533](https://github.com/IgorAmoras/projeto-grande-muralha/commit/ec34d5333f403c35f832f893052bfdeca64fe0ba) |
| [C019](batches/C019.json) | [Anhui, Fujian, Jiangxi](sources/fj.md) | 11 | 226 | [351340c3](https://github.com/IgorAmoras/projeto-grande-muralha/commit/351340c3058a462f7a108dcb0cd94ef5fc0368b9) |
| [C020](batches/C020.json) | [Gansu, Ningxia](sources/gs.md) | 11 | 237 | [8c2668fc](https://github.com/IgorAmoras/projeto-grande-muralha/commit/8c2668fc78720b0d8a89053ce1dffcea75439a68) |

## Limites do levantamento

Todas as 237 fichas têm integridade estrutural validada e pesquisa parcial. Das 33 unidades do recorte de trabalho, quatro ainda não têm ficha integrada. São Qinghai, Xinjiang, Mongólia Interior e Tibete. As demais têm cobertura desigual. A distribuição por tema está em COVERAGE.json. Dos 44 temas, 43 têm ao menos uma ocorrência. Brutalismo tem zero e Guerra Fria tem uma. Esses valores medem marcação temática, sem classificar o interesse de visita.

| Campo a revisar | Fichas |
| --- | ---: |
| Acesso de estrangeiros desconhecido | 214 |
| Custo mínimo ausente | 187 |
| Horário ausente | 170 |
| Sem ponto cartográfico | 99 |
| Sem fotografia | 50 |
| Sem URL de fonte externa | 10 |

Horários e preços nem sempre se aplicam a paisagens ou práticas culturais. Há 215 disponibilidades sem verificação, 13 sazonais, oito confirmadas e uma indisponível. O campo confirmado pode se referir à temporada anunciada. Verificar exceções e limites no texto da ficha. Os testes não auditam a veracidade de cada afirmação nem a resposta HTTP de todas as fontes.

## Integridade e colaboração

O código de aplicação e os contratos foram preservados. [census.py](../scripts/census.py) recalcula contagens, verifica fila e confere o relatório de cobertura. Os testes passaram a usar o catálogo carregado para contagens, filtros e ciclos. A galeria é testada com uma ficha que tem imagem. O teste de mapa aguarda a estabilização do zoom. A saída rápida do mapa continua documentada em [BLOCKERS](BLOCKERS.md).

A [execução de C020](https://github.com/IgorAmoras/projeto-grande-muralha/actions/runs/50749071695) passou no GitHub Actions. Os comandos de reprodução estão em [RESUME](RESUME.md). As projeções são públicas e não carregam votos, perfis ou notas particulares.

**Divisão de trabalho.** A próxima frente interna permanece G12-QH. O pacote externo GEM-01 ocupa somente as faixas reservadas em [QUEUE](QUEUE.json). A reserva não comprova início ou entrega. Antes de aplicar o pacote, conferir colisões contra o estado mais recente, simular a importação, revisar evidências e manter a atualização dos arquivos de controle com uma única coordenação.
