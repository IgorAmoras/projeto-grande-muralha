"""Teste portátil com falha de rede simulada, Chromium e Playwright."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from tempfile import gettempdir
import os, shutil, json, sys

url = sys.argv[1] if len(sys.argv)>1 else (Path(__file__).resolve().parents[1]/'dist/portable.html').as_uri()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    for w,h in [(1366,768),(390,844),(1920,1080)]:
        p=b.new_page(viewport=dict(width=w,height=h))
        p.set_default_timeout(5000)
        p.route('https://**/*',lambda route:route.abort())
        errors=[]
        p.on('pageerror',lambda error:errors.append(str(error)))
        p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' and 'Failed to load resource' not in msg.text else None)
        p.goto(url)
        def check(page):
            p.wait_for_timeout(120)
            assert not errors,errors
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(page,w,p.evaluate('document.documentElement.scrollWidth'))
            if page in ('inicio','explorar','grafo'):
                p.screenshot(path=f'{gettempdir()}/gw-{w}-{page}.png')
        def visit(name):
            p.locator(f'nav a[href="#{name}"]').click()
            check(name)
        def click(name):p.locator(f'[data-do="{name}"]').first.click()
        check('inicio')
        click('next');click('prev');click('tv');check('tv');click('tv')
        visit('explorar')
        records=json.loads(p.locator('#data').text_content())['experiences']
        assert p.locator('.card').count()==len(records)>=50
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
        assert p.locator('[data-node]').count()>1
        click('global');click('plus');click('fit')
        assert p.locator('[data-node]').count()>70
        visit('regioes');p.locator('.regions a').first.click();check('regiao')
        visit('mapa')
        p.wait_for_timeout(400)
        # Aguarde a transição de fitBounds antes de desmontar o mapa.
        p.wait_for_function("!document.querySelector('#map .leaflet-zoom-anim') && !mapInstance._animatingZoom && !mapInstance._panAnim?._inProgress")
        assert p.locator('.pin').count()>0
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
        check('roteiro')
        p.close()
        print(w,h,'OK',flush=True)
    b.close()
