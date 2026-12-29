<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ContactRequest extends FormRequest
{
    private const LEGACY_FIELDS = 'landing_page,referrer,utm_source,utm_medium,utm_campaign,utm_content,utm_term';

    protected function prepareForValidation(): void
    {
        // A form opened before the consent rollout can include free-form campaign
        // values. Discard the known flat payload while measurement is off.
        // Unknown keys and nested requests still go through the strict rules.
        $tags = $this->input('attribution');
        if (! config('measurement.attribution_enabled') && is_array($tags)
            && ! array_diff(array_keys($tags), explode(',', self::LEGACY_FIELDS))) {
            $this->merge(['attribution' => null]);
        }

        // Only this bounded header may supply the replay key; public pipeline fields remain ignored.
        if ($this->header('Idempotency-Key') !== null) {
            $this->merge(['submission_key' => $this->header('Idempotency-Key')]);
        }
        if ($this->input('inquiry_kind') === 'audit') {
            $this->merge([
                'name' => $this->filled('name') ? $this->input('name') : 'Website review requester',
                'project_type' => 'B2B website',
                'budget_range' => 'Not sure yet',
                'message' => $this->filled('message') ? $this->input('message') : 'Please review my website usability, messaging, basic SEO and contact experience.',
            ]);
        }
    }

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'submission_key' => ['sometimes', 'uuid'],
            'market' => ['nullable', Rule::in(['MAD', 'USD', 'EUR'])],
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email:rfc', 'max:160'],
            'company' => ['nullable', 'string', 'max:160'],
            'country_city' => ['nullable', 'string', 'max:160'],
            'business_goal' => ['nullable', 'string', 'max:220'],
            'current_problem' => ['nullable', 'string', 'max:240'],
            'project_type' => ['required', Rule::in(['B2B website', 'B2C website', 'SaaS', 'Admin dashboard', 'E-commerce', 'API integration', 'Internal tool', 'Digital archiving', 'Automation', 'Other', 'Mobile app', 'Maintenance & support', 'Agency partnership'])],
            'budget_range' => ['required', Rule::in(['Small project', 'Medium project', 'Large project', 'Not sure yet'])],
            'timeline' => ['nullable', 'string', 'max:120'],
            'preferred_contact_method' => ['nullable', Rule::in(['Email', 'WhatsApp on request', 'Google Meet', 'Phone call if needed'])],
            'contact_as' => ['nullable', Rule::in(['Business owner', 'Agency', 'Recruiter', 'Startup founder', 'Developer/team', 'Other'])],
            'engagement_type' => ['nullable', Rule::in(['Freelance project', 'Remote job', 'Part-time contract', 'Consultation', 'Maintenance/fix', 'Long-term collaboration'])],
            'message' => ['required', 'string', $this->input('inquiry_kind') === 'audit' ? 'min:1' : 'min:20', 'max:3000'],
            'website' => ['nullable', 'prohibited'],
            // Legacy contact clients remain valid. New commercial inquiries require acknowledgement.
            'inquiry_kind' => ['sometimes', Rule::in(['project', 'audit', 'automation', 'agency'])],
            'privacy_acknowledged' => $this->has('inquiry_kind') ? ['required', 'accepted'] : ['sometimes', 'accepted'],
            'preferred_language' => ['sometimes', Rule::in(['en', 'fr', 'ar'])],
            'phone' => ['nullable', 'string', 'max:40'],
            'website_url' => ['nullable', 'required_if:inquiry_kind,audit', 'url:http,https', 'max:500'],
            'current_tools' => ['nullable', 'string', 'max:160'],
            'estimate_summary' => ['nullable', 'string', 'max:3000'],
            ...$this->attributionRules(),
        ];
    }

    private function attributionRules(): array
    {
        $fields = self::LEGACY_FIELDS;
        $rules = ['attribution' => ['nullable', 'array:'.$fields.',first_touch,last_touch']];
        foreach (['attribution', 'attribution.first_touch', 'attribution.last_touch'] as $prefix) {
            if ($prefix !== 'attribution') {
                $rules[$prefix] = ['sometimes', 'array:'.$fields, 'required_array_keys:landing_page'];
            }
            $rules[$prefix.'.landing_page'] = [
                'nullable', 'string', 'max:200', 'regex:~\A/(?:[a-z0-9-]+/)*[a-z0-9-]*\z~',
                'not_regex:~\d{7}|[a-f0-9]{24}|^/(?:(?:ar|fr)/)?(?:admin|login|dashboard|api|private|register|reset-password|auth)(?:/|$)~',
            ];
            $rules[$prefix.'.referrer'] = [
                'nullable', 'string', 'max:265', 'regex:~\Ahttps?://(?:[a-z0-9-]+\.)+[a-z]{2,}\z~i', 'not_regex:~\d{7}~',
            ];
            foreach (['source', 'medium', 'campaign', 'content', 'term'] as $tag) {
                $rules[$prefix.'.utm_'.$tag] = [
                    'nullable', 'string', 'regex:~\A[a-z0-9][a-z0-9_-]{0,59}\z~i',
                    'not_regex:~\d{7}|[a-f0-9]{24}|password|secret|token|phone|address~i',
                ];
            }
        }

        return $rules;
    }

    public function messages(): array
    {
        $language = $this->input('preferred_language', $this->header('Accept-Language', 'en'));

        return match ($language) {
            'fr' => ['required' => 'Ce champ est obligatoire.', 'email' => 'Saisissez une adresse e-mail valide.', 'min' => 'Le texte est trop court.', 'max' => 'La valeur est trop longue.', 'accepted' => 'Veuillez accepter la notice de confidentialité.', 'in' => 'Choisissez une option valide.', 'url' => 'Saisissez une URL HTTP ou HTTPS valide.'],
            'ar' => ['required' => 'هذا الحقل مطلوب.', 'email' => 'أدخل بريدًا إلكترونيًا صحيحًا.', 'min' => 'النص قصير جدًا.', 'max' => 'القيمة طويلة جدًا.', 'accepted' => 'يرجى الموافقة على إشعار الخصوصية.', 'in' => 'اختر قيمة صحيحة.', 'url' => 'أدخل رابط HTTP أو HTTPS صحيحًا.'],
            default => [],
        };
    }
}
