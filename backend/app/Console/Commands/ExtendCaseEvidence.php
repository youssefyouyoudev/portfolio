<?php

namespace App\Console\Commands;

use App\Models\Project;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class ExtendCaseEvidence extends Command
{
    protected $signature = 'portfolio:extend-case-evidence {--apply} {--approved-release}';
    protected $description = 'Append reviewed Phase 4 screenshots only when the owner gallery still matches the reviewed baseline.';

    public function handle(): int
    {
        if ($this->option('apply') && app()->environment('production') && ! $this->option('approved-release')) {
            $this->error('Production changes require approved-release.');
            return self::FAILURE;
        }
        $manifest = json_decode(file_get_contents(base_path('../frontend/content/phase-4-evidence-additions.json')), true, 512, JSON_THROW_ON_ERROR);
        foreach ($manifest['patches'] as $patch) {
            DB::transaction(function () use ($patch): void {
                $project = Project::where('slug', $patch['slug'])->lockForUpdate()->first();
                $case = $project?->case_study;
                $commercial = $case['commercial'] ?? null;
                if (! $project?->is_published || ! ($commercial['publicationApproved'] ?? false)) {
                    $this->line($patch['slug'].': preserved (hidden, deleted or unapproved)');
                    return;
                }
                $ids = array_column($commercial['gallery'] ?? [], 'id');
                if ($ids !== $patch['expectedGalleryIds']) {
                    $this->line($patch['slug'].': preserved (gallery changed or evidence already appended)');
                    return;
                }
                foreach ($patch['images'] as $image) {
                    if (! ($image['publicationApproved'] ?? false) || ! str_starts_with($image['src'], '/images/projects/phase4/')) {
                        throw new \RuntimeException('Unreviewed evidence in release manifest.');
                    }
                }
                $this->line($patch['slug'].': '.($this->option('apply') ? 'appending approved evidence' : 'would append approved evidence'));
                if ($this->option('apply')) {
                    $case['commercial']['gallery'] = [...$commercial['gallery'], ...$patch['images']];
                    $project->update(['case_study' => $case]);
                }
            });
        }
        return self::SUCCESS;
    }
}
