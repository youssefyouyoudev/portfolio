<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ContactMessage extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'name', 'email', 'company', 'country_city', 'business_goal', 'current_problem',
        'project_type', 'budget_range', 'timeline', 'preferred_contact_method',
        'contact_as', 'engagement_type', 'message', 'ip_address', 'user_agent', 'read_at', 'archived_at',
        'inquiry_kind', 'preferred_language', 'phone', 'website_url', 'current_tools',
        'privacy_acknowledged_at', 'attribution', 'estimate_summary', 'status', 'private_notes',
        'follow_up_at', 'estimated_value', 'currency', 'lost_reason',
        'submission_key_hash', 'submission_payload_hash', 'market',
    ];

    protected function casts(): array
    {
        return ['read_at' => 'datetime', 'archived_at' => 'datetime', 'privacy_acknowledged_at' => 'datetime', 'follow_up_at' => 'datetime', 'attribution' => 'array', 'estimated_value' => 'decimal:2'];
    }

    public function activities()
    {
        return $this->hasMany(LeadActivity::class);
    }
}
