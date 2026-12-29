"""Read-only public release probes. Saves response facts only. No credentials or test submissions."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from bs4 import BeautifulSoup
import json, requests, sys
root=Path(__file__).parent
site="https://www.youssefyouyou.com"
api="https://api.youssefyouyou.com"
build=sys.argv[1]
case=json.loads((root.parents[1]/'frontend/content/case-studies.json').read_text(encoding='utf8'))['projects']
media={p['slug']:p for p in case if p['slug'] in ('rifitv','rifimedia')}
def check(url):
    r=requests.get(url,headers={'Origin':site},allow_redirects=False,timeout=25)
    path=url.split('.com',1)[-1]
    row={'url':url,'status':r.status_code,'cache':r.headers.get('Cache-Control'),'checks':[]}
    def verify(condition,description):
        if not condition:row['checks'].append(description)
    if url.startswith('https://youssefyouyou.com'):
        verify(r.status_code in (301,308) and r.headers.get('location','').rstrip('/')==site+path.rstrip('/'),'canonical redirect')
        return row
    admin=url.startswith(api) and path.startswith('/admin/') and path!='/admin/login'
    verify(r.status_code==(302 if admin else 401 if path=='/api/admin/leads' else 200),'HTTP response')
    if admin:verify(r.headers.get('location','').endswith('/admin/login'),'guest redirect')
    for name in ['X-Content-Type-Options','X-Frame-Options','Strict-Transport-Security','Permissions-Policy','Referrer-Policy','Content-Security-Policy-Report-Only']:
        verify(len(r.raw.headers.getlist(name))==1,name)
    if '/admin' in path or 'testimonials' in path:
        verify('no-store' in r.headers.get('cache-control',''),'no-store')
    if url.startswith(site):
        soup=BeautifulSoup(r.content,'html.parser')
        verify(build in r.text,'release build')
        verify('static.cloudflareinsights.com/beacon' not in r.text,'edge script')
        if '/projects/rifi' in path:
            p=media[path.split('/')[-1]]
            locale='ar' if path.startswith('/ar/') else 'fr' if path.startswith('/fr/') else 'en'
            verify(p['locales'][locale]['summary'] in soup.get_text(' ',strip=True),'case copy')
            verify('mobile-20261228.webp' in r.text,'new mobile evidence')
            verify(p['gallery'][0]['src'] in soup.select_one('meta[property="og:image"]')['content'],'social cover')
        if path.endswith('/contact') or path.endswith('/start-project'):
            verify(soup.select_one('form') is not None,'inquiry form')
    elif path.startswith('/api/testimonials?'):
        verify(isinstance(r.json().get('data'),list),'public references')
        verify(r.headers.get('Access-Control-Allow-Origin')==site,'CORS for portfolio')
    elif path=='/api/projects':
        catalog={x['commercial']['slug']:x['commercial'] for x in r.json()['data'] if x.get('commercial')}
        verify(all(catalog.get(k)==v for k,v in media.items()),'CMS parity')
    elif path=='/admin/login':
        verify('static.cloudflareinsights.com/beacon' not in r.text,'edge script')
        verify(any(c.secure and "httponly" in {k.lower() for k in c._rest} and str({k.lower():v for k,v in c._rest.items()}.get("samesite","")).lower()=="lax" for c in r.cookies),'session flags')
    return row
urls=[site+'/admin',site+'/admin/leads',api+'/admin/login',api+'/admin/testimonials',api+'/admin/commercial-analytics',api+'/api/admin/leads',api+'/api/projects']
for lang in ['en','fr','ar']:
    urls.append(api+'/api/testimonials?locale='+lang)
    for path in ['/','/projects','/pricing','/projects/erplus','/projects/talibconnect','/projects/rifitv','/projects/rifimedia','/contact','/start-project','/guides/erp-vs-excel']:
        urls.append((site+('' if lang=='en' else '/'+lang)+path).rstrip('/') if lang!='en' else site+path)
urls += ['https://youssefyouyou.com'+path for path in ['/','/contact','/start-project']]
with ThreadPoolExecutor(4) as workers:results=list(workers.map(check,urls))
(root/'evidence/release-check.json').write_text(json.dumps({'build':build,'responses':results},indent=2),encoding='utf8')
problems=[(r['url'],r['status'],r['checks']) for r in results if r['checks']]
print(len(results),'checked',len(problems),'failures',problems[:6])
sys.exit(int(bool(problems)))
