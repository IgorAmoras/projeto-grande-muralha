"""Teste portátil com falha de rede simulada, Chromium e Playwright."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from tempfile import gettempdir
import os, json, sys

url = sys.argv[1] if len(sys.argv)>1 else (Path(__file__).resolve().parents[1]/'dist/portable.html').as_uri()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    for w,h in [(1366,768),(390,844),(1920,1080)]:
        p=b.new_page(viewport=dict(width=w,height=h))
        p.set_default_timeout(6000)
        p.route('https://**/*',lambda route:route.abort())
        errors=[]
        p.on('pageerror',lambda error:errors.append(str(error)))
        p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' and 'Failed to load resource' not in msg.text else None)
        p.goto(url)
        def check(page):
            p.wait_for_timeout(140)
            assert not errors,errors
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(page,w,p.evaluate('document.documentElement.scrollWidth'))
            if page in ('grafo','descoberta','explorar','mapa','logistica'):
                p.screenshot(path=f'{gettempdir()}/gw-{w}-{page}.png')
        def visit(name):
            p.locator(f'nav a[href="#{name}"]').click()
            check(name)
        def click(name):p.locator(f'[data-do="{name}"]').first.click()
        # Entrada principal: Grafo de Conhecimento
        check('grafo')
        assert p.locator('#graph-canvas').count()==1
        p.wait_for_function('!!globe.mask')
        p.screenshot(path=f'{gettempdir()}/gw-{w}-globo.png')
        def settled():
            p.wait_for_function('!globe.flight && !globe.frame')
        tags=p.locator('.atlas-tag')
        assert 1<=tags.count()<=6
        assert p.locator('#atlas-coverage').inner_text().split() == ['726','fichas','33','regiões','713','WGS84','2.687','fotografias']
        assert p.evaluate("globeCode([104.21814,31.00308])==='SC'")
        # Reset and rotation work offline and never uncover a dense layer.
        p.locator('#graph-canvas').press('ArrowRight')
        assert p.evaluate('globe.lon!==105')
        click('fit');settled()
        click('plus');settled()
        assert p.evaluate('globe.zoom>1')
        click('fit');settled()
        if w==1366:
            click('tours')
            assert p.locator('[data-tour]').count()==7
            p.locator('[data-tour="0"]').click();settled()
            assert p.evaluate('graphId')=='HA-007'
            click('tourNext');settled()
            assert p.evaluate('graphId')=='BJ-003'
            p.screenshot(path=f'{gettempdir()}/gw-{w}-voo.png')
            click('tourPrev');settled()
            click('tourClose');settled()
            assert p.locator('.tour-stop').count()==0
        tags.first.click();settled()
        assert p.locator('#info h2').count()
        p.screenshot(path=f'{gettempdir()}/gw-{w}-regiao3d.png')
        click('openIndex')
        p.locator('[data-field="indexMode"]').select_option('none')
        p.fill('#atlas-query','SC-001')
        p.locator('#index-list [data-id="SC-001"]').click()
        settled()
        assert 'Sanxingdui' in p.inner_text('#info')
        assert 'Esforço estimado' in p.inner_text('#info')
        assert 'Reserva' in p.inner_text('#info')
        click('global')
        assert 1<p.locator('.link-card').count()<=7
        check('conexoes')
        p.screenshot(path=f'{gettempdir()}/gw-{w}-rede.png')
        click('global')
        click('fit');settled()
        click('randomPlace');settled()
        assert p.evaluate("!!X[graphId] && graphId!=='SC-001'")
        click('graphBack');settled()
        assert p.evaluate('graphId')=='SC-001'
        # Alternar para perspectivas sincronizadas (Mapa e Logística)
        p.locator('[data-do="perspective"][data-id="mapa"]').click()
        p.wait_for_timeout(400)
        p.wait_for_function("!document.querySelector('#map .leaflet-zoom-anim') && !mapInstance._animatingZoom && !mapInstance._panAnim?._inProgress")
        assert p.locator('.pin').count()>0
        check('mapa')
        p.locator('[data-do="perspective"][data-id="logistica"]').click()
        assert 'experiências filtradas' in p.inner_text('#logistics-wrap')
        check('logistica')
        p.locator('[data-do="perspective"][data-id="grafo"]').click()
        # A escala local sobrevive à seleção de fichas; a hierarquia tem URL própria.
        p.evaluate("focusAtlas('FJ')")
        click('enterTerritory')
        p.wait_for_url('**#atlas/FJ')
        assert p.locator('.territory-city').count()>0
        assert p.locator('#map .pin').count()>0
        check('atlas')
        p.locator('.territory-city[data-id="xiamen"]').click()
        p.wait_for_url('**#atlas/xiamen')
        assert p.evaluate("territoryRows(arg).every(e=>e.city_id==='xiamen')")
        p.locator('.territory-select').first.click()
        assert p.evaluate("location.hash==='#atlas/xiamen' && !!X[graphId]")
        assert p.locator('#info h2').count()==1
        p.locator('.territory-trail [data-id="FJ"]').click()
        p.wait_for_url('**#atlas/FJ')
        p.evaluate("enterTerritory('HK-003')")
        p.wait_for_url('**#atlas/HK-003')
        p.locator('[data-entry="HK-022"] .territory-select').click()
        assert p.evaluate("graphId==='HK-022' && arg==='HK-003'")
        check('atlas-ficha')
        click('atlasHome')
        p.wait_for_url('**#grafo')
        settled()
        # Modo TV e Descoberta
        click('tv');check('tv');click('tv')
        visit('descoberta')
        assert p.locator('.discover-card').count()==1
        click('discScore')
        # Catálogo e ficha completa
        visit('explorar')
        records=json.loads(p.locator('#data').text_content())['experiences']
        assert p.locator('.card').count()==len(records)==726
        p.fill('#search','三星堆')
        assert p.locator('[data-field="vote:SC-001"]').count()==1
        p.locator('[data-field="vote:SC-001"]').select_option('approved')
        click('plan')
        p.reload()
        visit('explorar')
        assert p.locator('[data-field="vote:SC-001"]').input_value()=='approved'
        p.locator('[data-field="f:region"]').select_option('HK')
        assert p.locator('.card').count()==sum(e['region_id']=='HK' for e in records)
        click('reset');click('list');check('lista');click('list')
        p.locator('.card a[href="#ficha/HK-003"] h3').click()
        check('ficha')
        click('zoom');click('close');click('local')
        check('grafo')
        visit('regioes');p.locator('.regions a').first.click();check('regiao')
        visit('conselho')
        with p.expect_download() as result: click('export')
        f=result.value.path()
        assert len(json.loads(f.read_text())['changes'])==1
        p.set_input_files('#votes',f)
        p.wait_for_timeout(150)
        visit('conjuntos');p.fill('#group input','Meu conjunto');p.click('#group button')
        assert 'Meu conjunto' in p.inner_text('main')
        visit('pesquisa');click('issue')
        visit('roteiro')
        p.locator('[data-field="day:SC-001"]').select_option('3')
        assert '6 h' in p.inner_text('main')
        click('dupScenario');click('toggleCompare')
        check('roteiro')
        p.close()
        print(w,h,'OK',flush=True)
    b.close()

