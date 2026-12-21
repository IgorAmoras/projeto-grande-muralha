"""Download opcional e explícito de miniaturas do Commons para uso offline."""
import time
import io
import sys
from urllib.request import Request, urlopen
from urllib.parse import urlparse
from catalog import ROOT, load, check


def fetch(url):
    check(urlparse(url).hostname=='upload.wikimedia.org' and url.startswith('https://'), 'URL fora do Commons')
    path=url.split('/commons/')[1]
    thumb='https://upload.wikimedia.org/wikipedia/commons/thumb/'+path+'/960px-'+path.split('/')[-1]
    for src in (thumb,url):
        try:
            req=Request(src,headers={'User-Agent':'GreatWallTravelAtlas/1.0 (https://github.com/IgorAmoras/projeto-grande-muralha)'})
            with urlopen(req,timeout=30) as response:
                check(urlparse(response.url).hostname=='upload.wikimedia.org', 'Redirecionamento inesperado')
                buf=response.read(24_000_001)
                check(len(buf)<=24_000_000 and buf.startswith(b'\xff\xd8\xff'), 'JPEG inválido ou muito grande')
                return buf
        except Exception:
            if src==url: raise
            time.sleep(2)


if __name__=='__main__':
    dest=ROOT/'assets/cache'
    dest.mkdir(parents=True,exist_ok=True)
    errors=0
    for e in load()['experiences']:
        for im in e['images']:
            if not im['verified'] or im['local_path'] or not im.get('remote_url'): continue
            target=dest/(im['id']+'.jpg')
            if target.exists(): continue
            try:
                target.write_bytes(fetch(im['remote_url']))
                print('OK',target.name)
            except Exception as exc:
                errors+=1
                print('Pendente',target.name,exc)
            time.sleep(2)
    print(errors,'pendências. Execute o build novamente para incorporar os arquivos.')
    sys.exit(bool(errors))
