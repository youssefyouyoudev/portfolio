<?php

namespace App\Services;

use App\Models\ContactMessage;
use Carbon\CarbonImmutable;

class CommercialMetrics
{
    // Cohort by inquiry date. A signed quote can arrive months after the inquiry.
    public function cohort(CarbonImmutable $from, CarbonImmutable $until): array
    {
        $totals = [
            'Inquiries' => 0, 'Qualified leads' => 0, 'Quoted inquiries' => 0,
            'Inquiries with acceptance' => 0, 'Customers acquired' => 0,
            'Quotations' => 0, 'Accepted quotations' => 0,
        ];
        $groups = ['First source' => [], 'Latest source' => [], 'Service' => [], 'Language' => [], 'Inquiry month' => []];
        $leads = ContactMessage::query()
            ->select(['id', 'created_at', 'project_type', 'preferred_language', 'status', 'attribution'])
            ->whereBetween('created_at', [$from->startOfDay(), $until->endOfDay()])
            ->with(['activities' => fn ($query) => $query
                ->whereIn('type', ['status_changed', 'quote_created', 'quote_accepted', 'client_converted'])
                ->select(['contact_message_id', 'type', 'details'])])
            ->lazyById(250);

        foreach ($leads as $lead) {
            $qualified = $lead->status === 'qualified';
            $quotes = $accepted = $converted = [];
            foreach ($lead->activities as $event) {
                if ($event->type === 'status_changed') {
                    $qualified = $qualified || in_array('qualified', [$event->details['from'] ?? '', $event->details['to'] ?? ''], true);

                    continue;
                }
                $reference = $event->details['reference'] ?? '';
                if (! is_string($reference) || $reference === '') {
                    continue;
                }
                switch ($event->type) {
                    case 'quote_created': $quotes[$reference] = true;
                        break;
                    case 'quote_accepted': $accepted[$reference] = true;
                        break;
                    case 'client_converted': $converted[$reference] = true;
                        break;
                }
            }
            $accepted = array_intersect_key($accepted, $quotes);
            $acquired = (int) (array_intersect_key($converted, $accepted) !== []);
            $totals['Inquiries']++;
            $totals['Qualified leads'] += (int) $qualified;
            $totals['Quoted inquiries'] += (int) ($quotes !== []);
            $totals['Inquiries with acceptance'] += (int) ($accepted !== []);
            $totals['Customers acquired'] += $acquired;
            $totals['Quotations'] += count($quotes);
            $totals['Accepted quotations'] += count($accepted);
            $tags = $lead->attribution ?? [];
            $segments = [
                'First source' => $this->source($tags['first_touch'] ?? []),
                'Latest source' => $this->source($tags['last_touch'] ?? $tags),
                'Language' => $lead->preferred_language ?: 'Unknown',
                'Service' => $lead->project_type ?: 'Unknown',
                'Inquiry month' => $lead->created_at->format('Y-m'),
            ];
            foreach ($segments as $group => $label) {
                $groups[$group][$label] ??= ['inquiries' => 0, 'acquired' => 0];
                $groups[$group][$label]['inquiries']++;
                $groups[$group][$label]['acquired'] += $acquired;
            }
        }
        foreach ($groups as $group => &$values) {
            if ($group === 'Inquiry month') {
                ksort($values);
            } else {
                uasort($values, fn ($a, $b) => $b['inquiries'] <=> $a['inquiries']);
            }
        }

        return ['from' => $from->toDateString(), 'until' => $until->toDateString(), 'totals' => $totals, 'groups' => $groups];
    }

    private function source(mixed $tags): string
    {
        $source = $tags['utm_source'] ?? '';
        if (is_string($source) && preg_match('/\A[a-z0-9][a-z0-9_-]{0,59}\z/i', $source) && ! preg_match('/\d{7}|[a-f0-9]{24}/i', $source)) {
            return strtolower($source);
        }
        $referrer = $tags['referrer'] ?? '';
        $host = is_string($referrer) ? parse_url($referrer, PHP_URL_HOST) : null;

        return $host && preg_match('/\A(?:[a-z0-9-]+\.)+[a-z]{2,}\z/i', $host) && ! preg_match('/\d{7}/', $host)
            ? strtolower($host) : 'Unattributed';
    }
}
