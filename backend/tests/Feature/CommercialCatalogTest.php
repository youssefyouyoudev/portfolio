<?php

use App\Models\Project;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Laravel\Sanctum\Sanctum;

uses(RefreshDatabase::class);

function reviewedProject(): array
{
    return json_decode(file_get_contents(base_path('../frontend/content/case-studies.json')), true)['projects'][0];
}

it('applies the reviewed featured selection once while preserving legacy publication and content', function () {
    $legacy = Project::create(['title' => 'RiFiTV', 'slug' => 'rifitv', 'category' => 'media', 'summary' => 'Owner legacy summary', 'business_value' => 'Value', 'stack' => [], 'features' => [], 'problems_solved' => [], 'is_published' => false, 'is_featured' => true, 'sort_order' => 0]);
    $this->artisan('portfolio:sync-case-studies', ['--apply' => true])->assertSuccessful();
    expect($legacy->fresh()->is_featured)->toBeFalse()->and($legacy->fresh()->is_published)->toBeFalse()->and($legacy->fresh()->summary)->toBe('Owner legacy summary');
    $legacy->refresh()->update(['is_featured' => true, 'sort_order' => 42]);
    $this->artisan('portfolio:sync-case-studies', ['--apply' => true])->assertSuccessful();
    expect($legacy->fresh()->is_featured)->toBeTrue()->and($legacy->fresh()->sort_order)->toBe(42);
});

it('previews imports without writes and preserves owner edits and deleted projects', function () {
    $this->artisan('portfolio:sync-case-studies')->assertSuccessful();
    $this->assertDatabaseCount('projects', 0);
    $this->artisan('portfolio:sync-case-studies', ['--apply' => true])->assertSuccessful();
    $this->assertDatabaseCount('projects', 7);
    $project = Project::where('slug', 'erplus')->firstOrFail();
    $case = $project->case_study;
    $case['commercial']['locales']['fr']['summary'] = 'Owner-edited summary';
    $project->update(['case_study' => $case, 'is_published' => false]);
    Project::where('slug', 'rifitv')->firstOrFail()->delete();
    $this->artisan('portfolio:sync-case-studies', ['--apply' => true])->assertSuccessful();
    expect($project->fresh()->case_study['commercial']['locales']['fr']['summary'])->toBe('Owner-edited summary');
    expect(Project::where('slug', 'rifitv')->exists())->toBeFalse();
    $this->getJson('/api/projects')->assertOk()->assertJsonPath('meta.commercial_catalog_version', 3)->assertJsonMissing(['slug' => 'erplus'])->assertJsonMissing(['slug' => 'rifitv']);
});

it('honors project fields and withholds unapproved galleries and commercial content', function () {
    $case = reviewedProject();
    $case['gallery'][0]['publicationApproved'] = false;
    $project = Project::create(['title' => 'Owner title', 'slug' => 'erplus', 'category' => 'business', 'summary' => 'Summary', 'business_value' => 'Value', 'stack' => [], 'features' => [], 'problems_solved' => [], 'is_published' => true, 'is_featured' => false, 'sort_order' => 19, 'case_study' => ['commercial' => $case]]);
    $response = $this->getJson('/api/projects')->assertOk()->assertJsonPath('data.0.commercial.title', 'Owner title')->assertJsonPath('data.0.commercial.featured', false)->assertJsonPath('data.0.commercial.order', 19);
    expect(count($response->json('data.0.commercial.gallery')))->toBe(count($case['gallery']) - 1);
    $case['publicationApproved'] = false;
    $project->update(['case_study' => ['commercial' => $case]]);
    $this->getJson('/api/projects')->assertJsonPath('data.0.commercial', null)->assertJsonMissingPath('data.0.case_study.commercial');
});

it('validates translated evidence and rejects unsafe gallery paths in the existing admin', function () {
    Sanctum::actingAs(User::factory()->create(['is_admin' => true]));
    $case = reviewedProject();
    $payload = ['title' => 'Reviewed ERP', 'slug' => 'reviewed-erp', 'category' => 'business', 'summary' => 'Summary', 'business_value' => 'Value', 'stack' => [], 'features' => [], 'problems_solved' => [], 'case_study' => ['commercial' => $case]];
    $this->postJson('/api/admin/projects', $payload)->assertCreated();
    $payload['slug'] = 'invalid-erp';
    $payload['case_study']['commercial']['gallery'][0]['src'] = '/images/projects/../../secret.png';
    unset($payload['case_study']['commercial']['locales']['ar']['summary']);
    $this->postJson('/api/admin/projects', $payload)->assertUnprocessable()->assertJsonValidationErrors(['case_study.commercial.gallery.0.src', 'case_study.commercial.locales.ar.summary']);
});

it('rejects active svg uploads and directory traversal', function () {
    Sanctum::actingAs(User::factory()->create(['is_admin' => true]));
    $this->post('/api/admin/media/upload', ['file' => UploadedFile::fake()->createWithContent('active.svg', '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>')], ['Accept' => 'application/json'])->assertUnprocessable();
    $this->post('/api/admin/media/upload', ['file' => UploadedFile::fake()->image('photo.png'), 'directory' => '../outside'], ['Accept' => 'application/json'])->assertUnprocessable()->assertJsonValidationErrors('directory');
});
