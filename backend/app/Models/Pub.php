<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Pub extends Model
{
   use HasFactory;
   protected $fillable=[
     'titre',
    'description',
    'image',
    'date_debut',
    'date_fin',
    'status'
   ];
}
