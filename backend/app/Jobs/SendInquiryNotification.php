<?php

namespace App\Jobs;

use App\Models\ContactMessage;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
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

    public function handle(): void
    {
        $lead = ContactMessage::find($this->leadId);
        if (! $lead) {
            return;
        }
        $recipient = config('consultancy.notification_email');
        if ($recipient) {
            Mail::raw('A new inquiry is stored in the private admin inbox. Reference #'.$lead->id.'. Sign in to review and respond.', fn ($mail) => $mail->to($recipient)->subject('New YoussefYouyou inquiry #'.$lead->id));
        }
        $text = match ($lead->preferred_language) {
            'fr' => 'Merci. Votre demande a été enregistrée. Youssef l’étudiera et vous répondra personnellement.',
            'ar' => 'شكرًا. تم حفظ استفسارك. سيراجعه يوسف ويرد عليك شخصيًا.',
            default => 'Thank you. Your inquiry has been saved. Youssef will review it and respond personally.',
        };
        Mail::raw($text, fn ($mail) => $mail->to($lead->email)->subject('YoussefYouyou · #'.$lead->id));
    }

    public function failed(?\Throwable $exception): void
    {
        Log::warning('Inquiry notification failed', ['lead_id' => $this->leadId]);
    }
}
