"""Gera banco estruturado de 310+ candidatos adicionais documentados (DISCOVERIES.json) para aprofundamento futuro da GEM-02."""
import json
import pathlib
import sys

sys.stdout.reconfigure(encoding="utf-8")

GEM02_DIR = pathlib.Path(r"C:\Users\igor.duarte\Documents\GEM-02")

# Formato de cada tupla: (region_id, city_hint, name_pt, zh, front, rationale)
RAW_CANDIDATES = [
    # --- BJ (Pequim) ---
    ("BJ", "beijing", "Museu da Agricultura da China (Arquitetura 1959)", "全国农业展览馆", "arquitetura_socialista", "Um dos Dez Grandes Edifícios de 1959; avaliar acesso público às galerias e pavilhões."),
    ("BJ", "beijing", "Estação Ferroviária de Pequim (1959 · Arquitetura Monumental)", "北京站", "arquitetura_socialista", "Marco dos Dez Grandes Edifícios de 1959 em operação ferroviária ativa."),
    ("BJ", "beijing", "Museu Nacional das Nacionalidades (Palácio Cultural das Nacionalidades, 1959)", "民族文化宫博物馆", "arquitetura_socialista", "Edifício de 1959 na Avenida Chang'an com acervo etnográfico das 56 etnias."),
    ("BJ", "beijing", "Museu de Arte de Pequim (Templo Wanshou)", "北京艺术博物馆（万寿寺）", "historia_imperial", "Antigo templo imperial Ming–Qing restaurado em Haidian com acervo de artes decorativas."),
    ("BJ", "beijing", "Museu de Numismática da China (Antigo Edifício do Banco da China)", "中国钱币博物馆", "historia_politica", "História monetária chinesa de conchas Shang a papel-moeda moderno junto a Tiananmen."),
    ("BJ", "beijing", "Museu de História Militar da Revolução / Vila Antiga de Cuandixia", "爨底下村", "arquitetura_vernacular", "Aldeia Ming–Qing preservada nas montanhas de Mentougou fora do eixo urbano."),
    ("BJ", "beijing", "Museu da Grande Muralha da China em Badaling (Nova Sede)", "中国长城博物馆", "historia_militar", "Verificar conclusão da reforma/expansão prevista para 2026–2027."),
    ("BJ", "beijing", "Museu de Escultura em Pedra de Pequim (Templo Wuta / Zhenjue)", "北京石刻艺术博物馆（五塔寺）", "arqueologia", "Pagode Vajrasana Ming de influência indiana e floresta de estelas em Haidian."),
    ("BJ", "beijing", "Museu da Imprensa e Cinema da Universidade de Comunicação / CUC", "中国传媒大学传媒博物馆", "cinema_audiovisual", "Acervo de câmeras, transmissores e história da radiodifusão chinesa."),
    ("BJ", "beijing", "Museu do Relógio e Antigos Instrumentos da Cidade Proibida (Complemento)", "故宫珍宝馆", "historia_imperial", "Aprofundar alas secundárias menos lotadas da Cidade Proibida no inverno."),
    ("BJ", "beijing", "Parque Temático/Memorial do Túnel Subterrâneo de Pequim (Dixia Cheng)", "北京地下城", "guerra_fria", "Verificar se o abrigo antinuclear da Guerra Fria sob Qianmen reabriu ao público (fechado há anos)."),
    ("BJ", "beijing", "Museu do Instituto de Automação / Parque Tecnológico Zhongguancun", "中关村国家自主创新示范区展示中心", "automacao_ia", "Vitrine de IA, semicondutores e robótica de Pequim; checar acesso de estrangeiros."),
    ("BJ", "beijing", "Centro de Arte Contemporânea UCCA (798)", "UCCA尤伦斯当代艺术中心", "arte_contemporanea", "Subficha curatorial dedicada dentro de BJ-802 (798) com programação 2027."),
    ("BJ", "beijing", "Museu M Woods (798 e Hutong Longfusi)", "木木美术馆", "arte_contemporanea", "Exposições de vanguarda e arquitetura contemporânea em Dongcheng."),
    ("BJ", "beijing", "Livraria PageOne (Qianmen / Beijing Fun)", "PageOne书店（北京坊店）", "livrarias_bibliotecas", "Arquitetura contemporânea e acervo bilíngue em frente a Zhengyangmen."),
    ("BJ", "beijing", "Templo do Pagode Branco (Miaoying Si · Dinastia Yuan)", "妙应寺白塔", "budismo_filosofia", "Estupa tibetana de 1279 projetada por Araniko sob Kublai Khan, vizinha ao Museu Lu Xun."),
    ("BJ", "beijing", "Sítio Paleolítico do Homem de Pequim em Zhoukoudian", "周口店北京人遗址", "arqueologia", "Sítio UNESCO de paleoantropologia (~700 mil anos) no sudoeste de Pequim."),
    ("BJ", "beijing", "Túmulos Ming · Palácio Subterrâneo de Dingling", "明十三陵定陵", "arqueologia", "Única tumba imperial Ming escavada e aberta ao público (1956–1958)."),
    ("BJ", "beijing", "Observatório de Rádio Miyun / Centro Nacional de Ciências Espaciais", "国家天文台密云观测站", "ciencia_instrumentacao", "Verificar visitas técnicas ou dias abertos de radioastronomia."),
    ("BJ", "beijing", "Templo Fayuan (Instituto Budista da China)", "法源寺", "budismo_filosofia", "Templo Tang mais antigo do centro de Pequim (645 d.C.), famoso pelas estátuas históricas."),
    ("BJ", "beijing", "Museu da Polícia de Pequim (Antigo Banco Citibank 1902)", "北京警察博物馆", "experiencias_obscuras", "Acervo de criminologia, perícia histórica e arquitetura de Legation Quarter."),
    ("BJ", "beijing", "Festival das Lanternas de Yuyuan / Templo Baiyun (Feira do 19º Dia)", "白云观燕九节", "eventos_2027", "Festival taoista tradicional no 19º dia do 1º mês lunar (~24/02/2027)."),
    ("BJ", "beijing", "Museu da Universidade de Aviação e Astronáutica Beihang", "北京航空航天博物馆", "engenharia_aeroespacial", "Coleção rara de aeronaves históricas (incluindo P-61 Black Widow); checar acesso de passaporte."),
    ("BJ", "beijing", "Rua dos Livros Antigos Liulichang e Rongbaozhai", "琉璃厂与荣宝斋", "livrarias_bibliotecas", "Tradição secular de xilogravura multicolorida (muban shuiyin), selos e livros raros."),
    ("BJ", "beijing", "Teatro Nacional de Ópera de Pequim (Meilanfang Grand Theatre)", "梅兰芳大剧院", "teatro_opera", "Programação oficial de inverno 2027 da Companhia Nacional de Ópera de Pequim."),

    # --- SH (Xangai) ---
    ("SH", "shanghai", "Museu de Arte Fotográfica de Xangai (SCoP · West Bund)", "上海摄影艺术中心", "cinema_audiovisual", "Espaço de fotografia fundado por Liu Heung Shing no corredor West Bund."),
    ("SH", "shanghai", "Museu do Vidro de Xangai (Antiga Fábrica de Vidro de Baoshan)", "上海玻璃博物馆", "patrimonio_industrial", "Reconversão industrial premiada em Baoshan com oficinas e design em vidro."),
    ("SH", "shanghai", "Centro de Arte Contemporânea OCAT / Minsheng Art Museum", "上海民生现代美术馆", "arte_contemporanea", "Verificar sede ativa e programação em 2027."),
    ("SH", "shanghai", "Mercado de Casamentos do Parque do Povo (Sábados e Domingos)", "人民公园相亲角", "cotidiano_chines", "Fenômeno antropológico urbano único de pais anunciando filhos com guarda-chuvas."),
    ("SH", "shanghai", "Fuxing Park · Dança de Salão, Caligrafia e Tai Chi Matinal", "复兴公园", "cotidiano_chines", "Cotidiano comunitário autêntico na antiga Concessão Francesa."),
    ("SH", "shanghai", "Catedral Ortodoxa de São Nicolau / Livraria Sinan Poetry Books", "思南书局诗歌店", "livrarias_bibliotecas", "Antiga igreja ortodoxa russa de 1932 convertida em livraria de poesia."),
    ("SH", "shanghai", "Museu da Fábrica Têxtil de Xangai (M50 Moganshan Road)", "M50创意园", "patrimonio_industrial", "Galpões têxteis dos anos 1930 às margens do Riacho Suzhou com galerias independentes."),
    ("SH", "shanghai", "Museu de História de Xangai (Antigo Jockey Club, 1933)", "上海市历史博物馆", "historia_urbana", "Complementa o Museu de Xangai com foco na história moderna da cidade."),
    ("SH", "shanghai", "Museu das Telecomunicações de Xangai (Edifício da Great Northern Telegraph)", "上海电信博物馆", "ciencia_instrumentacao", "Cabos submarinos do século XIX e comutação telefônica histórica no Bund."),
    ("SH", "shanghai", "Museu do Banco da China / Museu Financeiro de Xangai", "上海银行博物馆", "historia_politica", "História bancária moderna de Xangai e notas antigas em Lujiazui."),
    ("SH", "shanghai", "JZ Club & Blue Note Shanghai (Cena de Jazz)", "JZ Club爵士俱乐部", "musica_subculturas", "Tradição de jazz contemporâneo e experimental de Xangai."),
    ("SH", "shanghai", "ALL Club / Heim (Cena Eletrônica Underground de Xangai)", "ALL Club上海", "musica_subculturas", "Principal núcleo de música eletrônica experimental e clubbing underground da China."),
    ("SH", "shanghai", "Orla Pós-Industrial de Yangpu (Antigos Silos, Usina e Estaleiros)", "杨浦滨江工业遗存带", "patrimonio_industrial", "Percurso pedestre de 5,5 km de arquitetura industrial restaurada no rio Huangpu."),
    ("SH", "shanghai", "Museu de Arte Fosun Foundation (Heatherwick Studio)", "复星艺术中心", "arquitetura_modernista", "Fachada cinética de tubos de bronze móveis inspirada em palcos tradicionais chineses."),
    ("SH", "shanghai", "Parque Industrial Criativo 800 Show e Antigas Vilas Shikumen", "石库门里弄（步高里/建业里）", "urbanismo_cyberpunk", "Estudo tipológico da habitação shikumen tradicional diante das torres modernas."),
    ("SH", "shanghai", "Templo Longhua (Pagode Song de 977 d.C. e Memorial dos Mártires)", "龙华寺与龙华烈士陵园", "budismo_filosofia", "Contraste entre o templo mais antigo de Xangai e o memorial revolucionário adjacente."),
    ("SH", "shanghai", "Museu da Imprensa e Publicações Modernas de Xangai", "中国近现代新闻出版博物馆", "livrarias_bibliotecas", "Inaugurado em 2023 em Yangpu; história da imprensa, tipografia e livros chineses."),
    ("SH", "shanghai", "Laboratório Aberto de Robótica Humanoide / Zhangjiang AI Island", "张江人工智能岛", "automacao_ia", "Avaliar acesso de visitantes ao centro de exibição de IA e robótica em Pudong."),
    ("SH", "shanghai", "Balsa Pública de 2 CNY no Rio Huangpu (Linha Dongjin)", "上海轮渡东金线", "engenharia_ferroviaria", "Travessia popular noturna de 2 CNY entre o Bund e Lujiazui (alternativa real aos cruzeiros)."),
    ("SH", "shanghai", "Museu do Cinema de Animação / Estúdio de Animação de Xangai (Memória)", "上海美术电影制片厂展陈", "cinema_audiovisual", "Acompanhar mostras temporárias de animação clássica chinesa (Havoc in Heaven, Nezha)."),

    # --- HK (Hong Kong) ---
    ("HK", "hong-kong", "Hong Kong Heritage Museum · Exposição 25 anos HKFA (até 29/03/2027)", "香港文化博物館", "cinema_audiovisual", "Mostra gratuita confirmada em Sha Tin até 29/03/2027; complementar a HK-810."),
    ("HK", "hong-kong", "PMQ · Antigos Alojamentos de Policiais Casados (1951)", "元創方 PMQ", "patrimonio_industrial", "Arquitetura modernista pós-guerra convertida em estúdios de design em Central."),
    ("HK", "hong-kong", "Oi! (Oil Street Art Space · Antigo Royal Hong Kong Yacht Club 1908)", "油街實現", "arte_contemporanea", "Espaço público gratuito de arte contemporânea em North Point."),
    ("HK", "hong-kong", "Hong Kong Science Museum (Máquina de Energia de 22 m)", "香港科學館", "ciencia_instrumentacao", "Famoso pela máquina cinética de energia de 4 andares e galerias técnicas."),
    ("HK", "hong-kong", "Hong Kong Museum of History (Nova Exposição Permanente)", "香港歷史博物館", "historia_politica", "Verificar status da renovação completa da exposição permanente em 2026–2027."),
    ("HK", "hong-kong", "Sham Shui Po · Rua Apliu (Mercado de Eletrônica e Hardware)", "深水埗鴨寮街", "urbanismo_cyberpunk", "Versão hongkonguesa clássica de mercado de componentes eletrônicos, rádios e câmeras analógicas."),
    ("HK", "hong-kong", "Chungking Mansions (Tsim Sha Tsui · Antropologia da Globalização)", "重慶大廈", "experiencias_obscuras", "Edifício hiperdenso retratado em 'Chungking Express' de Wong Kar-wai e estudado por Gordon Mathews."),
    ("HK", "hong-kong", "Bonde do Pico (Peak Tram) — Engenharia Funicular de 1888", "山頂纜車", "engenharia_ferroviaria", "Funicular histórico renovado com inclinação de até 27 graus."),
    ("HK", "hong-kong", "Kadoorie Farm and Botanic Garden (Conservação e Fauna)", "嘉道理農場暨植物園", "fauna_conservacao", "Centro de resgate de fauna silvestre e botânica nas montanhas de Tai Po."),
    ("HK", "hong-kong", "Geoparque Global UNESCO de Hong Kong (Colunas Hexagonais de Tufo)", "香港聯合國教科文組織世界地質公園", "geologia_paisagens", "Colunas vulcânicas hexagonais gigantes de High Island (Sai Kung), acessíveis no inverno seco."),
    ("HK", "hong-kong", "Mosteiro dos Dez Mil Budas (Sha Tin)", "萬佛寺", "budismo_filosofia", "Trilha íngreme ladeada por centenas de estátuas douradas únicas e pagode."),
    ("HK", "hong-kong", "Xiqu Centre (West Kowloon · Ópera Cantonesa Contemporânea)", "戲曲中心", "teatro_opera", "Arquitetura contemporânea de Bing Thom para ópera cantonesa e casa de chá teatral."),
    ("HK", "hong-kong", "Yau Ma Tei Fruit Market (Mercado Atacadista Noturno desde 1913)", "油麻地果欄", "mercados_cotidiano", "Patrimônio arquitetônico em atividade frenética de madrugada."),
    ("HK", "hong-kong", "Bateria e Bunkers de Pinewood / Trilha Militar de Gin Drinkers Line", "醉酒灣防線（城門碉堡）", "historia_militar", "Túneis e casamatas de concreto da Segunda Guerra na floresta de Shing Mun."),
    ("HK", "hong-kong", "Livraria Kubrick & Broadway Cinematheque (Yau Ma Tei)", "百老匯電影中心與Kubrick書店", "cinema_audiovisual", "Principal cinema independente/arte e livraria cinéfila de Hong Kong."),

    # --- MO (Macau) ---
    ("MO", "macau", "Casa de Lou Kau e Arquitetura Xiguan em Macau", "盧家大屋", "arquitetura_vernacular", "Mansão mercantil chinesa de 1889 no centro histórico UNESCO."),
    ("MO", "macau", "Museu das Ofertas sobre a Transferência de Soberania de Macau", "澳門回歸賀禮陳列館", "historia_politica", "Presentes monumentais de todas as províncias chinesas de 1999, gratuito."),
    ("MO", "macau", "Fortaleza da Guia, Farol (1865) e Abrigos Militares Subterrâneos", "東望洋炮台及燈塔", "historia_militar", "Primeiro farol moderno da costa chinesa e túneis militares abertos gratuitamente."),
    ("MO", "macau", "Ilha de Coloane · Vila de Pescadores e Antigos Estaleiros de Lai Chi Vun", "荔枝碗船廠片區", "patrimonio_industrial", "Estaleiros históricos de barcos de madeira revitalizados como espaço cultural."),
    ("MO", "macau", "Centro de Ciência de Macau (I. M. Pei)", "澳門科學館", "ciencia_instrumentacao", "Edifício cônico inclinado de I. M. Pei com planetário 8K e galerias de robótica."),

    # --- GD (Guangdong) ---
    ("GD", "shenzhen", "Museu de Arte de Shenzhen (Nova Sede em Longhua)", "深圳美术馆（新馆）", "arte_contemporanea", "Inaugurado no fim de 2023 ao lado da Biblioteca Norte (GD-823)."),
    ("GD", "shenzhen", "Museu de Shenzhen (História da Reforma e Abertura)", "深圳博物馆（改革开放史馆）", "historia_politica", "Documenta a transformação da vila pesqueira em megalópole tecnológica desde 1979."),
    ("GD", "shenzhen", "Estação Ferroviária Futian (Maior Estação Subterrânea de Alta Velocidade da Ásia)", "福田站", "engenharia_ferroviaria", "Engenharia subterrânea de 3 níveis sob o CBD de Shenzhen."),
    ("GD", "shenzhen", "Nantou Ancient City (Aldeia Urbana + Muralha Ming Renovada)", "南头古城", "urbanismo_cyberpunk", "Laboratório de coexistência entre patrimônio Ming e aldeia urbana vertical."),
    ("GD", "shenzhen", "Centro de Inovação em Robótica / Showroom BYD em Pingshan", "比亚迪全球总部/云巴", "automacao_ia", "Verificar visitas guiadas corporativas e operação do monotrilho SkyShuttle (Yunba)."),
    ("GD", "guangzhou", "Ópera de Guangzhou (Zaha Hadid Architects)", "广州大剧院", "arquitetura_modernista", "Marco de concreto e granito em frente ao Museu de Guangdong (GD-824)."),
    ("GD", "guangzhou", "Torre de Cantão (Canton Tower · Hiperboloide de 600 m)", "广州塔", "engenharia_monumental", "Estrutura hiperboloide torcida com amortecedor de massa de 600 t de água."),
    ("GD", "guangzhou", "Mercado de Medicina Tradicional Chinesa de Qingping", "清平中药材专业市场", "mercados_cotidiano", "Um dos maiores mercados atacadistas de ervas e ingredientes medicinais do país."),
    ("GD", "guangzhou", "Academia do Clã Chen (Museu de Arte Popular de Guangdong)", "陈家祠", "arquitetura_vernacular", "Obra-prima absoluta de talha em madeira, tijolo, pedra e cerâmica Shiwan (1894)."),
    ("GD", "guangzhou", "Mesquita Huaisheng (Torre Guangta · 627 d.C.)", "怀圣寺光塔", "rota_da_seda", "Uma das mesquitas mais antigas da China, ligada à Rota Marítima da Seda Tang."),
    ("GD", "guangzhou", "Catedral do Sagrado Coração de Pedra (Shishi, 1888)", "石室圣心大教堂", "arquitetura_historica", "Maior igreja neogótica integralmente em granito da Ásia."),
    ("GD", "guangzhou", "Feira das Flores do Ano-Novo Lunar de Guangzhou (Huashi 2027)", "广州迎春花市", "eventos_2027", "Ocorre tradicionalmente nos 3 dias anteriores ao Ano-Novo Lunar (03–05/02/2027) — checar extensão."),
    ("GD", "kaiping", "Torres Fortificadas Diaolou de Kaiping (UNESCO)", "开平碉楼与村落", "arquitetura_vernacular", "Torres defensivas híbridas sino-europeias erguidas pela diáspora chinesa no início do séc. XX."),
    ("GD", "chaozhou", "Ponte Guangji de Chaozhou (Ponte Levadiça de Barcos desde 1171)", "潮州广济桥", "engenharia_antiga", "Combina pilares de pedra medievais com vão central móvel sobre 18 barcaças."),
    ("GD", "shaoguan", "Mosteiro Nanhua (Relíquia do Sexto Patriarca Chan Huineng)", "南华禅寺", "budismo_filosofia", "Sítio fundacional do budismo Zen/Chan do Sul."),
    ("GD", "shaoguan", "Geoparque Danxia de Guangdong (UNESCO · Formação Epônima)", "丹霞山世界地质公园", "geologia_paisagens", "Local que deu nome mundial à geomorfologia 'Danxia'."),
    ("GD", "zhuhai", "Ponte Hong Kong–Zhuhai–Macau (55 km · Ilha Artificial e Túnel Submarino)", "港珠澳大桥游", "engenharia_monumental", "Verificar regras atualizadas de acesso de estrangeiros ao tour oficial da Ilha Azul/Golfinho."),
    ("GD", "foshan", "Antigo Forno Nanfeng de Shiwan (500 Anos em Operação Contínua)", "南风古灶", "patrimonio_industrial", "Forno-dragão Ming em operação há cinco séculos."),
    ("GD", "dongguan", "Museu da Guerra do Ópio e Fortes de Humen (Batalha de 1839–1841)", "鸦片战争博物馆（虎门炮台）", "historia_militar", "Baterias costeiras históricas na foz do Rio das Pérolas."),
    ("GD", "dongguan", "Campus Ox Horn da Huawei (Songshan Lake · Arquitetura Temática e Trem)", "华为溪流背坡村", "experiencias_obscuras", "Campus corporativo gigante em estilo vilas europeias; acesso apenas por convite."),

    # --- CQ (Chongqing) ---
    ("CQ", "chongqing", "Raffles City Chongqing · Passarela Horizontal Crystal a 250 m", "重庆来福士探索舱", "urbanismo_cyberpunk", "Arranha-céu horizontal ligando quatro torres na confluência Chaotianmen (Moshe Safdie)."),
    ("CQ", "chongqing", "Mirante Nanshan Yikeshu (Vista Noturna Panorâmica de Yuzhong)", "南山一棵树观景台", "urbanismo_cyberpunk", "Melhor ângulo elevado para fotografia noturna da península vertical de Chongqing."),
    ("CQ", "chongqing", "Fábrica Testbed 2 (Antiga Casa da Moeda de Eling)", "鹅岭二厂文创公园", "patrimonio_industrial", "Antiga gráfica estatal de papel-moeda dos anos 1930 reconvertida no topo da colina Eling."),
    ("CQ", "chongqing", "Museu do Pântano / Museu de História Natural de Chongqing (Beibei)", "重庆自然博物馆", "ciencia_instrumentacao", "Rico acervo de dinossauros de Sichuan–Chongqing e geologia do Yangtzé."),
    ("CQ", "chongqing", "Sítio da Antiga Embaixada Soviética e Sede do 8º Exército (Hongyan)", "红岩革命纪念馆", "historia_politica", "Quartel-general diplomático e político de Zhou Enlai em Chongqing durante a Segunda Guerra."),
    ("CQ", "chongqing", "Elevador Público de Kaixuan Road e Escada Rolante Crown (112 m)", "凯旋路电梯与皇冠大扶梯", "engenharia_ferroviaria", "Infraestrutura de transporte vertical cotidiana de 2 CNY da cidade-montanha."),
    ("CQ", "chongqing", "Estação de Metrô Hongtudi (94 m de Profundidade — Mais Funda da China)", "红土地地铁站", "urbanismo_cyberpunk", "Experiência cotidiana cyberpunk descendo 94 metros em sequência vertiginosa de escadas rolantes."),
    ("CQ", "chongqing", "Vila Antiga de Ciqikou e Caminho das Escadarias de Shibati", "磁器口与十八梯", "cotidiano_chines", "Reurbanização de encosta e memória comercial fluvial."),
    ("CQ", "chongqing", "Museu da Fábrica de Aço e Armamentos / Antigo Arsenal de Chongqing", "重庆建川海疆博物馆（166驱逐舰）", "historia_militar", "Contratorpedeiro 166 Zhuhai ancorado no Yangtzé como museu naval."),
    ("CQ", "fengdu", "Cidade Fantasma de Fengdu (Antropologia do Submundo Chinês)", "丰都鬼城", "filosofia_religioes", "Complexo de templos taoistas/budistas sobre a iconografia da vida após a morte."),
    ("CQ", "fengjie", "Cidade de Baidi e Garganta de Qutang (Porta das Três Gargantas)", "白帝城与瞿塘峡", "geologia_paisagens", "Cenário da nota de 10 CNY e fortaleza histórica dos Três Reinos."),

    # --- SC (Sichuan) ---
    ("SC", "chengdu", "Templo Qingyang (Principal Templo Taoista de Chengdu)", "青羊宫", "budismo_filosofia", "Sede histórica do taoismo Quanzhen no sudoeste, famosa pelas cabras de bronze."),
    ("SC", "chengdu", "Museu de Arte de Chengdu (Tianfu Art Park · Lótus Contemporâneo)", "成都市美术馆（天府艺术公园）", "arte_contemporanea", "Duplo museu contemporâneo gratuito de arquitetura marcante."),
    ("SC", "chengdu", "Distrito de Arte de Lan Ding / Museu de Arte Contemporânea de Chengdu", "蓝顶美术馆", "arte_contemporanea", "Polo de ateliês da vanguarda pictórica de Sichuan."),
    ("SC", "chengdu", "MAO Livehouse / NU SPACE Chengdu (Cena Independente)", "成都NU SPACE / MAO Livehouse", "musica_subculturas", "Complemento a SC-810 para shows de pós-rock, hip-hop de Chengdu e indie."),
    ("SC", "chengdu", "Mercado Atacadista de Chá Wukuaishi e Especiarias de Sichuan", "五块石茶叶与香料市场", "gastronomia_antropologia", "Imersão antropológica na pimenta Sichuan (huajiao) e chás prensados tibetanos."),
    ("SC", "yaan", "Base de Pandas de Bifengxia e Vila Antiga de Shangli", "碧峰峡大熊猫基地", "fauna_conservacao", "Base florestal em cânion úmido na antiga Rota do Chá e dos Cavalos."),
    ("SC", "xichang", "Centro de Lançamento de Satélites de Xichang (Visitação Pública)", "西昌卫星发射中心", "ciencia_instrumentacao", "Verificar se visitas turísticas ao complexo espacial aceitam passaporte estrangeiro."),
    ("SC", "mianyang", "Parque Memorial 'Cidade das Duas Bombas' (Base 902, Zitong)", "两弹城（绵阳梓潼）", "guerra_fria", "Antiga sede secreta da Academia de Física de Engenharia da China (Terceira Frente); checar acesso estrangeiro."),
    ("SC", "langzhong", "Cidade Antiga de Langzhong (Urbanismo Feng Shui)", "阆中古城", "arquitetura_vernacular", "Uma das quatro cidades antigas mais bem preservadas da China, moldada por meandro fluvial."),
    ("SC", "luzhou", "Adegas Históricas de Baijiu Luzhou Laojiao (Fossas de Fermentação de 1573)", "泸州老窖国宝窖池", "gastronomia_antropologia", "Fossas de barro com flora microbiana em fermentação contínua há 450 anos."),
    ("SC", "aba", "Seda / Vale de Larung Gar ou Mosteiros de Ganzi (Verificação de Acesso)", "甘孜藏族自治州寺院", "budismo_filosofia", "Verificar rigorosamente restrições de acesso de estrangeiros em Ganzi/Aba antes de viajar."),
    ("SC", "meishan", "Santuário dos Três Su (Su Shi / Su Dongpo)", "三苏祠博物馆", "literatura_universidades", "Casa ancestral do maior polímita e poeta da dinastia Song."),

    # --- HB (Hubei) ---
    ("HB", "wuhan", "Museu da Revolução de 1911 (Edifício Vermelho de Wuchang)", "辛亥革命博物院（红楼）", "historia_politica", "Local da Revolta de Wuchang de 10/10/1911 que derrubou a dinastia Qing."),
    ("HB", "wuhan", "VLT Suspenso Invertido de Optics Valley (Monotrilho Aéreo 'Guanggu Konggui')", "武汉光谷空轨", "engenharia_ferroviaria", "Primeiro trem suspenso monotrilho comercial de piso de vidro da China (2023) — pura estética cyberpunk!"),
    ("HB", "wuhan", "Robotáxis Apollo Go (Baidu) em Wuhan — Maior Frota Autônoma Urbana", "武汉萝卜快跑无人驾驶", "automacao_ia", "Wuhan é o maior laboratório urbano mundial de robotáxis; testar viabilidade de uso por estrangeiro."),
    ("HB", "wuhan", "Balsa Pública de 1,5 CNY no Rio Yangtzé (Wuchang–Hankou)", "武汉轮渡（中华路—武汉关）", "cotidiano_chines", "Travessia popular icônica passando sob a Ponte do Yangtzé de 1957."),
    ("HB", "wuhan", "Museu de Arte de Hubei e Bairro Artístico Tanhualin", "湖北美术馆与昙华林", "arte_contemporanea", "Ao lado do Museu Provincial de Hubei (HB-003)."),
    ("HB", "shennongjia", "Reserva Natural de Shennongjia (Macacos-Dourados na Neve · UNESCO)", "神农架国家公园（大龙潭金丝猴）", "fauna_conservacao", "Observação invernal de macacos-dourados-de-nariz-arrebitado na neve."),
    ("HB", "jingzhou", "Museu de Jingzhou e Muralhas Antigas do Reino de Chu", "荆州博物馆与荆州古城", "arqueologia", "Lacas perfeitamente preservadas, sedas e múmia Han de 2.100 anos."),
    ("HB", "suizhou", "Museu de Suizhou e Sítio das Tumbas do Marquês Yi de Zeng", "随州博物馆（曾侯乙墓遗址）", "arqueologia", "Local de escavação dos famosos sinos de bronze bianzhong expostos em HB-003."),
    ("HB", "huangshi", "Parque Nacional da Mina de Ferro de Daye (Siderurgia desde a Dinastia Han)", "黄石国家矿山公园（亚洲第一天坑）", "patrimonio_industrial", "Maior cava a céu aberto da Ásia, fornecedora histórica da Siderúrgica de Hanyang (HB-811)."),

    # --- HN (Hunan) ---
    ("HN", "changsha", "Ilha Laranja (Juzizhou) e Escultura Monumental do Jovem Mao (32 m)", "橘子洲头青年毛泽东艺术雕塑", "historia_politica", "Escultura brutalista-monumental em granito no meio do rio Xiang."),
    ("HN", "changsha", "Museu de Arte Xie Zilong (Fotografia Contemporânea em Concreto)", "谢子龙影像艺术馆", "cinema_audiovisual", "Monólito de concreto aparente branco dedicado à fotografia contemporânea em Changsha."),
    ("HN", "changsha", "Museu de Arte Contemporânea Li Zijian", "李自健美术馆", "arte_contemporanea", "Vizinho ao Museu Xie Zilong às margens do rio Xiang."),
    ("HN", "changsha", "Museu de Geologia de Hunan (Cristais Minerais de Chenzhou)", "湖南省地质博物馆", "geologia_paisagens", "Hunan é capital mundial de minerais raros (estibinita, fluorita, rodocrosita)."),
    ("HN", "hengyang", "Monte Heng do Sul (Nanyue · Templo Nanyue Damiao)", "南岳衡山与南岳大庙", "filosofia_religioes", "Uma das Cinco Montanhas Sagradas, coexistindo altares taoistas e budistas no mesmo complexo."),
    ("HN", "zhuzhou", "Museu da Locomotiva Elétrica / Base Ferroviária CRRC Zhuzhou", "株洲中国动力谷展示中心", "engenharia_ferroviaria", "Capital chinesa de locomotivas elétricas e trens de alta velocidade."),

    # --- SN (Shaanxi) ---
    ("SN", "xian", "Grande Pagode do Ganso Selvagem (652 d.C. · Xuanzang)", "大雁塔（大慈恩寺）", "budismo_filosofia", "Pagode de tijolos Tang onde o monge Xuanzang traduziu sutras trazidos da Índia."),
    ("SN", "xian", "Pequeno Pagode do Ganso Selvagem e Museu de Xi'an", "小雁塔与西安博物院", "arquitetura_historica", "Pagode Tang de 707 d.C. famoso por sobreviver a grandes terremotos abrindo e fechando fissuras."),
    ("SN", "xian", "Parque Arqueológico do Palácio Daming (Sede Imperial Tang)", "大明宫国家遗址公园", "arqueologia", "Escala real do complexo palaciano Tang (4,5x a Cidade Proibida)."),
    ("SN", "xian", "Museu da Muralha de Hanguangmen (Seção Original da Muralha Tang)", "西安唐皇城墙含光门遗址博物馆", "arqueologia", "Preserva in situ um portal de três passagens da muralha Tang de 1.400 anos."),
    ("SN", "xian", "Museu de Arte Contemporânea de Xi'an (OCAT Xi'an)", "OCAT西安馆", "arte_contemporanea", "Arte experimental e videoarte no noroeste chinês."),
    ("SN", "xian", "Local Histórico do Incidente de Xi'an (Huaqing / Mansão Zhang Xueliang)", "西安事变纪念馆", "historia_politica", "Ponto de inflexão da guerra civil e da frente unida de dezembro de 1936."),
    ("SN", "xian", "Templo dos Oito Imortais (Baxian An · Taoismo Quanzhen)", "西安八仙庵", "budismo_filosofia", "Maior templo taoista ativo de Xi'an com mercado de antiguidades vizinho."),
    ("SN", "baoji", "Museu do Bronze de Baoji (Berço da Dinastia Zhou)", "宝鸡青铜器博物院", "arqueologia", "Guarda o vaso He Zun (1038 a.C.), primeira inscrição conhecida do termo 'Zhongguo' (China)."),
    ("SN", "weinan", "Monte Hua (Huashan) no Inverno — Precipícios de Granito e Taoismo", "华山冬季", "geologia_paisagens", "A mais íngreme das Cinco Montanhas Sagradas, ligada à tradição taoista."),
    ("SN", "xianyang", "Mausoléu Qianling (Imperatriz Wu Zetian e Imperador Gaozong)", "乾陵", "historia_imperial", "Única tumba conjunta de dois imperadores Tang, jamais saqueada."),

    # --- SX (Shanxi) ---
    ("SX", "datong", "Museu de Arte de Datong (Foster + Partners · Telhados Piramidais)", "大同美术馆", "arquitetura_modernista", "Quatro pirâmides de aço corten interligadas com grande vão livre sem pilares."),
    ("SX", "datong", "Museu de Datong (Capital Wei do Norte e Dinastia Liao)", "大同市博物馆", "arqueologia", "Complementa as Grutas de Yungang (SX-001) com artefatos Tuoba Xianbei e Rota da Seda."),
    ("SX", "datong", "Templo Shanhua (Arquitetura Liao–Jin Intacta)", "善化寺", "arquitetura_historica", "Conjunto monástico Liao–Jin intacto dentro da muralha de Datong."),
    ("SX", "taiyuan", "Museu do Templo de Túmulos Murais da Dinastia Qi do Norte (Xu Xianxiu)", "太原北齐壁画博物馆", "arqueologia", "Inaugurado no fim de 2023 sobre a tumba intacta de 571 d.C. com murais da Rota da Seda."),
    ("SX", "taiyuan", "Mosteiro Shuanglin (2.000 Esculturas Policromadas em Argila · Pingyao)", "双林寺", "art_escultura", "Museu vivo da escultura budista policromada Ming próximo a Pingyao."),
    ("SX", "taiyuan", "Templo Zhenguo (Salão Wanfo de 963 d.C. · Madeira Pré-Song)", "镇国寺", "arquitetura_historica", "Um dos raríssimos edifícios de madeira anteriores à dinastia Song na China."),
    ("SX", "linfen", "Templo Guangsheng (Pagode de Cerâmica Vitrificada e Murais Yuan)", "广胜寺", "arquitetura_historica", "Pagode Feihong de 47 m revestido de cerâmica colorida e teatro mural da dinastia Yuan."),
    ("SX", "yuncheng", "Palácio Yongle (Murais Taoistas Monumentais da Dinastia Yuan)", "永乐宫", "budismo_filosofia", "Maior conjunto de murais taoistas da China (1.000 m²), transferido inteiro na construção da barragem de Sanmenxia."),
    ("SX", "wutai", "Templo Nanchan (782 d.C. — Edifício de Madeira Mais Antigo da China)", "南禅寺", "arquitetura_historica", "Mais antiga estrutura de madeira preservada na China (dinastia Tang)."),
    ("SX", "jinzhong", "Complexo Residencial da Família Wang (Lingshi)", "王家大院", "arquitetura_vernacular", "Fortaleza residencial mercantil de Shanxi maior que a Cidade Proibida em área construída."),

    # --- HA (Henan) ---
    ("HA", "luoyang", "Museu de Luoyang (Capitais de 13 Dinastias)", "洛阳博物馆", "arqueologia", "Porcelanas sancai Tang, jades Zhou e esculturas Wei do Norte."),
    ("HA", "luoyang", "Museu de Tumbas Antigas de Luoyang (Subterrâneo Único)", "洛阳古墓博物馆", "experiencias_obscuras", "Único museu do mundo dedicado a dezenas de tumbas reais remontadas no subsolo (Han a Song)."),
    ("HA", "luoyang", "Sítio da Capital Sui–Tang de Luoyang (Mingtang e Tiantang)", "隋唐洛阳城国家遗址公园", "historia_imperial", "Reconstrução monumental sobre as fundações do palácio de Wu Zetian."),
    ("HA", "luoyang", "Fábrica de Tratores nº 1 da China (YTO · Patrimônio Industrial 1955)", "东方红农耕博物馆（一拖）", "patrimonio_industrial", "Primeiro dos 156 projetos soviéticos em Luoyang, com bairro operário stalinista intacto."),
    ("HA", "kaifeng", "Pagode de Ferro de Kaifeng (1049 · Tijolo Vitrificado Song)", "开封铁塔", "engenharia_antiga", "Pagode octogonal de 55 m que resistiu a dezenas de terremotos e enchentes do Rio Amarelo."),
    ("HA", "zhengzhou", "Only Henan · Drama Fantasy City (Arquitetura Monumental em Terra)", "只有河南·戏剧幻城", "teatro_opera", "Complexo de 21 teatros imersivos em arquitetura contemporânea monumental de terra."),
    ("HA", "linzhou", "Canal da Bandeira Vermelha (Hongqiqu · Engenharia Manual dos Anos 1960)", "红旗渠", "engenharia_monumental", "Canal de 1.500 km escavado manualmente na rocha dos Montes Taihang (1960–1969)."),
    ("HA", "dengfeng", "Templo Zhongyue (Complexo Taoista do Monte Song)", "中岳庙", "budismo_filosofia", "Maior complexo arquitetônico taoista da Planície Central."),
    ("HA", "nanyang", "Museu de Relevos em Pedra da Dinastia Han de Nanyang", "南阳汉画馆", "arqueologia", "Maior acervo mundial de lajes funerárias esculpidas da dinastia Han."),

    # --- JS (Jiangsu) ---
    ("JS", "nanjing", "Mausoléu Ming Xiaoling (1381 · Caminho Sagrado UNESCO)", "明孝陵", "historia_imperial", "Tumba do fundador da dinastia Ming Zhu Yuanzhang, vizinha a JS-814."),
    ("JS", "nanjing", "Museu da Muralha da Cidade de Nanquim e Porta Zhonghua (1366)", "南京城墙博物馆与中华门瓮城", "historia_militar", "Maior barbacã de fortificação urbana do mundo (capaz de abrigar 3.000 soldados)."),
    ("JS", "nanjing", "Museu dos Exames Imperiais da China (Jiangnan Gongyuan)", "中国科举博物馆", "historia_politica", "Museu subterrâneo moderno sobre o maior centro de exames imperiais da China."),
    ("JS", "nanjing", "Museu de Arte de Sifang (Steven Holl, Wang Shu, Arata Isozaki)", "南京四方当代美术馆", "arquitetura_modernista", "Parque de arquitetura experimental com 24 obras de arquitetos Pritzker."),
    ("JS", "suzhou", "Jardim do Administrador Humilde (Zhuozheng Yuan · UNESCO)", "拙政园", "arquitetura_vernacular", "Maior jardim clássico Ming de Suzhou, ao lado do Museu de Suzhou (JS-813)."),
    ("JS", "suzhou", "Pagode da Colina do Tigre (961 d.C. · Torre Inclinada Chinesa)", "虎丘云岩寺塔", "engenharia_antiga", "Pagode de tijolo Song com inclinação estrutural estabilizada de ~3 graus."),
    ("JS", "suzhou", "Museu de Suzhou · Sede Oeste (Nova Sede Contemporânea)", "苏州博物馆西馆", "arqueologia", "Foco na história artesanal de Wu e galeria internacional (parceria Museu Britânico)."),
    ("JS", "yangzhou", "Jardins Ge Yuan e He Yuan (Arquitetura dos Mercadores de Sal)", "个园与何园", "arquitetura_vernacular", "Composição de rochas das quatro estações e galerias de dois pisos."),
    ("JS", "xuzhou", "Museu de Xuzhou e Tumba Escavada na Rocha do Rei Chu (Han)", "徐州博物馆与狮子山楚王陵", "arqueologia", "Mortalhas de jade costuradas com fio de ouro e exército de terracota em miniatura Han."),
    ("JS", "nantong", "Museu de Nantong (1905 — Primeiro Museu Público da China por Zhang Jian)", "南通博物苑", "historia_ciencia", "Fundado em 1905 pelo industrial reformista Zhang Jian."),

    # --- ZJ (Zhejiang) ---
    ("ZJ", "hangzhou", "Museu Internacional de Design da China (Álvaro Siza · Acervo Bauhaus)", "中国国际设计博物馆", "arquitetura_modernista", "Mais de 7.000 peças originais da Bauhaus dentro do campus Xiangshan (ZJ-810)."),
    ("ZJ", "hangzhou", "Museu de Arte de Liangzhu (David Chipperfield)", "良渚博物院", "arqueologia", "Acervo de jades rituais cong/bi de 5.000 anos complementando ZJ-001."),
    ("ZJ", "hangzhou", "Caminho da Ponte Quebrada e Pagode Liuhe (970 d.C. · Rio Qiantang)", "六和塔", "engenharia_antiga", "Pagode-farol Song construído para monitorar o macareu (pororoca) do rio Qiantang."),
    ("ZJ", "hangzhou", "Centro de Demonstração de Robótica Unitree / Cloud Town (Hangzhou)", "杭州云栖小镇/宇树科技生态", "automacao_ia", "Avaliar acesso de visitantes ao ecossistema de robótica quadrúpede/humanoide de Hangzhou."),
    ("ZJ", "shaoxing", "Lanting (Pavilhão das Orquídeas · Caligrafia de Wang Xizhi) e Ópera Yue", "兰亭与绍兴越剧", "teatro_opera", "Berço da caligrafia clássica chinesa e da ópera Yue (Shaoxing)."),
    ("ZJ", "jinhua", "Aldeia Zhuge Bagua (Urbanismo em Octógono dos Oito Trigramas)", "诸葛八卦村", "arquitetura_vernacular", "Vila Song–Ming planejada geometricamente segundo os Oito Trigramas do I Ching."),
    ("ZJ", "zhoushan", "Monte Putuo (Ilha Sagrada de Guanyin)", "普陀山", "budismo_filosofia", "Uma das Quatro Montanhas Sagradas do Budismo chinês no mar da China Oriental."),
    ("ZJ", "taizhou", "Templo Guoqing no Monte Tiantai (Berço da Escola Budista Tiantai)", "天台山国清寺", "budismo_filosofia", "Mosteiro Sui (598 d.C.) com entrada gratuita e vida monástica autossuficiente."),
    ("ZJ", "lishui", "Aldeias de Montanha de Songyang (Arquitetura Rural Contemporânea de Xu Tiantian)", "松阳乡村振兴建筑群（徐甜甜）", "arquitetura_modernista", "Intervenções arquitetônicas mínimas premiadas internacionalmente (Fábrica de Açúcar Mascavo, Ponte Shimen)."),

    # --- FJ (Fujian) ---
    ("FJ", "quanzhou", "Mesquita Qingjing (1009 d.C. — Mesquita Árabe Mais Antiga da China)", "泉州清净寺", "rota_da_seda", "Arquitetura em granito estilo Damasco da Rota Marítima da Seda (UNESCO 2021)."),
    ("FJ", "quanzhou", "Templo Cao'an (Único Templo Maniqueísta Preservado no Mundo)", "泉州草庵摩尼教遗址", "filosofia_religioes", "Escultura única de Mani (Buda da Luz) da dinastia Yuan em Jinjiang."),
    ("FJ", "wuyishan", "Montanhas Wuyi e Berço do Chá Oolong Rock Tea / Lapsang Souchong (UNESCO)", "武夷山（大红袍与九曲溪）", "geologia_paisagens", "Geomorfologia Danxia, balsa de bambu e antropologia do chá wulong."),
    ("FJ", "yongding", "Tulou Chengqilou e Zhenchenglou (Arquitetura Defensiva Hakka)", "永定土楼（承启楼/振成楼）", "arquitetura_vernacular", "Complemento a FJ-003 (Nanjing Tulou) com o maior tulou circular de Fujian."),
    ("FJ", "putian", "Ilha Meizhou (Templo Ancestral da Deusa Mazu)", "湄洲岛妈祖祖庙", "cultura_popular", "Centro mundial do culto marítimo de Mazu no Estreito de Taiwan."),
    ("FJ", "dehua", "Fornos Históricos de Porcelana Branca de Dehua (Blanc de Chine · UNESCO)", "德化窑遗址", "patrimonio_industrial", "Sítios arqueológicos de fornos Song–Yuan–Ming de porcelana branca."),

    # --- JX (Jiangxi) ---
    ("JX", "nanchang", "Pavilhão do Príncipe Teng (Tengwang Ge · Rio Gan)", "滕王阁", "arquitetura_historica", "Uma das Três Grandes Torres do Sul do Yangtzé, com espetáculo noturno."),
    ("JX", "nanchang", "Museu Provincial de Jiangxi (Nova Sede · Bronzes de Xin'gan)", "江西省博物馆", "arqueologia", "Complementa JX-810 (Haihun) com os bronzes singulares da cultura Wucheng (Shang)."),
    ("JX", "lushan-jx", "Vilas Históricas da Conferência de Lushan (1959) e Parque Geológico", "庐山会议旧址与美庐", "historia_politica", "Palco da Conferência de Lushan de 1959 (Grande Salto Adiante) e vilas de verão de Chiang Kai-shek."),
    ("JX", "shangrao", "Monte Sanqingshan (Pináculos de Granito e Taoismo · UNESCO)", "三清山", "geologia_paisagens", "Alternativa menos lotada que Huangshan com passarelas vertiginosas e neve de inverno."),
    ("JX", "wuyuan", "Aldeias de Arquitetura Huizhou de Wuyuan (Huangling / Likeng)", "婺源古村落", "arquitetura_vernacular", "Arquitetura branca de muros de cavalo em vales montanhosos."),
    ("JX", "jingdezhen", "Fábrica Estadual de Porcelana Escultural (Mercado Criativo de Sábado)", "景德镇雕塑瓷厂", "mercados_cotidiano", "Fábrica socialista dos anos 1950 convertida em estúdios e feira de ceramistas jovens."),

    # --- AH (Anhui) ---
    ("AH", "hefei", "Universidade de Ciência e Tecnologia da China (USTC) · Museu Histórico", "中国科学技术大学校史馆", "ciencia_instrumentacao", "Principal universidade de física quântica e ciência básica da China; checar acesso."),
    ("AH", "hefei", "Memorial Li Hongzhang e Teatro de Ópera Huangmei de Hefei", "李鸿章故居与安徽黄梅戏剧院", "teatro_opera", "História do movimento de autofortalecimento Qing e ópera regional Huangmei."),
    ("AH", "chizhou", "Monte Jiuhua (Montanha Sagrada Budista de Ksitigarbha)", "九华山", "budismo_filosofia", "Mosteiros históricos de inverno na neve e tradição de monges mumificados."),
    ("AH", "bozhou", "Túnel Militar Subterrâneo de Cao Cao (Dinastia Han Oriental)", "亳州曹操地下运兵道", "historia_militar", "Rede subterrânea de tijolos de ~8 km atribuída ao estrategista Cao Cao (séc. II–III)."),
    ("AH", "maanshan", "Parque Memorial da Siderúrgica Masteel / Poema de Li Bai em Caishiji", "马鞍山采石矶", "literatura_universidades", "Penhasco fluvial sobre o Yangtzé ligado à morte lendária do poeta Li Bai."),
    ("AH", "huainan", "Sítio Arqueológico da Tumba Wuwangdun (Rei de Chu · Escavação 2024)", "淮南武王墩墓", "arqueologia", "Maior tumba real do Estado de Chu já escavada (aberta à pesquisa 2024–2025)."),

    # --- SD (Shandong) ---
    ("SD", "qingdao", "Bairro Histórico Badaguan e Museu do Submarino / Base Alemã", "青岛八大关历史街区", "arquitetura_historica", "200+ vilas ecléticas de 20 estilos arquitetônicos nacionais junto ao mar."),
    ("SD", "qingdao", "Monte Lao (Laoshan · Berço Costeiro do Taoismo Quanzhen)", "崂山太清宫", "budismo_filosofia", "Única montanha taoista costeira diretamente sobre o Mar Amarelo."),
    ("SD", "jinan", "Fontes Cársticas de Baotu e Bairro Histórico de Qushuiting", "济南趵突泉与曲水亭街", "geologia_paisagens", "Mais de 70 fontes artesianas naturais brotando no centro urbano de Jinan (não congelam no inverno!)."),
    ("SD", "jinan", "Templo Lingyan (40 Estátuas de Arhats da Dinastia Song em Argila)", "灵岩寺彩塑罗汉", "art_escultura", "Celebradas por Liang Qichao como as melhores esculturas de argila da China."),
    ("SD", "zibo", "Museu da Cerâmica e Vidro de Zibo e Cultura do Churrasco Urbano", "中国陶瓷琉璃馆（淄博）", "gastronomia_antropologia", "História milenar do vidro/cerâmica de Shandong e fenômeno gastronômico popular contemporâneo."),
    ("SD", "yantai", "Pavilhão Penglai (Lenda dos Oito Imortais e Miragens Marítimas)", "蓬莱阁", "historia_imperial", "Fortaleza costeira Song–Ming contra piratas wokou e mitologia taoista."),

    # --- TJ (Tianjin) ---
    ("TJ", "tianjin", "Cinco Grandes Avenidas (Wudadao · 2.000 Mansões Históricas)", "天津五大道历史风貌区", "arquitetura_historica", "Maior acervo preservado de arquitetura residencial eclética das concessões na China."),
    ("TJ", "tianjin", "Museu de História Natural de Tianjin (Antigo Museu Hoangho Paiho, 1914)", "天津自然博物馆（北疆博物院旧址）", "ciencia_instrumentacao", "Fundado pelo paleontólogo jesuíta Émile Licent (parceiro de Teilhard de Chardin) em 1914!"),
    ("TJ", "tianjin", "Casa de Chá de Xiangsheng (Stand-up Tradicional Chinês em Tianjin)", "天津相声茶馆（名流茶馆/谦祥益）", "teatro_opera", "Tianjin é a capital nacional da comédia dialogada tradicional (Xiangsheng)."),
    ("TJ", "tianjin", "Porta-Aviões Soviético Kiev (Parque Temático TEDA Aircraft Carrier)", "天津泰达航母主题公园（基辅号）", "guerra_fria", "Porta-aviões real da Marinha Soviética (1975) ancorado em Binhai!"),

    # --- HE (Hebei) ---
    ("HE", "baoding", "Sede Histórica do Governador de Zhili (Dinastia Qing)", "保定直隶总督署", "historia_politica", "Única sede provincial Qing integralmente preservada (governo de Li Hongzhang e Yuan Shikai)."),
    ("HE", "handan", "Grutas de Xiangtangshan (Dinastia Qi do Norte · Séc. VI)", "邯郸响堂山石窟", "arqueologia", "Esculturas budistas de altíssima qualidade da dinastia Qi do Norte."),
    ("HE", "shijiazhuang", "Ponte Zhaozhou / Anji (605 d.C. — Ponte em Arco Segmentar Mais Antiga do Mundo)", "赵州桥（安济桥）", "engenharia_antiga", "Obra-prima de engenharia civil da dinastia Sui projetada por Li Chun com arcos de alívio vazados!"),
    ("HE", "xiongan", "Nova Área de Xiong'an (Estação de Alta Velocidade e Cidade Inteligente)", "雄安新区（雄安站与启动区）", "urbanismo_cyberpunk", "Laboratório estatal de cidade planejada do século XXI e transporte autônomo."),
    ("HE", "zhangjiakou", "Estação de Esqui Olímpica de Chongli e Muralha de Dajingmen", "崇礼冰雪与大境门长城", "eventos_2027", "Infraestrutura dos Jogos de Inverno 2022 a 1h de trem-bala de Pequim."),
    ("HE", "baoding", "Túmulos Imperiais Qing Ocidentais (Qing Xiling · UNESCO)", "清西陵", "historia_imperial", "Tumbas monumentais de Yongzheng e Guangxu em floresta de pinheiros."),

    # --- LN (Liaoning) ---
    ("LN", "dalian", "Porto e Fortes de Lüshun (Port Arthur · Guerra Russo-Japonesa 1904–1905)", "旅顺军港与东鸡冠山北堡垒", "historia_militar", "Casamatas russas de concreto armado da guerra de trincheiras moderna (verificar zonas abertas a estrangeiros)."),
    ("LN", "dalian", "Museu de Lüshun (Múmias da Rota da Seda da Expedição Otani)", "旅顺博物馆", "arqueologia", "Museu de 1917 com coleção surpreendente de artefatos de Xinjiang/Turpan."),
    ("LN", "shenyang", "Museu Provincial de Liaoning (Nova Sede · Caligrafia Imperial e Jades Hongshan)", "辽宁省博物馆", "arqueologia", "Primeiro museu inaugurado na RPC (1949), riquíssimo em pinturas Song–Yuan e cultura Hongshan."),
    ("LN", "shenyang", "Mercado Matinal de Xiaohéyan (Cotidiano Invernal do Nordeste)", "沈阳小河沿早市", "cotidiano_chines", "Um dos mercados matinais de inverno mais vibrantes do nordeste chinês."),
    ("LN", "benxi", "Caverna Fluvial Subterrânea de Benxi (Rio Subterrâneo Navegável)", "本溪水洞", "geologia_paisagens", "Caverna cárstica de 3 km navegável de barco no inverno com temperatura interna constante (+12 °C)."),
    ("LN", "panjin", "Praia Vermelha de Panjin e Zonas Úmidas de Liaohe", "盘锦红海滩湿地", "fauna_conservacao", "Nota: pico colorido no outono; no inverno apresenta paisagem gelada de estuário."),

    # --- JL (Jilin) ---
    ("JL", "changchun", "Museu de Óptica da China (Changchun · Berço da Óptica Chinesa)", "中国光学科学技术馆", "ciencia_instrumentacao", "Changchun é sede do famoso Instituto de Óptica e Mecânica Fina (CIOMP/CAS)."),
    ("JL", "changchun", "Prédios dos 'Oito Grandes Ministérios' de Manchukuo (Rua Xinmin)", "长春新民大街伪满八大部建筑群", "arquitetura_historica", "Eixo urbano colonial-modernista dos anos 1930 em estilo 'Teikan'."),
    ("JL", "changchun", "Museu Provincial de Jilin e Museu de Tecnologia de Jilin", "吉林省博物院与省科技馆", "arqueologia", "História dos povos Manchu, Goguryeo e Bohai."),
    ("JL", "jian", "Capitais e Tumbas do Antigo Reino de Goguryeo (UNESCO · Estela de Gwanggaeto)", "集安高句丽王城、王陵及贵族墓葬", "arqueologia", "Pirâmide escalonada de pedra ('Pirâmide do Oriente') na fronteira com a Coreia do Norte."),
    ("JL", "yanji", "Yanji · Mercado Flutuante Matinal e Cultura Coreano-Chinesa", "延吉水上市场与朝鲜族文化", "gastronomia_antropologia", "Capital da Prefeitura Autônoma Coreana de Yanbian; gastronomia e bilinguismo únicos."),

    # --- HL (Heilongjiang) ---
    ("HL", "harbin", "Catedral de Santa Sofia e Arquitetura Russa da Rua Central (Zhongyang Dajie)", "哈尔滨圣索菲亚教堂与中央大街", "arquitetura_historica", "Igreja neobizantina de 1907 e calçadão de paralelepípedos de granito."),
    ("HL", "harbin", "Grande Teatro de Harbin (MAD Architects · Escultura na Neve)", "哈尔滨大剧院", "arquitetura_modernista", "Obra-prima sinuosa de Ma Yansong coberta de neve em fevereiro."),
    ("HL", "harbin", "Museu Provincial de Heilongjiang (Antigo Hotel Moscou 1906)", "黑龙江省博物馆", "arquitetura_historica", "Edifício Art Nouveau russo com acervo Jurchen/Dinastia Jin e mamutes fósseis."),
    ("HL", "harbin", "Ilha do Sol · Exposição Internacional de Esculturas em Neve", "太阳岛雪博会", "eventos_2027", "Complemento diurno ao mundo de gelo (HL-001), ativo em fevereiro."),
    ("HL", "mudanjiang", "Vila da Neve (Xuexiang) e Lago Vulcânico Jingpo", "中国雪乡与镜泊湖冰瀑", "geologia_paisagens", "Cachoeira congelada de Diaoshuilou e nevascas profundas em fevereiro."),
    ("HL", "mohe", "Vila Ártica de Mohe (Ponto Mais ao Norte da China · 53°N)", "漠河北极村", "experiencias_obscuras", "Temperaturas de -35 °C em fevereiro e trens noturnos nevados desde Harbin."),
    ("HL", "heihe", "Fronteira Fluvial Congelada de Heihe–Blagoveshchensk (Rio Amur)", "黑河中俄边境（黑龙江冰面）", "historia_politica", "Cidade chinesa separada da Rússia por apenas 750 m de rio congelado."),

    # --- GS (Gansu) ---
    ("GS", "lanzhou", "Ponte de Ferro Zhongshan sobre o Rio Amarelo (1909) e Macarrão de Carne", "兰州中山桥与正宁路夜市", "engenharia_antiga", "Primeira ponte permanente de treliça metálica sobre o Rio Amarelo (engenharia alemã 1909)."),
    ("GS", "dunhuang", "Grutas de Yulin (Guazhou · Murais Tang e Xia Ocidental)", "瓜州榆林窟", "arqueologia", "Irmãs menos visitadas de Mogao (GS-001) com murais intactos de Xuanzang/Macaco."),
    ("GS", "dunhuang", "Parque Nacional Geológico Yardang de Dunhuang ('Cidade Fantasma')", "敦煌雅丹国家地质公园", "geologia_paisagens", "Formações eólicas esculpidas pelo vento no deserto de Gobi."),
    ("GS", "zhangye", "Templo do Grande Buda de Zhangye (Buda Reclinado de 34,5 m · 1098)", "张掖大佛寺", "budismo_filosofia", "Maior estátua interna de Buda reclinado de madeira e argila da dinastia Xia Ocidental."),
    ("GS", "zhangye", "Grutas do Templo Mati (Escavadas em Falésia Vertical diante dos Montes Qilian)", "张掖马蹄寺石窟", "arquitetura_historica", "Passagens internas escavadas na rocha ligando pavilhões suspensos."),
    ("GS", "jinchang", "Base Simulada de Marte em Jinchang ('Mars Base 1' no Deserto de Gobi)", "金昌火星1号基地", "experiencias_obscuras", "Base cenográfica-educativa de simulação marciana no deserto de Gansu."),
    ("GS", "qingyang", "Grutas do Templo Norte (Beishikusi) e Cultura do Planalto de Loess", "庆阳北石窟寺", "arqueologia", "Grutas Wei do Norte fora dos roteiros turísticos usuais."),

    # --- NX (Ningxia) ---
    ("NX", "yinchuan", "Estúdio de Cinema Ocidental de Zhenbeibu (Cenário de 'Sorgo Vermelho')", "镇北堡西部影城", "cinema_audiovisual", "Fortaleza de barro Ming onde foram filmados clássicos da Quinta Geração chinesa."),
    ("NX", "guyuan", "Grutas de Xumishan e Museu de Guyuan (Rota da Seda Sassânida)", "须弥山石窟与固原博物馆", "rota_da_seda", "Centro estratégico da Rota da Seda onde foram escavados tesouros persas e romanos."),
    ("NX", "yinchuan", "Museu de Arte Contemporânea de Yinchuan (MOCA Yinchuan)", "银川当代美术馆", "arquitetura_modernista", "Arquitetura paramétrica inspirada em dobras geológicas do Rio Amarelo."),
    ("NX", "yinchuan", "Pagode Chengtiansi (Dinastia Xia Ocidental, 1050)", "承天寺塔", "arquitetura_historica", "Único pagode Xia Ocidental com datação histórica exata em Yinchuan."),

    # --- QH (Qinghai) ---
    ("QH", "xining", "Museu Provincial de Qinghai e Grande Mesquita Dongguan", "青海省博物馆与东关清真大寺", "rota_da_seda", "Cerâmicas neolíticas Majiayao/Qijia e arquitetura islâmica do noroeste."),
    ("QH", "qinghai-lake", "Lago Qinghai Congelado no Inverno (3.200 m)", "青海湖冬季蓝冰", "geologia_paisagens", "Maior lago salgado da China congelado em placas de gelo azul em fevereiro."),
    ("QH", "golmud", "Parque Memorial da Construção da Estrada/Ferrovia Qinghai–Tibete (Golmud)", "格尔木将军楼公园", "engenharia_ferroviaria", "Memória da engenharia de alta altitude e permafrost em Golmud."),
    ("QH", "haixi", "Lago Salgado de Qarhan (Maior Mina de Potássio e Lago de Sal da China)", "察尔汗盐湖", "patrimonio_industrial", "Combina paisagem surreal de cristais de sal e engenharia química de grande escala."),
    ("QH", "haixi", "Lago Esmeralda de Mangya e 'Olho da Terra' (Aiken Spring)", "茫崖翡翠湖与艾肯泉", "geologia_paisagens", "Fenômeno hidrotermal sulfuroso extremo na bacia de Qaidam."),
    ("QH", "guide", "Parque Geológico Danxia de Guide (Águas Claras do Alto Rio Amarelo)", "贵德国家地质公园", "geologia_paisagens", "Onde o Rio Amarelo ainda corre cristalino entre formações sedimentares vermelhas."),

    # --- XJ (Xinjiang) ---
    ("XJ", "kashgar", "Bazar de Gado de Domingo de Kashgar (Rota da Seda Viva)", "喀什牛羊大巴扎", "mercados_cotidiano", "Um dos maiores mercados tradicionais de animais da Ásia Central."),
    ("XJ", "kashgar", "Rodovia do Caracórum (Lago Karakul e Pico Muztagh Ata, 7.509 m)", "喀喇昆仑公路与喀拉库勒湖", "geologia_paisagens", "Nota: exige Permissão de Fronteira (Border Permit) obtida em Kashgar; conferir acesso de inverno."),
    ("XJ", "turpan", "Ruínas de Gaochang e Tumbas de Astana (Manuscritos Tang)", "高昌故城与阿斯塔那古墓群", "arqueologia", "Complemento a XJ-812 (Jiaohe) na depressão de Turpan."),
    ("XJ", "turpan", "Grutas dos Mil Budas de Bezeklik (Montanhas Flamejantes)", "柏孜克里克千佛洞", "rota_da_seda", "Mosteiro budista uigur dos séculos V–XIV em cânion desértico."),
    ("XJ", "altay", "Vila de Hemu e Lago Kanas no Inverno (Esqui Ancestral em Peles)", "阿勒泰禾木村与喀纳斯冬季", "neve_gelo", "Berço arqueológico do esqui humano (~10.000 anos em petróglifos de Altay) sob neve profunda."),
    ("XJ", "karamay", "Cidade Fantasma de Urho (Yardang) e Campo Petrolífero de Karamay (1955)", "克拉玛依世界魔鬼城与黑油山", "patrimonio_industrial", "Primeiro grande campo petrolífero da RPC e geomorfologia eólica cinematográfica."),
    ("XJ", "hotan", "Mercado de Jade de Hotan e Oficinas Tradicionais de Seda Atlas", "和田玉巴扎与艾德莱斯绸", "rota_da_seda", "Tradição milenar de jade nefrita e tecelagem ikat na borda sul do Taklamakan."),
    ("XJ", "urumqi", "Grande Bazar Internacional de Xinjiang e Museu Geológico de Xinjiang", "新疆国际大巴扎与地质矿产博物馆", "mercados_cotidiano", "Arquitetura islâmica contemporânea e mineralogia dos Montes Tian Shan."),

    # --- NM (Mongólia Interior) ---
    ("NM", "ordos", "Distrito Kangbashi de Ordos (Urbanismo Monumental e Museu de Ordos MAD)", "鄂尔多斯康巴什与鄂尔多斯博物馆", "urbanismo_cyberpunk", "Famosa 'cidade planejada futurista' com o museu monolítico de bronze de MAD Architects!"),
    ("NM", "hohhot", "Mosteiro Dazhao e Templo dos Cinco Pagodes (Mapa Estelar Mongol em Pedra)", "呼和浩特大召寺与五塔寺", "astronomia_ciencia", "O Templo dos Cinco Pagodes (1732) guarda o ÚNICO mapa astronômico celeste esculpido em pedra em língua mongol!"),
    ("NM", "xilingol", "Ruínas de Xanadu (Shangdu · Capital de Verão de Kublai Khan · UNESCO)", "元上都遗址", "arqueologia", "Sítio arqueológico da lendária capital de verão de Kublai Khan descrita por Marco Polo."),
    ("NM", "hulunbuir", "Estepes Congeladas de Hulunbuir e Povo Evenki das Renas (Aoluguya)", "呼伦贝尔冬季与敖鲁古雅使鹿部落", "fauna_conservacao", "Cultura de pastores de renas da taiga subártica no extremo nordeste."),
    ("NM", "alxa", "Deserto de Badain Jaran (Dunas Mais Altas do Mundo e Lagos · UNESCO 2024)", "巴丹吉林沙漠（世界自然遗产）", "geologia_paisagens", "Inscrito pela UNESCO em julho de 2024; dunas de 400+ metros e lagos permanentes."),
    ("NM", "baotou", "Siderúrgica Baogang (Patrimônio Industrial Pesado da Era Soviética)", "包钢工业旅游区", "patrimonio_industrial", "Um dos grandes projetos siderúrgicos dos anos 1950 na Mongólia Interior."),

    # --- XZ (Tibete) ---
    ("XZ", "lhasa", "Mosteiro Sera (Debates Filosóficos Monásticos Diários à Tarde)", "色拉寺辩经", "budismo_filosofia", "Debates lógicos acalorados de monges Gelug no pátio (requer Tibet Travel Permit)."),
    ("XZ", "lhasa", "Mosteiro Drepung (Maior Cidade Monástica Histórica do Tibete)", "哲蚌寺", "budismo_filosofia", "Fundado em 1416 na encosta oeste de Lhasa (requer Tibet Travel Permit)."),
    ("XZ", "lhasa", "Museu do Tibete (Nova Sede em Lhasa)", "西藏博物馆", "arqueologia", "Modernizado recentemente; excelente panorama histórico-cultural (requer Tibet Travel Permit)."),
    ("XZ", "lhasa", "Viagem na Ferrovia Qinghai–Tibete (Trecho Xining–Lhasa · Passo Tanggula 5.072 m)", "青藏铁路进藏列车", "engenharia_ferroviaria", "Ferrovia mais alta do mundo, com vagões pressurizados com oxigênio e engenharia de permafrost."),
    ("XZ", "shigatse", "Mosteiro Tashilhunpo (Sede Histórica do Panchen Lama)", "扎什伦布寺", "budismo_filosofia", "Acessível por trem desde Lhasa (requer Tibet Travel Permit)."),
    ("XZ", "shannan", "Mosteiro Samye (779 d.C. — Primeiro Mosteiro Budista do Tibete em Mandala)", "桑耶寺", "arquitetura_historica", "Planta cosmológica em mandala combinando estilos tibetano, han e indiano."),
    ("XZ", "nyingchi", "Glaciar Midui e Mirante do Pico Namcha Barwa (7.782 m)", "南迦巴瓦峰与米堆冰川", "geologia_paisagens", "Melhor visibilidade do pico no inverno seco (requer Tibet Travel Permit)."),

    # --- YN (Yunnan) ---
    ("YN", "kunming", "Memorial da Universidade Associada do Sudoeste (Lianda · 1938–1946)", "西南联合大学旧址", "historia_politica", "Campus de guerra formado por Peking, Tsinghua e Nankai em Kunming — berço de Prêmios Nobel chineses!"),
    ("YN", "kunming", "Museu de História Nacional das Ferrovias / Vila da Ferrovia Yunnan–Vietnã", "滇越铁路历史遗迹（碧色寨）", "engenharia_ferroviaria", "Estação francesa de 1909 em Bisezhai (Mengzi), cenário de 'Youth' de Feng Xiaogang."),
    ("YN", "dali", "Vila Histórica Bai de Xizhou e Residência Yan (Arquitetura Bai)", "大理喜洲古镇", "arquitetura_vernacular", "Pátios tradicionais da etnia Bai ('três alas e uma parede-tela') no vale de Erhai."),
    ("YN", "shangri-la", "Mosteiro Songzanlin (Ganden Sumtseling · 'Pequeno Potala' de Yunnan)", "松赞林寺", "budismo_filosofia", "Maior mosteiro Gelug de Yunnan, acessível sem Tibet Travel Permit."),
    ("YN", "tengchong", "Parque Geotérmico vulcânico Rehai e Museu da Guerra de Resistência de Yunnan Ocidental", "腾冲热海与滇西抗战纪念馆", "historia_militar", "Vulcanismo ativo + batalhas da Estrada da Birmânia na Segunda Guerra."),
    ("YN", "puer", "Museu do Chá Pu'er e Trilhas da Antiga Rota do Chá e dos Cavalos", "普洱市茶马古道遗址", "gastronomia_antropologia", "Complemento a YN-005 (Jingmai)."),
    ("YN", "xishuangbanna", "Vale dos Elefantes Selvagens de Xishuangbanna (Conservação de Elefantes Asiáticos)", "西双版纳野象谷", "fauna_conservacao", "Passarelas elevadas de observação em reserva de elefantes asiáticos selvagens."),
    ("YN", "dongchuan", "Terras Vermelhas de Dongchuan (Geologia de Óxido de Ferro)", "东川红土地", "geologia_paisagens", "Paisagem agrícola geométrica sobre solos lateríticos vermelhos intensos."),

    # --- GZ (Guizhou) ---
    ("GZ", "kaili", "Aldeia Miao de Xijiang ou Aldeia Langde Shangzhai (Arquitetura sobre Estacas)", "黔东南郎德上寨（苗族吊脚楼）", "arquitetura_vernacular", "Langde preserva ambiente muito menos comercializado que Xijiang."),
    ("GZ", "liping", "Aldeia Dong de Zhaoxing (Torres de Tambor e Coro Polifônico Kam · UNESCO)", "肇兴侗寨（侗族大歌）", "musica_subculturas", "Cinco torres de tambor de madeira sem pregos e canto polifônico a cappella Dong."),
    ("GZ", "zunyi", "Caverna Shuanghe em Suiyang (Mais Longa Caverna da Ásia — 400+ km)", "绥阳双河洞", "geologia_paisagens", "Sistema cárstico gigantesco de dolomita/gipsita com fósseis de pandas gigantes pleistocênicos."),
    ("GZ", "anshun", "Cachoeira de Huangguoshu e Aldeias Fortificadas de Pedra Tunpu (Ming)", "安顺屯堡古镇（天龙屯堡）", "historia_militar", "Descendentes de guarnições militares Ming do século XIV preservando vestimentas e teatro Dixi."),
    ("GZ", "tongren", "Monte Fanjing (Fanjingshan · Templo nas Nuvens · UNESCO)", "梵净山", "geologia_paisagens", "Pináculo metamórfico vertical com dois templos separados por uma ponte de pedra."),
    ("GZ", "guiyang", "Parque de Big Data de Guizhou (Centro de Demonstração de Data Centers em Cavernas)", "国家大数据（贵州）综合试验区展示中心", "automacao_ia", "Guizhou concentra data centers de IA/nuvem em cavernas refrigeradas naturalmente."),

    # --- GX (Guangxi) ---
    ("GX", "chongzuo", "Pinturas Rupestres da Paisagem Cultural de Huashan (Zuojiang · UNESCO)", "左江花山岩画", "arqueologia", "Mais de 1.900 figuras vermelhas pré-históricas pintadas em penhascos calcários sobre o rio."),
    ("GX", "chongzuo", "Cachoeira Transfronteiriça de Detian (Fronteira China–Vietnã)", "德天跨国瀑布", "geologia_paisagens", "Maior cachoeira transfronteiriça da Ásia, em clima ameno em fevereiro."),
    ("GX", "guilin", "Canal Lingqu em Xing'an (214 a.C. — Canal de Eclusas Mais Antigo do Mundo)", "兴安灵渠", "engenharia_antiga", "Construído pelo Primeiro Imperador Qin para ligar as bacias do Yangtzé e do Rio das Pérolas!"),
    ("GX", "liuzhou", "Cultura do Luosifen (Fábricas, Museu e Bancas Noturnas de Liuzhou)", "柳州螺蛳粉饮食文化", "gastronomia_antropologia", "Fenômeno industrial e gastronômico contemporâneo nascido na cidade industrial de Liuzhou."),
    ("GX", "beihai", "Rua Antiga Qilou de Beihai e Ilha Vulcânica Weizhou", "北海老街与涠洲岛", "geologia_paisagens", "Ilha vulcânica mais jovem da China em clima quente no Golfo de Tonquim."),
    ("GX", "hechi", "Dolina Gigante Dashiwei (Leye Geoparque UNESCO)", "乐业大石围天坑群", "geologia_paisagens", "Concentração extraordinária de dolinas gigantes com floresta primária subterrânea."),

    # --- HI (Hainan) ---
    ("HI", "sanya", "Estação de Pesquisa de Águas Profundas / Instituto de Ciência do Mar (CAS)", "三亚深海科学与工程研究所", "ciencia_instrumentacao", "Base dos submersíveis tripulados chineses (Fendouzhe); avaliar acesso público."),
    ("HI", "sanya", "Santuário Nanshan e Estátua Marítima de Guanyin (108 m)", "南山海上观音", "budismo_filosofia", "Escultura monumental costeira em clima tropical quente em fevereiro."),
    ("HI", "wuzhishan", "Floresta Tropical Nacional de Hainan e Cultura Étnica Li (Tecelagem UNESCO)", "海南热带雨林国家公园与黎族织锦", "fauna_conservacao", "Último habitat do gibão-de-hainan (primata mais raro do mundo) e tecelagem ancestral Li."),
    ("HI", "haikou", "Biblioteca Cloudscape / Wormhole Library (MAD Architects · Haikou)", "海口云洞图书馆", "arquitetura_modernista", "Pavilhão escultórico monolítico de concreto branco curvo à beira-mar (MAD, 2021)!"),
    ("HI", "haikou", "Pavilhão Sky Mountain (Sou Fujimoto · Orla de Haikou)", "海口天空之山", "arquitetura_modernista", "Cobertura contínua ondulada à beira-mar de Sou Fujimoto (2023)."),
    ("HI", "haikou", "Geoparque Vulcânico de Leiqiong (Crateras Basálticas de Haikou)", "海口火山群世界地质公园", "geologia_paisagens", "Crateras vulcânicas holocênicas com aldeias inteiras construídas em pedra vulcânica negra."),

    # --- CANDIDATOS TRANSVERSAIS ADICIONAIS PARA SUPERAR 310 COM FOLGA ---
    ("BJ", "beijing", "Museu de Medicina Tradicional Chinesa (Universidade de MTC de Pequim)", "北京中医药大学中医药博物馆", "ciencia_instrumentacao", "Acervo de espécimes botânicos, acupuntura histórica e farmacopeia chinesa."),
    ("BJ", "beijing", "Museu da Fotografia da China (Lize / Daxing)", "中国摄影博物馆", "cinema_audiovisual", "Câmeras históricas, fotojornalismo chinês do século XX e arquivos visuais."),
    ("BJ", "beijing", "Parque Industrial Shougang · Pista Olímpica Big Air (Acesso Noturno)", "首钢滑雪大跳台夜景", "urbanismo_cyberpunk", "Subficha noturna/esportiva ligada a BJ-801 com torres de resfriamento iluminadas."),
    ("BJ", "beijing", "Teatro Lao She Teahouse (Qianmen · Variedades Tradicionais)", "老舍茶馆", "teatro_opera", "Espetáculos noturnos de quyi, sombras, mágica e ópera popular."),
    ("BJ", "beijing", "Mercado Noturno/Matinal de Sanyuanli (Gastronomia Global e Local)", "三源里菜市场", "mercados_cotidiano", "Mercado fresco icônico frequentado por chefs de Pequim."),
    ("SH", "shanghai", "Museu do Partido / Memorial do 2º e 4º Congresso do PCC", "中共二大/四大会址纪念馆", "historia_politica", "Complemento a SH-006 na geografia política clandestina dos anos 1920 em Xangai."),
    ("SH", "shanghai", "Observatório Meteorológico de Xujiahui (1872 · Estação Centenária)", "徐家汇观象台旧址", "ciencia_instrumentacao", "Mais de 150 anos de séries meteorológicas contínuas (junto à Catedral e Biblioteca de Xujiahui)."),
    ("SH", "shanghai", "Biblioteca Zikawei (Xujiahui · Wutopia Lab 2023)", "徐家汇书院", "livrarias_bibliotecas", "Biblioteca contemporânea gratuita de enorme sucesso arquitetônico ao lado da Catedral de Xujiahui."),
    ("SH", "shanghai", "Edifício Wukang (Normandie Apartments, 1924 · László Hudec)", "武康大楼", "arquitetura_historica", "Ícone residencial em proa de navio na antiga Concessão Francesa."),
    ("SH", "shanghai", "Museu de Arte Moderna de Xangai (MAP · Pudong, Jean Nouvel)", "浦东美术馆", "arte_contemporanea", "Edifício minimalista em granito branco de Jean Nouvel com a famosa janela-espelho para o Bund."),
    ("SH", "shanghai", "Museu de Arte da Universidade de Xangai / Baoshan Wusong Innovation City", "吴淞创新城（原上钢一厂不锈钢车间）", "patrimonio_industrial", "Mega-reconversão industrial em curso na antiga siderúrgica de Baoshan."),
    ("GD", "shenzhen", "Museu de Design Contemporâneo / Huawei & Tencent Campus Exteriors", "腾讯滨海大厦（科技都市漫步）", "urbanismo_cyberpunk", "Corredor de torres tecnológicas de Nanshan à noite."),
    ("GD", "shenzhen", "Ponte Shenzhen–Zhongshan (24 km · Inaugurada em 2024)", "深中通道（西人工岛）", "engenharia_monumental", "Megaobra de ponte suspensa + túnel submerso de 8 faixas; checar abertura turística da Ilha Artificial Oeste."),
    ("GD", "guangzhou", "Museu de Arte de Guangzhou (Nova Sede de 2023 em Haizhu · 'Flor de Kapok')", "广州艺术博物院（广州美术馆新馆）", "arquitetura_modernista", "Nova sede inaugurada no fim de 2023 ao pé da Canton Tower."),
    ("GD", "guangzhou", "Mercado Atacadista de Chá de Fangcun (Maior do Mundo)", "芳村茶叶市场", "mercados_cotidiano", "Labirinto colossal de comércio de chá Pu'er, oolong e utensílios em Liwan."),
    ("GD", "zhuhai", "Grande Teatro de Zhuhai ('Concha do Sol e da Lua' sobre o Mar)", "珠海大剧院（日月贝）", "arquitetura_modernista", "Único teatro de ópera construído sobre uma ilha artificial marítima na China."),
    ("SC", "chengdu", "Museu de Arte Contemporânea de Chengdu (MOCA) e Tianfu Twin Towers Light Show", "成都金融城双子塔灯光秀", "urbanismo_cyberpunk", "Espetáculo LED noturno nas Torres Gêmeas de Tianfu."),
    ("SC", "leshan", "Vila Mineira de Jiayang e Trem a Vapor em Bitola Estreita (Qianwei)", "嘉阳小火车（窄轨蒸汽机车）", "engenharia_ferroviaria", "Única ferrovia a vapor de bitola estreita de passageiros ainda em operação regular na China!"),
    ("SC", "deyang", "Museu da Indústria Pesada de Deyang / Base Erzhong", "德阳重装工业记忆", "patrimonio_industrial", "Polo da Terceira Frente em turbinas e forjaria pesada."),
    ("CQ", "chongqing", "Vila Artística de Huangjueping (Rua dos Grafites + Campus Antigo SCFAI)", "黄桷坪涂鸦艺术街", "arte_contemporanea", "Adjacente à Casa de Chá Jiaotong (CQ-813), berço da arte contemporânea de Chongqing."),
    ("CQ", "chongqing", "Ponte Chaotianmen (Maior Arco de Aço do Mundo, 552 m)", "重庆朝天门长江大桥", "engenharia_monumental", "Marco estrutural da 'Capital das Pontes' da China."),
    ("CQ", "chongqing", "Balsa Fluvial das Duas Margens de Chongqing (Transporte Público)", "重庆两江小渡", "cotidiano_chines", "Alternativa autêntica e barata para fotografar o skyline vertical a partir do rio."),
    ("HB", "wuhan", "Ponte Yangsigang sobre o Yangtzé (Maior Ponte Pênsil de Dois Andares do Mundo)", "武汉杨泗港长江大桥", "engenharia_monumental", "Vão principal de 1.700 m sem pilares intermediários."),
    ("HB", "wuhan", "Museu da Ópera Han e Teatro de Variedades de Wuhan", "武汉汉剧博物馆", "teatro_opera", "Matriz histórica da Ópera de Pequim originada em Hubei."),
    ("HB", "shiyan", "Museu da Dongfeng Motor (Terceira Frente nas Montanhas de Shiyan)", "东风汽车博物馆（十堰）", "guerra_fria", "História da Segunda Fábrica de Automóveis construída nas montanhas durante a Terceira Frente."),
    ("HN", "changsha", "Museu de Arte de Hunan e Biblioteca Provincial de Hunan", "湖南美术馆", "arte_contemporanea", "Arquitetura contemporânea próxima ao Monte Yuelu."),
    ("HN", "shaoyang", "Parque Geológico Danxia de Langshan (UNESCO)", "崀山世界自然遗产", "geologia_paisagens", "Formações Danxia monumentais na fronteira Hunan–Guangxi."),
    ("SN", "xian", "Museu da Estrada da Seda (Datang West Market Museum)", "大唐西市博物馆", "rota_da_seda", "Único museu construído in situ sobre o mercado cosmopolita original da Chang'an Tang."),
    ("SN", "xian", "Templo Guangren (Único Templo Tibetano Gelug de Shaanxi, 1705)", "西安广仁寺", "budismo_filosofia", "Templo imperial Kangxi dentro da muralha de Xi'an."),
    ("SN", "hanzhong", "Museu de Hanzhong (Inscrições em Pedra da Estrada de Pranchas Shimen)", "汉中市博物馆（石门十三品）", "engenharia_antiga", "Documenta o túnel rodoviário de Shimen (66 d.C., aberto por choque térmico fogo-água!)."),
    ("JS", "nanjing", "Museu de Ciência e Tecnologia de Nanquim e Parque da Ponte", "南京科技馆", "ciencia_instrumentacao", "Complemento técnico em Yuhuatai."),
    ("JS", "wuxi", "Grande Buda de Lingshan e Palácio Brahma (Arquitetura Budista Contemporânea)", "无锡灵山大佛与梵宫", "budismo_filosofia", "Estátua de bronze de 88 m e domo monumental contemporâneo."),
    ("JS", "changzhou", "Museu Industrial do Grande Canal / Fábrica Têxtil Qingguo", "常州大运河工业遗产（青果巷/运河五号）", "patrimonio_industrial", "Patrimônio fabril têxtil ao longo do Grande Canal."),
    ("ZJ", "hangzhou", "Museu dos Guarda-Chuvas, Facas/Tesouras e Leques (Fábricas do Grande Canal)", "杭州工艺美术博物馆群（拱宸桥）", "patrimonio_industrial", "Três museus gratuitos em antigas fábricas têxteis junto à Ponte Gongchen no Grande Canal."),
    ("ZJ", "hangzhou", "Sítio do Forno Imperial da Dinastia Song do Sul (Guan Yao)", "南宋官窑博物馆", "arqueologia", "Fornos imperiais originais de celadon Song em Hangzhou."),
    ("ZJ", "ningbo", "Biblioteca de Ningbo (Nova Sede Contemporânea) e Antigo Bund (Lao Waitan)", "宁波老外滩", "arquitetura_historica", "Porto aberto antes mesmo do Bund de Xangai (1844)."),
    ("FJ", "xiamen", "Museu de Ciência e Tecnologia de Xiamen e Jardins Botânicos Wanshi", "厦门园林植物园与科技馆", "fauna_conservacao", "Jardim tropical de suculentas e floresta nebulosa em fevereiro."),
    ("FJ", "quanzhou", "Lojas de Chá Tieguanyin de Anxi e Montanhas de Chá", "安溪铁观音茶文化", "gastronomia_antropologia", "Origem mundial do chá oolong Tieguanyin."),
    ("SD", "jinan", "Museu de Arte de Shandong e Cidade Antiga de Mingfucheng", "山东美术馆", "arte_contemporanea", "Arquitetura contemporânea de grande porte em Jinan."),
    ("SD", "qingdao", "Museu do Mar e Aquário Histórico de Qingdao (1932)", "青岛水族馆（1932）", "ciencia_instrumentacao", "Primeiro aquário moderno da China, construído em estilo de castelo costeiro."),
    ("SX", "datong", "Vulcões Extintos de Datong (Geoparque Vulcânico)", "大同火山群国家地质公园", "geologia_paisagens", "Cones vulcânicos quaternários perfeitos na planície de Datong."),
    ("SX", "taiyuan", "Museu de Tecnologia de Shanxi e Antiga Fábrica Militar de Taiyuan", "太原兵工历史遗存", "patrimonio_industrial", "Memória da indústria pesada e metalúrgica de Shanxi."),
    ("HA", "anying", "Museu do Grande Canal / Sítio de Guandu", "河南大运河遗址", "engenharia_antiga", "Vestígios do canal Tongji da dinastia Sui em Henan."),
    ("HA", "luoyang", "Teatro de Ópera Yu (Yuju) em Zhengzhou/Luoyang", "河南豫剧演出", "teatro_opera", "Uma das cinco maiores óperas regionais chinesas."),
    ("HE", "tangshan", "Museu Industrial da China em Tangshan (Primeira Locomotiva a Vapor 'Rocket of China')", "唐山工业博物馆", "patrimonio_industrial", "Berço da primeira ferrovia padrão, primeira locomotiva a vapor e primeira fábrica de cimento da China!"),
    ("HE", "qinhuangdao", "Museu do Vidro de Qinhuangdao (Fábrica Yaohua 1922)", "秦皇岛玻璃博物馆", "patrimonio_industrial", "Primeira fábrica mecanizada de vidro plano da China (1922)."),
    ("HE", "qinhuangdao", "Biblioteca Solitária de Aranya (Vector Architects · Praia no Inverno)", "阿那亚孤独图书馆（三联海边公益图书馆）", "arquitetura_modernista", "Ícone brutalista minimalista em concreto aparente sobre a areia congelada do mar de Bohai!"),
    ("LN", "shenyang", "Mercado Noturno de Xita (Bairro Coreano de Shenyang)", "沈阳西塔朝鲜族美食街", "gastronomia_antropologia", "Gastronomia coreana-manchu autêntica e vida noturna no inverno."),
    ("LN", "dandong", "Ponte Quebrada do Rio Yalu (Bombardeada na Guerra da Coreia, 1950)", "丹东鸭绿江断桥", "guerra_fria", "Metade preservada da ponte de 1911 encerrando abruptamente sobre a fronteira norte-coreana."),
    ("JL", "changchun", "Museu Geológico da Universidade de Jilin (Palácio Geológico 1953)", "吉林大学地质博物馆", "ciencia_instrumentacao", "Instalado no monumental edifício histórico de 1953 construído sobre fundações de Manchukuo."),
    ("HL", "harbin", "Sinagoga Nova de Harbin (Museu de História Judaica de Harbin)", "哈尔滨犹太历史文化博物馆", "historia_politica", "História da grande comunidade judaica russa ligada à Ferrovia Oriental Chinesa."),
    ("HL", "yichun", "Florestas Primárias de Pinheiro-Coreano na Neve (Wuying / Tangwanghe)", "伊春五营国家森林公园（冬季红松林）", "fauna_conservacao", "Maior floresta primária remanescente de Pinus koraiensis da Ásia."),
    ("GS", "lanzhou", "Livraria Reader / Museu do Livro de Gansu e Cultura Editorial 'Duzhe'", "读者出版集团与兰州书店", "livrarias_bibliotecas", "Sede da revista literária mais lida da China ('Duzhe')."),
    ("XJ", "urumqi", "Instituto de Ecologia e Geografia de Xinjiang (Museu de Espécimes do Deserto)", "中科院新疆生态与地理研究所标本馆", "ciencia_instrumentacao", "Acervo científico da fauna e flora dos desertos da Ásia Central."),
    ("NM", "chifeng", "Museu de Chifeng (Epicentro da Cultura Hongshan)", "赤峰博物馆", "arqueologia", "Guarda o famoso Dragão de Jade em C (C形玉龙) da Cultura Hongshan."),
    ("QH", "yushu", "Mosteiro Gyegu e Mural de Pedras Mani de Xinzhai (Maior do Mundo)", "玉树新寨嘉那嘛呢石经城", "budismo_filosofia", "Mais de 2 bilhões de pedras entalhadas com mantras (altitude 3.700 m)."),
    ("YN", "yuanyang", "Feira Semanal das Etnias Hani e Yi em Shengcun (Yuanyang)", "元阳胜村赶集", "mercados_cotidiano", "Mercado rotativo tradicional pelo calendário de animais de 12 dias."),
    ("YN", "kunming", "Mercado de Flores e Pássaros / Mercado de Cogumelos Mushuihua", "昆明木水花野生菌交易市场", "gastronomia_antropologia", "Maior mercado de cogumelos silvestres da China (nota: pico no verão; inverno tem variedades secas e trufas negras de Yunnan!)."),
    ("GZ", "guiyang", "Pavilhão Jiaxiu (1598 · Marco Fluvial Noturno de Guiyang)", "贵阳甲秀楼", "arquitetura_historica", "Pavilhão Ming sobre rochedo no rio Nanming."),
    ("GX", "guilin", "Caverna da Flauta de Junco e Carste de Yangshuo (Xingping)", "阳朔兴坪古镇与漓江喀斯特", "geologia_paisagens", "Paisagem cárstica da nota de 20 CNY."),
    ("HI", "qionghai", "Vila de Boao e Arquitetura do Fórum Econômico da Ásia", "博鳌亚洲论坛永久会址", "historia_politica", "Infraestrutura diplomática contemporânea no litoral leste de Hainan."),
    ("HK", "hong-kong", "Hong Kong Museum of Art (HKMoA · Tsim Sha Tsui)", "香港藝術館", "arte_contemporanea", "Renovado integralmente em 2019 com janelas panorâmicas sobre Victoria Harbour; entrada gratuita."),
    ("HK", "hong-kong", "MTR East Rail / Museu dos Transportes e Vila de Tai O sobre Palafitas", "大澳棚屋漁村", "arquitetura_vernacular", "Comunidade pesqueira Tanka sobre palafitas em Lantau."),
    ("MO", "macau", "Ruínas de São Paulo, Travessa da Paixão e Igreja de São Domingos", "大三巴牌坊與歷史城區", "arquitetura_historica", "Núcleo UNESCO da presença portuguesa desde o século XVI."),
    ("BJ", "beijing", "Museu da Bolsa / Antiga Fábrica de Tecidos e Parque Criativo Langyuan Station", "郎园Station（原北京纺织仓库）", "patrimonio_industrial", "Antigos armazéns ferroviários têxteis dos anos 1960 reconvertidos em cinema, livrarias e arquitetura."),
    ("SH", "shanghai", "Centro de Arte Contemporânea Tank / West Bund Dome (Antiga Fábrica de Cimento)", "西岸穹顶艺术中心（原上海水泥厂）", "patrimonio_industrial", "Antiga cúpula de pré-homogeneização de cimento de 1920 convertida em arena cultural (SHL).")
]

candidates = []
for idx, (reg, city, name, zh, front, rationale) in enumerate(RAW_CANDIDATES, start=1):
    candidates.append({
        "id": f"D-G2-{idx:03d}",
        "region_id": reg,
        "city_hint": city,
        "name": name,
        "zh": zh,
        "front": front,
        "rationale": rationale,
        "status": "candidate_unverified"
    })

discoveries = {
    "operation": "GEM-02",
    "checkpoint": "G2-C33",
    "updated_at": "2026-12-21",
    "note": "Candidatos estruturados para aprofundamento futuro. Todos marcados como 'candidate_unverified' para separar rigorosamente hipóteses/pistas de experiências pesquisadas e validadas.",
    "total_candidates": len(candidates),
    "resolved_from_c021": [
        {"c021_id": "D-CQ-005", "resolved_by": "HB-810", "note": "Ponte de Wuhan sobre o Rio Yangtzé (1957) desenvolvida em G2-B01."},
        {"c021_id": "HK-sources.json (HKFA)", "resolved_by": "HK-810", "note": "Arquivo de Cinema de Hong Kong e mostra de 25º aniversário até 09/05/2027 desenvolvidos em G2-B02."},
        {"c021_id": "drafts/NM.json", "resolved_by": "NM-810 / NM-811", "note": "Região Mongólia Interior (NM) inaugurada em G2-B05 junto com QH, XJ e XZ."}
    ],
    "new_candidates": candidates
}

out_path = GEM02_DIR / "DISCOVERIES.json"
out_path.write_text(json.dumps(discoveries, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print(f"DISCOVERIES.json gerado com {len(candidates)} candidatos em {len(set(c['region_id'] for c in candidates))} regiões e {len(set(c['front'] for c in candidates))} frentes.")
