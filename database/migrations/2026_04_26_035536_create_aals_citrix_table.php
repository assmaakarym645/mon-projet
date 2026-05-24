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
        Schema::create('aals_citrix', function (Blueprint $table) {
            $table->id();
            $table->string('nom', 100);
            $table->string('adresse_ip', 50);
            $table->string('login', 50);
            $table->string('password', 255);
            $table->string('citrix', 100)->nullable();
            $table->foreignId('systeme_reseau_id')->nullable()->constrained('systemes_reseaux')->nullOnDelete();
            $table->timestamps();
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('aals_citrix');
    }
};
