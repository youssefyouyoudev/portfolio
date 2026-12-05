# Legal, invoicing and payment readiness — DRAFT

Checked 5 December 2026. Registration initiated, official validation unconfirmed; owner reports a Vectalia CDI and no confirmed professional payment account. Nothing here authorizes invoice issue, contract signing, account opening or payment acceptance.

## Official-source findings

- Private-sector employment can coexist with auto-entrepreneur activity **if the employment contract does not prohibit it**, according to the [Industry Ministry](https://mcinet.gov.ma/fr/content/auto-entrepreneur). Owner must privately review exclusivity, confidentiality, competing activity and IP provisions; this audit has not inspected the CDI or obtained employer clearance.
- The [2026 General Tax Code](https://www.finances.gov.ma/Publication/dgi/2025/cgi-2026-fr.pdf) and DGI guidance describe the services regime's 200,000 MAD collected-turnover ceiling and 1% rate, with a separate 30% withholding rule on qualifying same-client service receipts above 80,000 MAD. Accountant/DGI must confirm activity eligibility, client withholding applicability, identifiers, social contributions and invoice tax wording before issue. Do not assume VAT exemption or add invented tax IDs to templates.
- [Office des Changes](https://www.oc.gov.ma/fr/personnes-morales/exportations-de-services) describes service-export receipt repatriation within 90 days from service realization. Have the authorized bank confirm the owner's applicable documentation, currency account rules, payment-provider settlement path and proof of repatriation under IGOC 2026. Keeping money indefinitely in a foreign wallet is not treated as verified compliance.
- [CNDP](https://www.cndp.ma/transfert-de-donnees-a-letranger/) requires review of the underlying processing notification/authorization before foreign-transfer authorization. Prepare the inquiry/CRM/mail/analytics data inventory, notices, retention, processor agreements, access/deletion workflow and EU R2 transfer assessment. Encryption does not remove these obligations.

## Payment options and fee verification

| Priority | Preparation | Availability / fees / release condition |
|---|---|---|
| 1 | Moroccan bank transfer, MAD | Owner bank must verify professional use, beneficiary details, fees and account eligibility. No tariff invented; obtain its current tariff sheet. |
| 2 | International bank transfer, EUR/USD | Bank must quote inbound SWIFT/intermediary/FX fees and provide a compliant settlement route. Specify fee allocation in each approved quote; never present converted MAD values as independent approved EUR/USD offers. |
| 3 | PayPal | Morocco appears in [merchant fee terms](https://www.paypal.com/ma/business/paypal-business-fees?locale.x=en_MA), updated 28 October 2026. Commercial rates vary by method/corridor, fixed fee and FX/withdrawal. Verify actual owner's receiving/withdrawal capability and total cost before enabling; no account has been verified. |
| 4 | Payoneer | [Published pricing](https://www.payoneer.com/pricing/) depends on method/corridor and account terms; inspect actual eligibility, annual/account and withdrawal/FX fees before adoption. Not a confirmed collection method. |
| 4 | Wise | Morocco is absent from the current [supported residence list for holding balances](https://wise.com/help/articles/2813542/where-do-i-need-to-live-to-hold-money-with-wise). Do not advertise a Moroccan-resident Wise balance/receiving account as available. Customer-originated Wise transfer to a verified Moroccan bank is a separate bank/corridor question. |
| 5 | Moroccan card acquiring | Future integration only after verified registration, acquirer eligibility, merchant agreement, pricing and settlement. No payment widget, account or subscription activated. |

## Prepared documents and workflow

`tools/commercial-drafts.py` generates **24 branded HTML drafts**: quotation, proforma, deposit invoice, final invoice, receipt, service agreement, delivery/acceptance and legal notice/terms, each EN/FR/AR. It supports exact Decimal amounts in MAD/EUR/USD, no automatic FX, and emits a private review ledger. It cannot issue, send, sign or collect payments. It refuses output inside the public repository. Templates deliberately show unverified identity/tax/payment placeholders and no receipt/payment assertion. They are a review skeleton requiring project-specific scope and professional legal review, not finished enforceable contracts.

Use a protected input JSON outside Git with customer, project, scope, currency and proposed_amount. Protect generated documents with owner-only filesystem ACLs. Never include CIN, bank details or customer personal information in Git.

Future approved numbering: `DEV-YYYY-000001` quotations, `PRO-YYYY-000001` proformas, `FAC-YYYY-000001` issued invoices, `REC-YYYY-000001` verified receipts. Reserve issued numbers transactionally only after verification/approval; no reuse/deletion, retain cancelled records and corrections. Deposit/final invoices must reference each other and reconcile net payments/credits without charging twice. Current generator creates **DRAFT identifiers only**, no fiscal counter.

CRM preparation: existing lead inbox remains the source for inquiries. Review ledger states inquiry → qualified → scope draft → owner review → approved offer → accepted agreement → verified deposit → delivery → accepted delivery → verified final payment. Transitions beyond owner review are locked operationally until legal/payment approval. Keep currency per offer, Decimal minor units, customer/quote/invoice linkage, payment evidence reference, fees, gross/net, timestamps, actor and append-only audit trail. Never mark paid from a browser redirect, screenshot or unverified inquiry; reconcile owner-bank/provider settlement. Existing public CRM is not represented as a deployed accounting/payment system.

## Exact owner-action checklist

1. Confirm registration decision/card and activity eligibility; provide verified legal name, professional address and applicable registration/tax identifiers privately. Obtain DGI/accountant-approved tax wording and social-contribution obligations.
2. Review CDI restrictions and IP/confidentiality separation; obtain required employer clearance if the contract demands it.
3. Supply a verified owner-controlled collection account reference, bank beneficiary verification, current fee sheet and international settlement/repatriation requirements. No credentials in chat.
4. Approve project scope, price/currency, milestone proposal (draft default 50%/50%), due dates, acceptance/support/change/cancellation terms and contract jurisdiction after professional review.
5. Complete CNDP processing/foreign-transfer assessment and applicable filings before enabling proposed cross-border storage. Confirm retention/deletion/privacy notice obligations.
6. Approve a concrete quotation before external issue. Only a genuinely accepted project with verified payment counts as a sale; no such sale is claimed.
