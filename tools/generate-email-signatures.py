"""Prepare owner-importable signatures; never configure a mailbox or send a message."""
import pathlib,json,html,argparse
root=pathlib.Path(__file__).resolve().parents[1];contact=json.loads((root/'frontend/content/professional-contact.json').read_text(encoding='utf8'))
p=argparse.ArgumentParser();p.add_argument('--output',required=True,type=pathlib.Path);out=p.parse_args().output.resolve()
if out==root or root in out.parents:raise ValueError('Personal signature previews must stay outside the public repository')
out.mkdir(parents=True,exist_ok=True)
for locale,role in [('en','Software & AI Consultancy'),('fr','Conseil en logiciels et IA'),('ar','استشارات البرمجيات والذكاء الاصطناعي')]:
 links=[('mailto:'+contact['email'],contact['email']),('tel:'+contact['telephone'],contact['telephoneDisplay']),(contact['website'],contact['website'])]+[(x['url'],x['name']) for x in contact['profiles']]
 if contact['whatsapp']['enabled']:links.append((contact['whatsapp']['url']+'?text='+__import__('urllib.parse',fromlist=['quote']).quote(contact['whatsapp']['messages'][locale]),'WhatsApp'))
 anchors=' · '.join(f'<a href="{html.escape(url,quote=True)}" style="color:#024b33;text-decoration:underline;">{html.escape(label)}</a>' for url,label in links)
 text=f'<!doctype html><html lang="{locale}" dir="{"rtl" if locale=="ar" else "ltr"}"><meta charset="utf-8"><body><table role="presentation" style="font:13px/1.7 Arial,Tahoma,sans-serif;color:#163d30;max-width:560px;border-top:3px solid #c69540;"><tr><td style="padding:12px;"><img src="{contact["website"]}brand/yy-email-mark.png" alt="{contact["brand"]}" width="72" style="background:#00100d;padding:8px;border-radius:6px;"><br><b>{contact["person"]}</b><br>{contact["brand"]} · {role}<br>{anchors}</td></tr></table></body></html>'
 (out/f'signature-{locale}.html').write_text(text,encoding='utf8');(out/f'signature-{locale}.txt').write_text(contact['person']+'\n'+contact['brand']+' — '+role+'\n'+'\n'.join(label+' — '+url for url,label in links),encoding='utf8')
print('Prepared EN/FR/AR signatures at '+str(out))
