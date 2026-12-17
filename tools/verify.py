import json,re,urllib.request as u,urllib.error,sys
from pathlib import Path
root=Path(__file__).resolve().parents[1]
base=sys.argv[1]
cat=json.loads((root/'research/prices.json').read_text())
assert json.loads((root/'publish/Content/catalog.json').read_text())==cat
client=u.build_opener(u.ProxyHandler({}))
with client.open(base+'/') as resp:
 assert 'noindex' in resp.headers['X-Robots-Tag']
 page=resp.read().decode()
assert cat['brand'] in page and not re.search('@[a-z]+@',page)
cards=page.split('<article ')[1:]
assert len(cards)==len(cat['products'])
for card,p in zip(cards,cat['products']):
 assert p['url'] in card and p['file'] in card and '<b>$'+p['price']+'</b>' in card
for f in (root/'src/wwwroot').rglob('*'):
 if f.is_file() and f.suffix!='.txt':
  path=f.relative_to(root/'src/wwwroot').as_posix()
  assert client.open(base+'/'+path).read()==f.read_bytes()
for path in ['/research/prices.json','/Content/catalog.json','/missing']:
 try:client.open(base+path);raise AssertionError(path)
 except urllib.error.HTTPError as err:assert err.code==404
print(json.dumps(dict(result='PASS',products=len(cards),checks=['Price and source links','Static asset byte parity','Noindex','Private paths and missing page 404'])))
