"""Read-only public-page research; private JSON output, no messages or form submissions."""
import argparse,concurrent.futures,datetime,hashlib,json,pathlib,re,time,urllib.parse,urllib.request,urllib.error
from bs4 import BeautifulSoup
REPO=pathlib.Path(__file__).resolve().parents[1]
def public_page(url):
 parsed=urllib.parse.urlsplit(url)
 if parsed.scheme not in ('https','http') or not parsed.hostname:raise ValueError('Public HTTP URL required')
 req=urllib.request.Request(url,headers={'User-Agent':'YoussefYouyou-CommercialResearch/1.0 (public business information; no submissions)','Accept':'text/html'})
 with urllib.request.urlopen(req,timeout=18) as r:
  data=r.read(1500000);return r.status,r.geturl(),data
def research(row,out):
 if not re.fullmatch(r'[A-Za-z0-9_-]{1,64}',row['id']):raise ValueError('Safe research identifier required')
 result=dict(row);result['rechecked_at']=datetime.datetime.now(datetime.timezone.utc).isoformat();result['pages']=[]
 emails={};phones={};cities=[];texts=[]
 urls=list(dict.fromkeys([row['evidence_url'],row['contact_channel']]))[:2]
 for url in urls:
  try:
   status,final,raw=public_page(url);s=BeautifulSoup(raw,'html.parser');text=s.get_text(' ',strip=True)
   for a in s.select('a[href]'):
    href=a.get('href','')
    if href.lower().startswith('mailto:'):
     address=urllib.parse.unquote(href[7:].split('?')[0]).strip()
     if re.fullmatch(r'[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+',address):emails[address]=final
    if href.lower().startswith('tel:'):
     number=urllib.parse.unquote(href[4:].split('?')[0]).strip()
     if re.fullmatch(r'[+\d(). \-]{6,35}',number):phones[number]=final
   for script in s.select('script[type="application/ld+json"]'):
    try:
     def walk(x):
      if isinstance(x,dict):
       if isinstance(x.get('addressLocality'),str):cities.append({'city':x['addressLocality'],'source':final})
       for v in x.values():walk(v)
      elif isinstance(x,list):
       for v in x:walk(v)
     walk(json.loads(script.string or script.get_text()))
    except (ValueError,TypeError):pass
   for x in s.select('script,style,svg,noscript'):x.decompose()
   text=s.get_text(' ',strip=True);texts.append(text)
   target=out/'captures'/f'{row["id"]}-{len(result["pages"])}.txt';target.parent.mkdir(exist_ok=True);target.write_text(text,encoding='utf-8')
   result['pages'].append({'requested':url,'final':final,'status':status,'title':s.title.get_text(strip=True) if s.title else None,'sha256':hashlib.sha256(raw).hexdigest(),'capture':target.name})
  except Exception as exc:result['pages'].append({'requested':url,'error':type(exc).__name__+': '+str(exc)[:160]})
  time.sleep(.15)
 all_text=' '.join(texts)
 result['public_business_emails']=[{'email':e,'source':s,'verification':'published mailto; mailbox delivery unverified'} for e,s in emails.items()]
 result['public_business_phones']=[{'telephone':p,'source':s} for p,s in phones.items()]
 result['city_evidence']=cities;result['city']=cities[0]['city'] if cities else 'UNVERIFIED - owner/source review required'
 result['partner_signals']=[m.group(0) for m in re.finditer(r'.{0,90}(?:freelanc\w*|partnership opportunities|become a partner|rejoignez notre r.seau).{0,130}',all_text,re.I)][:5]
 result['exclusion_signals']=[m.group(0) for m in re.finditer(r'.{0,60}(?:we do not outsource|no freelancers|no recruitment agencies|not accepting unsolicited).{0,120}',all_text,re.I)][:3]
 result['qualification_status']='Public business fit only; need/budget/authority/timing/consent UNCONFIRMED'
 result['outreach_approved']=False;result['sales_qualified']=False;result['sent_at']=None
 result['review_status']='needs manual review' if result['exclusion_signals'] or not texts else 'source rechecked; human fit review pending'
 result['proposed_quote_range_mad']=({'min':500,'max':1000} if row['offer']=='Technical Fix Sprint' else {'min':5000,'max':15000} if row['offer']=='Workflow Starter' else {'min':5000,'max':15000})
 result['price_basis']='Private nonbinding planning range only; no budget/capacity confirmation, no FX conversion, no issued offer'
 result['profile_attachments']={l:'https://www.youssefyouyou.com/cv/youssef-youyou-professional-profile-'+l+'.pdf' for l in ('en','fr','ar')}
 return result
def main():
 p=argparse.ArgumentParser();p.add_argument('--source',type=pathlib.Path,required=True);p.add_argument('--output',type=pathlib.Path,required=True);a=p.parse_args();out=a.output.resolve()
 if out==REPO or REPO in out.parents:raise ValueError('Private research must stay outside Git')
 out.mkdir(parents=True,exist_ok=True);rows=json.loads(a.source.read_text(encoding='utf-8'))
 with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:results=list(pool.map(lambda row:research(row,out),rows))
 (out/'prospects-rechecked.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
 print(json.dumps({'records':len(results),'distinct_domains':len({urllib.parse.urlsplit(r['website']).hostname for r in results}),'readable_sources':sum(any(p.get('status')==200 for p in r['pages']) for r in results),'with_published_email':sum(bool(r['public_business_emails']) for r in results),'sales_qualified':0,'sent':0}))
if __name__=='__main__':main()
