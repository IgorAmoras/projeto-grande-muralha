from catalog import ROOT, load, json, check, dumps
import base64
import mimetypes


def render(data):
    web = ROOT/'web'
    def text(path):return (web/path).read_text(encoding='utf8')
    template = text('index.html')
    css = text('vendor/leaflet.css')+'\n'+text('css/style.css')
    js = '\n'.join(text(f'js/{part}.js') for part in ('core','store','planning','globe','graph','views','discover','pages','events'))
    # Geographic masks are bundled for file://, without remote map services.
    mask = base64.b64encode((web/'vendor/earth.png').read_bytes()).decode()
    js = js.replace('/*ANCHORS*/{}',text('vendor/anchors.json')).replace('/*EARTH*/',mask)
    media = {}
    for e in data['experiences']:
        for image in e['images']:
            path = image['local_path']
            if path:
                media[image['id']] = 'data:'+mimetypes.guess_type(path)[0]+';base64,'+base64.b64encode((ROOT/path).read_bytes()).decode()
    body = json.dumps({**data,'media':media},ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
    return (template.replace('/*STYLE*/',css).replace('/*VENDOR*/',text('vendor/leaflet.min.js'))
            .replace('/*APP*/',js).replace('/*DATA*/',body))


def generate(data,dest=ROOT/'dist'):
    dest.mkdir(exist_ok=True,parents=True)
    html = render(data)
    for name in ('index.html','portable.html'):
        (dest/name).write_text(html,encoding='utf8')
    (dest/'Leaflet-LICENSE.txt').write_text((ROOT/'web/vendor/Leaflet-LICENSE.txt').read_text(),encoding='utf8')


if __name__ == '__main__':
    generate(load())
