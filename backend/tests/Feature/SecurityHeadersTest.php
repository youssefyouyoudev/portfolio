<?php

namespace Tests\Feature;

use Tests\TestCase;

class SecurityHeadersTest extends TestCase
{
    public function test_private_responses_have_scoped_observation_headers(): void
    {
        foreach (['/admin/login', '/api/admin/leads'] as $path) {
            $response = $this->get($path);
            $response->assertStatus($path === '/admin/login' ? 200 : 401)
                ->assertHeader('Referrer-Policy', 'no-referrer')
                ->assertHeaderMissing('Content-Security-Policy');
            $this->assertTrue($response->headers->hasCacheControlDirective('no-store'));
            $policy = $response->headers->get('Content-Security-Policy-Report-Only');
            $this->assertStringContainsString($path === '/admin/login' ? "script-src 'self'" : "default-src 'none'", $policy);
            $this->assertStringNotContainsString('unsafe-eval', $policy);
        }
        $this->postJson('/csp-report', [])->assertNoContent()->assertHeaderMissing('set-cookie');
    }
}
