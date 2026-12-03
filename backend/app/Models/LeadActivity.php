<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LeadActivity extends Model
{
    protected $fillable = ['contact_message_id', 'user_id', 'type', 'details'];

    protected function casts(): array
    {
        return ['details' => 'array'];
    }
}
