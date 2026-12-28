<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('testimonials', function (Blueprint $table) {
            // Never infer permission from the old display flags.
            $table->string('status', 32)->default('draft')->index();
            $table->foreignId('project_id')->nullable()->constrained()->nullOnDelete();
            $table->string('company_website', 512)->nullable();
            $table->string('original_locale', 2)->nullable();
            $table->json('translations')->nullable();
            $table->string('photo_path')->nullable();
            $table->string('logo_path')->nullable();
            $table->text('internal_notes')->nullable();
            $table->timestamp('verified_at')->nullable();
            $table->date('consent_date')->nullable();
            $table->json('consent_scope')->nullable();
            $table->string('evidence_path')->nullable();
            $table->timestamp('approved_at')->nullable();
            $table->timestamp('published_at')->nullable();
            $table->timestamp('withdrawn_at')->nullable();
        });

        Schema::create('testimonial_events', function (Blueprint $table) {
            $table->id();
            $table->foreignId('testimonial_id')->constrained()->restrictOnDelete();
            $table->unsignedBigInteger('actor_id');
            $table->string('action', 32);
            $table->string('from_status', 32)->nullable();
            $table->string('to_status', 32);
            $table->json('fields');
            $table->timestamp('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('testimonial_events');
        Schema::table('testimonials', function (Blueprint $table) {
            $table->dropConstrainedForeignId('project_id');
            $table->dropIndex(['status']);
            $table->dropColumn(['status', 'company_website', 'original_locale', 'translations',
                'photo_path', 'logo_path', 'internal_notes', 'verified_at', 'consent_date',
                'consent_scope', 'evidence_path', 'approved_at', 'published_at', 'withdrawn_at']);
        });
    }
};
