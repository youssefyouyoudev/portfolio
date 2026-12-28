<?php

namespace App\Models;

use App\Models\Concerns\HasPortfolioOrdering;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

class Testimonial extends Model
{
    use HasPortfolioOrdering;

    public const LANGUAGES = ['en' => 'English', 'fr' => 'French', 'ar' => 'Arabic'];

    public const STATUSES = [
        'draft' => 'Draft',
        'awaiting_verification' => 'Awaiting verification',
        'awaiting_consent' => 'Awaiting consent',
        'approved' => 'Approved',
        'published' => 'Published',
        'rejected' => 'Rejected',
        'archived' => 'Archived',
        'withdrawn' => 'Consent withdrawn',
    ];

    protected $attributes = ['status' => 'draft'];

    protected $fillable = ['name', 'role', 'company', 'company_website', 'project_id', 'quote',
        'original_locale', 'translations', 'internal_notes', 'sort_order'];

    protected $hidden = ['evidence_path', 'photo_path', 'logo_path'];

    protected function casts(): array
    {
        return [
            'is_published' => 'boolean', 'is_featured' => 'boolean', 'is_visible' => 'boolean',
            'translations' => 'array', 'consent_scope' => 'array', 'consent_date' => 'date',
            'verified_at' => 'datetime', 'approved_at' => 'datetime', 'published_at' => 'datetime',
            'withdrawn_at' => 'datetime',
        ];
    }

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }

    public function scopePubliclyVisible(Builder $query): Builder
    {
        return $query->where('status', 'published')->where('is_visible', true)->where('is_published', true)
            ->whereNotNull('verified_at')->whereNotNull('approved_at')->whereNotNull('evidence_path')
            ->where('consent_date', '<=', today())->where('published_at', '<=', now())
            ->whereNull('withdrawn_at')->whereHas('project', fn (Builder $project) => $project->published());
    }

    public function permits(string $scope): bool
    {
        return in_array($scope, $this->consent_scope ?? [], true);
    }

    public function hasEvidence(): bool
    {
        return $this->permits('website') && $this->evidence_path && Storage::disk('local')->exists($this->evidence_path);
    }

    public function hasPublicProject(): bool
    {
        return $this->project?->is_published && ($this->project->case_study['commercial']['publicationApproved'] ?? false) === true;
    }

    public function publicCopy(string $locale): ?array
    {
        if ($this->original_locale === $locale) {
            return ['role' => $this->role, 'quote' => $this->quote];
        }

        $translation = $this->translations[$locale] ?? null;

        return $this->permits('translations') && ($translation['approved'] ?? false) ? [
            'role' => $translation['role'], 'quote' => $translation['quote'],
        ] : null;
    }
}
