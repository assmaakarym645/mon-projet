<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
              Schema::create('systemes_reseaux', function (Blueprint $table) {
            $table->id();
            $table->string('type', 50);
            $table->foreignId('administrateur_id')->constrained('administrateurs')->cascadeOnDelete();
            $table->timestamps();
        });
    }
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('systemes_reseaux');
    }
};
