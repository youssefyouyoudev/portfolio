"""Create the public English CV from existing approved experience and shared contact data."""
import json,pathlib,sys,html
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,Table,TableStyle,Image,KeepTogether
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet,ParagraphStyle
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
root=pathlib.Path(__file__).resolve().parents[1];contact=json.loads((root/'frontend/content/professional-contact.json').read_text(encoding='utf8'));data=json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf8'))
pdfmetrics.registerFont(TTFont('YYArial','C:/Windows/Fonts/arial.ttf'));pdfmetrics.registerFont(TTFont('YYArialBold','C:/Windows/Fonts/arialbd.ttf'));pdfmetrics.registerFontFamily('YYArial',normal='YYArial',bold='YYArialBold')
green=colors.HexColor('#024b33');styles=getSampleStyleSheet();styles.add(ParagraphStyle(name='YY',fontName='YYArial',fontSize=9.5,leading=14,textColor=colors.HexColor('#163d30'),spaceAfter=7));styles.add(ParagraphStyle(name='YYHead',parent=styles['YY'],fontName='YYArialBold',fontSize=13,leading=18,textColor=green,spaceBefore=12,spaceAfter=8));styles.add(ParagraphStyle(name='YYName',parent=styles['YYHead'],fontSize=24,leading=28));styles.add(ParagraphStyle(name='YYSmall',parent=styles['YY'],fontSize=8,leading=12))
esc=lambda value:html.escape(str(value).replace(chr(8212),chr(45)).replace(chr(8211),chr(45)));para=lambda value,style='YY':Paragraph(value,styles[style]);link=lambda url,label:f'<link href="{esc(url)}" color="#024b33">{esc(label)}</link>'
target=root/'frontend/public/cv/youssef-youyou-cv.pdf';target.parent.mkdir(exist_ok=True)
doc=SimpleDocTemplate(str(target),pagesize=A4,rightMargin=42,leftMargin=42,topMargin=35,bottomMargin=35,title=f"{contact['person']} - Professional CV",author=contact['person'])
heading=Table([[para(esc(contact['person']),'YYName'),Image(str(root/'frontend/public/apple-touch-icon.png'),48,48)]],colWidths=[A4[0]-138,54]);heading.setStyle(TableStyle([('VALIGN',(0,0),(-1,-1),'MIDDLE'),('LEFTPADDING',(0,0),(-1,-1),0),('RIGHTPADDING',(0,0),(-1,-1),0)]))
story=[heading,para('Full-Stack Developer · Software &amp; AI Consultancy'),para(esc(data['profile']['location']))]
story+=[para(link(contact['website'],contact['website'])+' · '+link('mailto:'+contact['email'],contact['email'])+'<br/>'+link('tel:'+contact['telephone'],contact['telephoneDisplay']),'YYSmall')]
social=' · '.join(link(p['url'],p['name']) for p in contact['profiles'])
if contact['whatsapp']['enabled']:social+=' · '+link(contact['whatsapp']['url'],'WhatsApp')
story+=[para(social,'YYSmall'),para('Professional summary','YYHead'),para(esc(data['profile']['description'])),para('Technical skills','YYHead')]
for group,items in data['skills'].items():story.append(para('<b>'+esc(group)+':</b> '+esc(', '.join(items))))
story.append(para('Experience','YYHead'))
for item in data['experiences']:
 block=[para('<b>'+esc(item['role'])+'</b>'+(' - '+esc(item['company']) if item.get('company') else '')),para(esc(item['date'])+' · '+esc(item['location']),'YYSmall')]
 for point in item.get('points',[]):block.append(para('• '+esc(point)))
 story.append(KeepTogether(block));story.append(Spacer(1,4))
cases=json.loads((root/'frontend/content/case-studies.json').read_text(encoding='utf8'))['projects'];story.append(para('Selected engineering case studies','YYHead'))
for item in cases[:4]:
 text=item['locales']['en'];story.append(KeepTogether([para(link(contact['website']+'projects/'+item['slug'],item['title'])+' - '+esc(text['status'])),para(esc(text['summary']),'YYSmall')]))
story.append(para('Full case-study evidence, delivery status and scope notes are available on the portfolio.','YYSmall'))
def page_footer(canvas,doc):
 canvas.setStrokeColor(green);canvas.line(42,30,A4[0]-42,30);canvas.setFont('YYArial',8);canvas.setFillColor(green);canvas.drawString(42,19,contact['brand']+' · '+contact['email']);canvas.drawRightString(A4[0]-42,19,str(doc.page))
doc.build(story,onFirstPage=page_footer,onLaterPages=page_footer);print(str(target))
