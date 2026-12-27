# Decisions and follow-up

1. In [Search Console](https://search.google.com/search-console), inspect the three Talib Connect pages and /start-project after deployment. Request indexing for the English pilot and revised quote page if eligible. Verify the canonical www sitemap in the domain property. IndexNow is separate.
2. Confirm the private client list and authorize individual requests. Use the multilingual drafts in COMMERCIAL-STRATEGY. Never publish a draft or upload evidence of consent to Git.
3. Review the proposed MAD rates, payment schedule, intellectual property wording and availability for a 20-minute call. Confirm business registration and collection account before binding offers. No commercial terms changed.
4. Confirm retention rules, CNDP formalities and approved processing locations with counsel. Review the CSP inventory and test authenticated sessions before enforcement.
5. Check social bios in the account dashboards and approve relevant submissions. Review the ten editorial notes before attaching bylined business examples. Supply outcomes only when documented and authorized.

## Private testimonial administration

Create a private UTF-8 JSON record outside this checkout with id (lowercase letters, numbers and hyphens), name, company, project slug, role and quote (each containing en, fr and ar), verified, consent, approved, and consentReference. Keep all three flags false until the associated checks are complete. Optional photo requires a separately approved /images/testimonials/filename.webp and photoConsent. The private reference stays outside public output.

Run `rtk proxy python tools/review-testimonial.py review <private-file>`. After reviewing wording and scope, use publish in place of review. Inspect the public JSON diff and release normally. Use withdraw with the public ID to remove the entry on the next release. Remove any photo asset separately after confirming it is unused. This is an operator workflow with source review, separate from the pre-existing admin API. No new Filament testimonial screen was added.
