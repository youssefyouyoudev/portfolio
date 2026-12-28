<?php

namespace App\Filament\Pages;

use App\Models\ContactMessage;
use App\Services\CommercialMetrics;
use Carbon\CarbonImmutable;
use Filament\Facades\Filament;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Livewire\Attributes\Locked;

class CommercialAnalytics extends Page
{
    protected static ?string $navigationIcon = 'heroicon-o-chart-bar';

    protected static string $view = 'filament.pages.commercial-analytics';

    public string $from;

    public string $until;

    public string $leadId = '';

    public string $reference = '';

    public string $milestone = 'quote_created';

    public bool $verified = false;

    #[Locked]
    public array $current = [];

    #[Locked]
    public array $previous = [];

    public static function canAccess(): bool
    {
        return Filament::auth()->user()?->is_admin === true;
    }

    public function mount(): void
    {
        $this->from = now()->subDays(27)->toDateString();
        $this->until = now()->toDateString();
        $this->compare();
    }

    public function compare(): void
    {
        abort_unless(static::canAccess(), 403);
        $this->validate([
            'from' => ['required', 'date_format:Y-m-d', 'after_or_equal:2000-01-01'],
            'until' => ['required', 'date_format:Y-m-d', 'after_or_equal:from', 'before_or_equal:today'],
        ]);
        $from = CarbonImmutable::parse($this->from);
        $until = CarbonImmutable::parse($this->until);
        $days = 1 + (int) $from->diffInDays($until);
        if ($days > 366) {
            throw ValidationException::withMessages(['from' => 'Choose up to 366 days.']);
        }
        $metrics = app(CommercialMetrics::class);
        $this->current = $metrics->cohort($from, $until);
        $this->previous = $metrics->cohort($from->subDays($days), $from->subDay());
    }

    public function recordMilestone(): void
    {
        abort_unless(static::canAccess(), 403);
        $this->validate([
            'leadId' => ['required', 'integer', 'min:1'],
            'reference' => ['required', 'regex:/\A[A-Za-z0-9][A-Za-z0-9_-]{2,49}\z/'],
            'milestone' => ['required', 'in:quote_created,quote_accepted,client_converted'],
            'verified' => ['accepted'],
        ]);
        $reference = strtoupper($this->reference);
        DB::transaction(function () use ($reference) {
            $lead = ContactMessage::query()->lockForUpdate()->find($this->leadId);
            if (! $lead) {
                throw ValidationException::withMessages(['leadId' => 'Select an existing inquiry.']);
            }
            $history = $lead->activities()->whereIn('type', ['quote_created', 'quote_accepted', 'client_converted'])->get();
            $sameQuote = $history->filter(fn ($row) => ($row->details['reference'] ?? null) === $reference);
            if ($sameQuote->contains('type', $this->milestone) ||
                ($this->milestone === 'client_converted' && $history->contains('type', 'client_converted'))) {
                throw ValidationException::withMessages(['milestone' => 'This milestone is already recorded.']);
            }
            if ($this->milestone === 'quote_accepted' && ! $sameQuote->contains('type', 'quote_created')) {
                throw ValidationException::withMessages(['reference' => 'Record the corresponding quotation first.']);
            }
            if ($this->milestone === 'client_converted' && ($lead->status !== 'won' || ! $sameQuote->contains('type', 'quote_accepted'))) {
                throw ValidationException::withMessages(['milestone' => 'Confirm acceptance for this quote and mark the inquiry won in CRM first.']);
            }
            $lead->activities()->create([
                'user_id' => Filament::auth()->id(),
                'type' => $this->milestone,
                'details' => ['reference' => $reference, 'evidence_checked' => true],
            ]);
        });
        $this->reset('leadId', 'reference', 'milestone', 'verified');
        $this->from = $this->current['from'];
        $this->until = $this->current['until'];
        $this->compare();
        Notification::make()->title('Milestone saved to the inquiry history')->success()->send();
    }
}
