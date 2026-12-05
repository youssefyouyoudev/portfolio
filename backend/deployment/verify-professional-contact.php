<?php

// Read-only deployment gate. Run as the actual PHP worker user; it never sends email.
require __DIR__.'/../vendor/autoload.php';
$app = require __DIR__.'/../bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
$path = base_path('../frontend/content/professional-contact.json');
if (!is_readable($path)) {
    fwrite(STDERR, "Shared public contact file is not readable by the PHP worker user.\n");
    exit(1);
}
$source = App\Support\ProfessionalContact::data();
foreach (['en', 'fr', 'ar'] as $locale) {
    $lead = new App\Models\ContactMessage([
        'name' => 'Synthetic owner QA', 'email' => 'qa@example.test',
        'preferred_language' => $locale, 'project_type' => 'B2B website',
        'inquiry_kind' => 'project',
    ]);
    $lead->id = 1;
    $html = (new App\Mail\InquiryConfirmation($lead))->render();
    if (!str_contains($html, 'tel:'.$source['telephone'])) {
        fwrite(STDERR, "Professional signature verification failed.\n");
        exit(1);
    }
}
echo json_encode(['readable' => true, 'localized_confirmation_renders' => 3, 'email_sent' => false]).PHP_EOL;
