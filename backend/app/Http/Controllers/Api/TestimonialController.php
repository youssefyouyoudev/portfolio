<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class TestimonialController extends Controller
{
    public function index(Request $request)
    {
        $locale = $request->query('locale', 'en');
        abort_unless(is_string($locale) && isset(Testimonial::LANGUAGES[$locale]), 404);

        $rows = Testimonial::publiclyVisible()->with('project')->ordered()->get()
            ->map(function (Testimonial $record) use ($locale) {
                $copy = $record->publicCopy($locale);
                if (! $copy || ! $record->hasPublicProject() || ! $record->hasEvidence()) {
                    return null;
                }

                return [
                    'id' => $record->id,
                    'name' => $record->name,
                    'company' => $record->company,
                    'website' => $record->permits('company_link') ? $record->company_website : null,
                    'project' => $record->project->slug,
                    'photo' => $record->permits('photo') && $record->photo_path !== null,
                    'logo' => $record->permits('logo') && $record->logo_path !== null,
                    ...$copy,
                ];
            })->filter()->values();

        return response()->json(['data' => $rows])->header('Cache-Control', 'private, no-store');
    }

    public function media(int $id, string $kind)
    {
        $record = Testimonial::publiclyVisible()->with('project')->findOrFail($id);
        abort_unless($record->hasPublicProject() && $record->hasEvidence() && $record->permits($kind), 404);
        $path = $record->{$kind.'_path'};
        abort_unless($path && Storage::disk('local')->exists($path), 404);

        return Storage::disk('local')->response($path, $kind.'.'.pathinfo($path, PATHINFO_EXTENSION), [
            'Cache-Control' => 'private, no-store',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }
}
