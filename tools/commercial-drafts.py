#!/usr/bin/env python3
"""Generate review-only commercial HTML. No issue/send/sign/payment capability."""
import argparse,datetime,decimal,html,json,pathlib,uuid

CONTACT=json.loads((pathlib.Path(__file__).resolve().parents[1]/"frontend/content/professional-contact.json").read_text(encoding="utf8"))
KINDS={
 'quotation':('Quotation','Devis','عرض سعر'),
 'proforma':('Proforma invoice','Facture proforma','فاتورة أولية'),
 'deposit':('Deposit invoice draft','Projet de facture d’acompte','مسودة فاتورة تسبيق'),
 'final':('Final invoice draft','Projet de facture finale','مسودة فاتورة نهائية'),
 'receipt':('Payment receipt draft','Projet de reçu de paiement','مسودة إيصال دفع'),
 'agreement':('Service agreement draft','Projet de contrat de services','مسودة اتفاقية خدمات'),
 'acceptance':('Delivery and acceptance draft','Projet de livraison et recette','مسودة التسليم والقبول'),
 'legal':('Legal notice and terms draft','Projet de mentions légales et conditions','مسودة الإشعار القانوني والشروط'),
}
COPY=[
 {'draft':'DRAFT — NOT ISSUED — NOT A PAYMENT REQUEST','pending':'Legal registration, tax treatment and payment details await verification. This document records no accepted contract or received payment.','customer':'Customer / project','scope':'Scope and acceptance criteria','money':'Proposed amounts','terms':'Review terms','body':'Scope, deliverables, exclusions, milestones, access responsibilities, confidentiality, intellectual property transfer, support, cancellation and dispute terms require written owner/client agreement. Proposed milestone model: 50% after a verified agreement, 50% after agreed acceptance; this is a draft only. No guaranteed revenue, rankings or automatic acceptance.','sign':'Owner review and client approval: pending. No signature.','tax':'Tax treatment: UNVERIFIED; no tax or exemption asserted.','paid':'Payment verification: NOT PERFORMED. No receipt has been issued.'},
 {'draft':'BROUILLON — NON ÉMIS — AUCUNE DEMANDE DE PAIEMENT','pending':'Immatriculation, fiscalité et coordonnées de paiement à vérifier. Aucun contrat accepté ni paiement reçu n’est attesté.','customer':'Client / projet','scope':'Périmètre et critères de recette','money':'Montants proposés','terms':'Conditions à examiner','body':'Périmètre, livrables, exclusions, étapes, accès, confidentialité, transfert de propriété intellectuelle, support, résiliation et litiges doivent être convenus par écrit. Proposition : 50 % après accord vérifié, 50 % après recette convenue ; brouillon uniquement. Aucun revenu ni classement garanti, aucune recette automatique.','sign':'Validation du propriétaire et accord du client : en attente. Aucune signature.','tax':'Régime fiscal : NON VÉRIFIÉ ; aucune taxe ni exonération affirmée.','paid':'Vérification du paiement : NON EFFECTUÉE. Aucun reçu émis.'},
 {'draft':'مسودة — غير صادرة — ليست طلب دفع','pending':'التسجيل القانوني والمعاملة الضريبية وبيانات الدفع قيد التحقق. لا تثبت هذه الوثيقة قبول عقد أو استلام مبلغ.','customer':'العميل / المشروع','scope':'النطاق ومعايير القبول','money':'المبالغ المقترحة','terms':'شروط للمراجعة','body':'يجب الاتفاق كتابة على النطاق والتسليمات والاستثناءات والمراحل والصلاحيات والسرية ونقل الملكية الفكرية والدعم والإلغاء وتسوية النزاعات. اقتراح أولي: 50٪ بعد اتفاق موثق و50٪ بعد القبول المتفق عليه؛ مسودة فقط. لا ضمان لإيرادات أو ترتيب بحث ولا قبول تلقائي.','sign':'مراجعة المالك وموافقة العميل: قيد الانتظار. دون توقيع.','tax':'المعاملة الضريبية غير متحققة؛ لا تأكيد لضريبة أو إعفاء.','paid':'لم يتم التحقق من الدفع. لم يصدر أي إيصال.'},
]
def generate(data,out):
 repo=pathlib.Path(__file__).resolve().parents[1];out=out.resolve()
 if out==repo or repo in out.parents:raise ValueError('Customer documents must be generated outside the public repository')
 currency=data.get('currency','MAD')
 if currency not in ('MAD','EUR','USD'):raise ValueError('Unsupported currency; no automatic FX conversion')
 amount=decimal.Decimal(str(data.get('proposed_amount','0')))
 if not amount.is_finite() or amount<0:raise ValueError('Invalid proposed amount')
 out.mkdir(parents=True,exist_ok=True)
 escaped=lambda value:html.escape(str(value),quote=True)
 contact_links=' · '.join(f'<a href="{html.escape(p["url"],quote=True)}">{html.escape(p["name"])}</a>' for p in CONTACT['profiles'])
 if CONTACT['whatsapp']['enabled']:contact_links+=' · <a href="'+html.escape(CONTACT['whatsapp']['url'],quote=True)+'">WhatsApp</a>'
 reference='DRAFT-'+datetime.date.today().strftime('%Y')+'-'+uuid.uuid4().hex[:10].upper()
 for kind,names in KINDS.items():
  for i,locale in enumerate(('en','fr','ar')):
   c=COPY[i];title=names[i]
   text=f'''<!doctype html><html lang="{locale}" dir="{'rtl' if locale=='ar' else 'ltr'}"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>{title} — {reference}</title><style>body{{font:16px/1.7 Arial,sans-serif;color:#123c30;margin:40px;max-width:850px}}a{{color:#024b33;text-decoration:underline}}header{{border-bottom:3px solid #024b33;padding-bottom:15px}}img{{width:70px;float:inline-end}}.draft{{background:#fff4d6;color:#684500;padding:12px;border:1px solid #c39931}}h1{{font-size:28px}}h2{{font-size:19px}}footer{{border-top:1px solid #bbb;margin-top:30px}}@media print{{body{{margin:15mm}}.draft{{border:2px solid #8c6210}}}}</style><header><img src="{CONTACT['website']}brand/yy-email-mark.png" alt="{CONTACT['brand']}"><strong>{CONTACT['brand']}</strong><br>Software consultancy · <a href="mailto:{CONTACT['email']}">{CONTACT['email']}</a><br><a href="tel:{CONTACT['telephone']}">{CONTACT['telephoneDisplay']}</a> · <a href="{CONTACT['website']}">{CONTACT['website']}</a><br>{contact_links}</header><h1>{title}</h1><p class="draft">{c['draft']}</p><p>{reference} · {datetime.date.today().isoformat()}</p><p>{c['pending']}</p><h2>{c['customer']}</h2><p>{escaped(data.get('customer','[OWNER TO VERIFY]'))}<br>{escaped(data.get('project','[SCOPE TO VERIFY]'))}</p><h2>{c['scope']}</h2><p>{escaped(data.get('scope','[DELIVERABLES / EXCLUSIONS / ACCEPTANCE CRITERIA TO COMPLETE]'))}</p><h2>{c['money']}</h2><p>{amount:,.2f} {currency} · {c['tax']}</p><p>{c['paid']}</p><h2>{c['terms']}</h2><p>{c['body']}</p><p>{c['sign']}</p><footer>Registration / tax ID / address / bank details: [UNVERIFIED — DO NOT ISSUE]<br>Private owner review only.</footer></html>'''
   (out/f'{reference}-{kind}-{locale}.html').write_text(text,encoding='utf8')
 ledger={'draft_reference':reference,'state':'owner_review_required','currency':currency,'proposed_amount':str(amount),'invoice_number':None,'legal_verified':False,'payment_account_verified':False,'contract_accepted':False,'payment_verified':False,'outreach_authorized':False}
 (out/f'{reference}-workflow.json').write_text(json.dumps(ledger,indent=2),encoding='utf8')
 return reference
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--input',type=pathlib.Path,required=True);p.add_argument('--output',type=pathlib.Path,required=True);a=p.parse_args()
 print(generate(json.loads(a.input.read_text(encoding='utf8')),a.output))
