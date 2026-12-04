<?php

use App\Jobs\SendInquiryNotification;
use App\Models\ContactMessage;
use App\Models\User;
use Filament\Panel;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Facades\Mail;
use Laravel\Sanctum\Sanctum;

uses(RefreshDatabase::class);

it('returns JSON API errors when clients omit or request an HTML accept header', function () {
    foreach ([[], ['Accept' => 'text/html']] as $headers) {
        $this->get('/api/admin/leads', $headers)->assertUnauthorized()->assertJsonPath('message', 'Unauthenticated.')->assertHeader('Content-Type', 'application/json');
        $this->get('/api/admin/me', $headers)->assertUnauthorized();
        $this->post('/api/contact', [], $headers)->assertUnprocessable()->assertJsonValidationErrors(['name', 'email']);
    }
    $this->assertDatabaseCount('contact_messages', 0);
});

it('restricts the preserved Filament panel to administrators in production', function () {
    $panel = Panel::make()->id('admin');
    expect(User::factory()->make(['is_admin' => true])->canAccessPanel($panel))->toBeTrue();
    expect(User::factory()->make(['is_admin' => false])->canAccessPanel($panel))->toBeFalse();
});
function inquiryPayload(): array
{
    return ['name' => 'Test Owner', 'email' => 'owner@example.com', 'project_type' => 'B2B website', 'budget_range' => 'Not sure yet', 'message' => 'We need a reliable business website and inquiry flow.', 'inquiry_kind' => 'project', 'preferred_language' => 'fr', 'privacy_acknowledged' => true];
}
it('stores a commercial inquiry and history without fingerprint data', function () {
    $this->postJson('/api/contact', inquiryPayload() + ['attribution' => ['landing_page' => '/fr/start-project', 'utm_source' => 'newsletter']])->assertCreated();
    $lead = ContactMessage::firstOrFail();
    expect($lead->preferred_language)->toBe('fr')->and($lead->status)->toBe('new')->and($lead->privacy_acknowledged_at)->not->toBeNull()->and($lead->ip_address)->toBeNull()->and($lead->activities()->count())->toBe(1);
});
it('requires privacy acknowledgement and rejects honeypot submissions', function () {
    $this->postJson('/api/contact', array_replace(inquiryPayload(), ['privacy_acknowledged' => false, 'website' => 'spam']))->assertUnprocessable()->assertJsonValidationErrors(['privacy_acknowledged', 'website']);
    $this->assertDatabaseCount('contact_messages', 0);
});
it('preserves specific mobile maintenance and agency service interests', function () {
    foreach (['Mobile app', 'Maintenance & support', 'Agency partnership'] as $type) {
        $this->postJson('/api/contact', array_replace(inquiryPayload(), ['project_type' => $type, 'market' => 'EUR']))->assertCreated();
        $this->assertDatabaseHas('contact_messages', ['project_type' => $type, 'market' => 'EUR']);
    }
});
it('validates audit URLs without requesting them', function () {
    $this->postJson('/api/contact', array_replace(inquiryPayload(), ['inquiry_kind' => 'audit', 'website_url' => 'file:///etc/passwd']))->assertUnprocessable()->assertJsonValidationErrors('website_url');
});
it('stores a replayed request once and does not repeat its notification dispatch', function () {
    Queue::fake();
    config(['consultancy.notify' => true]);
    $key = (string) Illuminate\Support\Str::uuid();
    $payload = inquiryPayload() + ['market' => 'USD'];
    $this->withHeader('Idempotency-Key', $key)->postJson('/api/contact', $payload)->assertCreated();
    $this->withHeader('Idempotency-Key', $key)->postJson('/api/contact', $payload)->assertCreated();
    $this->assertDatabaseCount('contact_messages', 1);
    $this->assertDatabaseCount('lead_activities', 1);
    expect(ContactMessage::first()->market)->toBe('USD');
    Queue::assertPushed(SendInquiryNotification::class, 1);
    $this->withHeader('Idempotency-Key', $key)->postJson('/api/contact', array_replace($payload, ['message' => 'A changed request must not overwrite the original saved inquiry.']))->assertStatus(409);
    $this->assertDatabaseCount('contact_messages', 1);
});
it('rejects malformed replay keys and unsupported markets', function () {
    $this->withHeader('Idempotency-Key', 'not-a-uuid')->postJson('/api/contact', inquiryPayload() + ['market' => 'GBP'])->assertUnprocessable()->assertJsonValidationErrors(['submission_key', 'market']);
    $this->assertDatabaseCount('contact_messages', 0);
});
it('does not offer notification retry when only a log mailer is configured', function () {
    config(['consultancy.notify' => true, 'mail.default' => 'log']);
    $lead = ContactMessage::create(inquiryPayload());
    $this->postJson('/api/admin/leads/'.$lead->id.'/retry-notification')->assertUnauthorized();
    Sanctum::actingAs(User::factory()->create(['is_admin' => true]));
    $this->getJson('/api/admin/leads/'.$lead->id)->assertOk()->assertJsonPath('notifications_available', false);
    $this->postJson('/api/admin/leads/'.$lead->id.'/retry-notification')->assertStatus(503);
});
it('records transport acceptance and skips accepted recipients on a sequential retry', function () {
    config(['consultancy.notify' => true, 'consultancy.notification_email' => 'owner@example.test', 'mail.default' => 'smtp']);
    Mail::fake();
    $lead = ContactMessage::create(inquiryPayload());
    (new SendInquiryNotification($lead->id))->handle();
    (new SendInquiryNotification($lead->id))->handle();
    expect($lead->activities()->where('type', 'notification_owner_accepted')->count())->toBe(1)
        ->and($lead->activities()->where('type', 'notification_requester_accepted')->count())->toBe(1);
    Mail::assertSent(\App\Mail\InquiryReceived::class, 1);
    Mail::assertSent(\App\Mail\InquiryConfirmation::class, 1);
});
it('accepts a minimal website review and preserves optional objectives', function () {
    $minimal = ['inquiry_kind' => 'audit', 'email' => 'review@example.com', 'website_url' => 'https://example.com', 'privacy_acknowledged' => true];
    $this->postJson('/api/contact', $minimal)->assertCreated();
    $lead = ContactMessage::firstOrFail();
    expect($lead->name)->toBe('Website review requester')->and($lead->website_url)->toBe('https://example.com')->and($lead->inquiry_kind)->toBe('audit')->and($lead->activities()->count())->toBe(1);
    $this->postJson('/api/contact', $minimal + ['message' => 'More inquiries'])->assertCreated();
    expect(ContactMessage::orderByDesc('id')->first()->message)->toBe('More inquiries');
    $this->postJson('/api/contact', array_replace($minimal, ['privacy_acknowledged' => false]))->assertUnprocessable();
});
it('rejects forged pipeline fields and attribution keys from public callers', function () {
    $this->postJson('/api/contact', inquiryPayload() + ['status' => 'won', 'private_notes' => 'forged', 'attribution' => ['secret' => 'no']])->assertUnprocessable();
    $this->postJson('/api/contact', inquiryPayload() + ['status' => 'won', 'private_notes' => 'forged'])->assertCreated();
    expect(ContactMessage::first()->status)->toBe('new')->and(ContactMessage::first()->private_notes)->toBeNull();
});
it('preserves the legacy contact contract', function () {
    $data = inquiryPayload();
    unset($data['inquiry_kind'],$data['privacy_acknowledged']);
    $this->postJson('/api/contact', $data)->assertCreated();
});
it('keeps a saved inquiry when notification dispatch fails', function () {
    config(['consultancy.notify' => true]);
    Queue::shouldReceive('connection')->andThrow(new RuntimeException('queue unavailable'));
    $this->postJson('/api/contact', inquiryPayload())->assertCreated();
    $this->assertDatabaseCount('contact_messages', 1);
});
it('requires authentication and admin authorization for leads', function () {
    $this->getJson('/api/admin/leads')->assertUnauthorized();
    Sanctum::actingAs(User::factory()->create(['is_admin' => false]));
    $this->getJson('/api/admin/leads')->assertForbidden();
});
it('updates the pipeline with history and separates currency totals', function () {
    Sanctum::actingAs(User::factory()->create(['is_admin' => true]));
    $a = ContactMessage::create(array_diff_key(inquiryPayload(), ['privacy_acknowledged' => true]));
    $b = ContactMessage::create(array_diff_key(inquiryPayload(), ['privacy_acknowledged' => true]));
    $this->patchJson('/api/admin/leads/'.$a->id, ['status' => 'qualified', 'estimated_value' => 5000, 'currency' => 'MAD', 'activity' => 'Discovery follow-up'])->assertOk()->assertJsonPath('status', 'qualified');
    $this->patchJson('/api/admin/leads/'.$b->id, ['status' => 'proposal_sent', 'estimated_value' => 1000, 'currency' => 'USD'])->assertOk();
    expect($a->activities()->count())->toBe(1);
    $this->getJson('/api/admin/leads/report')->assertOk()->assertJsonCount(2, 'pipeline_by_currency');
    $this->getJson('/api/admin/leads?status=qualified')->assertOk()->assertJsonCount(1, 'data');
});
it('requires currency when setting a lead value', function () {
    Sanctum::actingAs(User::factory()->create(['is_admin' => true]));
    $lead = ContactMessage::create(array_diff_key(inquiryPayload(), ['privacy_acknowledged' => true]));
    $this->patchJson('/api/admin/leads/'.$lead->id, ['estimated_value' => 200])->assertUnprocessable();
});
it('exports only to an authenticated admin and neutralizes spreadsheet formulas', function () {
    $this->getJson('/api/admin/leads/export')->assertUnauthorized();
    Sanctum::actingAs(User::factory()->create(['is_admin' => true]));
    $lead = ContactMessage::create(array_replace(array_diff_key(inquiryPayload(), ['privacy_acknowledged' => true]), ['name' => '=1+1']));
    $response = $this->get('/api/admin/leads/export')->assertOk();
    expect($response->streamedContent())->toContain("'=1+1");
});
it('queues only after durable storage when notifications are enabled', function () {
    Queue::fake();
    config(['consultancy.notify' => true]);
    $this->postJson('/api/contact', inquiryPayload())->assertCreated();
    Queue::assertPushed(SendInquiryNotification::class, fn ($job) => ContactMessage::whereKey($job->leadId)->exists());
});
