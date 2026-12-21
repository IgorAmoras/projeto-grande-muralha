"""Reconciliação de alterações com controle otimista por voto."""
import argparse
from catalog import ROOT, read, load, key, schema, validate, dumps, check


def merge(data, package):
    check(package.get('version') == 1 and isinstance(package.get('changes'), list), 'Formato inválido')
    votes = {key(v):v for v in data['votes']}
    seen = set()
    for change in package['changes']:
        before, after = change['before'], change['after']
        check(before or after, 'Alteração vazia')
        pair = key(before or after)
        check(pair not in seen, f'Par duplicado {pair}')
        seen.add(pair)
        for value in (before,after):
            if value is not None:
                schema('vote',value)
                check(key(value) == pair, 'Mudança de identidade')
                check(pair[1] in data['council']['members'] and any(e['id']==pair[0] for e in data['experiences']), 'Identificador desconhecido')
        check(votes.get(pair) in (before,after), f'Conflito em {pair}. Revise a versão atual e exporte novamente.')
        if after is None:
            votes.pop(pair,None)
        else:
            votes[pair] = after
    result = sorted(votes.values(),key=key)
    validate({**data,'votes':result})
    return result


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('file',type=type(ROOT))
    parser.add_argument('--dry-run',action='store_true')
    parser.add_argument('--private', action='store_true')
    args = parser.parse_args()
    path = ROOT/('private' if args.private else 'data')/'votes/council.json'
    data = load(args.private)
    result = merge(data, read(args.file))
    old, new = ({key(v):v for v in rows} for rows in (data['votes'],result))
    for pair in sorted(old.keys()|new.keys()):
        if old.get(pair) != new.get(pair):
            print(pair, old.get(pair), '→', new.get(pair))
    if not args.dry_run:
        check(read(path)==data['votes'], 'O arquivo mudou durante a importação.')
        tmp = path.with_suffix('.tmp')
        tmp.write_text(dumps(result), encoding='utf8')
        tmp.replace(path)
    print('Simulação' if args.dry_run else 'Gravação', '·',len(result),'votos')
