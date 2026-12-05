import hashlib,json,pathlib
root=pathlib.Path(__file__).resolve().parents[1]/'app/src/main/assets'
def read(name,prefix):
 s=(root/name).read_text(encoding='utf-8').strip();assert s.startswith(prefix);return json.loads(s[len(prefix):].rstrip(';'))
meta=json.loads((root.parents[3]/'tools/ukrainian-manifest.json').read_text(encoding='utf-8'))
assert hashlib.sha256((root/'data.js').read_bytes()).hexdigest()==meta['expected_data_sha256']
uk=read('data.js','window.BOOKS = ');en=read('data-en-a.js','window.APOLOGISTS_EN_A = ')+read('data-en-b.js','window.APOLOGISTS_EN_B = ')
assert len(en)==12 and len({x['id'] for x in en})==12
assert all(x['parent']!=800 and x['id'] not in (801,802,803,804) for x in en)
assert {x['parent'] for x in en}=={100,200,300,400,500,600,700}
assert 'Tertullian' not in (root/'data-en.js').read_text(encoding='utf-8')
assert all(len(x['text'])>4000 and x.get('sourceSha') for x in en)
works=[x for x in uk if x['parent']!=-1]
assert len(works)==17 and len({x['id'] for x in uk})==len(uk)
assert all(len(x['text'])>500 and not x.get('url') for x in works)
assert sum(bool(x.get('translator')) for x in works)==15
print('Verified 17 Ukrainian offline reading units and 12 English reading units')
