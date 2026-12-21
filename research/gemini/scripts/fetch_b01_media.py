import urllib.request, urllib.parse, json, ssl, sys
sys.stdout.reconfigure(encoding='utf-8')
ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE
H = {'User-Agent': 'GreatWallAtlasResearch/1.0 (https://github.com/IgorAmoras/projeto-grande-muralha)'}

def api_get(base, params):
    url = base + '?' + urllib.parse.urlencode(params)
    with urllib.request.urlopen(urllib.request.Request(url, headers=H), timeout=15, context=ctx) as r:
        return json.loads(r.read().decode('utf-8'))

wiki_targets = [
    ("BJ-810", "en", "Military Museum of the Chinese People's Revolution"),
    ("BJ-811", "en", "China National Film Museum"),
    ("TJ-810", "en", "Tianjin Binhai Library"),
    ("HB-810", "en", "Wuhan Yangtze River Bridge"),
    ("SH-810", "en", "1933 Old Millfun"),
    ("SD-810", "en", "Chinese Navy Museum"),
    ("BJ-812", "en", "National Library of China"),
]

print("=== WIKIPEDIA COORDS & URLS (G2-B01) ===")
for code, lang, title in wiki_targets:
    try:
        d = api_get(f"https://{lang}.wikipedia.org/w/api.php", {
            "action": "query", "titles": title, "prop": "coordinates|info",
            "inprop": "url", "format": "json", "redirects": 1
        })
        for pid, p in d.get("query", {}).get("pages", {}).items():
            print(f"{code} | {p.get('title')} | {p.get('fullurl')} | coords={p.get('coordinates', [])}")
    except Exception as e:
        print(f"{code} ERR: {e}")

commons_targets = {
    "BJ-810": "Military Museum of the Chinese People's Revolution",
    "BJ-811": "China National Film Museum",
    "TJ-810": "Tianjin Binhai Library",
    "HB-810": "Wuhan Yangtze River Bridge",
    "SH-810": "1933 Old Millfun",
    "SD-810": "Chinese Navy Museum Qingdao",
    "BJ-812": "National Library of China",
}

print("\n=== COMMONS IMAGES (G2-B01) ===")
for code, q in commons_targets.items():
    print(f"\n--- {code} ---")
    try:
        d = api_get("https://commons.wikimedia.org/w/api.php", {
            "action": "query", "generator": "search", "gsrsearch": q,
            "gsrnamespace": 6, "gsrlimit": 5, "prop": "imageinfo",
            "iiprop": "url|extmetadata|size|mime|user", "format": "json"
        })
        for pid, p in d.get("query", {}).get("pages", {}).items():
            ii = (p.get("imageinfo") or [{}])[0]
            if not ii.get("mime", "").startswith("image/jpeg") or ii.get("width", 0) < 800:
                continue
            m = ii.get("extmetadata", {})
            lic = m.get("LicenseShortName", {}).get("value", "")
            lurl = m.get("LicenseUrl", {}).get("value", "")
            if not lic or not lurl:
                continue
            print(f"  {p['title']} | user={ii.get('user')} | lic={lic} | lurl={lurl}")
            print(f"    src={ii.get('descriptionurl')}")
            print(f"    url={(ii.get('url') or '').split('?')[0]}")
            print(f"    date={m.get('DateTimeOriginal',{}).get('value','')} | gps=({m.get('GPSLatitude',{}).get('value','')},{m.get('GPSLongitude',{}).get('value','')})")
    except Exception as e:
        print(f"  ERR {code}: {e}")
