<?php

namespace App\Services;

use App\Models\Project;
use App\Models\Testimonial;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

final class TestimonialWorkflow
{
    public const TRANSITIONS = [
        'draft' => ['awaiting_verification', 'archived'],
        'awaiting_verification' => ['awaiting_consent', 'rejected', 'archived'],
        'awaiting_consent' => ['approved', 'rejected', 'withdrawn', 'archived'],
        'approved' => ['published', 'withdrawn', 'archived'],
        'published' => ['withdrawn', 'archived'],
        'rejected' => ['archived'],
        'archived' => ['withdrawn'],
        'withdrawn' => [],
    ];

    public const SCOPE = [
        'website' => 'Portfolio website including name, position, company, original text and project',
        'translations' => 'Approved translations',
        'company_link' => 'Company website link',
        'photo' => 'Client photograph',
        'logo' => 'Company logo',
    ];

    public static function draft(array $input, ?Testimonial $existing = null): Testimonial
    {
        abort_unless(auth()->user()?->is_admin, 403);

        return DB::transaction(function () use ($existing, $input) {
            $record = $existing ? Testimonial::lockForUpdate()->findOrFail($existing->id) : new Testimonial;
            self::ensure(in_array($record->status, ['draft', 'rejected'], true), 'Only drafts and rejected entries may be edited.');
            $data = self::validateCopy($input);
            $record->fill(Arr::except($data, ['photo', 'logo']));
            foreach (['photo', 'logo'] as $kind) {
                if (isset($data[$kind])) {
                    $old = $record->{$kind.'_path'};
                    $record->{$kind.'_path'} = TestimonialFiles::save($data[$kind], $kind);
                    if ($old && str_starts_with($old, 'testimonials/'.$kind.'/')) {
                        DB::afterCommit(fn () => Storage::disk('local')->delete($old));
                    }
                }
            }
            $record->verified_at = null;
            $record->approved_at = null;
            $record->consent_scope = null;
            $record->consent_date = null;
            $record->evidence_path = null;
            self::record($record, 'draft', $existing ? 'edited' : 'created');

            return $record;
        });
    }

    public static function organize(Testimonial $entry, array $input): void
    {
        abort_unless(auth()->user()?->is_admin, 403);
        $fields = Validator::make($input, [
            'sort_order' => ['required', 'integer', 'min:0', 'max:100000'],
            'internal_notes' => ['nullable', 'string', 'max:4000'],
        ])->validate();

        DB::transaction(function () use ($entry, $fields) {
            $record = Testimonial::lockForUpdate()->findOrFail($entry->id);
            $record->fill($fields);
            self::record($record, $record->status, 'organized');
        });
    }

    public static function transition(Testimonial $entry, string $target, array $data = []): Testimonial
    {
        abort_unless(auth()->user()?->is_admin, 403);

        return DB::transaction(function () use ($entry, $target, $data) {
            $record = Testimonial::lockForUpdate()->findOrFail($entry->id);
            self::ensure(in_array($target, self::TRANSITIONS[$record->status], true), 'Refresh the record and check its current status.');

            if (in_array($target, ['awaiting_verification', 'awaiting_consent', 'approved', 'published'], true)) {
                // Legacy rows may predate the structured form and must pass the same checks.
                self::validateCopy($record->attributesToArray());
                self::ensure($record->hasPublicProject(), 'Choose a reviewed, published portfolio project.');
            }
            if ($target === 'awaiting_consent') {
                $record->verified_at = now();
            }
            if ($target === 'approved') {
                self::ensure((bool) $record->verified_at, 'Verify the client first.');
                $approval = Validator::make($data, [
                    'evidence' => ['required', 'file', 'mimetypes:application/pdf,image/png,image/jpeg,text/plain', 'max:4096'],
                    'consent_date' => ['required', 'date', 'before_or_equal:today'],
                    'consent_scope' => ['required', 'array', 'contains:website'],
                    'consent_scope.*' => [Rule::in(array_keys(self::SCOPE))],
                ])->validate();
                $record->evidence_path = TestimonialFiles::save($approval['evidence'], 'evidence');
                $record->consent_date = $approval['consent_date'];
                $record->consent_scope = $approval['consent_scope'];
                $record->approved_at = now();
            }
            if ($target === 'published') {
                self::ensure($record->verified_at && $record->approved_at && $record->consent_date
                    && $record->consent_date->lte(today()) && $record->hasEvidence() && ! $record->withdrawn_at,
                    'Publication requires verified, current consent and its private evidence.');
                $record->published_at = now();
            }
            if ($target === 'withdrawn') {
                $record->withdrawn_at = now();
            }
            self::record($record, $target, $target);

            return $record;
        });
    }

    private static function validateCopy(array $input): array
    {
        $publicText = static function (string $field, mixed $value, \Closure $fail) {
            if (! is_string($value) || preg_match('/[<>@]|\d(?:[\s().+-]*\d){7}|https?:\/\/|www\./iu', $value)) {
                $fail('Remove markup, links and private contact details from public text.');
            }
        };
        $data = Validator::make($input, [
            'name' => ['required', 'string', 'max:160', $publicText],
            'company' => ['required', 'string', 'max:160', $publicText],
            'company_website' => ['nullable', 'url:https', 'max:512', 'not_regex:/[?#@]/'],
            'project_id' => ['required', 'integer', Rule::exists(Project::class, 'id')->withoutTrashed()],
            'original_locale' => ['required', Rule::in(array_keys(Testimonial::LANGUAGES))],
            'role' => ['required', 'string', 'max:160', $publicText],
            'quote' => ['required', 'string', 'max:2400', $publicText],
            'translations' => ['nullable', 'array:en,fr,ar'],
            'translations.*' => ['array:role,quote,approved'],
            'translations.*.role' => ['nullable', 'string', 'max:160', $publicText],
            'translations.*.quote' => ['nullable', 'string', 'max:2400', $publicText],
            'translations.*.approved' => ['boolean'],
            'photo' => ['nullable', 'file', 'mimes:jpeg,jpg,png', 'max:2048'],
            'logo' => ['nullable', 'file', 'mimes:jpeg,jpg,png', 'max:2048'],
            'internal_notes' => ['nullable', 'string', 'max:4000'],
            'sort_order' => ['required', 'integer', 'min:0', 'max:100000'],
        ])->validate();
        unset($data['translations'][$data['original_locale']]);
        foreach ($data['translations'] ?? [] as $translation) {
            if ($translation['approved'] ?? false) {
                self::ensure(filled($translation['role'] ?? null) && filled($translation['quote'] ?? null),
                    'An approved translation needs both the position and quote.');
            }
        }

        return $data;
    }

    private static function ensure(bool $valid, string $message): void
    {
        if (! $valid) {
            throw ValidationException::withMessages(['status' => $message]);
        }
    }

    private static function record(Testimonial $record, string $target, string $action): void
    {
        $previous = $record->exists ? $record->status : null;
        $record->status = $target;
        $record->is_visible = $record->is_published = $target === 'published';
        $fields = array_keys($record->getDirty());
        $record->saveOrFail();
        DB::table('testimonial_events')->insert([
            'testimonial_id' => $record->id,
            'actor_id' => auth()->id(),
            'action' => $action,
            'from_status' => $previous,
            'to_status' => $target,
            'fields' => json_encode($fields, JSON_THROW_ON_ERROR),
            'created_at' => now(),
        ]);
    }
}
