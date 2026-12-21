from pathlib import Path
from catalog import ROOT, check, load, re
import json
import shutil

DIRS = ['Início','Regiões','Cidades','Experiências','Temas','Conjuntos','Conselho','Itinerários','Logística','Pesquisa','Notas pessoais']
AVAIL = dict(unverified='A confirmar',seasonal='Sazonal',confirmed='Confirmada',unavailable='Indisponível')


def issues(e):
    v = e['visit']
    return e['notes'] + [name for name, missing in [
        ('Localizar fotografia',not e['images']),('Buscar fonte externa',not any(s['url'] for s in e['sources'])),
        ('Verificar localização',e['coordinates']['latitude'] is None),('Pesquisar custo',e['cost']['minimum'] is None),
        ('Planejar duração',e['duration_hours']['recommended'] is None),('Conferir horários',not v['opening_hours']),
        ('Consultar acesso para estrangeiros',v['foreign_visitor_access']=='unknown'),
        ('Confirmar calendário',e['entity_type']=='event' and v['availability']!='confirmed')] if missing]


def generate(d, root=ROOT/'vault'):
    folders = [root/f'{i:02} - {name}' for i,name in enumerate(DIRS)]
    for f in folders+[root/'Assets']: f.mkdir(exist_ok=True,parents=True)
    exp = {e['id']:e for e in d['experiences']}
    names = {k:e['name']['pt'] for k,e in exp.items()} | d['taxonomy'] | {'CN':'China'}
    for group in ['regions','cities','clusters','itineraries']:
        names.update({x['id']:x['name'] for x in d[group]})
    def link(k):
        if not k: return 'A pesquisar'
        if k == 'CN': return '[[Portal]]'
        return f'[[{k}|{names[k]}]]'
    def listing(keys):
        return '\n'.join('- '+link(k) for k in keys) or 'Sem itens.'
    def note(n,k,body,tags=()):
        meta = dict(id=k,tags=['great-wall',*tags],generated=True)
        header = '\n'.join(f'{a}: {json.dumps(b,ensure_ascii=False)}' for a,b in meta.items())
        page = f'---\n{header}\n---\n\n# {names.get(k,k)}\n\n{body}\n'
        if n: page+='\n[[Portal|Voltar ao início]]\n'
        (folders[n]/f'{k}.md').write_text(page,encoding='utf8')
    research = next(x for x in d['logistics'] if x['id']=='research')
    def lines(items):return '\n'.join('- '+it for it in items)
    for k,e in exp.items():
        personal = folders[10]/f'Notas-{k}.md'
        if not personal.exists(): personal.write_text(f'# Notas · {names[k]}\n\n{link(k)}\n',encoding='utf8')
        parts = [e['name']['zh'] or '',e['summary']]
        for im in e['images']:
            src = im.get('remote_url')
            if im['local_path']:
                dest = root/'Assets'/(im['id']+Path(im['local_path']).suffix)
                shutil.copyfile(ROOT/im['local_path'],dest)
                parts.append(f'![[{dest.name}]]')
            else: parts.append(f"![{im['alt_pt']}](<{src}>)")
            parts.append(f"{im['caption_pt']} · [{im['author']}](<{im['source_url']}>) · [{im['license']}]({im['license_url']})")
        for title,field in [('Contexto','historical_context'),('Em foco','description'),('Por que visitar','why_visit'),('Interesse pessoal','personal_relevance')]:
            if e[field] and e[field] not in parts: parts+=['## '+title,e[field]]
        v,c,coord = e['visit'],e['cost'],e['coordinates']
        where = f"{coord['latitude']}, {coord['longitude']} · {coord['system']}" if coord['latitude'] is not None else 'A pesquisar'
        dur = ' / '.join(str(h) if h is not None else '?' for h in e['duration_hours'].values())
        cost = ' a '.join(str(c[f]) if c[f] is not None else '?' for f in ['minimum','maximum'])
        parts+=['## Visita',f"{link(e['region_id'])} · {link(e['city_id'])} · Base sugerida {link(e['base_city_id'])} · {where}",
                f"Duração em horas (mínima, sugerida, aprofundada) {dur} · {c['currency']} {cost} · ? indica dado pendente.",
                ' · '.join(filter(None,[AVAIL[v['availability']],v['event_date'],v['opening_hours'],*v['seasonality']])),
                '## Temas e conjuntos',listing(e['categories']+[c['id'] for c in d['clusters'] if k in c['members']])]
        related = [x['id'] for x in exp.values() if x['parent_id']==k]
        if e['parent_id']: related.append(e['parent_id'])
        for r in d['relations']:
            if k in (r['origin'],r['target']): related.append(r['target'] if r['origin']==k else r['origin'])
        if related: parts+=['## Conexões', listing(related)]
        votes = {v['participant_id']:v for v in d['votes'] if v['experience_id']==k}
        parts+=['## Conselho']
        for p,name in d['council']['members'].items():
            vote = votes.get(p,{})
            parts.append(' · '.join(filter(None,[name,d['council']['scale'][vote.get('vote','pending')],vote.get('reason'),vote.get('comment')])))
        parts+=['## Fontes']
        for s in e['sources']:
            title = f"[{s['title']}](<{s['url']}>)" if s['url'] else s['title']
            parts.append(' · '.join(filter(None,[title,s['publisher'],s['accessed_at'],', '.join(s['supports'])])))
        personal_link = f'[[Notas-{k}|Minhas notas]]' if root != ROOT/'vault' else '[[Anotações|Minhas notas]]'
        parts+=['## Pendências',lines(issues(e)),personal_link]
        note(3,k,'\n\n'.join(parts),e['categories'])
    for n,group in enumerate(['regions','cities'],1):
        for row in d[group]:
            key = 'region_id' if n==1 else 'city_id'
            note(n,row['id'],(row.get('context') or link(row['region_id']))+'\n\n'+listing(k for k,e in exp.items() if e[key]==row['id']))
    for cat in d['taxonomy']: note(4,cat,listing(k for k,e in exp.items() if cat in e['categories']))
    for c in d['clusters']: note(5,c['id'],'Hipótese de agrupamento. Verificar deslocamentos.\n\n'+listing(c['members']))
    for it in d['itineraries']: note(7,it['id'],listing(x['experience_id'] for x in it['items']))
    for n,group in [(1,'regions'),(2,'cities'),(5,'clusters'),(7,'itineraries')]:
        note(n,DIRS[n],listing(x['id'] for x in d[group]))
    note(4,'Temas',listing(d['taxonomy']))
    note(6,'Conselho',lines(link(v['experience_id'])+' · '+d['council']['members'][v['participant_id']]+' · '+d['council']['scale'][v['vote']] for v in d['votes']))
    note(8,'Logística',lines(research['hypotheses']+research['bases'])+'\n\n'+lines(x['name']+' · '+(x['date'] or 'a definir') for x in d['trip']['events']))
    note(9,'Pesquisa',lines(research['queue'])+'\n\n## Fila adicional\n'+lines(research['backlog'])+'\n\n## Objetivos\n'+lines(g['name']+' '+', '.join(map(link,g['members'])) for g in research['goals'])+'\n\n## Pendências\n'+lines(link(k)+' · '+', '.join(issues(e)) for k,e in exp.items()))
    note(0,'Anotações','Use a pasta **10 - Notas pessoais** para anotações autorais. O build cria uma página por ficha com o prefixo Notas- seguido do ID. Essa pasta fica fora do Git. No perfil privado, cada ficha abre diretamente a respectiva página.')
    note(0,'Portal',f"## GREAT WALL · 长城计划\n\n{len(exp)} fichas · {len(d['regions'])} regiões\n\n"+listing(r['id'] for r in d['regions'])+'\n\n'+lines('[['+DIRS[i]+']]' for i in (1,2,4,5,6,7,8,9))+'\n\n## Atlas\n'+listing(exp))
    verify(root)


def verify(root):
    pages = list(root.rglob('*.md'))
    targets = {p.stem for p in pages} | {p.name for p in (root/'Assets').iterdir()}
    for page in pages:
        if page.parent.name.startswith('10 -'): continue
        for target in re.findall(r'\[\[([^\]|#]+)',page.read_text(encoding='utf8')):
            check(target in targets,f'{page} · link quebrado {target}')


if __name__ == '__main__':
    generate(load())
