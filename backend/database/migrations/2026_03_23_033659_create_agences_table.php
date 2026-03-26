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
        Schema::create('agences', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->text('adresse');
            $table->string('email');
            $table->string('telephone');
            $table->string('boite_postale')->nullable();
            $table->string('ville');
            $table->string('region');
            $table->enum('type', ['agence', 'gab', 'cash-deposit']);
            $table->decimal('lat', 10, 8);
            $table->decimal('lng', 11, 8); 
            
            $table->string('status')->default('actif');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('agences');
    }
};
