import bs4,requests,json,concurrent.futures,sys
from urllib.parse import urljoin,urlsplit
from pathlib import Path
out=Path(__file__).parent
base=sys.argv[1]
www='https://www.youssefyouyou.com'
def get(path):return requests.get(base+path,timeout=30)
xml=get('/sitemap.xml').text
paths=[urlsplit(t.text).path for t in __import__('xml.etree.ElementTree',fromlist=['']).fromstring(xml).findall('.//{*}loc')]
def page(path):
 r=get(path);h=bs4.BeautifulSoup(r.content,'html.parser')
 links={urlsplit(urljoin(www+path,a['href'])).path for a in h.select('a[href]') if urljoin(www+path,a['href']).startswith(www+'/')}
 return dict(path=path,status=r.status_code,title=h.title.text if h.title else '',canonical=h.select_one('link[rel=canonical]')['href'] if h.select_one('link[rel=canonical]') else '',alts={x['hreflang']:x['href'] for x in h.select('[hreflang]')},schema=len([json.loads(x.string) for x in h.select('script[type="application/ld+json"]')]),h1=len(h.select('h1')),links=sorted(links),words=len(h.get_text(' ',strip=True).split()))
with concurrent.futures.ThreadPoolExecutor(5) as pool:
 rows=list(pool.map(page,paths))
 links=set.union(*(set(r['links']) for r in rows))
 extra={q:get(q).status_code for q in links-set(paths) if '.' not in q}
(out/(sys.argv[2]+'.json')).write_text(json.dumps(dict(rows=rows,extra=extra),ensure_ascii=False),encoding='utf8')
print(len(rows),[r['path'] for r in rows if r['status']!=200 or r['canonical']!=www+r['path'] or r['h1']!=1],extra,'orphans',set(paths)-links)
