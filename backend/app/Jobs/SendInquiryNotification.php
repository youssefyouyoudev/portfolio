<?php

namespace App\Jobs;

use App\Models\ContactMessage;
use App\Mail\InquiryReceived;
use App\Mail\InquiryConfirmation;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\Middleware\WithoutOverlapping;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class SendInquiryNotification implements ShouldQueue
{
    use Queueable;

    public int $tries = 3;
    public int $timeout = 60;

    public function backoff(): array
    {
        return [60, 300, 900];
    }

    public function __construct(public int $leadId)
    {
        $this->onQueue('mail');
    }

    public function middleware(): array
    {
        // Serialize owner-triggered retries and queue retries for the same lead.
        // SMTP acceptance followed by a worker crash still needs transport-side reconciliation.
        return [(new WithoutOverlapping('inquiry-notification:'.$this->leadId))->shared()->releaseAfter(30)->expireAfter(80)];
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
        $stage = 'owner';
        try {
            if ($recipient && ! $lead->activities()->where('type', 'notification_owner_accepted')->exists()) {
                Mail::to($recipient)->send(new InquiryReceived($lead));
                $lead->activities()->create(['type' => 'notification_owner_accepted', 'details' => ['transport' => config('mail.default')]]);
            }
            $stage = 'requester';
            if (! $lead->activities()->where('type', 'notification_requester_accepted')->exists()) {
                Mail::to($lead->email)->send(new InquiryConfirmation($lead));
                $lead->activities()->create(['type' => 'notification_requester_accepted', 'details' => ['transport' => config('mail.default')]]);
            }
        } catch (\Throwable $exception) {
            // Keep SMTP diagnostic strings and customer addresses out of activity/log payloads.
            $lead->activities()->create(['type' => 'notification_attempt_failed', 'details' => ['stage' => $stage, 'attempt' => $this->attempts(), 'exception_class' => $exception::class]]);
            throw new \RuntimeException('Inquiry mail transport failed during '.$stage.' notification. Lead #'.$this->leadId.' remains saved.');
        }
    }

    public function failed(?\Throwable $exception): void
    {
        ContactMessage::find($this->leadId)?->activities()->create(['type' => 'notification_failed', 'details' => []]);
        Log::warning('Inquiry notification failed', ['lead_id' => $this->leadId]);
    }
}
