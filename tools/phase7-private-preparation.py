from pathlib import Path
import importlib.util,json,sqlite3,urllib.parse
root=Path(__file__).resolve().parents[1]
base=Path('C:/Users/youssef/.codex/private-commercial/phase-7');base.mkdir(parents=True,exist_ok=True)
checklist={'status':'PENDING OWNER VERIFICATION','owner_review_window':'2026-12-07/2026-12-13','registration_verified':False,'payment_account_verified':False,'live_consultancy_payments':False,'items':[]}
for key in ('RNAE certificate and validation','Registered activity eligibility','Verified legal name and applicable identifiers','CDI competition confidentiality IP review','DGI tax/invoice wording and declaration schedule','CNSS coverage/contribution coordination','CNDP processing/foreign-transfer assessment','Domestic bank beneficiary and professional-use confirmation','International settlement fee/FX/repatriation route','Paddle seller/product/domain approval for eligible software only','Concrete owner project/capacity/terms approval'):
 checklist['items'].append({'requirement':key,'status':'PENDING','protected_evidence_reference':None,'reviewed_at':None})
target=base/'owner-action-checklist.json'
if not target.exists():target.write_text(json.dumps(checklist,indent=2)+'\n',encoding='utf-8')
bank={
'en':'''DRAFT - DO NOT SEND OR PAY
Bank transfer preparation for custom software / consulting / automation / agency services.
Beneficiary legal name: [VERIFY PRIVATELY]
Owner-controlled bank/account reference: [VERIFY PRIVATELY]
Domestic currency: MAD. International currency: [EUR/USD, VERIFY BANK ROUTE].
Quotation/contract/invoice reference: [UNISSUED DRAFT]
Amount, deposit/final reconciliation, due date and bank fee allocation: [AGREE IN APPROVED TERMS]
International documents and repatriation/FX evidence: [BANK TO CONFIRM]
Do not send funds until verified payment instructions are separately approved. A screenshot, browser redirect or draft receipt is not cleared payment.
''',
'fr':'''BROUILLON - NE PAS ENVOYER NI PAYER
Préparation du virement pour logiciel sur mesure / conseil / automatisation / sous-traitance.
Nom légal du bénéficiaire : [À VÉRIFIER EN PRIVÉ]
Référence du compte bancaire contrôlé par le propriétaire : [À VÉRIFIER EN PRIVÉ]
Devise nationale : MAD. Internationale : [EUR/USD, CIRCUIT BANCAIRE À CONFIRMER].
Référence du devis/contrat/facture : [BROUILLON NON ÉMIS]
Montant, rapprochement acompte/solde, échéance et frais : [CONDITIONS À APPROUVER]
Documents internationaux et preuve de rapatriement/change : [BANQUE À CONSULTER]
Aucun transfert avant validation séparée des instructions. Capture d’écran, redirection ou reçu brouillon ne prouvent pas un encaissement.
''',
'ar':'''مسودة - لا تُرسل ولا تدفع
تحضير التحويل البنكي لخدمات البرمجيات المخصصة والاستشارة والأتمتة والتعاقد مع الوكالات.
الاسم القانوني للمستفيد: [يُتحقق منه بشكل خاص]
مرجع الحساب البنكي الخاضع لتحكم المالك: [يُتحقق منه بشكل خاص]
العملة المحلية: MAD. الدولية: [EUR/USD، بعد تأكيد المسار البنكي].
مرجع العرض أو العقد أو الفاتورة: [مسودة غير صادرة]
المبلغ ومطابقة التسبيق والرصيد والأجل وتوزيع الرسوم: [شروط تحتاج إلى الموافقة]
وثائق التحويل الدولي وإثبات إرجاع العائدات وسعر الصرف: [تأكيد البنك مطلوب]
لا تحويل قبل التحقق والموافقة المنفصلة على التعليمات. لقطة شاشة أو إعادة توجيه أو إيصال مسودة لا تثبت استلام مبلغ فعلي.
'''}
for locale,text in bank.items():
 target=base/f'bank-instructions-{locale}.txt'
 if not target.exists():target.write_text(text,encoding='utf-8')
s=importlib.util.spec_from_file_location('commercial_drafts',root/'tools/commercial-drafts.py');m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
draft_dir=base/'document-drafts'
if not draft_dir.exists():m.generate({'customer':'[OWNER TO VERIFY]','project':'Phase7 project-specific review','scope':'Deliverables, exclusions, acceptance, milestones, support and capacity must be confirmed against the selected package. DRAFT ONLY.','currency':'MAD','proposed_amount':'0'},draft_dir)
db=sqlite3.connect('C:/Users/youssef/.codex/private-sales/phase-7/phase7-sales.sqlite')
if 'source_domain' not in [r[1] for r in db.execute('PRAGMA table_info(backlinks)')]:db.execute('ALTER TABLE backlinks ADD COLUMN source_domain TEXT')
rows=json.loads((root/'docs/phase-7/evidence/backlink-sample.json').read_text(encoding='utf-8'))
with db:
 for i,r in enumerate(rows):
  for j,d in enumerate(r['destinations']):db.execute('INSERT OR REPLACE INTO backlinks(id,source_url,destination_url,relevance,verified_at,status,rel,source_domain) VALUES(?,?,?,?,?,?,?,?)',(f'sample-{i}-{j}',r['source_url'],d['url'],r['relevance'],r['verified_at'],'VERIFIED_PUBLIC_ANCHOR',' '.join(d['rel']),urllib.parse.urlsplit(r['source_url']).hostname))
db.close()
print(json.dumps({'legal_checklist':'pending; no verified facts filled','bank_instruction_drafts':3,'commercial_html_drafts':len(list(draft_dir.glob('*.html'))),'live_payments':False}))
