<?php

namespace App\Services;

use App\Models\Testimonial;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use RuntimeException;

final class TestimonialFiles
{
    public static function save(UploadedFile $file, string $purpose): string
    {
        $bytes = $file->get();
        $evidence = $purpose === 'evidence';
        if ($evidence) {
            // Private attachments are returned only as downloads to a signed-in administrator.
            $extension = match ($file->getMimeType()) {
                'application/pdf' => 'pdf',
                'image/png' => 'png',
                'image/jpeg' => 'jpg',
                'text/plain' => 'txt',
                default => throw ValidationException::withMessages([$purpose => 'Unsupported evidence format.']),
            };
            $bytes = Crypt::encryptString($bytes);
        } else {
            $extension = 'jpg';
            $size = @getimagesizefromstring($bytes);
            if (! $size || max($size[0], $size[1]) > 2400 || ! in_array($size[2], [IMAGETYPE_JPEG, IMAGETYPE_PNG], true)
                || ! function_exists('imagecreatefromstring') || ! ($image = @imagecreatefromstring($bytes))) {
                throw ValidationException::withMessages([$purpose => 'Choose a valid JPEG or PNG up to 2400 × 2400.']);
            }

            // Re-encode pixels only, discarding EXIF location and other original metadata.
            $width = min($size[0], 480);
            $scaled = imagescale($image, $width);
            if ($size[2] === IMAGETYPE_PNG) {
                $extension = 'png';
                imagesavealpha($scaled, true);
            }
            ob_start();
            try {
                $ok = $extension === 'png' ? imagepng($scaled) : imagejpeg($scaled, null, 90);
                $bytes = ob_get_contents();
            } finally {
                ob_end_clean();
            }
            if (! $ok || ! $bytes) {
                throw new RuntimeException('Could not process testimonial image.');
            }
        }

        $path = 'testimonials/'.$purpose.'/'.Str::uuid().'.'.$extension;
        if (! Storage::disk('local')->put($path, $bytes, 'private')) {
            throw new RuntimeException('Could not save the private attachment.');
        }

        return $path;
    }

    public static function downloadEvidence(Testimonial $record)
    {
        abort_unless(auth()->user()?->is_admin, 403);
        $path = $record->evidence_path;
        abort_unless($path && Storage::disk('local')->exists($path), 404);
        $content = Crypt::decryptString(Storage::disk('local')->get($path));

        return response()->streamDownload(function () use ($content) {
            echo $content;
        }, 'consent-'.$record->id.'.'.pathinfo($path, PATHINFO_EXTENSION), [
            'Cache-Control' => 'private, no-store',
            'Content-Type' => 'application/octet-stream',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }
}
