"""Importa somente registros novos. Publicação em Git é uma operação separada."""
import argparse
import shutil
from catalog import ROOT, TYPES, read, dumps, check, load, validate, schema

ALLOWED={'regions','cities','experiences','clusters','relations'}


def prepare(bundle):
    check(bundle and set(bundle)<=ALLOWED, 'Pacote vazio ou coleção não permitida')
    data=load()
    pending={}
    for folder,items in bundle.items():
        check(isinstance(items,list), 'Coleção inválida')
        for item in items:
            schema(TYPES[folder],item)
            path=ROOT/'data'/folder
            if folder=='experiences':path/=item['region_id']
            path/=item['id']+'.json'
            check(not path.exists() and path not in pending,'Conflito de ID em '+str(path))
            pending[path]=dumps(item)
            data[folder].append(item)
    validate(data)
    return pending


if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('file',type=type(ROOT))
    p.add_argument('--apply',action='store_true')
    args=p.parse_args()
    changes=prepare(read(args.file))
    for path in changes:print(path.relative_to(ROOT))
    if args.apply:
        written=[]
        try:
            for path,text in changes.items():
                path.parent.mkdir(parents=True,exist_ok=True)
                with path.open('x',encoding='utf8') as out:
                    written.append(path)
                    out.write(text)
            load()
        except BaseException:
            for path in written:path.unlink(missing_ok=True)
            raise
    else:print('Simulação. Use --apply para adicionar os registros.')
