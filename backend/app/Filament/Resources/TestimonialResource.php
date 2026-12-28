<?php

namespace App\Filament\Resources;

use App\Filament\Resources\TestimonialResource\Pages\ManageTestimonials;
use App\Models\Project;
use App\Models\Testimonial;
use App\Services\TestimonialFiles;
use App\Services\TestimonialWorkflow;
use Filament\Facades\Filament;
use Filament\Forms\Components\CheckboxList;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Section;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Forms\Form;
use Filament\Forms\Get;
use Filament\Notifications\Notification;
use Filament\Resources\Resource;
use Filament\Tables\Actions\Action;
use Filament\Tables\Actions\ActionGroup;
use Filament\Tables\Actions\CreateAction;
use Filament\Tables\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class TestimonialResource extends Resource
{
    protected static ?string $model = Testimonial::class;

    protected static ?string $recordTitleAttribute = 'name';

    protected static ?string $navigationIcon = 'heroicon-o-chat-bubble-left-right';

    public static function can(string $action, ?Model $record = null): bool
    {
        return in_array($action, ['viewAny', 'view', 'create', 'update'], true)
            && Filament::auth()->user()?->is_admin
            && parent::can($action, $record);
    }

    public static function form(Form $form): Form
    {
        $translations = [];
        foreach (Testimonial::LANGUAGES as $locale => $language) {
            $translations[] = Section::make($language.' translation')
                ->visible(fn (Get $get) => $get('original_locale') !== $locale)
                ->collapsed()
                ->schema([
                    TextInput::make("translations.$locale.role")->label('Professional position')->maxLength(160),
                    Textarea::make("translations.$locale.quote")->label('Translation')->maxLength(2400),
                    Toggle::make("translations.$locale.approved")->label('Client reviewed and approved this wording')->default(false),
                ]);
        }

        return $form->schema([
            Section::make('Public wording')->columns(2)
                ->description('Use only authorized names and wording. Keep private contacts and consent records out of public text.')
                ->schema([
                    TextInput::make('name')->label('Client name')->required()->maxLength(160),
                    TextInput::make('role')->label('Professional position')->required()->maxLength(160),
                    TextInput::make('company')->required()->maxLength(160),
                    TextInput::make('company_website')->url()->maxLength(512)->helperText('Optional HTTPS website without tracking parameters.'),
                    Select::make('project_id')->label('Portfolio project')->required()->searchable()
                        ->options(fn () => Project::published()->orderBy('title')->pluck('title', 'id')),
                    Select::make('original_locale')->label('Original language')->options(Testimonial::LANGUAGES)->required()->live(),
                    Textarea::make('quote')->label('Original quotation')->required()->maxLength(2400)->columnSpanFull(),
                ]),
            ...$translations,
            Section::make('Optional images')->columns(2)
                ->description('Upload only authorized files. New uploads replace existing images. Publishing each requires its own permission.')
                ->schema([
                    self::imageUpload('photo')->label('Client photograph'),
                    self::imageUpload('logo')->label('Company logo'),
                ]),
            TextInput::make('sort_order')->label('Display order')->integer()->minValue(0)->maxValue(100000)->default(0)->required(),
            Textarea::make('internal_notes')->label('Private administrative notes')->maxLength(4000),
        ]);
    }

    private static function imageUpload(string $field): FileUpload
    {
        return FileUpload::make($field)->disk('local')->visibility('private')
            ->acceptedFileTypes(['image/jpeg', 'image/png'])->maxSize(2048)
            ->rules(['dimensions:max_width=2400,max_height=2400'])->storeFiles(false);
    }

    public static function table(Table $table): Table
    {
        return $table->defaultSort('sort_order')->columns([
            TextColumn::make('name')->description(fn (Testimonial $record) => $record->role)->sortable()->searchable(['name', 'company', 'quote']),
            TextColumn::make('company')->sortable(),
            TextColumn::make('project.title')->searchable()->sortable(),
            TextColumn::make('status')->badge()->sortable()->formatStateUsing(fn (string $state) => Testimonial::STATUSES[$state]),
            TextColumn::make('original_locale')->label('Language')->formatStateUsing(fn (string $state) => Testimonial::LANGUAGES[$state])->placeholder('Review required'),
            TextColumn::make('verified_at')->date()->sortable()->toggleable(),
            TextColumn::make('consent_date')->date()->sortable()->toggleable(),
            TextColumn::make('published_at')->dateTime()->sortable(),
            TextColumn::make('sort_order')->label('Order')->sortable(),
        ])->filters([
            SelectFilter::make('status')->options(Testimonial::STATUSES),
            SelectFilter::make('original_locale')->options(Testimonial::LANGUAGES),
            SelectFilter::make('project')->relationship('project', 'title')->searchable(),
        ])->headerActions([
            CreateAction::make()->label('New testimonial')->modalHeading('Save a private draft')
                ->using(fn (array $data) => self::handleValidation(fn () => TestimonialWorkflow::draft($data))),
        ])->actions([
            Action::make('preview')->label('Review')->modalSubmitAction(false)->modalCancelActionLabel('Close')
                ->modalContent(fn (Testimonial $record) => view('filament.testimonial-preview', [
                    'record' => $record,
                    'events' => DB::table('testimonial_events')->where('testimonial_id', $record->id)->latest('id')->get(),
                ])),
            EditAction::make()->visible(fn (Testimonial $record) => in_array($record->status, ['draft', 'rejected'], true))
                ->using(fn (Testimonial $record, array $data) => self::handleValidation(fn () => TestimonialWorkflow::draft($data, $record))),
            ActionGroup::make([
                self::step('awaiting_verification', 'Request verification'),
                self::step('awaiting_consent', 'Confirm identity and project')->modalDescription('Confirm that you verified the client, their role and the project.'),
                self::step('approved', 'Record consent and approve')->form([
                    DatePicker::make('consent_date')->maxDate(today())->required(),
                    CheckboxList::make('consent_scope')->options(TestimonialWorkflow::SCOPE)->required()->rules(['contains:website']),
                    FileUpload::make('evidence')->label('Private consent evidence')->disk('local')->visibility('private')
                        ->storeFiles(false)->previewable(false)->acceptedFileTypes(['application/pdf', 'image/png', 'image/jpeg', 'text/plain'])
                        ->maxSize(4096)->required(),
                ]),
                self::step('published', 'Publish now')->color('success')->modalDescription('Publish only after checking the approved text and permitted scope in Review.'),
                self::step('rejected', 'Reject and return for correction'),
                self::step('archived', 'Archive')->modalDescription('Hide this entry while preserving its history.'),
                self::step('withdrawn', 'Withdraw consent')->color('danger')->modalDescription('Remove public access immediately. A new authorization requires a new record.'),
                Action::make('organize')->label('Order and private notes')
                    ->fillForm(fn (Testimonial $record) => $record->only(['sort_order', 'internal_notes']))
                    ->form([
                        TextInput::make('sort_order')->label('Display order')->integer()->minValue(0)->maxValue(100000)->required(),
                        Textarea::make('internal_notes')->label('Private administrative notes')->maxLength(4000),
                    ])->action(fn (Testimonial $record, array $data) => TestimonialWorkflow::organize($record, $data)),
                Action::make('evidence')->label('Download private consent')->visible(fn (Testimonial $record) => filled($record->evidence_path))
                    ->action(fn (Testimonial $record) => TestimonialFiles::downloadEvidence($record)),
            ]),
        ]);
    }

    private static function step(string $status, string $label): Action
    {
        return Action::make($status)->label($label)->requiresConfirmation()
            ->visible(fn (Testimonial $record) => in_array($status, TestimonialWorkflow::TRANSITIONS[$record->status], true))
            ->action(function (Testimonial $record, array $data) use ($status) {
                self::handleValidation(fn () => TestimonialWorkflow::transition($record, $status, $data));
                Notification::make()->title(Testimonial::STATUSES[$status])->success()->send();
            });
    }

    private static function handleValidation(\Closure $operation): Testimonial
    {
        try {
            return $operation();
        } catch (ValidationException $error) {
            Notification::make()->title('Check testimonial details')->body(collect($error->errors())->flatten()->first())->danger()->send();
            throw $error;
        }
    }

    public static function getPages(): array
    {
        return ['index' => ManageTestimonials::route('/')];
    }
}
