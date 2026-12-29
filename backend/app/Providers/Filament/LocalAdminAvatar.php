<?php

namespace App\Providers\Filament;

use Filament\AvatarProviders\Contracts\AvatarProvider;
use Illuminate\Database\Eloquent\Model;

final class LocalAdminAvatar implements AvatarProvider
{
    public function get(Model $record): string
    {
        // A fixed glyph keeps administrator initials out of third-party requests.
        $icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">'
            .'<circle cx="16" cy="16" r="16" fill="#073d33"/>'
            .'<circle cx="16" cy="12" r="5" fill="#fcf7ec"/>'
            .'<path d="M7 26a9 8 0 0 1 18 0" fill="#fcf7ec"/></svg>';

        return 'data:image/svg+xml;base64,'.base64_encode($icon);
    }
}
