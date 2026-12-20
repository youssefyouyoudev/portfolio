<?php

use App\Filament\Resources\InquiryResource;
use App\Filament\Resources\InquiryResource\Pages\ListInquiries;
use App\Models\ContactMessage;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Queue;
use Livewire\Livewire;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->lead = ContactMessage::create([
        'name' => 'Owner',
        'email' => 'visitor@example.test',
        'project_type' => 'Automation',
        'budget_range' => 'Small project',
        'message' => 'Example <script>unsafe()</script> brief',
        'private_notes' => 'Internal notes',
        'status' => 'qualified',
        'submission_key_hash' => str_repeat('a', 64),
    ]);
});

it('requires an administrator for both inquiry pages', function () {
    foreach (['/admin/inquiries', '/admin/inquiries/'.$this->lead->id] as $url) {
        $this->get($url)->assertRedirect('/admin/login');
    }
    $this->actingAs(User::factory()->create(['is_admin' => false]));
    $this->get('/admin/inquiries')->assertForbidden();
    $this->get('/admin/inquiries/'.$this->lead->id)->assertForbidden();
});

it('shows escaped, read-only inquiry details without dispatching notifications', function () {
    Queue::fake();
    $this->actingAs(User::factory()->create(['is_admin' => true]));
    $this->lead->activities()->create(['type' => 'status_changed', 'details' => ['note' => 'Reviewed request']]);
    $before = $this->lead->fresh()->getAttributes();
    $this->get('/admin/inquiries/'.$this->lead->id)->assertOk()
        ->assertSee($this->lead->message)->assertSee('Internal notes')->assertSee('Reviewed request')
        ->assertDontSee($this->lead->submission_key_hash)->assertDontSee('<script>unsafe()</script>', false);
    expect(InquiryResource::canCreate())->toBeFalse()
        ->and(InquiryResource::canEdit($this->lead))->toBeFalse()
        ->and(InquiryResource::canDelete($this->lead))->toBeFalse()
        ->and($this->lead->fresh()->getAttributes())->toEqual($before);
    $this->assertDatabaseCount('lead_activities', 1);
    Queue::assertNothingPushed();
});

it('searches and filters the pipeline and excludes deleted inquiries', function () {
    $this->actingAs(User::factory()->create(['is_admin' => true]));
    Livewire::test(ListInquiries::class)
        ->searchTable('visitor@example.test')->assertCanSeeTableRecords([$this->lead])
        ->filterTable('status', 'new')->assertCanNotSeeTableRecords([$this->lead])
        ->filterTable('status', 'qualified')->assertCanSeeTableRecords([$this->lead]);
    $this->lead->delete();
    $this->get('/admin/inquiries/'.$this->lead->id)->assertNotFound();
    Livewire::test(ListInquiries::class)->assertCanNotSeeTableRecords([$this->lead]);
});
