<?php

namespace App\Mail;

use App\Models\ContactMessage;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class InquiryConfirmation extends Mailable
{
    public string $language;
    public array $copy;
    public string $reference;

    public function __construct(public ContactMessage $lead)
    {
        $this->language = in_array($lead->preferred_language, ['en', 'fr', 'ar'], true) ? $lead->preferred_language : 'en';
        $this->reference = 'YY-'.str_pad((string) $lead->id, 6, '0', STR_PAD_LEFT);
        $kind = $lead->inquiry_kind === 'audit' ? 'review' : (($lead->inquiry_kind === 'agency' || $lead->project_type === 'Agency partnership') ? 'agency' : ($lead->estimate_summary ? 'estimate' : 'project'));
        $titles = [
            'en' => ['project' => 'Your project inquiry is received', 'review' => 'Your website review request is received', 'agency' => 'Your agency partnership inquiry is received', 'estimate' => 'Your project estimate request is received'],
            'fr' => ['project' => 'Votre demande de projet est bien reçue', 'review' => 'Votre demande de revue de site est bien reçue', 'agency' => 'Votre demande de partenariat est bien reçue', 'estimate' => 'Votre demande d’estimation est bien reçue'],
            'ar' => ['project' => 'تم استلام طلب مشروعك', 'review' => 'تم استلام طلب مراجعة موقعك', 'agency' => 'تم استلام طلب الشراكة مع وكالتك', 'estimate' => 'تم استلام طلب تقدير مشروعك'],
        ];
        $this->copy = match ($this->language) {
            'fr' => ['greeting' => 'Bonjour', 'body' => 'Merci de votre confiance. Votre demande a été enregistrée dans notre suivi privé.', 'next' => 'Je vais examiner votre besoin et vous répondre personnellement. Si une précision est nécessaire, nous définirons ensemble la prochaine étape.', 'reply' => 'Vous pouvez répondre directement à cet e-mail pour ajouter une précision.', 'privacy' => 'Ce message concerne uniquement votre demande. Il ne vous inscrit à aucune campagne commerciale. Nous utilisons vos coordonnées pour traiter cet échange.', 'reference' => 'Référence', 'website' => 'Visiter le site', 'privacyLink' => 'Confidentialité'],
            'ar' => ['greeting' => 'مرحباً', 'body' => 'شكراً لثقتك. تم حفظ طلبك في نظام المتابعة الخاص بنا.', 'next' => 'سأراجع احتياجك وأرد عليك شخصياً. إذا احتجنا إلى توضيح، فسنتفق معاً على الخطوة التالية.', 'reply' => 'يمكنك الرد مباشرة على هذه الرسالة لإضافة أي توضيح.', 'privacy' => 'تخص هذه الرسالة طلبك فقط ولا تسجلك في أي حملة تسويقية. نستخدم بيانات التواصل لمعالجة هذا التبادل.', 'reference' => 'المرجع', 'website' => 'زيارة الموقع', 'privacyLink' => 'الخصوصية'],
            default => ['greeting' => 'Hello', 'body' => 'Thank you for getting in touch. Your request has been saved in our private inquiry system.', 'next' => 'I will review what you need and respond personally. If more detail is needed, we will agree on the next step together.', 'reply' => 'You can reply directly to this email to add a detail.', 'privacy' => 'This message relates only to your request. It does not subscribe you to a marketing campaign. We use your contact details to handle this conversation.', 'reference' => 'Reference', 'website' => 'Visit the website', 'privacyLink' => 'Privacy'],
        };
        $this->copy['title'] = $titles[$this->language][$kind];
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            from: new Address(config('mail.from.address'), config('mail.from.name')),
            replyTo: [new Address(config('consultancy.contact_email'), 'YoussefYouyou')],
            subject: $this->copy['title'].' · '.$this->reference,
        );
    }

    public function content(): Content
    {
        return new Content(view: 'emails.inquiry-confirmation', text: 'emails.inquiry-confirmation-text', with: [
            'site' => rtrim(config('consultancy.frontend_url'), '/'),
            'contact' => config('consultancy.contact_email'),
            'logoPath' => base_path('../frontend/public/brand/yy-email-mark.png'),
            'localePrefix' => $this->language === 'en' ? '' : '/'.$this->language,
        ]);
    }
}
