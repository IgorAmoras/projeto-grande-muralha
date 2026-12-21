from catalog import load, warnings, check, ROOT
from generate_web import render
from generate_obsidian import verify
import sys

if __name__ == '__main__':
    data=load()
    if (ROOT/'vault').exists(): verify(ROOT/'vault')
    if '--published' in sys.argv:
        expected=render(data)
        for name in ('index.html','portable.html'):
            check((ROOT/'dist'/name).read_text(encoding='utf8')==expected,'Reconstrua '+name)
        verify(ROOT/'vault')
        for e in data['experiences']:
            check((ROOT/'vault/03 - Experiências'/(e['id']+'.md')).is_file(),e['id'])
    for message in warnings(data): print('Pesquisa ·',message)
    print('OK ·',len(data['experiences']),'fichas ·',len(data['votes']),'registros de voto')
