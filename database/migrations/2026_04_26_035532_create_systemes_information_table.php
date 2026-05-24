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
        Schema::create('systemes_information', function (Blueprint $table) {
            $table->id();
            $table->string('nom_si', 100);
            $table->text('lien')->nullable();
            $table->string('login_admin', 50);
            $table->string('password_admin', 255);
            $table->string('login_user', 50)->nullable();
            $table->string('password_user', 255)->nullable();
            $table->foreignId('division_id')->nullable()->constrained('divisions')->nullOnDelete();
            $table->foreignId('administrateur_id')->constrained('administrateurs')->cascadeOnDelete();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('systemes_information');
    }
};
