New inquiry #{{ $lead->id }}

Name: {{ $lead->name }}
Email: {{ $lead->email }}
Request: {{ $lead->inquiry_kind }} / {{ $lead->project_type }}
Company: {{ $lead->company }}
Language / market: {{ $lead->preferred_language }} / {{ $lead->market }}
Budget / timing: {{ $lead->budget_range }} / {{ $lead->timeline }}
Website: {{ $lead->website_url }}

Message:
{{ $lead->message }}

@if($lead->estimate_summary)
Estimate context:
{{ $lead->estimate_summary }}
@endif

Secure admin dashboard (sign-in required): {{ $adminUrl }}
