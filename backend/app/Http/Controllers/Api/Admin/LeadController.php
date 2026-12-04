<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Jobs\SendInquiryNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class LeadController extends Controller
{
    public const STATUSES = ['new', 'contacted', 'qualified', 'discovery_scheduled', 'proposal_sent', 'negotiation', 'won', 'lost', 'archived'];

    public function index(Request $request)
    {
        $data = $request->validate(['status' => ['nullable', Rule::in(self::STATUSES)], 'search' => ['nullable', 'string', 'max:160']]);

        return ContactMessage::query()->when($data['status'] ?? null, fn ($q, $s) => $q->where('status', $s))
            ->when($data['search'] ?? null, fn ($q, $s) => $q->where(fn ($q) => $q->where('name', 'like', '%'.$s.'%')->orWhere('email', 'like', '%'.$s.'%')->orWhere('company', 'like', '%'.$s.'%')))
            ->latest()->paginate(30);
    }

    public function show(ContactMessage $lead)
    {
        return $lead->load('activities')->setAttribute('notifications_available', $this->notificationsAvailable());
    }

    private function notificationsAvailable(): bool
    {
        return config('consultancy.notify') && ! in_array(config('mail.default'), ['log', 'array'], true);
    }

    public function retryNotification(Request $request, ContactMessage $lead)
    {
        abort_unless($this->notificationsAvailable(), 503, 'A real mail transport and inquiry notifications must be configured first.');
        abort_if($lead->activities()->where('type', 'notification_requester_accepted')->exists()
            && (! config('consultancy.notification_email') || $lead->activities()->where('type', 'notification_owner_accepted')->exists()), 409, 'Notifications already accepted by the configured transport.');
        $lead->activities()->create(['user_id' => $request->user()->id, 'type' => 'notification_retry_requested', 'details' => []]);
        try {
            SendInquiryNotification::dispatch($lead->id);
        } catch (\Throwable $exception) {
            $lead->activities()->create(['type' => 'notification_dispatch_failed', 'details' => []]);
            return response()->json(['message' => 'Notification dispatch failed. The inquiry remains saved.'], 503);
        }

        return response()->json(['message' => 'Notification retry requested; transport acceptance does not confirm inbox delivery.'], 202);
    }

    public function update(Request $request, ContactMessage $lead)
    {
        $data = $request->validate([
            'status' => ['sometimes', Rule::in(self::STATUSES)], 'private_notes' => ['nullable', 'string', 'max:10000'],
            'follow_up_at' => ['nullable', 'date'], 'estimated_value' => ['nullable', 'numeric', 'min:0', 'max:9999999999'],
            'currency' => ['nullable', Rule::in(['MAD', 'USD', 'EUR'])], 'lost_reason' => ['nullable', 'string', 'max:500'],
            'activity' => ['nullable', 'string', 'max:2000'],
        ]);
        $nextValue = array_key_exists('estimated_value', $data) ? $data['estimated_value'] : $lead->estimated_value;
        $nextCurrency = array_key_exists('currency', $data) ? $data['currency'] : $lead->currency;
        if ($nextValue !== null && ! $nextCurrency) {
            abort(422, 'Currency is required for an estimated value.');
        }

        return DB::transaction(function () use ($data, $lead, $request) {
            $lead = ContactMessage::query()->lockForUpdate()->findOrFail($lead->id);
            $old = $lead->status;
            $lead->fill(collect($data)->except('activity')->all())->save();
            $lead->activities()->create(['user_id' => $request->user()->id, 'type' => $old !== $lead->status ? 'status_changed' : 'updated', 'details' => ['from' => $old, 'to' => $lead->status, 'note' => $data['activity'] ?? null]]);

            return $lead->load('activities')->setAttribute('notifications_available', $this->notificationsAvailable());
        });
    }

    public function report()
    {
        $counts = ContactMessage::query()->selectRaw('status, count(*) as total')->groupBy('status')->pluck('total', 'status');

        return response()->json(['by_status' => $counts, 'won_rate' => ContactMessage::count() ? round(($counts['won'] ?? 0) / ContactMessage::count(), 4) : 0,
            'pipeline_by_currency' => ContactMessage::query()->whereNotIn('status', ['won', 'lost', 'archived'])->whereNotNull('currency')->selectRaw('currency, sum(estimated_value) as total')->groupBy('currency')->get(),
            'by_source' => ContactMessage::all(['attribution'])->groupBy(fn ($lead) => $lead->attribution['utm_source'] ?? 'direct / unknown')->map->count(),
        ]);
    }

    public function export()
    {
        return response()->streamDownload(function () {
            $stream = fopen('php://output', 'w');
            fputcsv($stream, ['Reference', 'Name', 'Email', 'Service', 'Status', 'Value', 'Currency', 'Follow up'], ',', '"', '');
            ContactMessage::query()->orderBy('id')->chunk(200, function ($leads) use ($stream) {
                foreach ($leads as $lead) {
                    $row = [$lead->id, $lead->name, $lead->email, $lead->project_type, $lead->status, $lead->estimated_value, $lead->currency, $lead->follow_up_at?->toIso8601String()];
                    fputcsv($stream, array_map(fn ($v) => is_string($v) && preg_match('/^[\s]*[=+@-]/u', $v) ? "'".$v : $v, $row), ',', '"', '');
                }
            });
            fclose($stream);
        }, 'inquiries.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
    }
}
