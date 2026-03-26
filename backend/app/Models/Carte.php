<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Carte extends Model
{
   use HasFactory;
   protected $fillable=[
     ' nom',
    'description',
    ' type_carte',
     'status',
     'liste_details',
     'privileges',
     'image',
     'nom'
   ];

  protected $casts = [
        'liste_details' => 'array',
        'privileges'=>'array'
    ];
}
