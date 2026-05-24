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
        Schema::create('serveurs', function (Blueprint $table) {
            $table->id();
            $table->string('nomenclature', 100);
            $table->string('adresse_ip', 50);
            $table->string('login_console', 50);
            $table->string('password_console', 255);
            $table->string('login_domaine', 50)->nullable();
            $table->string('password_domaine', 255)->nullable();
            $table->string('type', 100)->nullable();
            $table->foreignId('administrateur_id')->constrained('administrateurs')->cascadeOnDelete();
            $table->timestamps();
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('serveurs');
    }
};
