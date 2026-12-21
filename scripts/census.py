"""Recalcula a cobertura a partir do catálogo público e confere o ponto de retomada."""
from collections import Counter
from pathlib import Path
import argparse
from catalog import ROOT, load, dumps, read, check

R = ROOT / 'research'
AREAS = 'HN SN HA HL JL LN CQ HB BJ HE TJ GD MO SH JS ZJ SX SD YN GZ GX HI FJ AH JX GS NX QH XJ NM XZ HK SC'.split()


def census(d):
    ex = d['experiences']
    sources = [s for e in ex for s in e['sources']]
    images = [im for e in ex for im in e['images']]
    counts = {k: len(d[k]) for k in ('regions','cities','experiences','relations','clusters')}
    counts.update(main=sum(e['parent_id'] is None for e in ex),
                  children=sum(e['parent_id'] is not None for e in ex),
                  events=sum(e['entity_type']=='event' for e in ex),
                  goals=sum(len(l['goals']) for l in d['logistics']),
                  sources=len(sources), source_urls=len({s['url'] for s in sources if s['url']}),
                  images=len(images), local_images=sum(bool(i['local_path']) for i in images),
                  wgs84=sum(e['coordinates']['latitude'] is not None and e['coordinates']['system']=='WGS84' for e in ex),
                  structurally_valid=len(ex), research_status=dict(sorted(Counter(e['research_status'] for e in ex).items())))
    def regional(k):
        rows = [e for e in ex if e['region_id']==k]
        return dict(cities=sorted(c['id'] for c in d['cities'] if c['region_id']==k),
                    main=sum(not e['parent_id'] for e in rows), records=len(rows),
                    themes=sorted({t for e in rows for t in e['categories']}),
                    missing={label:[e['id'] for e in rows if not test(e)] for label,test in [
                        ('sources',lambda e:any(s['url'] for s in e['sources'])),
                        ('image',lambda e:e['images']),('coordinates',lambda e:e['coordinates']['latitude'] is not None),
                        ('visitor_access',lambda e:e['visit']['foreign_visitor_access']!='unknown'),
                        ('hours',lambda e:e['visit']['opening_hours']),('cost',lambda e:e['cost']['minimum'] is not None)]})
    coverage = dict(regions={k:regional(k) for k in sorted(set(AREAS)|{r['id'] for r in d['regions']})},
                    themes={t:sum(t in e['categories'] for e in ex) for t in d['taxonomy']})
    return counts, coverage


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--refresh',action='store_true')
    args=parser.parse_args()
    d=load()
    ids={e['id'] for e in d['experiences']}
    counts,coverage=census(d)
    state=read(R/'STATE.json')
    tasks=read(R/'QUEUE.json')
    leads=read(R/'DISCOVERIES.json')
    for rows in (tasks,leads):
        check(len({it['id'] for it in rows})==len(rows),'ID duplicado na pesquisa')
    q={it['id']:it for it in tasks}
    for t in tasks:
        check(set(t['dependencies'])<=q.keys(),t['id'])
        check(t['status'] in 'pending in_progress discovered partially_researched researched validated integrated blocked needs_revalidation'.split(),t['id'])
        check(set(t['evidence'])<=ids,t['id'])
        if t['status']=='integrated': check(t['evidence'],t['id'])
    check(q[state['next_task']]['status'] not in ['blocked','integrated'], 'Rever fila')
    counts['open_candidates']=sum(x['status']!='integrated' for x in leads)
    partial=[k for k,r in coverage['regions'].items() if r['records'] and k not in state['completed_regions']]
    if args.refresh:
        state.update(counts=counts,partial_regions=partial)
        (R/'COVERAGE.json').write_text(dumps(coverage),encoding='utf8')
        (R/'STATE.json').write_text(dumps(state),encoding='utf8')
    check(coverage==read(R/'COVERAGE.json'),'Cobertura divergente')
    check(state['counts']==counts and state['partial_regions']==partial,'Estado divergente')
    print(counts)


if __name__=='__main__':
    main()
