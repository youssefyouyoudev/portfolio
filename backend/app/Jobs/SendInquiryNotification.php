<?php

namespace App\Jobs;

use App\Models\ContactMessage;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\Middleware\WithoutOverlapping;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class SendInquiryNotification implements ShouldQueue
{
    use Queueable;

    public int $tries = 3;

    public function backoff(): array
    {
        return [60, 300, 900];
    }

    public function __construct(public int $leadId) {}

    public function middleware(): array
    {
        // Serialize owner-triggered retries and queue retries for the same lead.
        // SMTP acceptance followed by a worker crash still needs transport-side reconciliation.
        return [(new WithoutOverlapping('inquiry-notification:'.$this->leadId))->shared()->releaseAfter(30)->expireAfter(300)];
    }

    public function handle(): void
    {
        $lead = ContactMessage::find($this->leadId);
        if (! $lead) {
            return;
        }
        if (! config('consultancy.notify')) {
            $lead->activities()->create(['type' => 'notification_disabled', 'details' => []]);
            return;
        }
        if (in_array(config('mail.default'), ['log', 'array'], true)) {
            $lead->activities()->create(['type' => 'notification_transport_unavailable', 'details' => []]);
            return;
        }
        $recipient = config('consultancy.notification_email');
        if ($recipient && ! $lead->activities()->where('type', 'notification_owner_accepted')->exists()) {
            Mail::raw('A new inquiry is stored in the private admin inbox. Reference #'.$lead->id.'. Sign in to review and respond.', fn ($mail) => $mail->to($recipient)->subject('New YoussefYouyou inquiry #'.$lead->id));
            $lead->activities()->create(['type' => 'notification_owner_accepted', 'details' => ['transport' => config('mail.default')]]);
        }
        $text = match ($lead->preferred_language) {
            'fr' => 'Merci. Votre demande a été enregistrée. Youssef l’étudiera et vous répondra personnellement.',
            'ar' => 'شكرًا. تم حفظ استفسارك. سيراجعه يوسف ويرد عليك شخصيًا.',
            default => 'Thank you. Your inquiry has been saved. Youssef will review it and respond personally.',
        };
        if (! $lead->activities()->where('type', 'notification_requester_accepted')->exists()) {
            Mail::raw($text, fn ($mail) => $mail->to($lead->email)->subject('YoussefYouyou · #'.$lead->id));
            $lead->activities()->create(['type' => 'notification_requester_accepted', 'details' => ['transport' => config('mail.default')]]);
        }
    }

    public function failed(?\Throwable $exception): void
    {
        ContactMessage::find($this->leadId)?->activities()->create(['type' => 'notification_failed', 'details' => []]);
        Log::warning('Inquiry notification failed', ['lead_id' => $this->leadId]);
    }
}
