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
        Schema::create('guides', function (Blueprint $table) {
            $table->id();
            $table->string('titre', 200);
            $table->string('fichier_pdf', 500);
            $table->string('type_guide', 50);
            $table->unsignedBigInteger('ref_id');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('guides');
    }
};
