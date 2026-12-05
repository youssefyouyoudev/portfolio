@php($professional = \App\Support\ProfessionalContact::data())
{{ $professional['person'] }} — {{ $professional['brand'] }}
{{ $professional['email'] }}
{{ $professional['telephoneDisplay'] }}
{{ $professional['website'] }}
@foreach($professional['profiles'] as $officialProfile)
{{ $officialProfile['name'] }}: {{ $officialProfile['url'] }}
@endforeach
@if($professional['whatsapp']['enabled'])
WhatsApp: {{ $professional['whatsapp']['url'] }}
@endif
