# Pricing review — owner approval required for changes

The current public price list was present in `frontend/app/pricing/page.tsx`. These values are preserved in the central price book. This is not a claim that the prices are market averages or profitable for every scope.

| Offer | Existing MAD | Brief proposal MAD | Decision |
|---|---:|---:|---|
| Landing page | 1,000 | 1,500+ | Preserve 1,000+ until approved |
| Local business presence | 2,500 | Not directly equivalent | Preserve 2,500+ |
| Business website | 4,500 | 3,000+ | Preserve 4,500+; do not silently reduce price |
| Dashboard/internal tool | 5,000+ | 5,000+ | Preserve, quote modules separately |
| SaaS MVP | 15,000+ | 15,000+ | Preserve, core workflow only |
| SEO/content improvement | 1,500/month+ | No direct equivalent | Preserve, no ranking guarantees |
| Automation | Not a verified standalone old price | 2,500+ | Custom quotation pending scope and approval |
| AI integration | Not a verified standalone old price | 3,500+ | Custom quotation pending scope and approval |
| Technical audit | Not a verified standalone old price | 500+ | Separate paid audit from free preliminary review |
| Custom software | Scoped via internal-tool offer | 8,000+ | Do not infer equivalence; custom quotation |
| Maintenance / agency retainer | No verified equivalent | 500/month / 8,000/month | Custom quotation pending capacity and support coverage |

USD and EUR books are independent quotation books, not automatic currency conversions. All new international price hypotheses in the brief remain unapproved. The owner can approve specific offer amounts through the existing JSON Settings editor as documented in architecture.

Final quote must specify pages/modules, permissions, migration, integration/API costs, content, revision rounds, hosting/domains, subscriptions, payment-provider charges, testing, handover and maintenance coverage. Delivery dates depend on inputs and scope; no universal deadline. Payment and ownership terms are agreed in a proposal, not invented by the site.

The scope planner displays published base starting prices and explicitly excludes selected additions until individually scoped. It does not invent an upper range from unapproved multipliers. Full numerical range rules should be added only after the owner approves a sustainable estimation model.
