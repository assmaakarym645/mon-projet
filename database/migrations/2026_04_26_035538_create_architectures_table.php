<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void {
        Schema::create('architectures', function (Blueprint $table) {
            $table->id();
            $table->string('image_url', 500);
            $table->text('description')->nullable();
            $table->foreignId('systeme_reseau_id')->nullable()->constrained('systemes_reseaux')->nullOnDelete();
            $table->timestamps();
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('architectures');
    }
};
