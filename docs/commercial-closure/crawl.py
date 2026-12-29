"""Run from repo with python crawl.py https://www.youssefyouyou.com production"""
import sys, json, requests, concurrent.futures, collections, re, xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urlsplit, urljoin
from bs4 import BeautifulSoup
site='https://www.youssefyouyou.com'
origin,label=sys.argv[1:3]
folder=Path(__file__).parent
def get(path):
    for attempt in range(3):
        try:
            r=requests.get(origin+path,timeout=25)
            if r.status_code<500:return r
        except requests.RequestException:
            if attempt==2:raise
    return r
def local(u):return urlsplit(u).path or '/'
def target(p):return site+('' if p=='/' else p)
sm=get('/sitemap.xml')
paths=[local(e.text) for e in ET.fromstring(sm.content).findall('.//{*}loc')]
def read(path):
    r=get(path)
    h=BeautifulSoup(r.content,'html.parser')
    def attr(sel,name='content'):
        x=h.select_one(sel)
        return x.get(name,'') if x else ''
    schema=[]
    def nodes(x):
        if type(x)==list:
            for t in x:nodes(t)
        elif type(x)==dict:
            schema.append(x.get('@type','graph'))
            if '@graph' in x:nodes(x['@graph'])
    for x in h.select('script[type="application/ld+json"]'):
        try:nodes(json.loads(x.string))
        except Exception:schema.append('invalid')
    anchors={urljoin(site+path,a['href']) for a in h.select('a[href]')}
    links=sorted({local(u) for u in anchors if urlsplit(u).netloc==urlsplit(site).netloc})
    return dict(path=path,status=r.status_code,redirects=[a.status_code for a in r.history],title=h.title.text if h.title else '',description=attr('meta[name=description]'),canonical=attr('link[rel=canonical]','href'),alts={a['hreflang']:a['href'] for a in h.select('link[hreflang]')},lang=attr('html','lang'),robots=attr('meta[name=robots]')+' '+r.headers.get('X-Robots-Tag',''),schema=schema,h1=len(h.select('h1')),links=links,chars=len(h.get_text(' ',strip=True)))
with concurrent.futures.ThreadPoolExecutor(5) as pool:
    rows=list(pool.map(read,paths))
    by={r['path']:r for r in rows}
    linked=set().union(*(set(r['links'])-{r['path']} for r in rows))
    def status(p):
        r=get(p)
        return [r.status_code,*[h.status_code for h in r.history]]
    extra=sorted(linked-set(paths))
    other=dict(zip(extra,pool.map(status,extra)))
def duplicate(key):
    d=collections.defaultdict(list)
    for r in rows:d[r[key]].append(r['path'])
    return [v for v in d.values() if len(v)>1]
def canon(s):return s.rstrip('/')
errors=[r['path'] for r in rows if r['status']!=200 or r['redirects'] or not r['description'] or not r['title'] or r['h1']!=1 or canon(r['canonical'])!=target(r['path']) or 'noindex' in r['robots'].lower() or 'invalid' in r['schema'] or not r['schema']]
reciprocity=[(r['path'],k,v) for r in rows for k,v in r['alts'].items() if k!='x-default' and (local(v) not in by or canon(by[local(v)]['alts'].get(r['lang'].split('-')[0],''))!=target(r['path']))]
summary=dict(count=len(rows),errors=errors,orphan=sorted(set(paths)-linked),broken={k:v for k,v in other.items() if v[0]>=400},nonreciprocal=reciprocity,duplicateTitles=duplicate('title'),duplicateDescriptions=duplicate('description'))
(folder/(label+'.json')).write_text(json.dumps(dict(summary=summary,rows=rows,extra=other),ensure_ascii=False,indent=1),encoding='utf8')
print(json.dumps(summary)[:2200])
