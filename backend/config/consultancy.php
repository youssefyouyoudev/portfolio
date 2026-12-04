<?php

return [
    // Enable only after sandbox verification and owner approval of notification recipients.
    'notify' => env('CONSULTANCY_MAIL_ENABLED', false),
    'notification_email' => env('CONSULTANCY_NOTIFICATION_EMAIL'),
    'contact_email' => 'contact@youssefyouyou.com',
    'frontend_url' => env('CONSULTANCY_FRONTEND_URL', 'https://www.youssefyouyou.com'),
];
