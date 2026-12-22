from pathlib import Path
from tempfile import TemporaryDirectory
from copy import deepcopy
import sys
import unittest
import subprocess

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from catalog import load, validate, parse, dumps, key, ROOT
from generate_obsidian import generate, verify
from generate_web import render
from import_votes import merge


class CatalogTests(unittest.TestCase):
    def setUp(self):
        self.d=load()

    def test_seed(self):
        ids={e['id'] for e in self.d['experiences'] if not e['parent_id']}
        self.assertTrue({f'{region}-{i:03}' for region,n in [('HK',21),('SC',28)] for i in range(1,n+1)} <= ids)
        self.assertEqual(len(self.d['taxonomy']),44)
        self.assertTrue(all(e['sources'] for e in self.d['experiences']))
        self.assertTrue(any(r['target']=='SC-002' for r in self.d['relations']))

    def test_rejects_bad_data(self):
        for path,value in [
            ('trip.start','2026-02-30'), ('experiences.0.parent_id',self.d['experiences'][0]['id']),
            ('experiences.0.coordinates.latitude',91),('experiences.0.cost.minimum',-1),
            ('experiences.0.duration_hours',dict(minimum=5,recommended=1,deep_dive=None)),
            ('experiences.0.categories',['bad_category']), ('experiences.0.region_id','ZZ'),
            ('experiences.0.images.0.local_path','assets/images/broken.jpg'),
            ('experiences.0.images.0.source_url','https://commons.wikimedia.org/invalid space'),
            ('relations.0.target','SC-999'),('cities.1.id',self.d['cities'][0]['id'])]:
            with self.subTest(path=path):
                d=deepcopy(self.d)
                *parts,last=path.split('.')
                obj=d
                for k in parts:obj=obj[int(k) if k.isdigit() else k]
                obj[last]=value
                with self.assertRaises(ValueError):validate(d)
        for raw in ('{"a":1,"a":2}', 'NaN','['):
            with self.assertRaises(ValueError):parse(raw)

    def test_ballot(self):
        a,b=list(self.d['council']['members'])[:2]
        one=dict(experience_id='SC-001',participant_id=a,vote='approved',reason='',comment='A',source='atlas',updated_at=None)
        other={**one,'participant_id':b}
        self.d['votes']=[one,other]
        def apply(old,new):
            package=parse(dumps(dict(version=1,changes=[dict(before=old,after=new)])))
            return merge(self.d,package)
        self.assertEqual(apply(one,None),[other])
        new={**one,'vote':'essential'}
        self.assertIn(other,apply(one,new))
        for old,after in [(None,new),(one,{**one,'vote':'false'}),(None,{**one,'experience_id':'XX-001'})]:
            with self.assertRaises(ValueError):apply(old,after)

    def test_vault(self):
        with TemporaryDirectory() as folder:
            root=Path(folder)
            generate(self.d,root)
            note=root/'10 - Notas pessoais/Notas-HK-001.md'
            note.write_text('Minha anotação',encoding='utf8')
            generate(self.d,root)
            self.assertEqual(note.read_text(encoding='utf8'),'Minha anotação')
            (root/'00 - Início/Portal.md').write_text('[[Inexistente]]',encoding='utf8')
            with self.assertRaises(ValueError):verify(root)

    def test_portable(self):
        html=render(self.d)
        self.assertEqual(html,render(load()))
        self.assertIn('HK-021',html)
        self.assertIn('graph-canvas',html)
        self.assertIn('great-wall-workspace',html)
        self.assertIn('compareScenarios',html)
        self.assertNotIn('/*DATA*/',html)
        self.assertNotIn('/*APP*/',html)
        self.assertNotIn('/*STYLE*/',html)
        self.assertNotIn('fetch(',html)
        self.d['experiences'][0]['name']['pt']='</script><script>alert(1)</script>'
        self.assertNotIn('<script>alert(1)',render(self.d))

if __name__=='__main__':unittest.main()
