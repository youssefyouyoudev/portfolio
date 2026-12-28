<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

final class SecurityHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        // Drop report bodies before application routing, sessions or logging.
        if ($request->is('csp-report') && $request->isMethod('POST')) {
            return response()->noContent(204, ['Cache-Control' => 'no-store']);
        }

        $response = $next($request);
        $headers = $response->headers;
        $json = $request->is('api/*', 'up');
        $policy = $json
            ? "default-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'"
            : "default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'; "
                ."script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.bunny.net; "
                ."font-src 'self' data: https://fonts.bunny.net; img-src 'self' data: blob:; connect-src 'self'; worker-src 'self' blob:";
        $headers->set('Content-Security-Policy-Report-Only', $policy.'; report-to csp');
        $headers->set('Reporting-Endpoints', 'csp="/csp-report"');
        $headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
        $headers->set('Referrer-Policy', 'no-referrer');
        // Nginx already sets these on successful responses and redirects.
        if ($response->getStatusCode() >= 400) {
            $headers->set('X-Frame-Options', 'SAMEORIGIN');
            $headers->set('X-Content-Type-Options', 'nosniff');
        }

        if ($request->is('admin', 'admin/*', 'login', 'livewire*', 'sanctum/*', 'api/admin/*', 'api/chatbot/*', 'api/testimonials*')
            || ! $request->isMethodSafe()) {
            $headers->set('Cache-Control', 'private, no-store, max-age=0');
            $headers->set('Cross-Origin-Resource-Policy', 'same-site');
        }

        return $response;
    }
}
