<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('contact_messages', function (Blueprint $table): void {
            $table->string('inquiry_kind', 30)->default('project')->index();
            $table->string('preferred_language', 8)->default('en');
            $table->string('phone', 40)->nullable();
            $table->string('website_url', 500)->nullable();
            $table->string('current_tools', 160)->nullable();
            $table->timestamp('privacy_acknowledged_at')->nullable();
            $table->json('attribution')->nullable();
            $table->text('estimate_summary')->nullable();
            $table->string('status', 30)->default('new')->index();
            $table->text('private_notes')->nullable();
            $table->timestamp('follow_up_at')->nullable()->index();
            $table->decimal('estimated_value', 12, 2)->nullable();
            $table->string('currency', 3)->nullable();
            $table->string('lost_reason', 500)->nullable();
        });
        Schema::create('lead_activities', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('contact_message_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('type', 40);
            $table->json('details')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lead_activities');
        Schema::table('contact_messages', function (Blueprint $table): void {
            $table->dropColumn(['inquiry_kind', 'preferred_language', 'phone', 'website_url', 'current_tools', 'privacy_acknowledged_at', 'attribution', 'estimate_summary', 'status', 'private_notes', 'follow_up_at', 'estimated_value', 'currency', 'lost_reason']);
        });
    }
};
