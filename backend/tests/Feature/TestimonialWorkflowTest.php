<?php

use App\Filament\Resources\TestimonialResource\Pages\ManageTestimonials;
use App\Models\Project;
use App\Models\Testimonial;
use App\Models\User;
use App\Services\TestimonialFiles;
use App\Services\TestimonialWorkflow;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Livewire\Livewire;
use Symfony\Component\HttpKernel\Exception\HttpException;

uses(RefreshDatabase::class);

beforeEach(function () {
    Storage::fake('local');
    $this->admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($this->admin);
    $this->artisan('portfolio:sync-case-studies', ['--apply' => true])->assertSuccessful();
    $this->copy = [
        'project_id' => Project::whereSlug('erplus')->firstOrFail()->id,
        'name' => 'Test fixture',
        'role' => 'Tester',
        'company' => 'Example',
        'company_website' => 'https://example.org',
        'original_locale' => 'en',
        'quote' => 'Isolated fixture only',
        'translations' => [
            'fr' => ['role' => 'Test', 'quote' => 'Essai local', 'approved' => true],
            'ar' => ['role' => 'اختبار', 'quote' => 'تجربة', 'approved' => false],
        ],
        'sort_order' => 2,
        'internal_notes' => 'Private review note',
    ];
    $this->permission = [
        'consent_scope' => ['website', 'photo', 'translations'],
        'consent_date' => today()->toDateString(),
        'evidence' => UploadedFile::fake()->createWithContent('authorization.txt', 'For review only'),
    ];
});

it('denies guests and ordinary users and closes legacy CMS bypasses', function () {
    $record = TestimonialWorkflow::draft($this->copy);
    auth()->logout();
    $this->get('/admin/testimonials')->assertRedirect('/admin/login');
    $this->actingAs(User::factory()->create(['is_admin' => false]));
    $this->get('/admin/testimonials')->assertForbidden();
    expect(fn () => TestimonialWorkflow::transition($record, 'approved', $this->permission))->toThrow(HttpException::class);
    expect(fn () => TestimonialWorkflow::transition($record, 'published'))->toThrow(HttpException::class);
    expect(fn () => TestimonialFiles::downloadEvidence($record))->toThrow(HttpException::class);
    $this->actingAs($this->admin);
    $this->patchJson("/api/admin/testimonials/{$record->id}/publish", ['is_published' => true])->assertNotFound();
    $this->postJson('/api/admin/testimonials', $this->copy)->assertNotFound();
    $this->assertDatabaseCount('testimonial_events', 1);
});

it('preserves legacy drafts and never infers publication consent from old flags', function () {
    DB::table('testimonials')->insert(['name' => 'Old', 'quote' => 'Legacy text', 'is_visible' => true, 'is_published' => true]);
    $this->getJson('/api/testimonials')->assertOk()->assertJsonCount(0, 'data');
    $this->assertDatabaseHas('testimonials', ['name' => 'Old', 'status' => 'draft', 'quote' => 'Legacy text']);
});

it('manages draft edits, search, review, verification, approved consent and publication in Filament', function () {
    $this->get('/admin/testimonials')->assertOk();
    $page = Livewire::test(ManageTestimonials::class);
    $page->callTableAction('create', data: $this->copy + ['photo' => UploadedFile::fake()->image('authorized.jpg')])->assertHasNoTableActionErrors();
    $record = Testimonial::sole();
    expect($record->status)->toBe('draft')->and($record->photo_path)->not->toBeNull();
    $page->searchTable('Example')->assertCanSeeTableRecords([$record])
        ->filterTable('status', 'published')->assertCanNotSeeTableRecords([$record])
        ->resetTableFilters()->callTableAction('edit', $record, ['name' => 'Edited fixture'])
        ->assertHasNoTableActionErrors();
    expect($record->fresh()->name)->toBe('Edited fixture');
    $page->mountTableAction('preview', $record)->assertSee('Private review note')->unmountTableAction();
    foreach (['awaiting_verification', 'awaiting_consent', 'approved', 'published'] as $status) {
        $page->callTableAction($status, $record, $status === 'approved' ? $this->permission : [])->assertHasNoTableActionErrors();
        expect($record->refresh()->status)->toBe($status);
    }
    $page->callTableAction('archived', $record)->assertHasNoTableActionErrors();
    $this->getJson('/api/testimonials')->assertJsonCount(0, 'data');
    expect($record->fresh()->status)->toBe('archived');
    $this->assertDatabaseCount('testimonial_events', 7);
});

it('permits only reviewed locales and in-scope media until withdrawal', function () {
    $row = TestimonialWorkflow::draft($this->copy + [
        'photo' => UploadedFile::fake()->image('client.jpg'),
        'logo' => UploadedFile::fake()->image('company.png'),
        'is_published' => true, 'status' => 'published',
    ]);
    expect($row->status)->toBe('draft');
    expect(fn () => TestimonialWorkflow::transition($row, 'published'))->toThrow(ValidationException::class);
    TestimonialWorkflow::transition($row, 'awaiting_verification');
    TestimonialWorkflow::transition($row, 'awaiting_consent');
    foreach ([[], ['consent_scope' => ['logo']] + $this->permission, ['consent_date' => now()->addDay()->toDateString()] + $this->permission] as $invalid) {
        expect(fn () => TestimonialWorkflow::transition($row, 'approved', $invalid))->toThrow(ValidationException::class);
    }
    $approved = TestimonialWorkflow::transition($row, 'approved', $this->permission);
    expect(Storage::disk('local')->get($approved->evidence_path))->not->toContain('For review only');
    $download = TestimonialFiles::downloadEvidence($approved);
    expect($download->headers->get('Cache-Control'))->toContain('no-store', 'private');
    ob_start();
    $download->sendContent();
    expect(ob_get_clean())->toBe('For review only');
    $this->getJson('/api/testimonials')->assertJsonCount(0, 'data');
    $published = TestimonialWorkflow::transition($row, 'published');
    TestimonialWorkflow::organize($published, ['sort_order' => 0, 'quote' => 'Unauthorized edit']);
    expect($published->refresh()->sort_order)->toBe(0)->and($published->quote)->toBe('Isolated fixture only');
    $url = "/api/testimonials/{$row->id}/media";
    $this->getJson('/api/testimonials?locale=fr')->assertOk()->assertExactJson(['data' => [[
        'id' => $row->id, 'name' => 'Test fixture', 'role' => 'Test', 'company' => 'Example',
        'project' => 'erplus', 'quote' => 'Essai local', 'photo' => true, 'logo' => false, 'website' => null,
    ]]]);
    $this->getJson('/api/testimonials?locale=ar')->assertJsonCount(0, 'data');
    $feed = $this->getJson('/api/testimonials')->assertJsonPath('data.0.quote', 'Isolated fixture only');
    expect($feed->headers->get('Cache-Control'))->toContain('no-store', 'private');
    $this->get("$url/photo")->assertOk()->assertHeader('Content-Type', 'image/jpeg');
    $this->get("$url/logo")->assertNotFound();
    $this->get("$url/evidence")->assertNotFound();
    $published->project->update(['is_published' => false]);
    $this->getJson('/api/testimonials')->assertJsonCount(0, 'data');
    $this->get("$url/photo")->assertNotFound();
    $published->project->update(['is_published' => true]);
    $this->getJson('/api/testimonials')->assertJsonCount(1, 'data');
    expect(fn () => TestimonialWorkflow::draft($this->copy, $published))->toThrow(ValidationException::class);
    TestimonialWorkflow::transition($row, 'withdrawn');
    $this->getJson('/api/testimonials')->assertJsonCount(0, 'data');
    $this->get("$url/photo")->assertNotFound();
    TestimonialWorkflow::organize($row, ['sort_order' => 10, 'status' => 'published']);
    expect($row->fresh()->status)->toBe('withdrawn');
    expect(fn () => TestimonialWorkflow::transition($published, 'published'))->toThrow(ValidationException::class);
    $this->assertDatabaseHas('testimonial_events', ['action' => 'withdrawn', 'actor_id' => $this->admin->id]);
});

it('fails closed on missing consent evidence and excludes rejected drafts', function () {
    $record = TestimonialWorkflow::draft($this->copy);
    TestimonialWorkflow::transition($record, 'awaiting_verification');
    TestimonialWorkflow::transition($record, 'rejected');
    $this->getJson('/api/testimonials')->assertJsonCount(0, 'data');
    TestimonialWorkflow::draft($this->copy, $record);
    TestimonialWorkflow::transition($record, 'awaiting_verification');
    TestimonialWorkflow::transition($record, 'awaiting_consent');
    $approved = TestimonialWorkflow::transition($record, 'approved', $this->permission);
    Storage::disk('local')->delete($approved->evidence_path);
    expect(fn () => TestimonialWorkflow::transition($approved, 'published'))->toThrow(ValidationException::class);
});

it('rejects public contact details, scripts and disguised image uploads', function () {
    foreach ([
        ['quote' => 'private@example.test'],
        ['role' => '<script>'],
        ['name' => '+212 123 456 789'],
        ['photo' => UploadedFile::fake()->createWithContent('photo.jpg', '<svg/>')],
        ['company_website' => 'https://example.test/?email=test'],
        ['translations' => ['fr' => ['approved' => true, 'quote' => 'Essai local']]],
    ] as $invalid) {
        expect(fn () => TestimonialWorkflow::draft($invalid + $this->copy))->toThrow(ValidationException::class);
    }
    $this->assertDatabaseCount('testimonials', 0);
});
