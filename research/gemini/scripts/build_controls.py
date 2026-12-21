"""Gera e atualiza os arquivos de controle da Operação GEM-02 (STATE, QUEUE, COVERAGE, MANIFEST) com contagens exatas."""
import json
import pathlib
import sys
from collections import Counter

sys.stdout.reconfigure(encoding="utf-8")

C021_DATA = pathlib.Path(r"C:\Users\igor.duarte\.gemini\antigravity\brain\dcdf83b6-3fd3-47a6-8f9b-c67d5ae269f8\scratch\repo\data")
GEM01_JSON = pathlib.Path(r"C:\Users\igor.duarte\.gemini\antigravity\brain\dcdf83b6-3fd3-47a6-8f9b-c67d5ae269f8\gemini-01.json")
GEM02_DIR = pathlib.Path(r"C:\Users\igor.duarte\Documents\GEM-02")

BATCH_THEMES = {
    "G2-B01": "Guerra Fria, arquitetura socialista, cinema nacional, bibliotecas e engenharia de pontes",
    "G2-B02": "IA/robótica em Shenzhen, arquitetura crítica em Hangzhou, fauna de inverno, Rota da Seda Han e cinema de HK",
    "G2-B03": "Confucionismo estatal, evento Ano-Novo Lunar 2027 (Ditan), paleontologia IVPP, astronomia Sheshan, subcultura Chengdu, arte Chongqing e Museu Provincial de Guizhou",
    "G2-B04": "Academias Song, música Nanyin, leilão eletrônico de flores KIFA, esculturas Song Jinci, taoismo Quanzhen, Grande Baía e aves migratórias",
    "G2-B05": "Expansão das 4 regiões ausentes em C021: Qinghai (QH), Xinjiang (XJ), Mongólia Interior (NM) e Tibete (XZ)",
    "G2-B06": "Liaoning, Jilin, Guangxi, Anhui, Hainan e Macau: reconversão industrial, meteorito de Jilin, palácio Ming, qilou e patrimônio macaense",
    "G2-B08": "Patrimônio industrial nacional: Siderúrgica de Hanyang, Hanyangzao, Eastern Suburb Memory, Daqing Oilfield, Today Art Museum e Red Brick Art Museum",
    "G2-B09": "Guerra Fria, Terceira Frente, cibernética (Qian Xuesen), túneis de Jiaozhuanghu, ciência e ferrovia/metrô",
    "G2-B10": "Modernismo socialista (Chongqing 1954, Xangai 1955), urbanismo noturno, Taijiquan Chenjiagou, ópera Zhengyici, Maijishan e Marquês de Haihun",
    "G2-B11": "Gastronomia Shunde, mercados Panjiayuan/Kaifeng, vulcanismo de inverno Changbaishan/Wudalianchi, Librairie Avant-Garde e Museu dos Jardins",
    "G2-B12": "Grandes museus cívicos e acadêmicos: NAMOC, Tsinghua, Museu Nacional da China, História Natural Xangai, Seda Hangzhou e Shaanxi Qin-Han",
    "G2-B13": "Arquitetura sino-soviética (Centro de Exposições Pequim), modernismo científico (Planetário 1957, Ilha da Ciência/EAST), Wuhan Univ., The Mills, HK Railway e West Bund/TANK",
    "G2-B14": "Arqueologia neolítica (Hemudu, Banpo, Niuheliang) e marcos político-militares (Whampoa, Zunyi, Palácio Presidencial Nanquim, Ponte Marco Polo)",
    "G2-B15": "Universidades históricas (PKU, Xiamen), Biblioteca Xangai Leste e filosofia/budismo (Yonghegong, Mosteiro Labrang, Templo Famen)",
    "G2-B16": "Urbanismo cyberpunk noturno (Huaguoyuan Guiyang), casa de chá Jiaotong e circuito nacional de música independente (School Bar/DDC, VOX, OCT-LOFT B10, Yuyintang)",
    "G2-B17": "Teatro/ópera tradicional (Marionetes Quanzhou, Qinqiang Yisushe, NCPA) e gastronomia/antropologia alimentar (Super Wenheyou, Wuhan guozao, Shantou Qilou/Gongfu Tea)",
    "G2-B18": "Fauna, zonas úmidas e geologia de inverno: Zhalong (grous na neve), Lago Poyang, Grande Cânion de Enshi, Cachoeira Hukou congelada, Xishuangbanna CAS e Mai Po Ramsar",
    "G2-B19": "Rota da Seda (Jiaohe/Karez, Kizil, Leitai, Museu de Ningxia) e festivais de lanternas confirmados para 2027 (Qinhuai 41ª ed., Muralha de Xi'an)",
    "G2-B20": "Infraestrutura obscura (Museus da Água de Pequim 1908 e Xangai 1883), Dafen Oil Painting Village, Pista de Gelo Shichahai, Casa de Porcelana Tianjin e Lam Tsuen/Che Kung 2027",
    "G2-B21": "Fotografia contemporânea (Three Shadows), Museu Postal Xangai 1924, patrimônio ferroviário (Guangzhou, Jiaoji Jinan, Bonde 201 Dalian) e A4 Art Museum Chengdu",
    "G2-B22": "Arquitetura Song (Longxing Zhengding), geografia revolucionária (Xibaipo, Jinggangshan), Livraria 24h Sanlian Taofen, Universidade Sun Yat-sen e Carste de Wulong",
    "G2-B23": "Sistemas dinâmicos e aeroespacial: Amortecedor 1.000 t da Shanghai Tower (125F), Museu da Aviação Xiaotangshan, Museu Sci-Fi Chengdu, Auto Pequim, Luzes Futian e Museu Aeroespacial CALT",
    "G2-B24": "Cinemateca Nacional (Xiaoxitian), Grand Cinema Art Déco 1933, Museu de Suzhou (I. M. Pei), Capital Shang Zhengzhou, Lingyin gratuito (dez/2025) e Shamian/Yongqing Fang/Bruce Lee",
    "G2-B25": "Eventos 2027 (Yuexiu Lanterns, Zhaolin Ice Lanterns, Longtan Temple Fair) e tríade de Pavilhões de Planejamento Urbano (Pequim, Xangai, Chongqing)",
    "G2-B26": "Museu do PCC (sem reserva), Armazém Sihang 1937, Mausoléu Sun Yat-sen, Residência Alemã Qingdao 1907, Pandas de Wolong na neve e Garganta do Salto do Tigre",
    "G2-B27": "Bibliotecas robóticas de nova geração (Shenzhen Norte e Pequim Snøhetta) e grandes museus gratuitos (Xangai Leste, Zhejiang Zhijiang, Artes e Ofícios Pequim, Ciência Sichuan)",
    "G2-B28": "Órgão de tubos de Gulangyu, chá matinal de Yangzhou, Ano Chinês de Pingyao 2027, Sanjie Liangxiang/Laoyoufen Nanning, Três Pagodes de Dali e Mansão Zhang Xueliang",
    "G2-B29": "Museus abertos às segundas e grandes sínteses: Museu da Capital (sem reserva), Museu de Tianjin, Primeira Escola Normal Hunan, Museu Univ. Sichuan, Museu Marítimo Lingang e Museu de Guangdong",
    "G2-B30": "Meixihu Zaha Hadid, Museu das Três Gargantas (sem reserva), Museu de Yunnan, Museu de Gansu, Museu Geológico da China (1916) e World Expo Museum Xangai",
    "G2-B31": "Geografia literária de Lu Xun (Pequim e Xangai/Uchiyama), Museu de Ningbo (Wang Shu), Seis Dinastias Nanquim, Alfândega Jianghan Wuhan e Defesa Costeira HK",
    "G2-B32": "Sanfang Qixiang Fuzhou, Imagem Contemporânea Chengdu, Templo do Céu e Palácio de Verão no inverno, Rockbund Art Museum gratuito (mai/2025) e Museu de Arte de Macau",
    "G2-B33": "Acústica/metalurgia (Templo do Grande Sino 1420), Palácio de Arte da China, SWCAC Fumihiko Maki, Torre da Garça Amarela noturna, Grutas 3D Tianlongshan e Tai Kwun (Herzog & de Meuron)"
}

tax = json.loads((C021_DATA / "taxonomy.json").read_text(encoding="utf-8"))
c021_exps = [json.loads(p.read_text(encoding="utf-8")) for p in sorted((C021_DATA / "experiences").rglob("*.json"))]
gem01 = json.loads(GEM01_JSON.read_text(encoding="utf-8")) if GEM01_JSON.exists() else {"experiences": [], "relations": [], "clusters": []}

batches = sorted((GEM02_DIR / "batches").glob("G2-B*.json"))
gem02_exps, gem02_rels, gem02_clusters, gem02_regions, gem02_cities = [], [], [], [], []
batch_manifest = []
queue_tasks = []

for b in batches:
    d = json.loads(b.read_text(encoding="utf-8"))
    ex = d.get("experiences", [])
    rl = d.get("relations", [])
    cl = d.get("clusters", [])
    rg = d.get("regions", [])
    ct = d.get("cities", [])
    gem02_exps.extend(ex)
    gem02_rels.extend(rl)
    gem02_clusters.extend(cl)
    gem02_regions.extend(rg)
    gem02_cities.extend(ct)
    batch_manifest.append({
        "batch_id": b.stem,
        "file": f"batches/{b.name}",
        "new_regions": [r["id"] for r in rg],
        "new_cities": [c["id"] for c in ct],
        "experiences": [e["id"] for e in ex],
        "relations": [r["id"] for r in rl],
        "clusters": [c["id"] for c in cl],
        "status": "validated"
    })
    queue_tasks.append({
        "id": b.stem,
        "theme": BATCH_THEMES.get(b.stem, "Expansão temática GEM-02"),
        "status": "done",
        "count": len(ex),
        "ids": [e["id"] for e in ex]
    })

queue_tasks.append({
    "id": "G2-B07",
    "theme": "Enriquecimento de mídia licenciada (Wikimedia Commons) e coordenadas WGS84 para as fichas GEM-02 em ambiente sem bloqueio HTTPS",
    "status": "deferred_vpn_blocker",
    "count": 0,
    "ids": []
})

def calc_theme_counts(exps):
    c = Counter()
    for e in exps:
        for cat in e["categories"]:
            c[cat] += 1
    return {k: c[k] for k in sorted(tax.keys())}

c021_themes = calc_theme_counts(c021_exps)
gem02_themes = calc_theme_counts(gem02_exps)
combined_themes = calc_theme_counts(c021_exps + gem01.get("experiences", []) + gem02_exps)

reg_counts_gem02 = Counter(e["region_id"] for e in gem02_exps)
reg_counts_all = Counter(e["region_id"] for e in c021_exps + gem01.get("experiences", []) + gem02_exps)
entity_counts_gem02 = Counter(e["entity_type"] for e in gem02_exps)

disc_path = GEM02_DIR / "DISCOVERIES.json"
disc_count = json.loads(disc_path.read_text(encoding="utf-8")).get("total_candidates", 0) if disc_path.exists() else 0

coverage = {
    "operation": "GEM-02",
    "checkpoint": "G2-C33",
    "base_checkpoint": "C021",
    "base_sha": "d9fc67f50d203e34469531973447f21255aadeb0",
    "updated_at": "2026-12-21",
    "totals": {
        "c021_experiences": len(c021_exps),
        "gem01_experiences": len(gem01.get("experiences", [])),
        "gem02_experiences": len(gem02_exps),
        "projected_combined_experiences": len(c021_exps) + len(gem01.get("experiences", [])) + len(gem02_exps),
        "gem02_batches_completed": len(batches),
        "gem02_new_regions": len(gem02_regions),
        "gem02_new_cities": len(gem02_cities),
        "gem02_relations": len(gem02_rels),
        "gem02_clusters": len(gem02_clusters),
        "gem02_regions_covered": len(reg_counts_gem02),
        "projected_total_regions": len(reg_counts_all),
        "gem02_discovery_candidates": disc_count,
        "gem02_missing_images": sum(1 for e in gem02_exps if not e["images"]),
        "gem02_missing_wgs84": sum(1 for e in gem02_exps if e["coordinates"]["latitude"] is None)
    },
    "entity_types_gem02": dict(sorted(entity_counts_gem02.items())),
    "themes": {
        k: {
            "label_pt": tax[k],
            "c021": c021_themes[k],
            "gem02_added": gem02_themes[k],
            "projected_total_with_gem01_and_gem02": combined_themes[k]
        }
        for k in sorted(tax.keys())
    },
    "regions_gem02": dict(sorted(reg_counts_gem02.items())),
    "regions_projected_total": dict(sorted(reg_counts_all.items()))
}
(GEM02_DIR / "COVERAGE.json").write_text(json.dumps(coverage, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

state = {
    "operation": "GEM-02",
    "mode": "local_autonomous",
    "base_branch": "research/censo-china-20261221",
    "base_checkpoint": "C021",
    "base_sha": "d9fc67f50d203e34469531973447f21255aadeb0",
    "checkpoint": "G2-C33",
    "started_at": "2026-12-21",
    "updated_at": "2026-12-21",
    "phase": "discovery",
    "status": "operational_targets_achieved_ready_for_integration_or_media_enrichment",
    "official_repo_modified": False,
    "batches_completed": [b["batch_id"] for b in batch_manifest],
    "next_task": "G2-B07 (enriquecimento de mídia Wikimedia Commons e coordenadas WGS84 fora da VPN) ou G2-B34+ (aprofundamento dos 300+ candidatos em DISCOVERIES.json)",
    "counts": {
        "batches": len(batches),
        "experiences": len(gem02_exps),
        "relations": len(gem02_rels),
        "clusters": len(gem02_clusters),
        "new_regions": len(gem02_regions),
        "new_cities": len(gem02_cities),
        "regions_touched": len(reg_counts_gem02),
        "total_catalog_regions": len(reg_counts_all),
        "discovery_candidates": disc_count,
        "projected_catalog_with_c021_and_gem01": len(c021_exps) + len(gem01.get("experiences", [])) + len(gem02_exps)
    },
    "pending": [
        "Executar G2-B07 (enriquecimento de coordenadas WGS84 e fotografias sob licença comprovada do Wikimedia Commons) em ambiente sem bloqueio HTTPS da VPN corporativa.",
        "Confirmar editais finais de 2027 para eventos de Ano-Novo Lunar dependentes de calendário municipal (BJ-814 Ditan, BJ-843 Longtan, SX-812 Pingyao, HK-814 Lam Tsuen/Che Kung) — já confirmados com datas exatas: JS-812 Qinhuai, SN-815 Muralha de Xi'an, GD-822 Parque Yuexiu, HK-810 Mostra 25 anos HKFA e XZ-810 Winter Tour Tibet.",
        "Confirmar in loco ou via contato prévio o acesso de portadores de passaporte estrangeiro nas fichas marcadas como foreign_visitor_access='unknown' ou 'restricted' (especialmente QH-811 Base 221, XZ-810/811 Tibete, AH-811 EAST, BJ-841 CALT, GD-819 SYSU, SH-819 Yangshupu)."
    ]
}
(GEM02_DIR / "STATE.json").write_text(json.dumps(state, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

queue = {
    "operation": "GEM-02",
    "checkpoint": "G2-C33",
    "reserved_range": "810-899 por região (provisório, validado sem colisão com C021 e GEM-01)",
    "reserved_prefixes": ["rel-gem02-", "group-gem02-"],
    "tasks": queue_tasks
}
(GEM02_DIR / "QUEUE.json").write_text(json.dumps(queue, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

manifest = {
    "operation": "GEM-02",
    "checkpoint": "G2-C33",
    "created_at": "2026-12-21",
    "base_checkpoint": "C021",
    "base_sha": "d9fc67f50d203e34469531973447f21255aadeb0",
    "consolidated_package": "gem02-consolidated.json",
    "batches": batch_manifest,
    "control_files": [
        "STATE.json",
        "QUEUE.json",
        "COVERAGE.json",
        "DISCOVERIES.json",
        "MANIFEST.json",
        "BLOCKERS.md",
        "RESEARCH_LOG.md",
        "RESUME.md"
    ],
    "dossiers": [
        "dossiers/GEM02-DOSSIE.md"
    ]
}
(GEM02_DIR / "MANIFEST.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print(f"Controles G2-C33 gerados: {len(batches)} lotes, {len(gem02_exps)} experiências, {len(gem02_rels)} relações, {len(gem02_clusters)} conjuntos, {len(reg_counts_gem02)} regiões tocadas ({len(reg_counts_all)} totais no atlas), {disc_count} candidatos.")
