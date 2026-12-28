<div class="space-y-4">
    <x-filament::section heading="Public copy">
        <p>{{ $record->name }} · {{ $record->company }} · {{ $record->project?->title }}</p>
        @foreach ($record::LANGUAGES as $locale => $language)
            @php($original = $record->original_locale === $locale)
            @php($translation = $record->translations[$locale] ?? null)
            @if ($original || filled($translation['quote'] ?? null))
                <div class="mt-4">
                    <strong>{{ $language }} · {{ $original ? 'Original' : ($record->publicCopy($locale) ? 'Approved for web' : 'Withheld pending approval or scope') }}</strong>
                    <div dir="{{ $locale === 'ar' ? 'rtl' : 'ltr' }}" lang="{{ $locale }}">
                        <p>{{ $original ? $record->role : $translation['role'] ?? '' }}</p>
                        <blockquote>{{ $original ? $record->quote : $translation['quote'] }}</blockquote>
                    </div>
                </div>
            @endif
        @endforeach
        @if (!$record->original_locale)
            <p>Legacy draft awaiting language review</p>
            <blockquote>{{ $record->quote }}</blockquote>
        @endif
        <p>{{ $record->company_website }}</p>
        @foreach (['photo','logo'] as $kind)
            @php($path = $record->{$kind.'_path'})
            @if ($path && Storage::disk('local')->exists($path))
                <img alt="{{ $kind }}" width="80" src="data:image/{{ str_ends_with($path, '.png') ? 'png' : 'jpeg' }};base64,{{ base64_encode(Storage::disk('local')->get($path)) }}"/>
            @endif
        @endforeach
    </x-filament::section>
    <x-filament::section heading="Administrative review">
        <p>{{ $record::STATUSES[$record->status] }} · {{ $record->consent_date?->toDateString() }}</p>
        <p>Permissions recorded: {{ implode(', ', $record->consent_scope ?? []) ?: 'None' }}</p>
        <p>{{ $record->internal_notes }}</p>
        <ol>
            @foreach ($events as $event)
                <li class="mt-2">{{ $event->created_at }} · Admin #{{ $event->actor_id }} · {{ str($event->action)->headline() }}
                    <p class="text-xs">{{ implode(', ', json_decode($event->fields, true)) }}</p>
                </li>
            @endforeach
        </ol>
    </x-filament::section>
</div>
