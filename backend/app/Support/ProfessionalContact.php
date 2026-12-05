<?php

namespace App\Support;

final class ProfessionalContact
{
    /** Public owner-approved values shared with the frontend and document generators. */
    public static function data(): array
    {
        return json_decode(file_get_contents(base_path('../frontend/content/professional-contact.json')), true, 512, JSON_THROW_ON_ERROR);
    }

    public static function profileFields(): array
    {
        $contact = self::data();
        $profiles = array_column($contact['profiles'], 'url', 'id');

        return array_merge($profiles, [
            'name' => $contact['person'],
            'brand' => $contact['brand'],
            'email' => $contact['email'],
            'website' => $contact['website'],
            'telephone' => $contact['telephone'],
            'social_profiles' => $contact['profiles'],
            'whatsapp' => $contact['whatsapp']['enabled'] ? $contact['whatsapp']['url'] : null,
        ]);
    }
}
