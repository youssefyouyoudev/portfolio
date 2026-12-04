<?php

use App\Jobs\SendInquiryNotification;
use App\Mail\InquiryConfirmation;
use App\Mail\InquiryReceived;
use App\Models\ContactMessage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;

uses(RefreshDatabase::class);

beforeEach(function () {
    config(['mail.from.address' => 'contact@youssefyouyou.com', 'mail.from.name' => 'YoussefYouyou', 'consultancy.notify' => true, 'consultancy.notification_email' => 'contact@youssefyouyou.com', 'mail.default' => 'smtp']);
});

it('renders escaped localized multipart confirmations with the approved logo and no customer message', function (string $language, string $kind, string $expected) {
    $lead = ContactMessage::create(['budget_range' => 'Not sure yet', 'name' => '<script>unsafe</script>', 'email' => 'requester@example.test', 'project_type' => $kind === 'agency' ? 'Agency partnership' : 'B2B website', 'message' => 'PRIVATE BODY NEVER ECHOED TO THE CONFIRMATION', 'preferred_language' => $language, 'inquiry_kind' => $kind === 'review' ? 'audit' : 'project', 'estimate_summary' => $kind === 'estimate' ? 'Draft scope' : null]);
    $mail = new InquiryConfirmation($lead);
    $html = preg_replace('/data:image\/png;base64,[^"]+/s', 'embedded-approved-logo', $mail->render());
    expect($html)->toContain($expected)->toContain('lang="'.$language.'"')->toContain('dir="'.($language === 'ar' ? 'rtl' : 'ltr').'"')
        ->toContain('embedded-approved-logo')->toContain('&lt;script&gt;unsafe&lt;/script&gt;')->not->toContain('<script>unsafe</script>')->not->toContain($lead->message)->not->toContain('google-analytics');
    expect($mail->content()->text)->toBe('emails.inquiry-confirmation-text');
    expect($mail->envelope()->from->address)->toBe('contact@youssefyouyou.com')->and($mail->envelope()->replyTo[0]->address)->toBe('contact@youssefyouyou.com');
})->with([
    ['en', 'project', 'Your project inquiry is received'], ['en', 'review', 'Your website review request is received'], ['en', 'agency', 'Your agency partnership inquiry is received'], ['en', 'estimate', 'Your project estimate request is received'],
    ['fr', 'project', 'Votre demande de projet est bien reçue'], ['fr', 'review', 'Votre demande de revue de site est bien reçue'], ['fr', 'agency', 'Votre demande de partenariat est bien reçue'], ['fr', 'estimate', 'Votre demande d’estimation est bien reçue'],
    ['ar', 'project', 'تم استلام طلب مشروعك'], ['ar', 'review', 'تم استلام طلب مراجعة موقعك'], ['ar', 'agency', 'تم استلام طلب الشراكة مع وكالتك'], ['ar', 'estimate', 'تم استلام طلب تقدير مشروعك'],
]);

it('uses the validated requester as owner reply-to while retaining the professional sender', function () {
    $lead = ContactMessage::create(['budget_range' => 'Not sure yet', 'name' => 'Owner QA', 'email' => 'requester@example.test', 'project_type' => 'B2B website', 'message' => 'A real saved request']);
    $mail = new InquiryReceived($lead);
    expect($mail->envelope()->from->address)->toBe('contact@youssefyouyou.com')->and($mail->envelope()->replyTo[0]->address)->toBe($lead->email);
    expect($mail->render())->toContain('https://www.youssefyouyou.com/admin/leads')->toContain('A real saved request');
});

it('sends an HTML and plain-text alternative with an inline logo and no remote tracking image', function () {
    $lead = ContactMessage::create(['budget_range' => 'Not sure yet', 'name' => 'Owner QA', 'email' => 'requester@example.test', 'project_type' => 'B2B website', 'message' => 'A saved request', 'preferred_language' => 'fr']);
    $sent = Mail::mailer('array')->to($lead->email)->send(new InquiryConfirmation($lead));
    $email = $sent->getOriginalMessage();
    expect($email->getTextBody())->toContain('Votre demande de projet est bien reçue')->toContain('YY-000001');
    expect($email->getHtmlBody())->toContain('cid:')->not->toContain('<img src="http');
    expect(count($email->getAttachments()))->toBe(1);
});

it('retains the saved lead on a partial delivery failure and retries only the missing message', function () {
    $lead = ContactMessage::create(['budget_range' => 'Not sure yet', 'name' => 'Owner QA', 'email' => 'requester@example.test', 'project_type' => 'B2B website', 'message' => 'A real saved request']);
    $pending = Mockery::mock(\Illuminate\Mail\PendingMail::class);
    Mail::shouldReceive('to')->with('contact@youssefyouyou.com')->once()->andReturn($pending);
    $pending->shouldReceive('send')->with(Mockery::type(InquiryReceived::class))->once()->andReturnNull();
    $requester = Mockery::mock(\Illuminate\Mail\PendingMail::class);
    Mail::shouldReceive('to')->with($lead->email)->once()->andReturn($requester);
    $requester->shouldReceive('send')->once()->andThrow(new RuntimeException('sensitive transport diagnostic'));
    $job = new SendInquiryNotification($lead->id);
    expect(fn () => $job->handle())->toThrow(RuntimeException::class);
    expect($lead->fresh())->not->toBeNull()->and($lead->activities()->where('type', 'notification_owner_accepted')->count())->toBe(1);
    $failure = $lead->activities()->where('type', 'notification_attempt_failed')->firstOrFail();
    expect($failure->details['stage'])->toBe('requester')->and(json_encode($failure->details))->not->toContain('sensitive transport diagnostic');
    Mail::shouldReceive('getDefaultDriver')->andReturn('smtp');
    Mail::fake();
    (new SendInquiryNotification($lead->id))->handle();
    Mail::assertNotSent(InquiryReceived::class);
    Mail::assertSent(InquiryConfirmation::class, 1);
});
