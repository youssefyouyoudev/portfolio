{{ $copy['greeting'] }}{{ $lead->name && $lead->name !== 'Website review requester' ? ' '.$lead->name : '' }},

{{ $copy['title'] }}

{{ $copy['body'] }}

{{ $copy['reference'] }}: {{ $reference }}

{{ $copy['next'] }}

{{ $copy['reply'] }}

@include('emails.professional-signature-text')
{{ $site.$localePrefix }}

{{ $copy['privacy'] }}
{{ $copy['privacyLink'] }}: {{ $site.$localePrefix }}/privacy-policy
