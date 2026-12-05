@php
    $professional = \App\Support\ProfessionalContact::data();
    $signatureLocale = $signatureLocale ?? 'en';
    $signatureLocale = in_array($signatureLocale, ['en', 'fr', 'ar'], true) ? $signatureLocale : 'en';
    $role = ['en' => 'Software & AI Consultancy', 'fr' => 'Conseil en logiciels et IA', 'ar' => 'استشارات البرمجيات والذكاء الاصطناعي'][$signatureLocale];
@endphp
<div lang="{{ $signatureLocale }}" dir="{{ $signatureLocale === 'ar' ? 'rtl' : 'ltr' }}" style="margin-top:24px;border-top:2px solid #C69540;padding-top:14px;font-size:13px;line-height:1.9;color:#163D30;">
<p style="margin:0 0 6px;"><strong>{{ $professional['person'] }}</strong><br>{{ $professional['brand'] }} · {{ $role }}</p>
<a href="mailto:{{ $professional['email'] }}" style="color:#024B33;">{{ $professional['email'] }}</a><br>
<a href="tel:{{ $professional['telephone'] }}" dir="ltr" style="color:#024B33;">{{ $professional['telephoneDisplay'] }}</a><br>
@foreach($professional['profiles'] as $officialProfile)
<a href="{{ $officialProfile['url'] }}" style="color:#024B33;">{{ $officialProfile['name'] }}</a>{{ !$loop->last || $professional['whatsapp']['enabled'] ? ' · ' : '' }}
@endforeach
@if($professional['whatsapp']['enabled'])
<a href="{{ $professional['whatsapp']['url'].'?text='.rawurlencode($professional['whatsapp']['messages'][$signatureLocale]) }}" style="color:#024B33;">WhatsApp</a>
@endif
</div>
