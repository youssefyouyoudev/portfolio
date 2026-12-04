# Pricing review

Existing MAD prices are preserved. USD/EUR remain independent books and quote-only unless explicitly approved in configuration. This release does not convert currencies automatically, approve new prices or change production pricing settings.

The public settings API returned no custom price book on 4 December 2026, so the inspected source fallback applies: landing 1,000 MAD; local presence 2,500 MAD; business website 4,500 MAD; dashboard 5,000 MAD; SaaS MVP 15,000 MAD; SEO/content 1,500 MAD/month. See `pricing-readonly-evidence.json`. Other major service scopes are explicitly quote-only. Existing admin JSON settings can independently approve amounts for known offer IDs; no DB configuration was changed.

## Owner-supplied hypotheses — not public prices

| Scope | MAD hypothesis | USD hypothesis |
|---|---:|---:|
| Technical review/fixes | 500 | 99 |
| Landing page | 1,500 | 299 |
| Business website | 3,000 | 699 |
| E-commerce | 6,000 | 1,499 |
| Workflow automation | 2,500 | 499 |
| AI integration | 3,500 | 799 |
| Internal dashboard | 5,000 | 1,499 |
| Custom software | 8,000 | 2,499 |
| SaaS MVP | 15,000 | 3,999 |
| Maintenance/month | 500 | 149 |

These values came from the Phase 2 brief and remain proposals only. EUR hypotheses require a separate review. Existing public amounts take precedence until explicit approval.

Recommended proposal structure: paid discovery when the scope is unknown; a fixed first milestone with named deliverables and acceptance checks; separately scoped migration, integrations, content and provider fees; maintenance defined by monthly capacity and response windows. Keep VAT/tax treatment, payment schedule, ownership and cancellation terms in the signed proposal.

Before approving a new price book, estimate delivery effort, review/support reserve, third-party expenses and currency risk. Validate each market independently using real quotes and margin; this audit has no sales-history evidence to justify numeric price changes. No new price is presented as approved.
