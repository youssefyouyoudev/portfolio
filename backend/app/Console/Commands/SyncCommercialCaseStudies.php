<?php

namespace App\Console\Commands;

use App\Models\Project;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class SyncCommercialCaseStudies extends Command
{
    protected $signature = 'portfolio:sync-case-studies {--apply : Save the reviewed import} {--replace-reviewed : Replace previously imported commercial fields} {--approved-release : Required to apply on production}';
    protected $description = 'Preview or import reviewed commercial evidence into existing project records without resetting content.';

    public function handle(): int
    {
        $path = base_path('../frontend/content/case-studies.json');
        $catalog = json_decode(file_get_contents($path), true, 512, JSON_THROW_ON_ERROR);
        if (($catalog['version'] ?? null) !== 3) {
            $this->error('Unsupported catalog version.');
            return self::FAILURE;
        }
        if ($this->option('apply') && app()->environment('production') && ! $this->option('approved-release')) {
            $this->error('Production import requires the approved-release flag.');
            return self::FAILURE;
        }
        foreach ($catalog['projects'] as $item) {
            if (! ($item['publicationApproved'] ?? false)) {
                $this->line($item['slug'].': withheld (publication not approved)');
                continue;
            }
            $existing = Project::withTrashed()->where('slug', $item['slug'])->first();
            if ($existing?->trashed()) {
                $this->line($item['slug'].': skipped (owner-deleted record)');
                continue;
            }
            if (isset($existing?->case_study['commercial']) && ! $this->option('replace-reviewed')) {
                $this->line($item['slug'].': preserved (already editable in CMS)');
                continue;
            }
            $this->line($item['slug'].': '.($this->option('apply') ? 'importing' : 'would import'));
            if (! $this->option('apply')) {
                continue;
            }
            DB::transaction(function () use ($item, $existing): void {
                $en = $item['locales']['en'];
                $project = $existing ?? new Project;
                if (! $existing) {
                    $project->fill([
                        'title' => $item['title'], 'slug' => $item['slug'], 'category' => $item['category'],
                        'summary' => $en['summary'], 'business_value' => $en['capabilities'],
                        'stack' => $item['stack'], 'features' => [], 'problems_solved' => [],
                        'is_published' => true, 'is_featured' => $item['featured'],
                        'show_on_homepage' => $item['featured'], 'sort_order' => $item['order'],
                    ]);
                }
                $case = $project->case_study ?? [];
                if ($existing && ! isset($case['commercial'])) {
                    // Apply the reviewed selection once when migrating legacy cards.
                    // Later imports preserve owner-managed commercial selection and visibility.
                    $project->fill(['is_featured' => $item['featured'], 'show_on_homepage' => $item['featured'], 'sort_order' => $item['order']]);
                }
                $case['commercial'] = $item;
                $project->case_study = $case;
                $project->save();
            });
        }
        $this->info($this->option('apply') ? 'Reviewed import complete; other records and existing fields preserved.' : 'Dry run only. No records changed.');
        return self::SUCCESS;
    }
}
