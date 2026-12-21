# GREAT WALL · Relatório de Pesquisa GEM-01

**Brutalismo, memória industrial, Terceira Frente e cultura visual da Guerra Fria (HK, CQ, SH, BJ)**  
**Data da consulta e entrega:** 21 de dezembro de 2026  
**Fase:** Descoberta (sem montagem de itinerário e sem atribuição de votos)

---

## 1. Base consultada e conformidade de escopo

- **Repositório:** `https://github.com/IgorAmoras/projeto-grande-muralha`
- **Branch obrigatória:** `research/censo-china-20261221`
- **Commit SHA efetivamente consultado:** `d9fc67f50d203e34469531973447f21255aadeb0` (verificado idêntico ao `HEAD` remoto em `origin/research/censo-china-20261221` em 21/12/2026).
- **Estado verificado em `research/STATE.json` e `research/QUEUE.json`:** checkpoint `C021` (`237` fichas em `29` regiões e `110` cidades, `145` relações, `77` conjuntos, `214` fotografias remotas); tarefa `GEM-01` confirmada com status `pending` e faixas exclusivas reservadas (`HK-801..805`, `CQ-801..805`, `SH-801..805`, `BJ-801..805`, prefixos `rel-gem01-` e `group-gem01-`).
- **Integridade do repositório:** nenhuma alteração foi feita no repositório local oficial (`main` permaneceu limpa); toda leitura e simulação foi executada em cópia isolada extraída da branch `research/censo-china-20261221`.
- **Cobertura temática preenchida:** no checkpoint `C021`, o tema `brutalism` possuía **0 ocorrências** e `cold_war` possuía **1 ocorrência** (`LN-010`). O pacote `gemini-01.json` introduz **2 fichas qualificadas em `brutalism`** (`HK-801`, `SH-802`) e **4 novas fichas em `cold_war`** (`CQ-801`, `CQ-802`, `SH-801`, `BJ-802`), além de fortalecer `industry`, `communism`, `automation`, `cinema` e `architecture`.

---

## 2. IDs utilizados e checagem de duplicatas

### 2.1 Experiências (8 fichas dentro da cota de 5 a 8)

| ID | Região / Cidade | Título (PT) | Nome (ZH) | Eixos cobertos | Fotos licenciadas |
| --- | --- | --- | --- | --- | --- |
| `HK-801` | `HK` / `hong-kong` | Arquitetura brutalista na Universidade Chinesa de Hong Kong (CUHK) | 香港中文大學粗獷主義建築群 | Brutalismo, engenharia estrutural | `HK-801-01`, `HK-801-02` |
| `CQ-801` | `CQ` / `fuling` | Projeto Nuclear Subterrâneo 816 | 816地下核工程 | Guerra Fria, Terceira Frente, memória operária, automação histórica | `CQ-801-01`, `CQ-801-02` |
| `CQ-802` | `CQ` / `chongqing` | Complexo de Museus Jianchuan de Chongqing · Antiga Fábrica Militar nº 1 e Abrigos Subterrâneos | 重庆建川博物馆 | Patrimônio industrial-militar, Terceira Frente, reconversão em cavernas | `CQ-802-01`, `CQ-802-02` |
| `SH-801` | `SH` / `shanghai` | Centro de Arte de Cartazes de Propaganda de Xangai | 上海宣传画艺术中心 | Cultura visual e propaganda política da Guerra Fria | *Lista vazia (pendência de licença)* |
| `SH-802` | `SH` / `shanghai` | Long Museum West Bund e cais de carvão de Beipiao | 龙美术馆（西岸馆）与北票码头煤漏斗 | Concreto aparente / neo-brutalismo qualificado, reconversão industrial | `SH-802-01`, `SH-802-02` |
| `SH-803` | `SH` / `shanghai` | Museu do Cinema de Xangai *(desenvolve `D-SH-002`)* | 上海电影博物馆 | Produção audiovisual, estúdio histórico, animação e cultura visual | `SH-803-01`, `SH-803-02` |
| `BJ-801` | `BJ` / `beijing` | Parque Industrial Shougang e Alto-Forno nº 3 | 首钢园与三高炉 | Patrimônio siderúrgico socialista, reconversão monumental | `BJ-801-01`, `BJ-801-02` |
| `BJ-802` | `BJ` / `beijing` | Distrito de Arte 798 e Antiga Fábrica Eletrônica 718 | 798艺术区与原718联合厂 | Guerra Fria (RDA/Bauhaus), reconversão industrial, memória política | `BJ-802-01`, `BJ-802-02` |

### 2.2 Relações (`rel-gem01-01` a `rel-gem01-12`) e Conjuntos (`group-gem01-*`)

- **Relações criadas (12):** `rel-gem01-01` (`HK-801` → `HK-015`), `rel-gem01-02` (`HK-801` → `SH-802`), `rel-gem01-03` (`CQ-801` → `CQ-001`), `rel-gem01-04` (`CQ-801` → `CQ-003`), `rel-gem01-05` (`CQ-801` → `CQ-802`), `rel-gem01-06` (`CQ-802` → `CQ-005`), `rel-gem01-07` (`CQ-802` → `SC-008`), `rel-gem01-08` (`SH-802` → `SH-008`), `rel-gem01-09` (`SH-801` → `SH-803`), `rel-gem01-10` (`SH-803` → `JL-003`), `rel-gem01-11` (`BJ-801` → `LN-005`), `rel-gem01-12` (`BJ-802` → `SH-008`).
- **Conjuntos criados (3):**
  - `group-gem01-brutalism-concrete` (`thematic`): `HK-801`, `SH-802`
  - `group-gem01-coldwar-memory` (`historical`): `CQ-801`, `CQ-802`, `SH-801`, `BJ-802`, `LN-010`
  - `group-gem01-industrial-reuse` (`thematic`): `SH-802`, `SH-803`, `SH-008`, `BJ-801`, `BJ-802`, `CQ-003`

### 2.3 Verificação de não duplicação

- **`HK-801`** não coincide com nenhuma das 22 fichas existentes de Hong Kong (`HK-001` a `HK-022`), complementando diretamente a curadoria do Museu M+ (`HK-015`).
- **`CQ-801`** (Fuling, engenharia nuclear subterrânea da Terceira Frente) foi confrontada com `CQ-001` (Fuling, inscrições hidrológicas submersas de Baiheliang), `CQ-003` (Museu Industrial de Chongqing em Dadukou, siderurgia) e `CQ-005` (Memorial do túnel antiaéreo civil de 5 de junho de 1941 no centro): quatro sítios, programas e escalas distintos.
- **`CQ-802`** (Complexo Jianchuan de Chongqing, 24 cavernas do antigo 1º Arsenal / Fábrica Jianshe em Jiulongpo) é geograficamente e institucionalmente distinto de `SC-008` (Complexo Jianchuan de Anren, Sichuan), embora fundados pelo mesmo colecionador (Fan Jianchuan).
- **`SH-801`**, **`SH-802`** e **`SH-803`** foram confrontadas com `SH-001` a `SH-015` (em especial `SH-008` Power Station of Art e `SH-009` Liu Jiakun); nenhuma das três existia no catálogo.
- **`BJ-801`** e **`BJ-802`** foram confrontadas com `BJ-001` a `BJ-008` e com os rascunhos em `research/drafts/`; nenhuma delas existia no catálogo.

---

## 3. Análise ficha a ficha: fatos, fontes, controvérsias e limites

### 3.1 `HK-801` · Arquitetura brutalista na Universidade Chinesa de Hong Kong (CUHK)

- **Fatos documentados por fontes primárias/institucionais:**
  - Szeto Wai (司徒惠, 1913–1991) atuou como arquiteto da universidade entre 1963 e 1978, projetando o plano diretor e mais de 20 edifícios brutalistas integrados à encosta de Sha Tin, incluindo o *Science Centre* (科學館) e a *Wu Chung Library* (胡忠圖書館), com adaptação ao clima subtropical por *brise-soleil*, ventilação cruzada e concreto frisado/apicoado. Fontes: [M+ Magazine](https://www.mplus.org.hk/en/magazine/in-search-of-hong-kong-brutalism/) e [CUHK in Focus](https://www.focus.cuhk.edu.hk/en/20231206/beauty-and-the-brutalists/034/) (consultados em 21/12/2026).
  - **Acesso real de visitantes externos:** um catálogo acadêmico não equivale a acesso turístico irrestrito. As normas de acesso da CUHK estabelecem entrada pública diária de referência das 9h às 21h mediante registro de identidade (HKID ou passaporte) nas portarias com a segurança; grupos organizados precisam de autorização prévia (mínimo 5 dias úteis); ônibus internos gratuitos da universidade são restritos a alunos e funcionários, restando a caminhada ou micro-ônibus pago (referência de 7 HKD). A entrada em dormitórios, laboratórios e áreas acadêmicas restritas é vedada.
  - **Feriados de 2027 em Hong Kong:** segundo o anúncio oficial do Governo da RAEHK (`info.gov.hk`, 15/05/2026, consultado em 21/12/2026), o Ano-Novo Lunar de 2027 tem feriados gerais no 1º, 3º e 4º dias (6, 8 e 9 de fevereiro de 2027, pois o 2º dia cai no domingo).
- **Estimativas editoriais e incertezas:**
  - Durações (2h / 3,5h / 5h) são estimativas para caminhada fotográfica em encosta entre 5 e 8 edifícios.
  - Política de acesso de portaria pode mudar sem aviso em períodos de prova ou eventos universitários; reconfirmar antes da visita.
- **Alternativas em espaço público (caso o campus restrinja acesso):** ver Seção 5 (candidatos sem ficha em HK).

### 3.2 `CQ-801` · Projeto Nuclear Subterrâneo 816 (`816地下核工程`)

- **Fatos documentados por fonte oficial primária (`mzj.cq.gov.cn`, 31/10/2024, consultada em 21/12/2026):**
  - Aprovado em 1965 sob a Terceira Frente (`三线建设`) como segunda base de produção de material nuclear da China (após a Planta 404 em Jiayuguan); obras iniciadas em 1966 na vila de Baitao (`白涛镇`), que foi removida dos mapas.
  - Dimensões técnicas registradas pelo Departamento de Assuntos Civis de Chongqing: 9 andares, 24 km de túneis totais, salão do reator com 79,6 m de altura e 31,2 m de vão, 19 entradas, 18 cavernas, mais de 130 vias internas, profundidade de ~400 m na montanha e cobertura rochosa de 150 a 200 m (projetado para resistir a explosão termonuclear de 1 megaton no ar, bomba convencional de 1.000 libras e terremoto de magnitude 8).
  - O documento oficial destaca expressamente que o complexo instalou tecnologia computacional de ponta da época para monitoramento de dados do reator e gestão de automação mecânica (`机械自动化管理`).
  - Paralisado em junho de 1984 (85% de obra civil e 60% de montagem concluídos; investimento de 740 milhões de yuans), **nunca recebeu combustível nuclear** (sem risco radiológico). Desclassificado em 2002; aberto ao público em 2010.
  - **Memória social do trabalho:** mais de 60 mil participantes (incluindo mais de 20 mil soldados do Corpo de Engenharia 8342 do ELP). Correspondência restrita à caixa postal `重庆市4513信箱` sob nomes de fachada (`建新公司`, `建峰公司`). Mais de 100 soldados morreram em acidentes de escavação (explosões, desabamentos, inundação do rio Wujiang); o cemitério de mártires a 3 km reúne 76 sepulturas com idade média de 21 anos, cuja causa e local de morte permaneceram ocultos das famílias por 18 anos.
- **Controvérsias e discrepâncias verificadas:**
  - *Extensão dos túneis:* o documento oficial municipal (`mzj.cq.gov.cn`) cita **24 km**, enquanto sínteses em inglês (como a Wikipédia) costumam citar **~20 km**; provável diferença entre contabilizar apenas galerias principais ou incluir túneis auxiliares.
  - *Narrativa oficial vs. história social:* a operação turística atual separa a visita regular guiada pelos túneis e sala de controle do espetáculo teatral imersivo pago à parte (`《洞见816》`, pacote ~120 CNY vs. ingresso regular ~60–65 CNY). A historiografia independente da Terceira Frente (como Covell Meyskens, *Mao's Third Front*) enfatiza as tensões entre mobilização militarizada, privações cotidianas e memória pós-socialista que a encenação patriótica tende a suavizar.
  - *Acesso de estrangeiros:* restrito a cidadãos chineses na abertura de 2010, mas liberado após a reforma de 2016 e comercializado em plataformas internacionais; ainda assim, exige passaporte original e reconfirmação prévia por ser antigo sítio militar.
- **Limitações:** horários de inverno (referência 9h–16h30 de nov a mar) e operação no Festival da Primavera de 2027 (5 a 13/02/2027 na China continental) exigem revalidação direta antes da viagem.

### 3.3 `CQ-802` · Complexo de Museus Jianchuan de Chongqing (`重庆建川博物馆`)

- **Fatos documentados:**
  - Instalado em 24 cavernas produtivas e abrigos escavados na encosta de Jiulongpo (`九龙坡区谢家湾街道付家沟1号`), sítio do antigo 1º Arsenal do Departamento de Armamentos (para onde foi transferido o Arsenal de Hanyang durante a Segunda Guerra Sino-Japonesa) e, após 1949, da estatal Fábrica de Máquinas-Ferramenta Jianshe (`重庆建设厂`), ligada ao esforço industrial e de defesa da Terceira Frente. Fontes: site oficial `jc-museum.cn` e Wikipédia em chinês (consultados em 21/12/2026).
  - Preços de referência: ~45–50 CNY (conjunto de cavernas) e ~70 CNY (combinado com o contratorpedeiro aposentado `海军166舰`). Horário de referência: 9h–17h30.
- **Incertezas e limitações:** `foreign_visitor_access` mantido como `unknown` no JSON porque as fontes oficiais consultadas em chinês não detalham explicitamente o procedimento de compra presencial com passaporte estrangeiro (embora museus privados da rede Jianchuan costumem aceitar passaporte na bilheteria). Sinalização e legendas majoritariamente em chinês.

### 3.4 `SH-801` · Centro de Arte de Cartazes de Propaganda de Xangai (`上海宣传画艺术中心`)

- **Fatos documentados:**
  - Acervo privado iniciado em 1995 por Yang Peiming (`杨培明`), cobrindo calendários publicitários *yuefenpai* (`月份牌`, décadas de 1910–1940) e cartazes políticos de 1949 a 1979 (anos 1950, Grande Salto Adiante, Revolução Cultural e Guerra Fria).
  - **Correção crítica de endereço:** o museu **não** está mais no antigo porão residencial de 868 Huashan Road (ainda repetido em guias desatualizados). Mudou-se em 2019 para o **7º andar, Bloco Leste, Sala K, Huamin Hanzun International Plaza, 726 Yan'an West Road, Changning** (`上海市长宁区延安西路726号华敏翰尊国际广场东楼7楼K座`).
  - Operação de referência: diariamente 10h–17h, ingresso ~25 CNY pago no local, acesso livre a estrangeiros.
- **Limitações e pendências:**
  - **Fotografia de acervo:** nenhuma fotografia com licença livre comprovada foi encontrada no Wikimedia Commons até 21/12/2026; a lista `images` foi deixada vazia intencionalmente conforme o protocolo.
  - Regras internas de fotografia são historicamente restritivas; confirmar na recepção.
  - Por ser instituição privada pequena, confirmar fechamento no Festival da Primavera de 2027 (5–13/02/2027).

### 3.5 `SH-802` · Long Museum West Bund e cais de carvão de Beipiao (`龙美术馆（西岸馆）`)

- **Fatos documentados:**
  - Projetado por Liu Yichun (`Atelier Deshaus` / `大舍建筑设计事务所`) e inaugurado em 2014 no número 3398 da Longteng Avenue (Xuhui), preservando uma ponte de descarga de carvão (`煤漏斗卸载桥`) de 110 metros dos anos 1950 do antigo Cais de Beipiao (`北票码头`) e integrando-a a um sistema estrutural de abóbadas em guarda-chuva de concreto aparente moldado in loco. Fontes: [West Bund Group](https://www.westbund.com/en/index/KEY-PROJECTS/detail_aa8Ec.html), Wikidata `Q111896175` e Wikimedia Commons (consultados em 21/12/2026).
  - **Qualificação para `brutalism`:** conforme diretriz de `GEMINI.md` ("concreto aparente por si só não justifica a categoria brutalism"), a inclusão aqui é qualificada e justificada pela estrutura portante em abóbadas autoportantes de concreto cru sem revestimento que incorporam instalações técnicas e dialogam diretamente com a infraestrutura industrial de carvão de 1950 — tratada explicitamente nas notas como obra neo-brutalista contemporânea (2014) em contraste com o brutalismo histórico de `HK-801` (1963–1978).
  - **Relação com `SH-008`:** forma um par editorial direto ao longo da margem do Huangpu com a Power Station of Art (`SH-008`, antiga usina termelétrica de Nanshi), registrado em `rel-gem01-08`.
- **Limitação técnica registrada:** em 21/12/2026, o servidor oficial `thelongmuseum.org` recusou conexão direta (`WinError 10061`), de modo que o horário de inverno (ter–dom 10h–17h30, fechado às segundas) e a faixa de ingresso (100–200 CNY, variável por mostra) foram apurados via indexação recente e marcados como `availability: "unverified"` para revalidação pré-viagem.

### 3.6 `SH-803` · Museu do Cinema de Xangai (`上海电影博物馆`) — desenvolve pista `D-SH-002`

- **Fatos documentados por fonte municipal oficial (`english.shanghai.gov.cn`, atualizada em 07/12/2026, consultada em 21/12/2026):**
  - Endereço: `No. 595 North Caoxi Road, Xuhui` (terreno histórico do Shanghai Film Studio), 15.000 m².
  - Horários: terça a sexta 9h30–16h30; sábado e domingo 9h30–17h (entrada até 30 min antes); fechado às segundas exceto feriados.
  - Ingresso adulto oficial: **60 CNY**, comprável na bilheteria presencial ou pelo miniprograma WeChat (`上海电影博物馆`). Metrô Linhas 1 ou 4 até *Shanghai Indoor Stadium* (Saída 4, ~5 min a pé).
- **Relação com pistas do censo:** desenvolve integralmente **`D-SH-002`**. A pista irmã **`D-SH-003`** (*Shanghai Animation Space*, `618 Wanhangdu Road`, antigo Shanghai Animation Film Studio de 1957, aberto em operação experimental em 29/06/2026 segundo `english.shanghai.gov.cn`) foi examinada e **mantida como pista em aberto** (sem ficha própria nesta rodada) porque sua curadoria permanente, tarifas e operação regular para fevereiro de 2027 ainda não estão consolidadas.

### 3.7 `BJ-801` · Parque Industrial Shougang e Alto-Forno nº 3 (`首钢园与三高炉`)

- **Fatos documentados:**
  - Antiga siderúrgica estatal de Pequim (fundada em 1919, encerrada em Shijingshan em 2010), preservando altos-fornos, silos, torres de resfriamento e a passarela elevada sobre dutos (*Shougang High Line Park*, 8,2 km), além da rampa olímpica *Big Air Shougang* (2022).
  - Entrada no parque aberto gratuita (`0 CNY`); subida à plataforma panorâmica de 40 m do Alto-Forno nº 3 (`三高炉`) tem referência de **58 CNY** (horário de referência 10h–17h, compra via miniprograma `AI尚首钢园`). Acesso por metrô Linhas 6, 11 ou S1 até *Jin'anqiao* ou Linha 11 até *Xinshougang*.
- **Leitura crítica:** distinguir o valor real de engenharia metalúrgica preservada (altos-fornos e torres de resfriamento) das camadas comerciais e de entretenimento VR (como *SoReal Sci-Fi Park* no Alto-Forno nº 1).

### 3.8 `BJ-802` · Distrito de Arte 798 e Antiga Fábrica Eletrônica 718 (`798艺术区与原718联合厂`)

- **Fatos documentados:**
  - Construída nos anos 1950 (inaugurada em 1957) como complexo de eletrônica militar da Planta Conjunta 718 sob cooperação China–URSS–RDA; os galpões foram projetados por engenheiros da Alemanha Oriental (Dessau) na linhagem funcionalista Bauhaus, com coberturas em dente de serra (`锯齿形厂房`) voltadas ao norte para luz difusa uniforme. Slogans políticos da era Mao permanecem preservados em arcos estruturais internos.
  - Entrada nas ruas do distrito gratuita (`0 CNY`); galerias e o [UCCA Center for Contemporary Art](https://ucca.org.cn/en/visit/) funcionam tipicamente de terça a domingo (10h–18h/19h), fechando às segundas, com exposições pagas no UCCA (referência até ~100 CNY).
- **Leitura crítica:** o distrito sofreu forte gentrificação e comercialização turística desde os anos 2000; o visitante técnico deve focar nos galpões originais de 1957, nos arcos com inscrições maoistas, no UCCA e na extensão contígua de gasômetros e usina de energia do **751D·Park** (evitando duplicar 751 em ficha separada nesta fase).

---

## 4. Candidatos investigados sem ficha (descartes e pistas futuras)

| Região | Candidato | Motivo de não virar ficha em GEM-01 |
| --- | --- | --- |
| `HK` | **Lai Tak Tsuen (`勵德邨`)** | Conjunto habitacional cilíndrico brutalista de altíssimo interesse formal, mas é condomínio residencial ativo com avisos restritivos contra fotografia e entrada de turistas por privacidade dos moradores. Mantido como alternativa apenas de observação externa respeitosa. |
| `HK` | **The Mills (`南豐紗廠`, Tsuen Wan)** | Excelente reconversão de fiação têxtil de 1954 em centro têxtil/artístico (acesso público gratuito); excelente pista futura para patrimônio industrial de HK, mas não brutalista e preterida para manter o foco de HK no conjunto brutalista da CUHK (`HK-801`). |
| `CQ` | **Eling Testbed 2 (`鹅岭贰厂文创公园`)** | Antiga 2ª Fábrica de Impressão reconvertida; atualmente muito orientada a cafés e fotografia comercial, com menor densidade documental da Terceira Frente do que `CQ-801` e `CQ-802`. |
| `SH` | **Shanghai Animation Space (`D-SH-003`)** | Aberto em operação experimental em 29/06/2026 (`618 Wanhangdu Road`, antigo Shanghai Animation Film Studio de 1957). Mantido como pista em aberto até confirmação de programação e operação regular em 2027. |
| `BJ` | **Cidade Subterrânea de Pequim (`北京地下城`)** | Abrigo antiaéreo da Guerra Fria (1969–1979) sob Qianmen: **fechado ao público desde ~2008**, sem reabertura oficial confirmada. Descartado por inacessibilidade real. |
| `BJ` | **751D·Park (`751D·PARK北京时尚设计广场`)** | Antiga usina de gás e energia do mesmo complexo 718; integrado editorialmente na descrição de `BJ-802` para evitar dupla contagem de complexos adjacentes. |
| `BJ` | **Museu Nacional do Cinema da China (`中国电影博物馆`)** | Forte candidato futuro em Chaoyang para cruzar história do cinema estatal com `SH-803` e `JL-003`; deixado como pista para não exceder a cota de 8 fichas. |

---

## 5. Observações para fichas existentes (sem alteração direta)

- **`HK-015` (Museu M+):** em revisão futura de `HK-015`, vale registrar explicitamente a frente editorial e arquivística do M+ sobre arquitetura moderna e brutalista de Hong Kong (já ligada por `rel-gem01-01`).
- **`CQ-001`, `CQ-003` e `CQ-005`:** as três fichas estão íntegras; as relações `rel-gem01-03`, `rel-gem01-04` e `rel-gem01-06` articulam Fuling e Chongqing em um eixo coerente de infraestrutura subterrânea e industrial.
- **`SH-008` (Power Station of Art):** articulada com `SH-802` (`rel-gem01-08`) e `BJ-802` (`rel-gem01-12`).

---

## 6. Sugestão de dossiê para o achado mais forte

**Título proposto:** *A montanha apagada do mapa: engenharia de controle, sigilo e trabalho no Projeto 816 (`CQ-801`)*  
**Por que merece dossiê próprio em `research/sources/`:**
1. **Densidade técnica única para o perfil do viajante:** além de ser a maior escavação nuclear subterrânea da Terceira Frente (salão de 79,6 m, 24 km de túneis, proteção para 1 megaton), o documento oficial do Departamento de Assuntos Civis de Chongqing (`mzj.cq.gov.cn`) confirma a instalação de uma sala de controle computacional e automação mecânica para monitoramento do reator — um elo raro entre história da engenharia de controle/automação e geopolítica da Guerra Fria.
2. **Tensão historiográfica produtiva:** permite contrapor diretamente três camadas documentais no mesmo sítio — (a) o arquivo institucional local (`mzj.cq.gov.cn` e arquivos orais de Fuling), (b) a historiografia acadêmica sobre militarização do trabalho na Terceira Frente (Covell Meyskens) e (c) a encenação turística contemporânea (`《洞见816》`).
3. **Articulação territorial imediata:** compartilha o distrito de Fuling com `CQ-001` (Baiheliang), permitindo um dossiê comparativo sobre "duas arquiteturas subterrâneas/submersas de medição e controle em Fuling".

---

## 7. Validações e testes executados

Todas as validações abaixo foram executadas em **21/12/2026** sobre cópia isolada da branch `research/censo-china-20261221` (commit `d9fc67f50d203e34469531973447f21255aadeb0`), **sem modificar o repositório original**:

1. **Simulação oficial de importação (sem `--apply`):**
   - Comando: `python scripts/import_package.py gemini-01.json`
   - Resultado: **PASSOU (exit code 0)** — validou integralmente os schemas JSON 2020-12, referências cruzadas, intervalos de duração/custo, procedência de coordenadas WGS84 e ausência de colisões para 8 experiências, 12 relações e 3 conjuntos (23 arquivos listados em simulação).
2. **Verificação de URLs primárias e imagens Wikimedia Commons:**
   - URLs institucionais citadas em `sources` verificadas com HTTP 200 e conferência de título (`mplus.org.hk`, `focus.cuhk.edu.hk`, `info.gov.hk`, `mzj.cq.gov.cn`, `jc-museum.cn`, `westbund.com`, `english.shanghai.gov.cn`, `ucca.org.cn`, `wikipedia.org`, `wikidata.org`).
   - Imagens obtidas via API oficial `commons.wikimedia.org/w/api.php` com verificação de autor e licença CC BY / CC BY-SA. As primeiras 10 URLs diretas (`HK-801`, `CQ-801`, `CQ-802`, `SH-802`, `SH-803`) retornaram HTTP 200 em verificação `HEAD`; as 4 URLs finais (`BJ-801`, `BJ-802`) sofreram limitação de taxa (`HTTP 429` / timeout) pelo servidor da Wikimedia após requisições sequenciais, permanecendo confirmadas via metadados da API do Commons (`imageinfo`) e pendentes de rechecagem HTTP isolada ou `cache_images.py`.
3. **Bateria completa executada em cópia temporária isolada (sem alterar o repositório oficial):**
   - `python scripts/import_package.py gemini-01.json --apply` → **PASSOU** (23 arquivos gravados na cópia isolada).
   - `python scripts/validate.py` → **PASSOU** (0 avisos de lacuna em `HK-801`, `CQ-801`, `CQ-802`, `SH-802`, `SH-803`, `BJ-801` e `BJ-802`; apenas o aviso intencional `SH-801 · imagem`).
   - `python scripts/build.py` → **PASSOU** (HTML portátil e cofre Obsidian reconstruídos com sucesso).
   - `python scripts/validate.py --published` → **PASSOU** (`OK · 245 fichas · 0 registros de voto`).
   - `python scripts/validate_images.py` → **PASSOU** (`228 referências · 0 locais · 228 remotas`, acréscimo de +14 imagens licenciadas).
   - `python -m unittest discover -s tests` → **PASSOU** (`Ran 5 tests in 20.218s · OK`).
   - *Testes não executados nesta entrega:* `node tests/client.js` e `python tests/browser.py` (Playwright/Chromium — já documentado como pendente em `research/BLOCKERS.md`).
