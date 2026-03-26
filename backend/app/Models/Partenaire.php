<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Partenaire extends Model
{
    use HasFactory;
    protected $fillable=[
        'nom', 
        'description', 
        'logo', 
        'icone_nom', 
        'categorie_id', 
        'type_affichage', 
        'introduction', 
        'liste_details', 
        'texte_pied_page', 
        'couleur', 
        'status'
    ];

    protected $casts = [
        'liste_details' => 'array',
    ];

      public function categorie():BelongsTo{
        return $this->belongsto(Categoriepartenaire::class);
    }
}
