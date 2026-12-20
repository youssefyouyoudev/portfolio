<?php

namespace App\Filament\Resources;

use App\Filament\Resources\InquiryResource\Pages;
use App\Http\Controllers\Api\Admin\LeadController;
use App\Models\ContactMessage;
use Filament\Facades\Filament;
use Filament\Infolists\Components\RepeatableEntry;
use Filament\Infolists\Components\Section;
use Filament\Infolists\Components\TextEntry;
use Filament\Infolists\Infolist;
use Filament\Resources\Resource;
use Filament\Tables\Actions\ViewAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class InquiryResource extends Resource
{
    protected static ?string $model = ContactMessage::class;

    protected static ?string $modelLabel = 'inquiry';

    protected static ?string $navigationIcon = 'heroicon-o-inbox';

    // All mutations go through the authenticated CRM and its activity log.
    public static function can(string $action, ?Model $record = null): bool
    {
        return in_array($action, ['viewAny', 'view'], true)
            && Filament::auth()->user()?->is_admin
            && parent::can($action, $record);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('id', 'desc')
            ->columns([
                TextColumn::make('id')->label('Reference')->sortable()
                    ->formatStateUsing(fn ($state) => sprintf('YY-%06d', $state)),
                TextColumn::make('name')->description(fn (ContactMessage $record) => $record->email)
                    ->searchable(['name', 'email', 'company'])->sortable(),
                TextColumn::make('project_type')->searchable(),
                TextColumn::make('status')->badge()->formatStateUsing(fn ($state) => Str::headline($state)),
                TextColumn::make('budget_range')->toggleable(),
                TextColumn::make('attribution.utm_source')->label('Source')->placeholder('—')->toggleable(),
                TextColumn::make('created_at')->label('Received')->dateTime()->sortable(),
                TextColumn::make('follow_up_at')->dateTime()->sortable()->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                SelectFilter::make('status')->options(collect(LeadController::STATUSES)
                    ->mapWithKeys(fn ($status) => [$status => Str::headline($status)])->all()),
            ])
            ->actions([ViewAction::make()]);
    }

    public static function infolist(Infolist $infolist): Infolist
    {
        return $infolist->schema([
            Section::make('Contact')->columns(3)->schema([
                TextEntry::make('name'),
                TextEntry::make('email'),
                TextEntry::make('phone'),
                TextEntry::make('company'),
                TextEntry::make('country_city')->label('Location'),
                TextEntry::make('website_url')->label('Website'),
                TextEntry::make('preferred_language'),
                TextEntry::make('preferred_contact_method'),
                TextEntry::make('privacy_acknowledged_at')->dateTime(),
            ]),
            Section::make('Request')->columns(3)->schema([
                TextEntry::make('created_at')->label('Received')->dateTime(),
                TextEntry::make('project_type'),
                TextEntry::make('inquiry_kind'),
                TextEntry::make('budget_range'),
                TextEntry::make('market'),
                TextEntry::make('timeline'),
                TextEntry::make('contact_as'),
                TextEntry::make('engagement_type'),
                TextEntry::make('attribution.utm_source')->label('Source'),
                TextEntry::make('business_goal'),
                TextEntry::make('current_problem'),
                TextEntry::make('current_tools'),
                TextEntry::make('message')->columnSpanFull(),
                TextEntry::make('estimate_summary')->columnSpanFull()->hidden(fn (ContactMessage $record) => blank($record->estimate_summary)),
            ]),
            Section::make('CRM')->columns(3)->schema([
                TextEntry::make('status')->badge()->formatStateUsing(fn ($state) => Str::headline($state)),
                TextEntry::make('follow_up_at')->dateTime(),
                TextEntry::make('estimated_value')->suffix(fn (ContactMessage $record) => ' '.$record->currency),
                TextEntry::make('private_notes')->columnSpanFull(),
                TextEntry::make('lost_reason')->columnSpanFull()->visible(fn (ContactMessage $record) => filled($record->lost_reason)),
            ]),
            RepeatableEntry::make('activities')->label('Activity and notifications')
                ->state(fn (ContactMessage $record) => $record->activities()->latest('id')->get())
                ->columns(3)->schema([
                    TextEntry::make('created_at')->label('Time')->dateTime(),
                    TextEntry::make('type')->label('Event')->formatStateUsing(fn ($state) => Str::headline($state)),
                    TextEntry::make('details.note')->label('Note'),
                ])->columnSpanFull(),
        ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListInquiries::route('/'),
            'view' => Pages\ViewInquiry::route('/{record}'),
        ];
    }
}
