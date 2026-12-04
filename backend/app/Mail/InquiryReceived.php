<?php

namespace App\Mail;

use App\Models\ContactMessage;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class InquiryReceived extends Mailable
{
    public function __construct(public ContactMessage $lead) {}

    public function envelope(): Envelope
    {
        return new Envelope(from: new Address(config('mail.from.address'), config('mail.from.name')), replyTo: [new Address($this->lead->email, $this->lead->name)], subject: 'New YoussefYouyou inquiry · YY-'.str_pad((string) $this->lead->id, 6, '0', STR_PAD_LEFT));
    }

    public function content(): Content
    {
        return new Content(view: 'emails.inquiry-received', text: 'emails.inquiry-received-text', with: ['adminUrl' => rtrim(config('consultancy.frontend_url'), '/').'/admin/leads']);
    }
}
