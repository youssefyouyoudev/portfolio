# Service packages and quotation routing

Seven scope guides are prepared in EN/FR/AR and integrated as accessible expandable details within the existing pricing page. Existing eleven public offers and numeric prices are unchanged. No major redesign, new public pricing promise or checkout. The authoritative scope file is `frontend/content/service-packages.json`.

| Package | Existing indicative price basis | Milestone proposal |
|---|---|---|
| Professional website | Existing business offer 4500 MAD+ for up to 5 scoped pages; simpler published landing/local offers remain 1000/2500 MAD+ | Discovery/scope; review; accepted release/handover |
| Custom business application | Existing internal-tool starting point 5000 MAD+; modules separately scoped | Workflow/permissions; working increment; UAT/handover |
| AI automation | Custom quotation; no approved numeric public floor | Sample/workflow; human-reviewed prototype; failure tests |
| ERP/CRM | Custom quotation for one bounded department/module, not a full enterprise ERP | Domain discovery; module review; reconciliation/access tests |
| SaaS MVP | Existing 15000 MAD+ scoped product starting point | Core journey; accounts/access; tested release |
| Agency subcontracting | Custom quotation per milestone/capacity block | Agency brief; code review; agreed handover |
| Monthly maintenance | Custom quotation; do not reuse SEO 1500 MAD/month as a generic maintenance price | Asset/scope agreement; monthly checklist; report/review |

EUR/USD books remain independently quoted, never automatic conversions. Private prospect planning ranges are draft assumptions, not approved offers or verified willingness to pay. Actual capacity and start dates remain unconfirmed.

Each public package details deliverables, exclusions and acceptance criteria. Common terms are explicitly proposals: written discovery/scope → implementation/review → acceptance/handover; deposit/final balance by agreement. Proposed 14-day defect handover period is limited to reproducible accepted-scope defects; no 24/7 or unlimited support commitment. Maintenance uses its own monthly checklist and agreed response windows. Final contracts must specify hours, response/severity, backup ownership, dependencies, IP transfer, changes, cancellation, taxes and dispute terms before issue.

Quotation links preserve service preselection and append an allowlisted package identifier. The existing contact form displays that package and saves its identity through the existing `estimate_summary` field; it does not trust a URL price, create an invoice, add a migration or change mail transport. Actual inquiries continue to persist in Laravel’s existing CRM and its normal notification path. Research-only prospects remain separate and never become invented incoming leads. No-JS users retain real links and the established email fallback. Consent analytics does not receive customer/financial contents.
