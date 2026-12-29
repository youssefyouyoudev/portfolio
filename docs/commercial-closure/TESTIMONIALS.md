# Client references and permission

The earlier homepage used a static JSON export and the general CMS allowed publication flags. Filament now owns testimonial review. Its administrator page is [Testimonials](https://api.youssefyouyou.com/admin/testimonials). The former generic API resource, static export and legacy ratings have no public publishing role. No client data is needed for installation.

## Working with an entry

1. As an authorized administrator, choose **New testimonial**. Select a public portfolio project, the original language, name, position, company and original wording. Add an optional HTTPS company link, client image and logo only when authorized to store them.
2. For each translation, enter the localized role and quote and mark it approved only after client review. Unsupported locales stay hidden. The original text remains separate. Never put private addresses or contact information in public wording.
3. Use **Review** to inspect original and translated text, assets, project, private notes, permissions and administrative history. Use the table to search by name, company, quotation or project, filter by status, language and project and sort by date or display order.
4. **Request verification** moves a draft to awaiting verification. Check identity, role and the association with the project outside the public site. **Confirm identity and project** records the verification time and requests consent internally. Neither action sends messages.
5. **Record consent and approve** requires dated documentary evidence and website authorization for the displayed identity, quote and project. Check separate permissions for translations, the company link, photograph and logo. Confirm that all published words match the written authorization.
6. **Publish now** records the publication date. Missing evidence, hidden projects, withdrawals and non-published records fail closed. **Reject** sends an entry back for correction and editing starts a new draft. **Archive** removes an entry from public access. **Withdraw consent** ends publication and prevents further publication under that authorization. Obtain new consent in a new record if required.

## Data protection

Only administrators can run actions or download the original evidence. The evidence accepts PDF, JPEG, PNG or text up to 4 MiB. It is encrypted with Laravel's application key and stored on the private local disk. Retain the encryption key securely with the recovery process. Evidence is downloaded as an attachment. Treat client files as untrusted and apply the owner's document review and malware controls before opening.

Photographs and logos accept JPEG or PNG up to 2 MiB and 2400 pixels per dimension. The server decodes and re-encodes them without source metadata. Private storage paths, evidence, ratings and internal notes stay out of the public projection. The event table records the acting administrator, changed field names, transitions and time without copying private content. Retention and removal from operational storage and backups need a documented owner policy. Withdrawal stops display and does not automatically erase the audit trail.

No testimonial data is embedded in shared homepage HTML, JSON-LD or build artifacts. The [English feed](https://api.youssefyouyou.com/api/testimonials?locale=en) supports fr and ar. The feed and authorized images use private no-store responses. Each request rechecks publication scope. Already-open pages refresh after visibility changes and every 60 seconds while visible. Failed requests clear the section. A visitor may retain previously downloaded copies. Without JavaScript the revocable section stays hidden.

Apply the additive migration `2026_12_28_100000_manage_testimonial_consent.php` before using the new controller. Refresh route and Filament discovery caches. Confirm that PHP-FPM supports GD with JPEG and PNG and has persistent, non-public storage at `storage/app/private`. Existing records remain intact as unpublished drafts for permission review. Legacy publication flags alone never count as evidence. Keep the new tables on a code rollback and restrict the old API until legacy visibility flags have been reviewed.

## Validation

**VERIFIED COMPLETE** for the isolated workflow. In `backend`, `rtk proxy php artisan test --filter=TestimonialWorkflowTest` passed 6 tests with 118 assertions using SQLite in memory and temporary private storage. Coverage includes Filament actions and review, guest and non-admin restrictions, legacy records and publishing routes, uploads and protected downloads, all eight statuses, consent scope, translations, project visibility, publication, archival and withdrawal. The tests also exercised missing evidence, future dates, private contact details and malformed uploads.

**PENDING OWNER APPROVAL** for any real quote. Verify client identity and written permissions, select a retention period for consent records and confirm any applicable data protection requirements. No request was sent and no customer quote was created for deployment.

## Client request drafts

**English**

Would you be willing to describe the part of our project that mattered most to your team? A concrete example and any limitation you noticed would be helpful. I will send you the exact wording and any translations before publication. Please tell me whether I may display your name, position, company and project on youssefyouyou.com. I’ll ask separately about a company link, photo or logo. You may decline or withdraw permission at any time by contacting contact@youssefyouyou.com.

**Français**

Accepteriez-vous de raconter un moment du projet qui a compté pour votre équipe ? Un exemple concret et les limites rencontrées me seraient utiles. Je vous soumettrai le texte et ses traductions avant publication. Merci de préciser si je peux afficher votre nom, votre fonction, votre entreprise et le projet sur youssefyouyou.com. Je demanderai un accord distinct pour le lien, la photo ou le logo. Vous pouvez refuser ou retirer votre accord à tout moment en écrivant à contact@youssefyouyou.com.

**العربية**

هل تودون مشاركة تجربة محددة من المشروع كانت مهمة لفريقكم؟ يسعدني أن تذكروا مثالًا عمليًا وأي قيود واجهتموها. سأرسل النص وأي ترجمة إليكم للمراجعة قبل النشر. يرجى توضيح ما إذا كنتم تسمحون بعرض الاسم والصفة المهنية واسم الشركة والمشروع على موقع youssefyouyou.com. سأطلب موافقة منفصلة على رابط الشركة والصورة والشعار. يمكنكم الرفض أو سحب الموافقة في أي وقت بمراسلتي على contact@youssefyouyou.com.


**DEPLOYED AND VERIFIED** on 29 December. The additive migration ran in batch 4. Production access, the listing and opening and closing the editor passed with an authenticated account. Three public locale feeds returned 200 with private no-store headers. Anonymous administrative navigation redirected to login. Creation, approvals, uploads and withdrawal were exercised on isolated storage and SQLite only. No production testimonial was entered, modified or published during verification. See [panel evidence](evidence/filament-smoke.json) and [isolated tests](evidence/laravel-panel.txt).
