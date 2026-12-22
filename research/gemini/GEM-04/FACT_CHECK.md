# GEM-04 · Verificação Factual (`FACT_CHECK.md`)

Atualizado em: 2026-12-21 (`G4-B002`)

## Diretrizes de Rigor
1. Toda coordenada adicionada deve ter sistema explicitamente identificado (`WGS84` para Wikidata/OSM/Wikipedia/portais internacionais) e fonte externa em `sources[].supports` contendo `"coordinates"`.
2. Toda fotografia adicionada deve ter página original (`source_url`), URL direta (`remote_url`), autoria (`author`), licença (`license`), URL da licença (`license_url`) e estação (`season`) verificados antes de marcar `verified: true`.
3. Nenhuma duração, custo, horário ou acesso de estrangeiros pode ser inferido sem evidência documental.
4. `effort` (`physical`, `cognitive`, `emotional` 1..5) documenta estimativa editorial fundamentada no tipo de espaço, extensão física e densidade informacional.

## Sobreposições Institucionais Identificadas (`OVERLAPS_AUDIT.json`)
Preservar todos os IDs existentes (nunca apagar ou renumerar), documentando nas notas para evitar dupla contagem em roteiros e custos:
- `BJ-811` ↔ `BJ-876`: 中国电影博物馆 (China National Film Museum)
- `BJ-816` ↔ `BJ-875`: 北京白云观 (White Cloud Temple)
- `FJ-001` ↔ `FJ-818`: 泉州海外交通史博物馆 (Quanzhou Maritime Museum)
- `GX-004` ↔ `GX-815`: 柳州工业博物馆 (Liuzhou Industrial Museum)
- `HB-005` ↔ `HB-827`: 武当山古建筑群 (Wudang Mountains Ancient Building Complex)
- `HL-813` ↔ `HL-832`: 扎龙国家级自然保护区 (Zhalong National Nature Reserve)
- `HL-823` ↔ `HL-833`: 哈尔滨工业大学博物馆（公司街59号）(HIT Museum · Former Russian Consulate, outside main campus)
- `JX-813` ↔ `JX-817`: 景德镇中国陶瓷博物馆 (Jingdezhen China Ceramics Museum)
- `LN-010` ↔ `LN-825`: 抗美援朝纪念馆 (Memorial of the War to Resist US Aggression and Aid Korea, Dandong)
- `LN-813` ↔ `LN-826`: 沈阳张氏帅府博物馆与沈阳金融博物馆 (Marshal Zhang's Mansion & Manchurian Financial Museum)
- `NX-002` ↔ `NX-814`: 贺兰山岩画 (Helan Mountain Rock Art)
- `NX-810` ↔ `NX-813`: 宁夏博物馆 (Ningxia Museum)
- `TJ-002` ↔ `TJ-817`: 国家海洋博物馆 (National Maritime Museum of China, Tianjin)
- `TJ-810` ↔ `TJ-818`: 天津滨海图书馆 (Tianjin Binhai Library)
- `ZJ-007` ↔ `ZJ-824`: 天一阁博物院 (Tianyi Pavilion Museum, Ningbo)
- `ZJ-008` ↔ `ZJ-826`: 中国港口博物馆 (China Port Museum, Ningbo)


## Achados de Auditoria Factual — Pequim (`BJ` — `G4-B003`..`G4-B006`)
- **`BJ-857` (Zhoukoudian) corrigida (`G4-B006`)**: coordenadas anteriores `39.68333, 115.91667` estavam ~870 m a sudoeste do museu; atualizadas para `39.6890742, 115.9238148` (OSM `way/1090515814`, Museu de Zhoukoudian, 80 m da Localidade 1 em `Q499552`).
- **`BJ-878` (fRUITYSPACE) marcada como `unavailable` (`G4-B006`)**: fechamento definitivo em 2025 confirmado por ArtAsiaPacific, MCLC (Ohio State Univ.) e Navelgazers por vencimento de contrato/pressão econômica.
- **Reclassificações e correções de acesso estrangeiro e reservas**:
  - `BJ-007` (Antigo Museu da Rede de Telecomunicações / China Unicom Luomashi 9): corrigido para `restricted` (unidade interna sem acesso avulso).
  - `BJ-862` (Xiaomi EV Super Factory): corrigido de `unknown` para `restricted` (app Xiaomi Auto exige 身份证 e +86; estrangeiros dependem de contato local ou delegação).
  - `BJ-866` (Museu de Ciência da Universidade Tsinghua): atualizado para `allowed` com instrução oficial documentada de solicitação por e-mail (`bwb@mail.tsinghua.edu.cn`, 1–7 dias antes), mantendo alerta das férias de inverno em fev/2027.
  - `BJ-845` (Museu do PCC) e `BJ-848` (Museu da Capital): corrigidos para `reservation_required: true` com passaporte obrigatório.
  - `BJ-858` (Museu da Grande Muralha Badaling): reabertura confirmada em 24/10/2026 sem reserva prévia na fase inicial, fechando às **terças-feiras**.
  - `BJ-859` (Museu da Mídia da CUC): fecha sábados, domingos, feriados e férias universitárias de inverno (`寒假`).
- **Ambiguidades geográficas e descarte fotográfico**:
  - `BJ-864` (Robot World Yizhuang): mantido com `coordinates: null` pela ausência de correspondência inequívoca de POI no Wikidata e no Nominatim/OSM.
  - `BJ-865` (Centro de Demonstração de Inovação de Zhongguancun): fotos do ZGC International Innovation Center vizinho rejeitadas para não atribuir edifício adjacente.
  - `BJ-841` (China Aerospace Museum CALT): foto `Beijing Air and Space Museum.jpg` rejeitada porque retrata o museu da Beihang (`BJ-873`).
  - `BJ-833` (School Bar): fotos de pizzaria em Wudaoying rejeitadas por baixa pertinência ao clube musical.
  - `Longfusi8.jpg` (`BJ-003`), `Zhan Tianyou Memorial.jpg` (`BJ-825`) e `798工厂展厅.jpg` (`BJ-802`): descartadas por baixa resolução (<800px) ou ausência de `LicenseUrl`.

## Achados de Auditoria Factual — Xangai (`SH` — `G4-B007`..`G4-B008`)
- **`SH-833` (SCoP — Shanghai Center of Photography) marcada `unavailable` (`G4-B008`)**: fechamento definitivo na orla de West Bund (2555-1 Longteng Ave) confirmado por *The Art Newspaper*, *ArtAsiaPacific* e *Observer*; recomendado `Fotografiska Shanghai` (127 Guangfu Rd) como alternativa viva.
- **`SH-828` (Memorial Lu Xun de Xangai)**: fechado para reforma estrutural integral desde 03/11/2025 sem data confirmada de reabertura; `1927 · Livraria Memorial Lu Xun e Uchiyama` (2056 Sichuan North Rd) segue aberta diariamente (10:00–21:00).
- **Correções de operação, endereço e dias de fechamento**:
  - `SH-801` (Cartazes de Propaganda): endereço atual confirmado na Yan'an West Rd 726, Sala K, 7º andar (não fica mais na Huashan Rd).
  - `SH-804` / `SH-004` (Museu C&T Xangai): reabertura integral confirmada em fevereiro de 2026.
  - `SH-815` (História Natural) e `SH-825` (Museu de Xangai Leste): fecham às **terças-feiras** (não segundas).
  - `SH-820` (Museu Postal): fecha às **segundas e terças-feiras**.
  - `SH-806` / `SH-006` (I Congresso PCC) e `SH-824` (Armazém Sihang): corrigidos para `reservation_required: true` com passaporte.
  - `BJ-875` e `BJ-876`: substituídas imagens compartilhadas com `BJ-816`/`BJ-811`, zerando todas as anomalias de duplicidade fotográfica (`0`).
  - **`SH-852` (Museu de Valores Mobiliários / Astor House, `G4-B009`)**: coordenada `Q877527` (~900 m ao sul) rejeitada; adotada `Q97346932` (`31.24621, 121.48654`) confirmada pela `zhwiki` na Rua Huangpu 15 junto à Ponte Waibaidu.
  - **`SH-855` (JZ Club Shanghai, `G4-B009`)**: nó OSM antigo (`node/5136775021`) ainda aponta para Julu Rd; confirmada mudança para Hengshan Rd nº 8 (`way/1160136225`, Praça da Torre d'Água).
  - **Exposições temporárias de Xangai na janela 07/02–05/03/2027 (`G4-B009`)**: confirmadas datas exatas de `SH-009` Liu Jiakun PSA (`14/11/2026–28/02/2027`), `SH-010` Espelhos Jin em Pudong History Museum (`01/12/2026–28/02/2027`), `SH-011` Bada Shanren (`19/12/2026–22/03/2027`), `SH-012` Dimitri de Perrot no MAP (`18/12/2026–14/02/2027` — apenas 1ª semana!), `SH-013` Remaking INK no Bund 18 (`07/11/2026–21/02/2027`) e `SH-014` Bonecos em Qingpu (`até 21/02/2027`).
  - **Ajustes de acesso em Xangai Lote 3 (`G4-B009`)**: `SH-847` (Museu do Esporte) atualizado para `reservation_required: true` (WeChat + auxílio com passaporte); `SH-849` (Duoyun 52F) confirmado `allowed` via WeChat `世纪朵云` aceitando passaporte.

## Achados de Auditoria Factual — Guangdong Lote 1 (`GD` — `G4-B010`)
- **`GD-002` (Drone Meituan Parque Central) e `GD-003` (Robotáxi Pony.ai Nanshan)**: mantidos como `restricted` para operação ativa de pedido/chamada por exigência típica de número chinês `+86` em mini-programas/apps, embora a observação física em via/parque seja aberta.
- **`GD-004` (Huaqiangbei)**: alerta explícito para fechamento de bancas atacadistas da tarde de `05/02` até `~11–12/02/2027` durante a semana do Ano-Novo Lunar (`06/02/2027`).
- **`GD-005` (Fábrica XPENG Huangpu)**: coordenada em nível distrital de Knowledge City (`node/9775135105`, sem polígono específico no OSM) e acesso `restricted` por exigir aprovação nominal de visita industrial.
- **`GD-008` (Palácio do Rei Nanyue, `G4-B011`)**: Pavilhão do Jardim Palaciano e Portão Leste encontram-se temporariamente fechados em 2026; visita ativa mantém-se pelo Portão Oeste (`374 Beijing Rd`).
- **`GD-007` (Tumba do Rei Nanyue, `G4-B011`)**: entrada paga normal (`10 CNY`) não garante descida automática à câmara inferior da tumba (`墓室下层`), que requer reserva gratuita adicional.
- **`GD-822` (Festival das Lanternas de Yuexiu, `G4-B011`)**: edição 2027 oficialmente confirmada de `15/01/2027` a `21/02/2027` (`40 CNY` na zona cercada; áreas históricas como Torre Zhenhai permanecem livres).
- **`GD-833` (Zhuzazhou em Shunde, `G4-B012`)**: coordenada registrada em nível representativo de subdistrito (`大良街道`, `22.84389, 113.24797`, `zhwiki/Q4865162`) por tratar-se de circuito noturno difuso; `0` fotos livres específicas na Wikimedia Commons.
- **`GD-834` (Kaiping Diaolou, `G4-B012`)**: ancorada no núcleo de `Zilicun` (`way/838161569`), mantendo `Liyuan` (`Q17030987`), `Majianglong` (`way/860536515`) e `Jinjiangli` (`Q16303641`) documentados nas notas; todas as fotos da `GD-831` (White Swan) foram mantidas estritamente separadas de `GD-821` (Ilha Shamian).

## Achados de Auditoria Factual — Heilongjiang Lote 1 (`HL` — `G4-B013`)
- **`HL-001` (Mundo de Gelo e Neve)**: confirmado risco de fechamento antecipado da área externa por degelo entre o fim de fevereiro e início de março (`26ª ed.` fechou `26/02`, `27ª ed.` fechou `21/02`); pavilhão coberto `梦幻冰雪馆` opera o ano todo.
- **`HL-003` (Museu Ferroviário de Harbin)**: conflito operacional confirmado entre antigos guias (nº 51 vs nº 86 Xidazhi St / 112 Youzheng St) e fechamento prolongado do prédio interno ao público avulso; ancorado no complexo ferroviário (`way/338084024`) com alerta explícito de verificação prévia.
- **`HL-004` (Museu Espacial HIT) vs `HL-823`/`HL-833` (Museu HIT Company St)**: separados claramente em geolocalização (`HL-004` no Parque Científico na Hexing Rd `45.727506, 126.625768` com geotag direto; `HL-823`/`HL-833` em `59 Gongsi St` fora do campus), evitando reutilizar `File:Museum of Harbin Institute of Technology.jpg` em `HL-004`.
- **`HL-005` (Memorial da Unidade 731)**: acesso estrangeiro reclassificado para `restricted` após verificação de que o sistema on-line diário às 20:00 exige ID chinês de 18 dígitos, dependendo portadores de passaporte de agendamento/atendimento pelos telefones `+86 451-51747773` ou `51685222`.
- **`HL-810` (Tigres Siberianos)**: custo máximo atualizado para `120 CNY` (`90 CNY` entrada + `30 CNY` ônibus turístico obrigatório).
- **`HL-813` ↔ `HL-832` (Reserva de Zhalong)**: sobreposição confirmada; fotos de grous na Commons são estritamente de verão (`2010`/`2017`) e foram reservadas partilhas sem duplicação entre as duas fichas; solturas de inverno verificadas às `10:00`, `12:30` e `15:00` (`08:30–16:00`, `~75 CNY` c/ transporte).
- **`HL-818` (Museu Cervejaria Harbin) e `HL-819` (Poço Songji nº 3)**: ancorados em `Pingfang` (`node/12882377901`) e `Datong` (`Q10935337`), respectivamente; ambos permanecem com `0` fotografias livres específicas na Wikimedia Commons.

## Achados de Auditoria Factual — Heilongjiang Lote 2 (`HL` — `G4-B014` · conclusão `HL 30/30`)
- **`HL-820` (Museu Ferroviário Suifenhe)**: ancorado no edifício histórico de 1902 (`node/11252078751` `44.3901045, 131.1498638`), diferenciando-o da estação atual (`Q11607000`); descartada `Suifenhe Railway Station 01.jpg` (`640x480` sem `LicenseUrl`).
- **`HL-822` (Santa Sofia & Sto. Alekseyev)**: rejeitada `Harbin Ice & Snow Festival 2026 - Saint Sophia Cathedral.jpg` (réplica de gelo em Songbei); incorporados registros invernais legítimos de janeiro/fevereiro e igreja de Santo Alekseyev (`Q4061888`) em Nangang.
- **`HL-823` ↔ `HL-833` (Museu Histórico HIT · 59 Gongsi St)**: sobreposição preservada em `way/101929664`; galeria mantida 100% distinta entre as duas fichas e sem repetição com `HL-004`.
- **`HL-825` (Xuegu–Xuexiang / Monte Yangcao)**: identificado homônimo crítico `东升林场` em Yichun (`Q31856241`, `48.50855, 129.30905`) para não confundir com `雪谷 / 东升林场` em Wuchang/Harbin (`node/9527537982`, `44.3896452, 128.1225774`).
- **`HL-830` (Trem Lindu Hao Harbin–Yichun)**: mantidos custo `null` e acesso `unknown` por operar por pacote turístico sazonal fora da grade regular fixa 12306; adicionada foto invernal de `03/02/2025`.
- **`HL-831` (Confeitaria Laodingfeng Daowai)**: rejeitada coordenada da fábrica industrial em Hulan (`way/675631485`); ancorada no quarteirão Chinês-Barroco da Rua Jingyu (`way/263490210`) com fotos estritamente distintas de `HL-006`.

## Achados de Auditoria Factual — Sichuan Lote 1 (`SC` — `G4-B015`)
- **`SC-002` (Museu do Sítio de Jinsha)**: confirmado fechamento integral de **`05/12/2025` até previsão de `30/04/2027`** para reforma geral (`综合提升工程`); indisponível durante toda a janela `07/02–05/03/2027`, com peças itinerantes em `SC-003` e `SC-004`.
- **`SC-001` (Sanxingdui)**: descartada `Sanxingdui Gold Mask.jpg` por ser registro de exposição no Museu do Palácio de Hong Kong (`HK-016`), não em Guanghan.
- **`SC-004` (Museu Provincial de Sichuan)** & **`SC-007` (Museu do Brocado de Shu)**: confirmada gratuidade com reserva nominal em `SC-004` (com assistência presencial via passaporte se sem celular chinês; fecha segunda-feira) e abertura diária gratuita em `SC-007` (incluindo segundas-feiras!).
- **`SC-008` (Jianchuan)** & **`SC-009` (Mansão Liu em Anren)**: verificados horários (`09:00–17:30` / `~09:00–17:00`), tarifas (`20–60 CNY` em Jianchuan; `40 CNY` padrão / `20 CNY` meia na Mansão Liu com alerta sobre eventuais promoções locais) e compra presencial com passaporte.
- **`SC-014` (Festival das Lanternas de Zigong)**: ancorado no histórico `Parque das Lanternas Coloridas` (`way/330755373`), documentando que as edições recentes ocorrem no novo complexo periférico `中华彩灯大世界`; descartada foto de ônibus urbano em `SC-022` (`22057 at Kuanzhai Xiangzi`).

## Achados de Auditoria Factual — Sichuan Lotes 2 e 3 (`SC` — `G4-B016` & `G4-B017` · conclusão `SC 46/46`)
- **`SC-016` (Monte Emei)**: confirmada retomada da tarifa integral de **`160 CNY`** a partir de 16/jan (baixa temporada de `110 CNY` termina em 15/jan!), somada a ônibus obrigatório (`90 CNY`) e teleférico Jinding nº 2 ativo (teleférico nº 1 grande em reforma de longo prazo até previsão de 2027).
- **`SC-026` (Huanglong)**: tarifa inverno (`16/dez–31/mar`) confirmada em **`60 CNY`**, porém com teleférico e ônibus superiores fechados para revisão invernal — exigindo subida a pé (~4,5 km acima de 3.550 m, `effort.physical = 5`).
- **`SC-013` (Dinossauros Zigong)** vs **`SC-012` (Sal de Zigong)** vs **`SC-827` (Museu Lanternas)**: confirmada regra especial de `SC-013` fechando na **1ª segunda-feira de cada mês** (não todas!), enquanto `SC-012` e `SC-827` fecham toda segunda fora de feriados; `SC-822` (Poço Shenhai) recebeu galeria exclusiva sem repetir `Image-Zigong_Salt.jpg` de `SC-012`.
- **`SC-816` (Museu C&T Sichuan)**: atualizado `foreign_visitor_access` para `allowed` após verificação de suporte explícito a passaporte estrangeiro na reserva (`WeChat 四川科技馆` / `天府科技云`).
- **`SC-819` (Xichang)** vs **`SC-826` (Duas Bombas Zitong)**: confirmada restrição explícita de cidadania chinesa para a base de lançamento de Xichang; para Zitong corrigida coordenada do campus real (`way/1468055558` `31.6289502, 105.1360585`) evitando trevo rodoviário (`node/13415962959`), mantendo `restricted` preventivo até confirmação telefônica.
- **`SC-821` (Jiayang Bashi)**: descartadas maquete em Pequim e gráfico genérico; adotadas 4 fotos autênticas `Shibanxi-*.jpg` (`900 px`, tração a vapor real em 762 mm) confirmando circulação diurna em fevereiro.
- **`SC-813` (A4X Luxelakes)** & **`SC-815` (Wolong Shenshuping)**: descartado homônimo `Luhu Park` de Guangzhou (`Q11175209`) e pandas do National Zoo de Washington DC em `SC-815`, ancorando `SC-813` na Tianfu Ave South (`way/938755762`) e `SC-815` em `Gengda Town` (`relation/2166914`).

## Achados de Auditoria Factual — Liaoning (`LN` — `G4-B018` & `G4-B019` · conclusão `LN 29/29`)
- **`LN-002` (Museu Ferroviário de Shenyang)** & **`LN-004` (Palácio Imperial de Shenyang)**: tarifa adulta de `LN-002` verificada em **`80 CNY`** (`09:00–16:00`, corte `15:30`, fecha segundas) e `LN-004` em **`50 CNY`** com venda exclusivamente online (`reservation_required: true`, aceita passaporte).
- **`LN-008` (Prisão Russo-Japonesa de Lüshun)** & **`LN-819` (Fushun War Criminals Management Centre)**: confirmada isenção de reserva online prévia para portadores de passaporte estrangeiro em ambos os memoriais — registro e verificação presenciais diretos com passaporte na portaria; `LN-008` fecha às `16:00` no inverno (gratuito).
- **`LN-007` (Azeviche/Âmbar Fushun)** & **`LN-009` (Wushu Dalian)**: preservados com `coordinates: null` após confirmação de que endereços corretos ficam em `Wanghua/Yaodi` (`LN-007`) e `16 Zhongxia Rd, Xigang` (`LN-009`), rejeitando falsos positivos do Nominatim em `Xinfu`, `Shaanxi`, `Ganjingzi` (`Museu de Jacarandá`) e `Zhongshan`.
- **`LN-824` (Museu Provincial de Liaoning)**: confirmada geolocalização na NOVA sede em **Hunnan** (`relation/9571476` `41.6756704, 123.4537627`), gratuita e sem reserva prévia para galerias permanentes (canal próprio com passaporte).
- **Sobreposições sem duplicação fotográfica em Liaoning**: mantidas galerias 100% separadas entre `LN-010` ↔ `LN-825` (Dandong Memorial), `LN-813` ↔ `LN-826` (Mansão Zhang) e `LN-006` ↔ `LN-828` (Mina Oeste Fushun, atribuindo exclusivamente `东岗观景台.jpg` a `LN-828`).
- **`LN-001` (Museu Indústria)** & **`LN-003` (18 de Setembro)**: ambos confirmados gratuitos e `allowed` com passaporte (`LN-001` balcão manual; `LN-003` online + passaporte). `LN-006` / `LN-828` exigem confirmação telefônica (`+86 24-52512425`) no inverno por histórico de fechamentos intermitentes.

## Achados de Auditoria Factual — Hubei (`HB` — `G4-B020` & `G4-B021` · conclusão `HB 24/24`)
- **`HB-001` (Barragem das Três Gargantas)**: confirmada tarifa diferenciada para estrangeiros — cidadãos chineses têm entrada gratuita (+ `35 CNY` ônibus), enquanto portadores de passaporte pagam **`105 CNY` ingresso + `35 CNY` ônibus interno obrigatório = `140 CNY`** e devem registrar-se presencialmente no Centro de Transferência (`游客换乘中心`). Descartadas 4 imagens de 2002–2005 sem `Artist` no Commons.
- **`HB-002` (Elevador de Navios Três Gargantas)**: confirmada janela anual de revisão seca (`35–42 dias`) em **agosto–setembro** (mantendo fevereiro fora da parada programada, sujeito apenas a neblina/vento); excursões avulsas entre `200–300 CNY`; coordenadas via `OSM way/820099709`.
- **`HB-003` (Museu Provincial de Hubei)**: atualizado horário estendido de **sábado, domingo e feriados até `20:30` (corte `19:30`)**, abertura de cotas `5 dias` antes às `17:18` e coordenadas `Q4391403`.
- **`HB-004` (Museu das Pontes de Wuhan)**: confirmado intervalo de almoço fechado (`12:00–14:00`, corte matutino `11:30`); ancoragem em nível de rua `四新大道 way/879986022`; rejeitadas fotos de `詹天佑纪念馆` (Badaling/Pequim).
- **`HB-014/814` (`VOX Livehouse Wuhan`)** & **`HB-828` (`Museu Automóvel Dongfeng Shiyan`)**: `HB-814` inicialmente mantida `null` após rejeitar a antiga sede encerrada em Lumo Rd, sendo em seguida ancorada na **Óptica Valley Italian Style Street (`way/1337299583`)** na Luoxiong Rd (`G4-B025`); **`HB-828`** corrigida para **fechamento duplo às segundas e terças-feiras**, **reserva obrigatória via WeChat `'东风头条'`** (`fva` reclassificado honestamente para `unknown`) e preservação de `coords: null` após rejeição de centroide distrital (`张湾区`).
- **`HB-826` (Museu Yifu CUG)**: confirmada reabertura vespertina seg–sex às `14:30` e alerta crítico de fechamento durante recesso universitário de inverno (`寒假闭馆`).
- **`HB-005` ↔ `HB-827` (Wudang)** e **`HB-003` ↔ `HB-821` (Zeng Hou Yi)**: coleções fotográficas mantidas **100% disjuntas**.

## Achados de Auditoria Factual — Shaanxi (`SN` — `G4-B022`..`G4-B024` · conclusão `SN 29/29`)
- **`SN-815` (`Festival das Lanternas de Xi'an 2027`)**: **OFICIALMENTE CONFIRMADO** em anúncio dez/2026 para **`01/01/2027` a `05/04/2027`** (`availability: "confirmed"`, cobrindo 100% da janela de viagem), com `6 portões` de entrada e pré-venda (`78 CNY`) encerrada em 31/12/2026 (regular `100 CNY` em fev–mar).
- **`SN-819` (`Trem Lento Baoji–Chengdu Qinling`)**: confirmada renumeração oficial de `6063/6064` para **`V7001/V7002`** (`V7001` Baoji `09:30` -> Guangyuan `19:00`, tarifa `4–39,5 CNY`); coordenadas ancoradas na estação de embarque Baoji (`Q10949527`).
- **`SN-005` (Han Yangling)**, **`SN-812` (Banpo)**, **`SN-813` (Famen)** & **`SN-825` (Canal Zhengguo)**: documentada exatamente a **mudança tarifária entre 28/02/2027 e 01/03/2027** (baixa temporada dez–fev vs alta a partir de 01/03: `55 -> 70`, `40 -> 55`, `58 -> 78` e `~50–60 + 30 ônibus` em Zhengguo até 28/02, corte `15:30`).
- **`SN-006` (Beilin)**, **`SN-008` (Memorial Yan'an)** & **`SN-010` (Museu Arqueológico Shaanxi)**: `Beilin` confirmado a `85 CNY` fixo pós-reforma de mai/2025 aceitando passaporte online; `SN-008` confirmado `allowed` aceitando passaporte online e fechando às `16:00` no inverno; `SN-010` confirmado com fechamento semanal às **quartas-feiras** (exigindo ligação `+86 029-89251666` para passaporte).
- **`SN-009`**, **`SN-814`**, **`SN-824`** & **`SN-827`**: rejeitados `Xinmin Evening News` (Xangai) em `SN-009`, homônimo de Hefei em `SN-814`, 4 plataformas internas de metrô em `SN-824` (preservada apenas a rua `莲湖_洒金桥.jpg`) e falso positivo de Yantai/subúrbio em `SN-827` (mantida `null`).

## Achados de Auditoria Factual — Chongqing (`CQ` — `G4-B025` & `G4-B026` · conclusão `CQ 24/24`)
- **`CQ-003` (Museu Industrial)**, **`CQ-816` (Museu Três Gargantas)**, **`CQ-815` (Planejamento Nanbin Rd)** & **`CQ-822` (História Natural Beibei)**: todos confirmados **gratuitos e com abolição recente da reserva online prévia** (entrada direta com passaporte; `CQ-815` e `CQ-822` ancoradas exclusivamente em suas **novas sedes** em `Nanbin Rd way/1055574267` e `Beibei Jinhua Rd way/901715774`).
- **`CQ-001` (Baiheliang)**: confirmada tarifa `50 CNY` (`Ter–Dom 09:00–17:00`, fecha segunda, reserva 1–7d com passaporte via Three Gorges Museum).
- **`CQ-004` (Teleférico Yangtzé)** & **`CQ-006` (Baodingshan Dazu)**: `CQ-004` operando no inverno até **`21:00`** até `28/02` (`22:00` a partir de `01/03`, `20–50 CNY`); `CQ-006` em `110–140 CNY` com corte invernal `16:00` e reserva via passaporte.
- **`CQ-802` ↔ `CQ-820` (`Jianchuan Xiejiawan` vs `Contratorpedeiro 166`)**: coordenadas e galerias mantidas estritamente separadas (`Q109410468` cavernas vs `九滨路 way/1549253711` + foto real de dez/2024 do destróier `166` em Chongqing).
- **`CQ-815`**, **`CQ-819` (`Testbed 2`)**, **`CQ-823` (`Yikeshu`)** & **`CQ-825` (`Baixiangju`)**: coordenadas precisas adicionadas a todas (`24/24` WGS84 em `CQ`!), mantendo `0` fotos por recusa editorial de atrações vizinhas distintas (`Nanbin Promenade`, `Eling Park`, `Jardim Botânico Nanshan` e `Baixiang St 142`).

## Achados de Auditoria Factual — Hong Kong (`HK` — `G4-B027` & `G4-B028` · conclusão `HK 39/39`)
- **`HK-018` (`Sai Kung / Geopark`)**: identificado fechamento temporário oficial do **Volcano Discovery Centre** na orla de Sai Kung para reforma a partir de `01/01/2026` (reabertura prevista para H1/2027); atualizada para `availability: "unverified"` com alternativa aberta indicada (`Hong Kong Geopark Visitor Centre` em Pak Kong, `09:30–16:30`, fecha terças).
- **`HK-010` (`Bondes Ding Ding`)** & **`HK-004` (`Star Ferry`)**: tarifa adulta dos bondes atualizada para **`3,30 HKD`** (reajuste de maio de 2025) e `HK-010` ancorada em `Whitty Street Tram Depot` (`way/343405532`) + nota de embarque em Central; `Star Ferry` confirmada em **`4,00–6,50 HKD`** (`06:30–23:30`).
- **`HK-016` (`HK Palace Museum`)**, **`HK-015` (`M+`)** & **`HK-822` (`Heritage Museum`)**: `HK-016` corrigida para `90 HKD` (Galerias 1–7) / `180 HKD` (Galerias 1–9), fecha **terças-feiras** (`reservation_required: true`); `HK-015` corrigida para **`Ter–Qui, Sáb e Dom 10:00–18:00; Sexta 10:00–22:00`**, fecha segundas (`190 HKD`); `HK-822` confirmada **gratuita** nas galerias permanentes e na mostra dos 25 anos do HKFA até `29/03/2027` (eventuais mostras especiais externas à parte).
- **`HK-019` (`Disneyland`)** & **`HK-020` (`Ocean Park`)**: precificação real 4-tier da Disney (`669–939 HKD`) e Ocean Park (`498–538 HKD`) com exigência de reserva em ambas; alerta de plano oficial de reconstrução por fases em `HK-008` (`Choi Hung Estate`).
- **`HK-814` (`Lam Tsuen & Che Kung CNY 2027`)**: ancorada em `Lam Tsuen Wishing Tree` (`Q839956` `22.456264, 114.142703`) com vértice `Che Kung Temple` (`Q877141` `22.37348, 114.18289`) documentado em `notes` e `availability: "unverified"` até edital oficial de 2027. **`HK-022` (`Fogos CNY`)** confirmada para `2027-02-07` e ancorada em `Tsim Sha Tsui Promenade` (`way/605420842`). **`HK-021`** mantida `coordinates: null` (temática).
- **Curadoria visual rigorosa em `HK`**: descartados falso positivo da Malásia (`HK-021`), campus `HKBU`/`OUHK` (`HK-801`), bondes/show em `The Mills` (`HK-811`), fotos sem autor (`HK-817/818/822`), ônibus/pandas não relacionados (`HK-010`) e cognatos aleatórios em `HK-015` (`M+`).

## Achados de Auditoria Factual — Macau (`MO` — `G4-B029` · conclusão `MO 11/11`)
- **`MO-001` ↔ `MO-002` (`Museu Marítimo` vs `Exposição Do Traço ao Oceano`)**: ambas as fichas georreferenciadas no Largo do Pagode da Barra (`Q11149600` `22.18594444, 113.53058333`), confirmadas `allowed`, `reservation_required: false`, gratuitas (`0 MOP`) e fechando às **terças-feiras**, mantendo galerias fotográficas **100% disjuntas** (4 maquetes navais exclusivas para `MO-002`).
- **`MO-004` (`Grand Prix`)**, **`MO-005` (`Tak Seng On`)** & **`MO-006` (`Casa do Mandarim`)**: `MO-004` (`80 MOP`, fecha terças) e `MO-005`/`MO-006` (`0 MOP`, sem reserva individual) confirmadas `allowed` para estrangeiros; `MO-005` ancorada via `OSM way/779129909` e alerta de fechamento na 1ª segunda-feira do mês.
- **`MO-810`..`MO-814`**: `MO-810` (Museu de Macau `15 MOP`, gratuito às terças e dia 15; Fortaleza do Monte gratuita `07:00–19:00`), `MO-812` (Centro de Ciência fecha às **quintas-feiras**), `MO-813` (Fortaleza da Guia fecha segundas apenas na Capela e Túnel A), e `MO-811` com descarte de foto do `Posto do Guarda-Nocturno do Patane` e arquivo `.tif`; **`MO-003`** com descarte de foto do Liechtenstein. **`11/11` WGS84 em `MO`**!

## Achados de Auditoria Factual — Zhejiang (`ZJ` — `G4-B030` & `G4-B031` · conclusão `ZJ 28/28`)
- **`ZJ-814` (`Museu Provincial de Zhejiang — Sede Zhijiang`)**: georreferenciada estritamente na **nova sede em Zhijiang (`way/966351856` `30.1608488, 120.1044990`)** em vez do campus histórico da Gushan Rd (`Q1278762`), com 4 fotografias verificadas de 2023 e descarte de fotos taiwanesas retornadas por homonímia.
- **`ZJ-005` (`Edições Literárias Lu Xun`) ↔ `ZJ-829` (`Casa Natal Lu Xun`)**, **`ZJ-007` ↔ `ZJ-824` (`Tianyi Pavilion`)**, **`ZJ-811` ↔ `ZJ-825` (`China Silk Museum`)**, **`ZJ-008` ↔ `ZJ-826` (`China Port Museum`)** e **`ZJ-818` ↔ `ZJ-819` (`Qiaoxi`)**: todas as 5 duplas institucionais mantidas com conjuntos fotográficos **100% disjuntos**. `ZJ-005` ancorada via `node/10561425888`, gratuita com horário invernal até `20:30` (ter–dom).
- **Custos e horários verificados em `ZJ-001..008`**: `ZJ-002` (Chá) `0 CNY` (fecha terças, inverno `08:30–16:30`); `ZJ-004` (Kuahuqiao) `0 CNY` (inverno `09:00–16:30`); `ZJ-006` (Wuzhen) `110/150/190 CNY`; `ZJ-007` (Tianyi) `30 CNY` (fecha manhã de segunda até `13:30`); `ZJ-817` (Metrologia) e `ZJ-823` (Dongyuan) ancoradas honestamente em pontos representativos de campus/vila e mantidas em `0` fotos por ausência de mídia livre direta na Commons; **`28/28` WGS84 em `ZJ`**!

## Achados de Auditoria Factual — Jiangsu (`JS` — `G4-B032` & `G4-B033` · conclusão `JS 26/26`)
- **`JS-002` (`Memorial Nanjing`)**, **`JS-006` (`Museu Seda Suzhou`)**, **`JS-007` (`Museu Ópera Kunqu`)**, **`JS-008` (`Grande Canal Yangzhou`)** & **`JS-009` (`Moinho Maoxin Wuxi`)**: todos confirmados **gratuitos (`0 CNY`)**, com fechamento às segundas-feiras e acesso `allowed` (com reserva 7 dias com passaporte em `JS-001`, `JS-002`, `JS-006`, `JS-008`); `JS-007` ancorada via `Q7651049`.
- **Descartes rigorosos de falsos positivos em `JS`**: descartadas duas fotos do Museu de Suzhou (`JS-813`) na ficha de `JS-006` (mantida com 1 capa verificada), duas imagens históricas `"locality unknown"` em `JS-004`, foto da filial de Wuxi em `JS-810` (Nanquim Wutaishan) e foto de restaurante de Tianjin em `JS-820` (`Hengshun Zhenjiang`). Em `JS-003` descartadas as fotos da estação de Xuyi e preservados 3 registros históricos Fortepan de 1959 devidamente identificados.
- **Múltiplos núcleos em `JS`**: `JS-812` ancorada no Parque Bailuzhou (`way/88807020`) mantendo separação espacial da vizinha `JS-821` (Jiangnan Gongyuan `Q6191673`); `JS-815` ancorada em `Yechun` (`Q8051051`) com `Quyuan` (`way/1332620575`) documentada; `JS-823` ancorada no Museu Caoyun em Huai'an (`way/1257049529`); **`26/26` com WGS84 e 26/26 com fotos em `JS`**!

## Achados de Auditoria Factual — Jilin (`JL` — `G4-B034` & `G4-B035` · conclusão `JL 18/18`)
- **`JL-001` ↔ `JL-815` (`Palácio Manchukuo` vs `Ocupação do Nordeste`)** & **`JL-005` ↔ `JL-822` (`Geada Songjiang Rd` vs `Ilha Wusong`)**: todas as duplas mantidas com conjuntos fotográficos **100% disjuntos**; `JL-001` atualizada para `70 CNY`, inverno `08:30–16:50` (`corte 15:40`), passaporte `allowed` no WeChat; `JL-815` ancorada via `OSM way/227337999` com `effort.emotional = 5`.
- **`JL-002` (`FAW`)**, **`JL-004` (`Bonde 54`)** & **`JL-812` (`Barragem Fengman`)**: em `JL-002` documentada diferença entre o antigo salão interno gratuito restrito e o novo Museu FAW (`~88 CNY`, sede `Q1124351`); em `JL-004` separada tarifa regular G54 (`2 CNY` sem reserva) do trem retrô (`88–118 CNY`, WeChat `'54路文化专列'`, coordenada em `Hongqi St node/3026992552`); em `JL-812` preservado status `unverified` pelo fechamento/reforma do museu interno (`闭馆调整或暂停营业状态`).
- **Descartes rigorosos em `JL`**: rejeitada foto de água engarrafada em `JL-811` (`Xiyingfangxi`), lago na Mongólia em `JL-819` (`Terkhiin Tsagaan`), lago homônimo de Xangai em `JL-821` (`Donghua Univ.`), e consulta Nominatim errônea de Chongqing em `JL-002`; **`18/18` WGS84 e `18/18` com fotos em `JL`**!

## Achados de Auditoria Factual — Fujian (`FJ` — `G4-B036` · conclusão `FJ 14/14`)
- **Restrições críticas de acesso estrangeiro corrigidas em `FJ-811` & `FJ-812`**: `FJ-811` (`Universidade de Xiamen`) rebaixada de `allowed` para **`restricted`** porque o solicitante principal no WeChat exige ID continental (passaporte entra como acompanhante/atendimento manual); `FJ-812` (`Teatro de Marionetes de Quanzhou`) rebaixada para **`restricted`** porque a bilheteria oficial `'泉州市木偶剧团'` exige celular/WeChat real-name chinês sem guichê regular na porta (restam casas privadas na Rua Oeste via OTA).
- **Duplas disjuntas e tarifas reais em `FJ`**: `FJ-001` ↔ `FJ-818` (`Museu Marítimo de Quanzhou`, `Q17163836`, gratuitas, `allowed`, descartadas 4 fotos do Poly MGM Macau), `FJ-003` ↔ `FJ-817` (`Tianluokeng` `Q7800231` `60–115 CNY` vs `Yongding` `relation/5148225` `50–98 CNY`) e `FJ-004` ↔ `FJ-819` (`Estaleiro Mawei` `way/431595199` vs `Museu Chuanzheng` `way/1148505930`) 100% disjuntas. Em `FJ-812`, rejeitada foto de Taiwan e mantida 1 foto CC0 ilustrativa de marionete chinesa; **`14/14` WGS84 e `14/14` com fotos em `FJ`**!

## Achados de Auditoria Factual — Yunnan (`YN` — `G4-B037` & `G4-B038` · conclusão `YN 20/20`)
- **`YN-007` (`Cidade Antiga de Lijiang`)**, **`YN-002` (`Trem de Jianshui`)** & **`YN-815` (`Museu de Yunnan`)**: atualizada taxa vigente desde ago/2025 em `YN-007` para **`50 CNY`** (válida 365 dias) e descartada foto de presunto de Xuanwei; `YN-002` ancorada na Estação Lin'an (`way/1125103975`) com tarifa de inverno CNY (`120–150 CNY` ida/volta); `YN-815` ancorada exclusivamente na **nova sede em Guandu** (`way/631619836`), confirmada `allowed` por passaporte original e rejeitando fotos pré-2015 da antiga sede de Wuhua.
- **Sazonalidade fevereiro/2027 e bloqueio fotográfico honesto em `YN`**: confirmadas fotos reais de janeiro–fevereiro em `YN-003` (Yuanyang na `灌水期` espelhada, `70 CNY`), `YN-816` (`24/02/2026` no Trem da Montanha de Neve Yulong, `50/80 CNY`), `YN-814` (`23/02/2026` Três Pagodes de Dali), `YN-811` (`05/02/2025` Academia Militar e gaivotas no Cuihu) e `YN-820` (`27/01/2024` Xinan Lianda). **`YN-818` (`Mercado Zhuanxin`)** georreferenciada em `way/37594906` e mantida honestamente com **`0` fotos**; **`20/20` WGS84 e `19/20` com fotos em `YN`**!

### Onda TJ + NM + GX + SX (`G4-B039..B043`, 2026-12-22)
- **TJ-004 (Yangliuqing Woodblock Museum):** sede municipal em Hexi (`佟楼三合里111号`, gratuita, fecha segundas) distinta de `石家大院` em Xiqing; coordenadas mantidas `null` até pino direto.
- **NM-810 (Museu da Mongólia Interior · Nova Sede 2025):** endereço `新华东街76号` atendido por `呼和浩特东站` (Saída F); antiga estação homônima renomeada em nov/2026 para `内蒙古大剧院站`.
- **NM-811 (Museu das Terras Raras de Baotou):** situado no Instituto de Pesquisas de Terras Raras de Baotou (`40.6251090, 109.8638760`), reclassificado para `restricted` (agendamento institucional prévio 0472-5151602).
- **GX-810 (Palácio Jingjiang / Pico Duxiu):** corrigido `25.2861380, 110.2949077` no centro de Guilin (contra Wikidata `25.1614` e falso positivo em Yongfu).
- **SX-007 (Templo Foguang) & SX-816 (Shuanglin):** Foguang fecha às segundas no inverno (1 nov – 31 mar, entrada até 16:30); Salão `千佛殿` de Shuanglin em intervenção parcial entre jul/2026 e set/2028.

### Onda HA + HN + SD (`G4-B044..B049`, 2026-12-22)
- **SD-002 (Museu da Cerveja Tsingtao):** fechado para reforma a partir de 01/12/2026 com reabertura parcial prevista apenas em 21/02/2027 e integral em jun/2027 (alternativa: Tour Pure Draft na Rua Tailiu).
- **SD-811 (Museu da Ferrovia Jiaoji):** fecha às **segundas e terças-feiras** (Qua–Dom 09:00–16:30, entrada gratuita).
- **SD-813 (Museu da Fechadura da China):** situado dentro do Parque do Monte Yantai (`37.54835, 121.39902`), corrigido frente ao parque fabril moderno a oeste.
- **SD-006 (Museu de Qingzhou):** confirmada nova sede na Rua Yangtianshan nº 7688 (`36.677751, 118.445565`); antiga sede encerrada.
- **HA-818 (Museu Agrícola Dongfanghong):** abre apenas Seg–Sex `08:00–11:30` / `14:00–17:30`, fechado sábados, domingos e feriados.
- **HN-815 (Supercomputação Tianhe):** acesso restrito a visitas individuais (`restricted`), exigindo ofício institucional carimbado e aprovação prévia de segurança.

### Onda Final GZ + NX + XJ + QH + HI + XZ (`G4-B054..B059`, 2026-12-22 · Fechamento `33/33`)
- **GZ-001 (FAST Pingtang):** mirante sem taxa base, porém exige ônibus/pacote (`50–140 CNY`), reserva por passaporte e guarda obrigatória de todos os eletrônicos na zona de silêncio EM de 5 km (portar dinheiro físico).
- **GZ-002 (Ponte de Huajiang):** tarifa real varia de `99 CNY` (meio tabuleiro) a `199–209 CNY` (torre/café + ônibus); passarela envidraçada fecha em ventos >= força 8.
- **NX-001/003/004 (Xixia, 108 Estupas, Shapotou):** Xixia isenta ingresso base às segundas e quartas em nov/2026–fev/2027 (`20 CNY` ônibus obrigatório); barcos em Qingtongxia e atividades aquáticas/radicais em Shapotou param no inverno; `NX-005` ancorado em Helankou (`38.74372, 106.02172`) com rejeição das fotos de Baisikou.
- **XJ-810 / XJ-813 / XJ-816:** passaporte no Museu de Xinjiang exige contato telefônico prévio se o WeChat não aceitar passaporte; fotografia estritamente proibida dentro de Kizil; **`XJ-816` (Xiata, Zhaosu)** rebaixada a **`restricted`** por controle obrigatório de Autorização de Fronteira e fechamento total da trilha selvagem no inverno.
- **QH-811/817 (Base 221) & QH-813/815/816:** Base 221 (`availability: 'unavailable'`) estritamente vedada a estrangeiros; Qarhan cobra entrada reduzida + `60 CNY` de ônibus obrigatório; Heidushan proíbe entrada de veículos particulares (`60 CNY` ônibus oficial); `QH-815` (Eboliang) mantida `unknown` por controle de área desabitada.
- **HI-002 (Wenchang Qishui Bay) & HI-813 (Wugongci):** `HI-002` recebeu duração completa (`2,0 / 3,5 / 6,0h`) eliminando 100% das lacunas de `duration_hours`; `HI-813` atualizada para `17 CNY` adulto (`12 CNY` meia).
- **XZ-810..816 (Tibete — Losar `07/02/2027`):** Losar 2027 coincide exatamente com o **Dia 1** da janela da viagem (`07/02–05/03/2027`), somando risco histórico de bloqueio temporário de *Tibet Travel Permits* entre fim de fev e mar. Potala tem ingresso gratuito no *Winter Tour Tibet* até 15/03/2027, mas templos religiosos (`Jokhang`, `Tashilhunpo`, `Drepung 60 CNY`, `Sera 50 CNY`) **não** integram a isenção.
