<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Produit extends Model
{
    use HasFactory;
     protected $fillable = [
        'nom',
        'type',
        'description',
        'status'
    ];

    /**
     * Relation inverse : Un produit peut appartenir à plusieurs packs
     */
    public function packs()
    {
        return $this->belongsToMany(Pack::class, 'pack_produit');
    }
}
