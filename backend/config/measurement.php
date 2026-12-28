<?php

return [
    // Enable only after the owner has cleared campaign data linkage to inquiries.
    'attribution_enabled' => env('INQUIRY_ATTRIBUTION', 'disabled') === 'enabled',
];
