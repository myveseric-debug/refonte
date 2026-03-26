<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PackProduit extends Model
{
    use HasFactory;

    // On précise le nom de la table car Laravel chercherait "pack_produits" par défaut
    protected $table = 'pack_produit';

    protected $fillable = [
        'pack_id',
        'produit_id'
    ];

    /**
     * Relation vers le Pack
     */
    public function pack()
    {
        return $this->belongsTo(Pack::class, 'pack_id');
    }

    /**
     * Relation vers le Produit
     */
    public function produit()
    {
        return $this->belongsTo(Produit::class, 'produit_id');
    }
}
