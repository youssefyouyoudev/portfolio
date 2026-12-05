# Draft commercial workflow and payment preparation

**Live legal/payment activation: PENDING OWNER VERIFICATION.** No consultancy checkout, financial account, API key, real transaction, contract signature, issued invoice or payment request created. Existing ERPlus Paddle resources and functionality were not modified.

## Maintainable preparation workflow

The existing Laravel inbox remains the record for actual inquiries. Package requests preserve selected service/currency and record their allowlisted package through `estimate_summary`. Research-only prospects are maintained separately in a private SQLite database; none were injected into production as fictional incoming leads.

`tools/commercial-workflow.py` prepares opportunities linked to a real `crm_lead_id` only when one exists, plus draft documents, milestones, payment-review records, append-only audit, reference permissions, backlinks and isolated sandbox event records. Stages: research → inquiry → qualification → discovery → quotation_draft → owner_review → contract_draft → deposit_draft → milestone_review → acceptance_draft → final_invoice_draft → payment_review → receipt_draft → maintenance_draft → closed_review. Only review/draft stages are supported; issue/send/sign/charge/paid/won operations are absent. Adjacent review moves prevent skipping steps.

MAD/EUR/USD amounts use exact integer minor units and Decimal validation. No currency conversion is inferred. A deposit/final document does not add another contract value; both refer to one proposed scope. Unverified payment evidence does not reduce an outstanding balance or prove receipt: verified balance staysunknown until actual owner reconciliation. Duplicate payment-evidence references are rejected. Real payment receipts, fees, credits/refunds and bank settlement must eventually reconcile under approved accounting rules before a receipt can be issued. Current tooling is a private preparation ledger, not a live accounting system or completed payment integration.

Quotation/proforma/deposit/final/receipt/agreement/acceptance/legal drafts reuse `tools/commercial-drafts.py`; all remain prominently DRAFT/unissued. Future issued numbering DEV/PRO/FAC/REC must be transactionally reserved only after legal/owner approval, never reused or deleted; corrections need an auditable process. No fiscal counter is activated now.

## Separate payment rails

| Work type | Prepared route | Release conditions |
|---|---|---|
| Custom development, consulting, automation services, agency subcontracting | Domestic MAD or international bank transfer | Verified beneficiary/account/professional use, invoice identity, tariff/FX/SWIFT allocation, settlement/repatriation documents and concrete approved terms |
| Eligible software products/SaaS subscriptions | Paddle, subject to account/product/domain approval | Approved software offering, seller verification, checkout domain, subscription/refund/tax terms and isolated security tests; no assumption that ERPlus approval covers another product |

[Paddle’s AUP explanation](https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle) excludes unrelated pure human services from its intended fit. A tax-category name exposed in an API is not blanket approval for consulting. [Country policy](https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle) does not list Morocco among unsupported suppliers, but eligibility/account/product approval remains required. [Published standard pricing](https://www.paddle.com/pricing) is 5%+50¢ per checkout, with actual account terms and settlement costs requiring verification; no subscription was purchased. Paddle’s buyer-facing tax handling does not settle this owner's Moroccan income/CNSS/exchange obligations.

Private bank instructions in EN/FR/AR contain placeholders for verified beneficiary, bank/account reference, currency, amount, quotation reference, fee allocation and due date. They cannot be used as real payment instructions until the protected account details and owner approval are supplied. No bank details fabricated.

## Sandbox tests actually performed

Connected Paddle **sandbox** listed 3 existing active ERPlus SaaS products read-only. Non-creating transaction previews succeeded forUSD andEUR with generic country-only test locations. No transaction/customer/product/price/webhook configuration was created or changed; no charge or email triggered. Illustrative API calculation totals are not consultancy prices or a verified owner's payout. The [sandbox](https://developer.paddle.com/sdks/sandbox/) is separate from live.

Local synthetic sandbox-event tests verify HMAC raw-body signatures, freshness, replay deduplication and a live-environment lock. They never grant an entitlement or mark a payment verified. [Paddle webhook guidance](https://developer.paddle.com/webhooks/about/) requires signature verification and idempotency. These local fixtures plus API previews are **not** a completed test-card checkout, provider-delivered webhook or subscription lifecycle validation. Those remain before any future approved go-live; do not modify ERPlus’s working webhook to conduct them.

## Turnover monitoring

The tool monitors known verified collectedMAD equivalents for a selected year. Annual-service review thresholds 70/85/95/100% of 200000 MAD; separate same-client review at 80000 MAD. Foreign receipts require bank-supported MAD amount/FX evidence; unconverted receipts make the data incomplete. Unknown/incomplete records never become a reassuring zero-turnover declaration. It does not calculate tax liability. The supplied rule set is explicitly limited to fiscal2026; another year is rejected until its applicable rules are reviewed. Proposed warnings require the owner's actual complete records and adviser-confirmed applicability; no live tax monitoring claim is made from synthetic tests.

## Invoix evaluation - prepare adapter, do not connect live

Read-only source inspection confirms customer/item/document/payment models and administrator ownership keys. Papers include montant/rest; payment migrations use double-valued fields, and no explicit currency field was found in the reviewed schema. Therefore it is not yet a verified exact-money, multi-currency or compliant issued-invoice ledger. Before a future adapter: enforce owner/tenant scope and authorization; map immutable draft IDs/client/line items/tax assumptions; add explicit currency and exact minor-unit/Decimal treatment; reconcile deposits/final balances without double counting; prevent issue/print-as-receipt and preserve an audit trail; test isolated fictional data; obtain legal/accounting review. No production import, schema change, issued document or ERPlus integration performed.


## Private CLI usage

Run from the portfolio repository, with the database path outside Git:

    python tools/commercial-workflow.py --database C:/Users/youssef/.codex/private-sales/phase-7/phase7-sales.sqlite --action status

Prepare a private JSON input containing customer_reference, project, currency and proposed_amount, then use --action create --input PRIVATE_PATH. A crm_lead_id may link an actual inquiry only. Use --action move --id DRAFT_ID --stage inquiry for an adjacent review transition, --action draft --id DRAFT_ID --kind quotation --amount AMOUNT to create a nonissued document, and --action balance --id DRAFT_ID to inspect unverified amounts. Payment-review records require matching currency and a unique protected evidence reference; they never certify receipt. Back up the private SQLite database before future operational edits. No issue/send/charge action exists.
