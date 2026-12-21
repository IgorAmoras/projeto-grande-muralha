"""Leitura e validação do atlas. Sem escrita, rede ou dependências de interface."""
import json
import re
from datetime import date
from pathlib import Path
from functools import cache
from jsonschema import Draft202012Validator, FormatChecker

ROOT = Path(__file__).resolve().parents[1]
TYPES = dict(regions='region', cities='city', experiences='experience', clusters='cluster',
             relations='relation', logistics='logistics', itineraries='itinerary')


def check(ok, message):
    if not ok:
        raise ValueError(message)


def unique(items):
    result = dict(items)
    check(len(result) == len(items), 'Chave JSON duplicada')
    return result


def parse(text):
    return json.loads(text, object_pairs_hook=unique, parse_constant=lambda v: check(False, v))


def read(path):
    return parse(path.read_text(encoding='utf8'))


def dumps(value):
    return json.dumps(value, indent=2, ensure_ascii=False, allow_nan=False) + '\n'


@cache
def validator(kind):
    schema = read(ROOT / f'schemas/{kind}.schema.json')
    Draft202012Validator.check_schema(schema)
    return Draft202012Validator(schema, format_checker=FormatChecker())


def schema(kind, value):
    err = next(validator(kind).iter_errors(value), None)
    if err:
        raise ValueError(f'{kind} {err.json_path} · {err.message}')


def load(private=False):
    base = ROOT / 'data'
    data = {k: read(base/f'{k}.json') for k in ('trip','taxonomy','council')}
    if private:
        data['trip'] = read(ROOT/'private/trip.json')
        data['council'] = read(ROOT/'private/council.json')
    for folder in TYPES:
        data[folder] = []
        for path in sorted((base/folder).rglob('*.json')):
            item = read(path)
            check(path.stem == item.get('id'), f'Nome e ID diferentes em {path}')
            if folder == 'experiences':
                check(path.parent.name == item['region_id'], f'Pasta de região incorreta em {path}')
            data[folder].append(item)
    if private:
        data['logistics'] = [read(ROOT/'private/logistics/research.json')]
    data['votes'] = read((ROOT/'private' if private else base)/'votes/council.json')
    for e in data['experiences']:
        for im in e['images']:
            cache_file = ROOT/'assets/cache'/(im['id']+'.jpg')
            if not im['local_path'] and cache_file.is_file():
                check(cache_file.resolve().is_relative_to(ROOT/'assets/cache') and cache_file.read_bytes().startswith(b'\xff\xd8\xff'), 'Cache inválido')
                im['local_path']=cache_file.relative_to(ROOT).as_posix()
    validate(data)
    return data


def ordered(d, fields, label):
    values = [d[k] for k in fields.split() if d[k] is not None]
    check(sorted(values) == values, f'{label} · intervalo inconsistente')


def key(v):
    return v['experience_id'], v['participant_id']


def validate(data):
    for name in ('trip','council','taxonomy'):
        schema(name, data[name])
    trip = data['trip']
    check((trip['start'] is None) == (trip['end'] is None), 'Período incompleto')
    days = (date.fromisoformat(trip['end']) - date.fromisoformat(trip['start'])).days+1 if trip['start'] else 30
    check(days > 0, 'Período inválido')
    ordered(trip['budget'], 'minimum maximum', 'Orçamento')
    nodes = {'CN', *data['taxonomy']}
    tables = {}
    for folder, kind in TYPES.items():
        tables[folder] = {}
        for obj in data[folder]:
            schema(kind, obj)
            k = obj['id']
            check(k not in nodes, f'ID duplicado {k}')
            nodes.add(k)
            tables[folder][k] = obj
    regions, cities, ex = (tables[t] for t in ('regions','cities','experiences'))
    check('research' in tables['logistics'], 'Falta índice de pesquisa')
    for r in regions.values():
        check(cities.get(r['base'],{}).get('region_id') == r['id'], r['id']+' · base inválida')
        check(ex.get(r['cover'],{}).get('region_id') == r['id'], r['id']+' · capa inválida')
    for c in cities.values():
        check(c['region_id'] in regions, c['id']+' · região ausente')
    for k,e in ex.items():
        region = e['region_id']
        check(region in regions and k.startswith(region+'-'), k+' · região inválida')
        check(e['city_id'] is None or cities.get(e['city_id'],{}).get('region_id') == region, k+' · cidade inválida')
        check(e['base_city_id'] is None or e['base_city_id'] in cities, k+' · base inválida')
        check(set(e['categories']) <= data['taxonomy'].keys(), k+' · tema desconhecido')
        trail, p = set(), k
        while p:
            check(p in ex and p not in trail, k+' · ciclo ou referência de pai ausente')
            trail.add(p)
            p = ex[p]['parent_id']
        ordered(e['duration_hours'], 'minimum recommended deep_dive', k)
        times = e['time_hours']
        if times['total'] is not None:
            check(times['total'] >= sum(t for t in (times['travel'], times['waiting'],e['duration_hours']['minimum']) if t is not None), k+' · duração total')
        ordered(e['cost'], 'minimum maximum', k)
        coord = e['coordinates']
        check((coord['latitude'] is None) == (coord['longitude'] is None), k+' · par incompleto')
        if coord['latitude'] is not None:
            check(any(s['url'] and 'coordinates' in s['supports'] for s in e['sources']), k+' · coordenadas sem fonte')
        for im in e['images']:
            check(im['id'] not in nodes, 'Imagem duplicada')
            nodes.add(im['id'])
            path = im['local_path']
            if path:
                file = (ROOT/path).resolve()
                check((file.is_relative_to(ROOT/'assets/images') or file.is_relative_to(ROOT/'assets/cache')) and file.is_file() and file.suffix.lower() in ('.jpg','.jpeg','.webp','.png'), f'{k} · imagem inválida {path}')
            else:
                check(im.get('remote_url'), k+' · falta arquivo ou URL')
    for r in data['relations']:
        check({r['origin'],r['target']} <= (ex.keys() | cities.keys() | regions.keys() | data['taxonomy'].keys() | tables['clusters'].keys() | tables['itineraries'].keys() | {'CN'}), r['id']+' · relação inexistente')
    for c in data['clusters']+tables['logistics']['research']['goals']:
        check(set(c['members']) <= ex.keys(), c['id']+' · membro inexistente')
    for it in data['itineraries']:
        seen = set()
        for item in it['items']:
            k = item['experience_id']
            check(k in ex and k not in seen and (item['day'] or 1) <= days, it['id']+' · item inválido')
            seen.add(k)
    seen = set()
    for v in data['votes']:
        schema('vote', v)
        k,p = key(v)
        check(k in ex and p in data['council']['members'] and (k,p) not in seen, f'Voto inválido ou duplicado {k}/{p}')
        seen.add((k,p))


def warnings(data):
    for e in data['experiences']:
        missing = []
        if not e['images']: missing.append('imagem')
        if not any(s['url'] for s in e['sources']): missing.append('fonte externa')
        if e['coordinates']['latitude'] is None: missing.append('coordenadas')
        if e['cost']['minimum'] is None: missing.append('custo')
        if not e['visit']['opening_hours']: missing.append('horário')
        if missing: yield e['id']+' · '+', '.join(missing)
