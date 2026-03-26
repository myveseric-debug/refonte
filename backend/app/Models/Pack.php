<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pack extends Model
{
    use HasFactory;
    protected $fillable=[
        'nom',
        'description',
        'type_client', 
        'profil',
        'conditions',
        'status'
    ];
    
    public function produits()
    {
        return $this->belongsToMany(Produit::class, 'pack_produit');
    }
}
