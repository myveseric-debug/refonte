<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Agence extends Model
{
    use HasFactory;

    protected $fillable = [
        'nom',
        'adresse',
        'email',
        'telephone',
        'boite_postale',
        'ville',
        'region',
        'type',
        'lat',
        'lng',
        'status'
    ];
}
