<?php

namespace Tests\Feature;

use Tests\TestCase;

class ProfessionalContactTest extends TestCase
{
    public function test_localized_confirmation_signatures_render_without_sending_email(): void
    {
        $source = \App\Support\ProfessionalContact::data();
        foreach (['en', 'fr', 'ar'] as $locale) {
            $lead = new \App\Models\ContactMessage([
                'name' => 'Synthetic owner QA', 'email' => 'qa@example.test',
                'preferred_language' => $locale, 'project_type' => 'B2B website',
                'inquiry_kind' => 'project',
            ]);
            $lead->id = 1;
            $html = (new \App\Mail\InquiryConfirmation($lead))->render();
            $this->assertStringContainsString('tel:'.$source['telephone'], $html);
            $this->assertStringContainsString('lang="'.$locale.'"', $html);
            foreach ($source['profiles'] as $profile) {
                $this->assertStringContainsString($profile['url'], $html);
            }
            $this->assertStringContainsString(rawurlencode($source['whatsapp']['messages'][$locale]), $html);
            $plain = view('emails.professional-signature-text')->render();
            $this->assertStringContainsString($source['telephoneDisplay'], $plain);
        }
    }

    public function test_public_profile_matches_the_owner_approved_shared_contact_source(): void
    {
        $source = json_decode(file_get_contents(base_path('../frontend/content/professional-contact.json')), true);
        $response = $this->getJson('/api/profile')->assertOk();
        $response->assertJsonPath('title', 'Independent Software & AI Consultant')
            ->assertJsonPath('email', $source['email'])
            ->assertJsonPath('telephone', $source['telephone'])
            ->assertJsonPath('website', $source['website'])
            ->assertJsonPath('whatsapp', $source['whatsapp']['url'])
            ->assertJsonPath('social_profiles', $source['profiles']);
        foreach ($source['profiles'] as $profile) {
            $response->assertJsonPath($profile['id'], $profile['url']);
        }
    }
}
