<?php

use App\Filament\Pages\CommercialAnalytics;
use App\Models\ContactMessage;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Queue;
use Livewire\Livewire;

uses(RefreshDatabase::class);

beforeEach(function () {
    Queue::fake();
    $this->payload = [
        'name' => 'Local fixture',
        'email' => 'fixture@example.test',
        'message' => 'Internal reporting automation for our office.',
        'project_type' => 'Automation',
        'budget_range' => 'Small project',
        'preferred_language' => 'fr',
        'privacy_acknowledged' => true,
        'inquiry_kind' => 'project',
    ];
});

it('allows only bounded attribution at each touch and keeps the legacy flat source', function () {
    config(['measurement.attribution_enabled' => true]);
    $first = ['landing_page' => '/pricing', 'referrer' => 'https://source.example.test', 'utm_source' => 'search', 'utm_medium' => 'email'];
    $last = ['landing_page' => '/fr/start-project', 'utm_source' => 'partner'];
    $tags = ['first_touch' => $first, 'last_touch' => $last] + $last;
    $this->postJson('/api/contact', $this->payload + ['attribution' => $tags])->assertCreated();
    expect(ContactMessage::sole()->attribution)->toEqual($tags);
});

it('returns the legacy CV URL without retaining visitor identities or a second download counter', function () {
    $this->postJson('/api/cv-download', ['source' => 'portfolio', 'email' => 'fixture@example.test'])
        ->assertCreated()->assertJsonStructure(['download_url']);
    $this->assertDatabaseCount('cv_downloads', 0);
});

it('does not retain submitted attribution unless explicitly enabled', function () {
    config(['measurement.attribution_enabled' => false]);
    $this->postJson('/api/contact', $this->payload + ['attribution' => ['utm_source' => 'partner']])->assertCreated();
    expect(ContactMessage::sole()->attribution)->toBeNull();
});

it('accepts a stale form without retaining legacy campaign data or bypassing consent', function () {
    config(['measurement.attribution_enabled' => false]);
    $payload = $this->payload + ['attribution' => [
        'landing_page' => '/fr/start-project',
        'referrer' => 'https://source.example.test',
        'utm_campaign' => 'Launch / December',
        'utm_term' => 'solution métier',
    ]];
    $this->postJson('/api/contact', array_replace($payload, ['privacy_acknowledged' => false]))
        ->assertUnprocessable()->assertJsonValidationErrors('privacy_acknowledged');
    $this->postJson('/api/contact', $payload)->assertCreated();
    expect(ContactMessage::sole()->attribution)->toBeNull();
    config(['measurement.attribution_enabled' => true]);
    $this->postJson('/api/contact', $payload)->assertUnprocessable()->assertJsonValidationErrors('attribution.utm_campaign');
    $this->assertDatabaseCount('contact_messages', 1);
});

it('blocks private or unbounded attribution', function (string $field, string $value) {
    config(['measurement.attribution_enabled' => true]);
    $tags = ['first_touch' => [$field => $value, ...($field === 'landing_page' ? [] : ['landing_page' => '/'])]];
    $this->postJson('/api/contact', $this->payload + ['attribution' => $tags])->assertUnprocessable();
    $this->assertDatabaseCount('contact_messages', 0);
})->with([
    ['landing_page', '/admin/leads'],
    ['landing_page', '/pricing?email=fixture@example.test'],
    ['utm_content', 'contact@example.test'],
    ['utm_term', '212611111111'],
    ['utm_source', 'secret-key'],
    ['referrer', 'https://website.test/visit?private=yes'],
    ['arbitrary', 'value'],
]);

it('keeps commercial analytics and milestone writes restricted to administrators', function () {
    $this->get('/admin/commercial-analytics')->assertRedirect('/admin/login');
    $this->actingAs(User::factory()->create(['is_admin' => false]));
    $this->get('/admin/commercial-analytics')->assertForbidden();
    Livewire::test(CommercialAnalytics::class)->assertForbidden();
    $this->assertDatabaseCount('lead_activities', 0);
});

it('counts only verified milestones and compares equivalent non-deleted inquiry cohorts', function () {
    $this->actingAs($admin = User::factory()->create(['is_admin' => true]));
    $lead = ContactMessage::create($this->payload + ['status' => 'qualified', 'attribution' => [
        'first_touch' => ['utm_source' => 'search'],
        'last_touch' => ['referrer' => 'https://agency.test/hidden'],
    ]]);
    $lead->activities()->create(['type' => 'status_changed', 'details' => ['to' => 'qualified']]);
    ContactMessage::create($this->payload)->delete();
    $older = ContactMessage::create($this->payload + ['status' => 'won']);
    $older->created_at = now()->subDays(28);
    $older->save();
    $this->get('/admin/commercial-analytics')->assertOk()->assertSee('Commercial Analytics')
        ->assertSee('agency.test')->assertDontSee('agency.test/hidden')->assertDontSee('fixture@example.test');
    $page = Livewire::test(CommercialAnalytics::class)
        ->assertSet('current.totals.Inquiries', 1)->assertSet('previous.totals.Inquiries', 1)
        ->assertSet('previous.totals.Customers acquired', 0)
        ->assertSet('current.totals.Qualified leads', 1)
        ->assertSet('current.groups.First source.search.inquiries', 1);
    $log = function ($event, $reference = 'Q-100', $checked = true) use ($page, $lead) {
        return $page->set('leadId', (string) $lead->id)->set('milestone', $event)
            ->set('reference', $reference)->set('verified', $checked)->call('recordMilestone');
    };
    $log('quote_created', 'Q-100', false)->assertHasErrors('verified');
    $log('quote_accepted')->assertHasErrors('reference');
    $log('quote_created')->assertHasNoErrors();
    $log('quote_created', 'q-100')->assertHasErrors('milestone');
    $log('quote_created', 'Q-101')->assertHasNoErrors();
    $log('quote_accepted')->assertHasNoErrors();
    $log('client_converted')->assertHasErrors('milestone');
    $lead->update(['status' => 'won']);
    $log('client_converted', 'Q-101')->assertHasErrors('milestone');
    $log('client_converted')->assertHasNoErrors();
    $log('client_converted')->assertHasErrors('milestone');
    $page->assertSet('current.totals.Quotations', 2)
        ->assertSet('current.totals.Quoted inquiries', 1)
        ->assertSet('current.totals.Accepted quotations', 1)
        ->assertSet('current.totals.Customers acquired', 1)
        ->assertSet('current.totals.Qualified leads', 1)
        ->assertSet('current.groups.Service.Automation.acquired', 1)
        ->assertSet('current.groups.Language.fr.acquired', 1);
    $this->assertDatabaseCount('lead_activities', 5);
    $this->assertDatabaseHas('lead_activities', ['user_id' => $admin->id, 'type' => 'client_converted']);
    $page->set('from', now()->subDays(7)->toDateString())->call('compare')
        ->assertSet('previous.totals.Inquiries', 0)
        ->set('from', now()->subYears(2)->toDateString())->call('compare')->assertHasErrors('from');
    Queue::assertNothingPushed();
});
