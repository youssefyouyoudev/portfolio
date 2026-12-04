# Pricing review and owner decisions

| Existing offer | Preserved MAD starting point |
|---|---:|
| Professional landing page | 1,000+ |
| Local business presence | 2,500+ |
| Business website | 4,500+ |
| Dashboard / internal tool | 5,000+ |
| SaaS MVP | 15,000+ |
| SEO/content improvements | 1,500+/month |

Automation, API integration, mobile apps, maintenance and agency work are visible custom-quote offers. Maintenance is a recurring scope but has no unapproved monthly number. USD/EUR are separate price books and remain quote-only. No exchange-rate conversion or suggested brief price was silently published.

Each card defines a first scope. The page explicitly separates hosting, domain, subscriptions, payment-provider fees, external APIs, licenses and extra revisions. Original landing-page two revision rounds are preserved; other revisions are agreed in the written scope. Device testing, store ownership, support windows, provider dependencies and handover are defined before a binding quotation.

The existing public Settings key `consultancy_price_books` controls approved numeric overrides. Its value is an object with `MAD`, `USD`, `EUR` arrays; each item has an existing offer `id`, `amount` (number or null), and `approved:true`. IDs: `landing`, `local`, `business`, `dashboard`, `saas`, `seo`, `automation`, `api`, `mobile`, `maintenance`, `agency`. Invalid/unapproved values fall back to the preserved default, independently per currency. Do not publish a number merely to fill a card.

Before approving future numbers, review: actual delivery hours and margin; support capacity; included pages/modules/revisions; tax/legal treatment; recurring vs one-time; third-party costs; independent EUR/USD positioning; and the exact owner-approved Settings payload. Price approval is separate from release approval. The current release changes no approved numeric amount.

Create/update this Settings entry with group `consultancy` and `is_public:true`. Approved overrides may also supply an English `name`/`scope` and complete French/Arabic `translations` (each with `name` and `scope`); invalid/incomplete translations retain the reviewed defaults. No offer ID or currency conversion is invented by the editor.
