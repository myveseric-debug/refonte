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
        Schema::create('partenaires', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->text('description')->nullable();
            $table->string('logo')->nullable();
            $table->string('icone_nom')->nullable();
            $table->foreignId('categorie_id')->constrained('categoriepartenaires')->onDelete('cascade');;
            $table->enum('type_affichage', ['LOGO_UNIQUEMENT', 'COMPLET']);
            $table->text('introduction')->nullable();
            $table->json('liste_details')->nullable(); 
            $table->string('texte_pied_page')->nullable();
            $table->string('couleur')->nullable();
            $table->string('status')->default('actif');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('partenaires');
    }
};
