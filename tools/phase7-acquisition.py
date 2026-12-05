"""Turn verified public research into private, unsent opportunity/proposal preparation."""
import argparse,datetime,html,json,pathlib,sqlite3,urllib.parse,uuid,re
REPO=pathlib.Path(__file__).resolve().parents[1]
def prepare(folder):
 folder=folder.resolve()
 if folder==REPO or REPO in folder.parents:raise ValueError('Private acquisition output must remain outside Git')
 rows=json.loads((folder/'prospects-rechecked.json').read_text(encoding='utf-8'))
 if any(not re.fullmatch(r'[A-Za-z0-9_-]{1,64}',r['id']) for r in rows):raise ValueError('Safe research identifiers required')
 for r in rows:
  if r['id']=='YY4-004':r.update(industry='Travel / excursions',hypothesis='Explore excursion inquiry assignment and follow-up; existing tools and pain are unconfirmed.',scope='One excursion inquiry/status workflow; exclude booking engine, payments and availability synchronization.')
  if r['id']=='YY4-009':r.update(industry='Creative / digital agency',offer='Agency delivery support',hypothesis='Explore a scoped development subcontract after confirming agency interest; no equipment-rental workflow assumed.',scope='One agreed web feature or delivery milestone; exclude full-time employment and undefined end-client commitments.')
  if r['id']=='YY4-055':r['industry']='Printing'
  if r['id'] in ('YY4-013','YY4-014'):
   # Verified public contact text, not inferred from the company name.
   capture=' '.join((folder/'captures'/p['capture']).read_text(encoding='utf-8') for p in r['pages'] if p.get('capture'))
   if 'Rabat' in capture:r['city']='Rabat';r['city_evidence']=[{'city':'Rabat','source':r['contact_channel'],'basis':'explicit public contact address text'}]
  score=30+(20 if r['segment']=='Moroccan business' else 0)+(12 if r['city_evidence'] else 0)+(8 if r['public_business_emails'] else 0)+(5 if r['public_business_phones'] else 0)
  if r['id']=='YY4-008':score+=40
  if r['offer']=='Technical Fix Sprint':score+=35
  if r['industry'] in ('Vehicle rental','Events / equipment rental','Travel / hospitality','Printing'):score+=10
  if r['city'] in ('Nador','Al Aaroui'):score+=8
  if r['exclusion_signals']:score-=100
  r['research_priority_score']=score;r['score_meaning']='Public evidence/service fit prioritization, not buying probability or sales qualification'
  r['personalized_drafts']={}
  url=r['evidence_url'];name=r['business'];industry=r['industry'];observation=r['observation']
  topic={'en':'a bounded inquiry-to-status workflow','fr':'un parcours limité de demande et de suivi','ar':'مسار محدد للاستفسارات ومتابعتها'}
  if r['offer']=='Agency delivery support':topic={'en':'one scoped web-development milestone as an independent agency partner','fr':'une étape de développement web en sous-traitance indépendante','ar':'مرحلة تطوير ويب محددة كشريك تقني مستقل للوكالة'}
  if r['offer']=='Technical Fix Sprint':topic={'en':'a small confirmed contact-detail correction and mobile/keyboard verification','fr':'une correction ciblée des coordonnées après confirmation et une vérification mobile/clavier','ar':'تصحيح بيانات التواصل بعد التأكيد والتحقق من استعمالها بالهاتف ولوحة المفاتيح'}
  for locale in ('en','fr','ar'):
   profile='https://www.youssefyouyou.com/cv/youssef-youyou-professional-profile-'+locale+'.pdf'
   if locale=='en':text=f"Hello {name} team, I reviewed your public page ({url}) for your {industry} activity. My dated source note, retained in its original language, is: {observation} If a related improvement is useful, I can scope {topic[locale]}. I have not inspected your internal tools and am not assuming a missing system or lost revenue. Would a short discovery conversation be relevant? Independent consultancy profile: {profile} — Youssef, YoussefYouyou."
   elif locale=='fr':text=f"Bonjour l’équipe {name}, j’ai consulté votre page publique {url}. Observation sourcée : {observation} Si ce sujet est utile pour vous, je peux cadrer {topic[locale]}. Je n’ai pas examiné vos outils internes et ne suppose ni système manquant ni perte de chiffre d’affaires. Un court échange de découverte serait-il pertinent ? Profil de conseil indépendant : {profile} — Youssef, YoussefYouyou."
   else:text=f"مرحباً بفريق {name}، راجعت صفحتكم العامة {url} المرتبطة بنشاطكم. الملاحظة المصدرية محفوظة بلغتها الأصلية: «{observation}». إذا كان الموضوع مناسباً، يمكننا تحديد {topic[locale]}. لم أفحص أدواتكم الداخلية ولا أفترض غياب نظام أو خسارة إيرادات. هل يناسبكم لقاء قصير لفهم الاحتياجات؟ الملف المهني للاستشارات المستقلة: {profile} — يوسف، YoussefYouyou."
   r['personalized_drafts'][locale]={'text':text,'status':'DRAFT - NOT SENT','owner_approval':False,'recipient_channel_eligibility':'UNCONFIRMED','followup':'Only after owner approval and lawful/appropriate recipient route; stop on refusal; max2 follow-ups'}
 ranked=sorted(rows,key=lambda r:(-r['research_priority_score'],r['id']));top=ranked[:20]
 folder.joinpath('prospects-prepared.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
 folder.joinpath('top-20-review.json').write_text(json.dumps(top,ensure_ascii=False,indent=2),encoding='utf-8')
 db=sqlite3.connect(folder/'phase7-sales.sqlite');db.execute('CREATE TABLE IF NOT EXISTS prospects(id TEXT PRIMARY KEY,company TEXT NOT NULL,country TEXT,city TEXT,industry TEXT,website TEXT,evidence_url TEXT,rechecked_at TEXT,priority INTEGER,sales_qualified INTEGER NOT NULL CHECK(sales_qualified=0),outreach_approved INTEGER NOT NULL CHECK(outreach_approved=0),private_record_json TEXT NOT NULL)')
 # Preserve excluded research in its private audit file, not the active prospect table.
 active={r['id'] for r in rows}
 for (old_id,) in db.execute('SELECT id FROM prospects').fetchall():
  if old_id not in active:db.execute('DELETE FROM prospects WHERE id=?',(old_id,))
 with db:
  for r in rows:db.execute('INSERT OR REPLACE INTO prospects VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',(r['id'],r['business'],r['country'],r['city'],r['industry'],r['website'],r['evidence_url'],r['rechecked_at'],r['research_priority_score'],0,0,json.dumps(r,ensure_ascii=False)))
 proposals=folder/'top-20-proposals'/('batch-'+uuid.uuid4().hex[:10]);proposals.mkdir(parents=True,exist_ok=False)
 (folder/'current-proposal-batch.txt').write_text(str(proposals)+'\n',encoding='utf-8')
 contact=json.loads((REPO/'frontend/content/professional-contact.json').read_text(encoding='utf-8'))
 labels={
 'en':('Discovery proposal - DRAFT / NOT ISSUED','Public observation (original source language)','Possible scope - subject to discovery','Exclusions and acceptance','Private planning range','Next step','No internal system audit or confirmed buying need. No invoice, contract, payment request or start date is issued. Legal/payment activation: PENDING OWNER VERIFICATION.','Written scope → prototype/review → tests and agreed acceptance → documentation/handover. Exclude payment processing, full ERP replacement, unlimited integrations and unsupported revenue promises. Proposed milestones50/50 only after an approved agreement. Proposed defect support14days; response windows/capacity require agreement.'),
 'fr':('Proposition de découverte - BROUILLON / NON ÉMIS','Observation publique (langue de la source)','Périmètre possible - après découverte','Exclusions et recette','Fourchette privée de préparation','Prochaine étape','Aucun audit interne ni besoin d’achat confirmé. Aucun devis émis, contrat, appel de fonds ou date de démarrage. Activation juridique et paiement : PENDING OWNER VERIFICATION.','Périmètre écrit → prototype et revue → tests et recette convenue → documentation et transfert. Hors paiement, remplacement ERP complet, intégrations illimitées et promesses de revenus. Étapes50/50 proposées seulement après accord approuvé. Support défauts14jours proposé ; délais de réponse et capacité à convenir.'),
 'ar':('مقترح لفهم الاحتياجات - مسودة غير صادرة','الملاحظة العامة بلغة المصدر','نطاق محتمل بعد فهم الاحتياجات','الاستثناءات والقبول','نطاق تقديري خاص للتحضير','الخطوة التالية','لم يتم فحص الأنظمة الداخلية أو تأكيد نية الشراء. لا يصدر هذا المستند عرضاً ملزماً أو عقداً أو طلب دفع أو موعد بدء. التحقق القانوني والدفع: PENDING OWNER VERIFICATION.','نطاق مكتوب ثم نموذج ومراجعة واختبارات وقبول متفق عليه ثم توثيق وتسليم. لا يشمل معالجة المدفوعات أو استبدال ERP كامل أو تكاملات غير محدودة أو ضمان الإيرادات. اقتراح50/50 بعد اتفاق معتمد فقط. دعم عيوب مقترح14يوماً؛ آجال الرد والقدرة التشغيلية تتطلب اتفاقاً.')}
 for rank,r in enumerate(top,1):
  for locale in ('en','fr','ar'):
   t=labels[locale];esc=lambda x:html.escape(str(x),quote=True);range_=r['proposed_quote_range_mad'];paragraph=r['personalized_drafts'][locale]['text']
   text=f'''<!doctype html><html lang="{locale}" dir="{'rtl' if locale=='ar' else 'ltr'}"><meta charset="utf-8"><title>{esc(r['business'])} | {esc(t[0])}</title><style>body{{font:16px/1.7 Arial;margin:40px auto;max-width:850px;padding:20px;background:#fcfaf8;color:#163c33}}h1{{color:#024b33}}a{{color:#024b33}}.draft{{padding:12px;border:2px solid #9a742c}}h2{{font-size:20px}}.latin{{unicode-bidi:isolate;direction:ltr}}</style><header>{esc(contact['brand'])} | {esc(contact['email'])}</header><h1>{esc(t[0])}</h1><p>{rank}. {esc(r['business'])} · {esc(r['id'])}</p><p class="draft">{esc(t[6])}</p><h2>{esc(t[1])}</h2><p>{esc(r['observation'])}</p><a href="{esc(r['evidence_url'])}">{esc(r['evidence_url'])}</a><h2>{esc(t[2])}</h2><p>{esc(r['scope'])}</p><p>{esc(r['hypothesis'])}</p><h2>{esc(t[3])}</h2><p>{esc(t[7])}</p><h2>{esc(t[4])}</h2><p>{range_['min']} - {range_['max']} MAD. DRAFT / NONBINDING / {esc(r['price_basis'])}. EUR / USD: independent quotation pending; no conversion.</p><h2>{esc(t[5])}</h2><p>{esc(paragraph)}</p><a href="{esc(r['profile_attachments'][locale])}">{esc({'en':'Professional consultancy profile','fr':'Profil professionnel de conseil','ar':'الملف المهني للخدمات الاستشارية'}[locale])}</a></html>'''
   (proposals/f'{rank:02d}-{r["id"]}-{locale}.html').write_text(text,encoding='utf-8')
 summary={'records':len(rows),'distinct_domains':len({urllib.parse.urlsplit(r['website']).hostname for r in rows}),'top_review_opportunities':len(top),'multilingual_message_drafts':len(rows)*3,'personalized_proposal_drafts':len(top)*3,'proposal_batch':str(proposals),'with_published_email':sum(bool(r['public_business_emails']) for r in rows),'with_phone':sum(bool(r['public_business_phones']) for r in rows),'with_city_source':sum(bool(r['city_evidence']) for r in rows),'sales_qualified':0,'outreach_sent':0,'accepted_projects':0,'verified_payments':0}
 (folder/'preparation-summary.json').write_text(json.dumps(summary,indent=2)+'\n',encoding='utf-8');print(json.dumps(summary));db.close()
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--private-folder',type=pathlib.Path,required=True);prepare(p.parse_args().private_folder)
