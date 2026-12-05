"""Read-only backlink sampling and case evidence audit; no external publication."""
import concurrent.futures,datetime,json,pathlib,urllib.parse,urllib.request
from bs4 import BeautifulSoup
root=pathlib.Path(__file__).resolve().parents[1]
out=root/'docs/phase-7/evidence';out.mkdir(parents=True,exist_ok=True)
urls=['https://erplus.ma/','https://invoix.ma/','https://ayakantana.com/','https://telenador.ma/','https://rifimedia.com/','https://rifitv.com/','https://github.com/youssefyouyoudev','https://github.com/youssefyouyoudev/portfolio']
def get(url):
 row={'source_url':url,'verified_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'relevance':'Actual engineering project or owner professional repository','status':'not_verified','destinations':[]}
 try:
  req=urllib.request.Request(url,headers={'User-Agent':'YoussefYouyou-AuthorityAudit/1.0','Accept':'text/html'})
  with urllib.request.urlopen(req,timeout=20) as r:row['http_status']=r.status;row['final_url']=r.geturl();raw=r.read(2000000)
  s=BeautifulSoup(raw,'html.parser')
  for a in s.select('a[href]'):
   href=urllib.parse.urljoin(row['final_url'],a.get('href',''));host=urllib.parse.urlsplit(href).hostname
   if host in ('youssefyouyou.com','www.youssefyouyou.com'):row['destinations'].append({'url':href,'anchor':a.get_text(' ',strip=True)[:180],'rel':a.get('rel',[])})
  row['status']='verified_public_anchor' if row['destinations'] else 'no_anchor_found_in_sampled_page'
 except Exception as e:row['error']=type(e).__name__+': '+str(e)[:140]
 return row
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:rows=list(pool.map(get,urls))
(out/'backlink-sample.json').write_text(json.dumps(rows,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
print(json.dumps({'sampled_pages':len(rows),'verified_referring_domains':sorted({urllib.parse.urlsplit(r['source_url']).hostname for r in rows if r['destinations']}),'unreachable':sum('error' in r for r in rows),'note':'Sample only, not a full backlink index. Outbound portfolio social links are excluded.'}))
cases=json.loads((root/'frontend/content/case-studies.json').read_text(encoding='utf-8'))['projects']
checks=[]
for p in cases:
 missing=[]
 for lang in ('en','fr','ar'):
  for field in ('context','solution','role','workflows','capabilities','limitations'):
   if not p['locales'][lang].get(field):missing.append(lang+':'+field)
 images=[i for i in p['gallery'] if i['publicationApproved']]
 missing_files=[i['src'] for i in images if not (root/'frontend/public'/i['src'].lstrip('/')).is_file()]
 checks.append({'slug':p['slug'],'classification':p['classification'],'approved_screenshots':len(images),'missing_content':missing,'missing_files':missing_files,'related_services':p['relatedServices']})
(out/'case-audit.json').write_text(json.dumps(checks,indent=2)+'\n',encoding='utf-8')
print(json.dumps({'cases':len(checks),'screenshots':sum(c['approved_screenshots'] for c in checks),'missing_content':sum(len(c['missing_content']) for c in checks),'missing_image_files':sum(len(c['missing_files']) for c in checks)}))
