"""Generate reviewable commercial evidence documents from existing approved public case data."""
from pathlib import Path
import datetime,json
root=Path(__file__).resolve().parents[1];out=root/'docs/phase-7';out.mkdir(exist_ok=True)
cases=json.loads((root/'frontend/content/case-studies.json').read_text(encoding='utf-8'))['projects']
packages=json.loads((root/'frontend/content/service-packages.json').read_text(encoding='utf-8'))
master=Path('C:/Users/youssef/.codex/attachments/5cde398f-ae8f-4119-96a0-e95506e65cea/Pasted text.txt').read_text(encoding='utf-8')
(out/'00-MASTER-MISSION.md').write_text(master+'''\n\n## Owner steering - 5 December 2026

Legal registration and administrative verification are deferred to7-13December2026. Live legal/payment activation remains **PENDING OWNER VERIFICATION**, without blocking independent preparation. Paddle preparation is restricted to eligible software/SaaS and isolated sandbox validation. Domestic/international bank transfers are the separate service-payment route. Existing ERPlus Paddle functionality must not be modified. No real charge, issued invoice, signed contract or external profile publication is authorized.

Owner-reported GSC property: `sc-domain:youssefyouyou.com`;20web clicks,45indexed/97non-indexed pages; apex sitemap success, submitted9July/last read18July2026,60discovered pages; one Laravel/Vite article showed281%impressions growth over an unspecified displayed comparison period. These are owner-supplied observations, not independently authenticated by this execution. Current public crawl148pages is a different population/time. Do not infer six missing pages or classify all97exclusions as errors.

See FINAL-REPORT.md for verified work, actual measurements and remaining blockers. Numeric quality targets are objectives, not self-awarded outcomes. No outreach or sale is claimed.
''',encoding='utf-8')
text='''# Commercial credibility and case-study evidence

Seven existing genuine case studies were audited against business context, solution, implementation, approved screenshots, stack, delivery scope, evidence limitations and relevant inquiry links. The current catalog has25approved screenshots; all image files exist and all seven cases have complete EN/FR/AR context/solution/workflow/evidence fields. This is an evidence audit, not new client-outcome measurement. Original assets and classifications are preserved. RiFiTV has one authentic capture rather than fabricated additional material; TeleNador remains a local prototype because its public domain is unavailable.

The following commercial briefs organize existing verified scope for proposals and conversations. They do not reclassify product demos as paid customer engagements.
'''
for p in cases:
 t=p['locales']['en'];text+=f"\n## {p['title']}\n\n**Classification:** {p['classification']}. **Actual status:** {t['status']}.\n\n**Business problem:** {t['context']}\n\n**Solution:** {t['solution']}\n\n**Contribution and delivery scope:** {t['role']}\n\n**Implemented/observed functionality:**\n\n"+'\n'.join('- '+w['title']+': '+w['text'] for w in t['workflows'])+f"\n\n**Stack:** {', '.join(p['stack'])}.\n\n**Verified result:** {t['capabilities']}\n\n**Result boundary:** {t['limitations']}\n\n**Authentic evidence:**\n\n"+'\n'.join(f"- [{i['label']['en']}](../../frontend/public{i['src']}) - {i['environment']}, captured{i['capturedAt']}. {i['caption']['en']}" for i in p['gallery'] if i['publicationApproved'])+f"\n\n**Case page:** https://www.youssefyouyou.com/projects/{p['slug']}. **Relevant services:** "+', '.join('https://www.youssefyouyou.com/services/'+s for s in p['relatedServices'])+'. The existing case-page inquiry CTA routes to the appropriate scoped project flow.\n'
text+='''
## Five demonstration scripts - prepared, not recorded/published

Each video is90-120seconds, with captions and localized EN/FR/AR narration before recording. Use only authorized public pages or isolated fictional data. Hide browser/account identifiers, server addresses, personal records and secrets. Do not display a live invoice issue/payment button or imply a sale from a demo. End on the relevant case page and “Discuss a similar project”.

1. **ERPlus: from disconnected records to a company workspace.** 0-15s: “When people, stock and tasks live in separate files, context gets scattered.” Show the real marketing page.15-45s: show seeded company dashboard and inventory records, narrating Laravel API/React workspace.45-75s: follow one fictional stock item to its warehouse movement, then one project task.75-100s: explain company/role boundaries and scope; explicitly label demo payroll uncalculated and finance records unpaid.100-115s: “This demonstrates implementation, not customer adoption or certified accounting. Let’s scope one workflow for your business.”
2. **Invoix: customer context to a document draft.** 0-15s: explain repeated customer/item entry as a general business challenge, not an observed customer loss.15-40s: show the isolated fictional client directory.40-70s: select a catalog item and inspect an existing document preparation screen; keep DRAFT visible.70-95s: explain line items, client context and remaining compliance/currency work.95-110s: link the case; no real issue, print-as-receipt, payment or tax-compliance claim.
3. **AyaKantana: a clear bilingual professional presence.** 0-15s: introduce the delivered public website and approved identity.15-45s: homepage message and project storytelling.45-75s: switch French/English and inspect one actual project/About route on desktop/mobile.75-100s: explain content-managed structure and accessible navigation.100-115s: “Delivered live; no conversion/recruitment uplift is measured.” CTA for a professional website.
4. **Youssef Control: an inventory before operations.** 0-15s: explain the need to organize hosted assets.15-45s: isolated demo login, inventory and component context.45-75s: show one fictional site and its records.75-100s: clearly label all dashboard metrics mock; do not invoke terminal, deployment or real server actions.100-115s: discuss a scoped internal tool with documented permissions.
5. **TeleNador: Arabic editorial reading with an honest release boundary.** 0-15s: describe Arabic/regional content organization.15-45s: local seeded article, category and region views.45-75s: mobile RTL navigation and article links.75-100s: explain inspected editorial implementation separately from exercised public reading; publishing/import/MFA still need end-to-end checks.100-115s: label local prototype, public domain unavailable; CTA for a scoped editorial platform.

## Genuine testimonial request drafts - no messages sent

- EN: “Would you share an honest short account of the work delivered and what it was like to collaborate? Please mention what worked and anything we could improve. Publication is optional. I will ask you to approve the exact wording, name/logo and channels separately before sharing anything.”
- FR: « Accepteriez-vous de décrire honnêtement le travail livré et notre collaboration, en indiquant les points positifs et ce qui pourrait être amélioré ? La publication est facultative. Je vous ferai valider séparément le texte exact, le nom/logo et les canaux avant tout partage. »
- AR: « هل ترغبون في مشاركة وصف صادق للعمل الذي تم تسليمه وتجربة التعاون، بما في ذلك ما نجح وما يمكن تحسينه؟ النشر اختياري. سأطلب موافقتكم على النص الدقيق والاسم أو الشعار وقنوات النشر بشكل منفصل قبل مشاركة أي شيء. »

Workflow: verify an actual delivered engagement and acceptance → owner approves a specific request/recipient/channel → client supplies unedited feedback → draft exact excerpt → obtain separate quote/identity/logo/screenshot/channel consent → store dated approval privately → publish only the approved scope after owner authorization → honor withdrawal. No review incentives, rating pressure, invented quotations or automatic testimonial schema. AyaKantana case publication approval is not automatically testimonial consent. Products/internal tools have no presumed customer referee. The private workflow database includes reference-permission records; no recipient is seeded as having approved a testimonial.
'''
(out/'01-COMMERCIAL-CREDIBILITY.md').write_text(text,encoding='utf-8')
text='''# Service packages and quotation routing

Seven scope guides are prepared in EN/FR/AR and integrated as accessible expandable details within the existing pricing page. Existing eleven public offers and numeric prices are unchanged. No major redesign, new public pricing promise or checkout. The authoritative scope file is `frontend/content/service-packages.json`.

| Package | Existing indicative price basis | Milestone proposal |
|---|---|---|
| Professional website | Existing business offer4500MAD+ for up to5scoped pages; simpler published landing/local offers remain1000/2500MAD+ | Discovery/scope; review; accepted release/handover |
| Custom business application | Existing internal-tool starting point5000MAD+; modules separately scoped | Workflow/permissions; working increment; UAT/handover |
| AI automation | Custom quotation; no approved numeric public floor | Sample/workflow; human-reviewed prototype; failure tests |
| ERP/CRM | Custom quotation for one bounded department/module, not a full enterprise ERP | Domain discovery; module review; reconciliation/access tests |
| SaaS MVP | Existing15000MAD+ scoped product starting point | Core journey; accounts/access; tested release |
| Agency subcontracting | Custom quotation per milestone/capacity block | Agency brief; code review; agreed handover |
| Monthly maintenance | Custom quotation; do not reuse SEO1500MAD/month as a generic maintenance price | Asset/scope agreement; monthly checklist; report/review |

EUR/USD books remain independently quoted, never automatic conversions. Private prospect planning ranges are draft assumptions, not approved offers or verified willingness to pay. Actual capacity and start dates remain unconfirmed.

Each public package details deliverables, exclusions and acceptance criteria. Common terms are explicitly proposals: written discovery/scope → implementation/review → acceptance/handover; deposit/final balance by agreement. Proposed14-day defect handover period is limited to reproducible accepted-scope defects; no24/7 or unlimited support commitment. Maintenance uses its own monthly checklist and agreed response windows. Final contracts must specify hours, response/severity, backup ownership, dependencies, IP transfer, changes, cancellation, taxes and dispute terms before issue.

Quotation links preserve service preselection and append an allowlisted package identifier. The existing contact form displays that package and saves its identity through the existing `estimate_summary` field; it does not trust a URL price, create an invoice, add a migration or change mail transport. Actual inquiries continue to persist in Laravel’s existing CRM and its normal notification path. Research-only prospects remain separate and never become invented incoming leads. No-JS users retain real links and the established email fallback. Consent analytics does not receive customer/financial contents.
'''
(out/'02-SERVICE-PACKAGES.md').write_text(text,encoding='utf-8')
print(json.dumps({'case_briefs':len(cases),'video_scripts':5,'testimonial_languages':3,'service_packages':len(packages['packages'])}))
