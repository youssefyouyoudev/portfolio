# Independent consultancy positioning - 5 December 2026

## Approved purpose

The website markets independent technology services to paying customers and business partners. It does not advertise full-time employment availability. The owner-approved professional identities are Independent Software & AI Consultant, Full-Stack Software Engineer, SaaS Developer, Business Automation Specialist and independent technology service provider. No auto-entrepreneur designation or unverified registration/tax identifier is published.

## Implementation

- Public profile, founder/About identity, Person jobTitle, legacy content, download labels and footer now use consultancy wording. Customer-facing project CTAs are retained. Existing SEO URLs, including `/hire-laravel-react-developer`, `/cv` and `/cv-download`, remain compatible.
- `/cv`, `/fr/cv`, `/ar/cv` present localized professional profiles in the existing design system. Each has its own canonical URL, reciprocal EN/FR/AR hreflang and server-rendered native PDF links. Localized download pages also work without JavaScript.
- `frontend/content/consultancy-profile.json` supplies the document and profile-page introduction, value proposition, eleven services, expertise, target customers, delivery method, six collaboration models, professional experience and languages. Contact details continue to use `professional-contact.json`.
- Three A4, two-page PDFs use forest/midnight green, ivory and restrained gold. All six final pages were rendered and visually inspected, including Arabic shaping, RTL layout and Latin contact isolation. Fonts are embedded; links are clickable. Each QR code was independently decoded from the rendered PDF to `https://www.youssefyouyou.com/`.
- Professional experience is summarized from the existing published record: freelance development 2019-2023, MediaTechly React work in 2023 and the Vectalia administrative/digitalization role since 2023. Existing engineering evidence supplies ERPlus, AyaKantana and Youssef Control summaries/statuses; no customer outcome or revenue invented.
- Languages: Arabic native; French and English professional proficiency; German basic. No education, diplomas, birth date, personal address, photograph, salary expectations or employment objectives are included in the documents.
- `/cv/youssef-youyou-cv.pdf` now contains the English consultancy profile byte-for-byte, preserving historical download links. New explicit `professional-profile-en/fr/ar.pdf` destinations provide each language. Optional existing CRM download counting is retained, times out after two seconds, and cannot replace the selected language with an obsolete API-provided document. Native anchors remain usable without JavaScript. Existing consented analytics event identifiers and backend API identifiers are preserved for reporting compatibility.
- Founder photography remains on the website. Approved brand and project image files are unchanged. No mail transport, credential, DNS, database schema, payment, legal-registration or unrelated infrastructure change.

## Reproduction and evidence

Run `tools/build-consultancy-profiles.py` using the bundled Python with ReportLab, then `node frontend/scripts/print-consultancy-profiles.cjs`. The script fails if content overlaps the print footer. `tools/build-professional-cv.py` is a compatibility entry point for this workflow; it no longer produces a recruitment CV. Generated print masters/renders remain ignored under `tmp/pdfs/consultancy/`.

PDF verification results and checksums: [evidence/consultancy-profile-pdfs.json](evidence/consultancy-profile-pdfs.json). Each PDF has exactly two pages and thirteen URI links; the legacy alias matches English exactly. Source profile/case content, not fabricated claims, drives the document.

Build and TypeScript pass (208 generated pages). Local crawl: **148 pages**, **146 internal destinations**, no canonical/hreflang/broken-link findings. Public-text scan across all 148 pages finds no targeted recruitment wording. Automated WCAG AA and 320px overflow checks pass for all three profile languages and both themes. The broader browser regression checks pass, including forms, CRM editing, consent, case studies, mobile layouts and legacy routes; the download-counter test was corrected to isolate mocked PDF navigation between languages.

Production revision, final checks and Lighthouse measurements will be appended after deployment. Previous independently measured Seobility 90/100 remains a historical result, not a new score for this release. Existing quota, Search Console and unrelated owner-gated operational limitations remain documented in FINAL-STATUS.md.
