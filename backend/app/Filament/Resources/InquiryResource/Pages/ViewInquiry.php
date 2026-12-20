<?php

namespace App\Filament\Resources\InquiryResource\Pages;

use App\Filament\Resources\InquiryResource;
use Filament\Actions\Action;
use Filament\Resources\Pages\ViewRecord;

class ViewInquiry extends ViewRecord
{
    protected static string $resource = InquiryResource::class;

    public function getTitle(): string
    {
        return sprintf('Inquiry YY-%06d', $this->getRecord()->getKey());
    }

    protected function getHeaderActions(): array
    {
        return [
            Action::make('pipeline')->label('Open CRM pipeline')
                ->url(rtrim(config('consultancy.frontend_url'), '/').'/admin/leads')
                ->openUrlInNewTab(),
        ];
    }
}
