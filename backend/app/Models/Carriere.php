<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Carriere extends Model
{
    use HasFactory;
   protected $fillable=[
    "titre",
    "departement",
    "adresse",
    "description",
    "type",
    "status",
    "date_limite"
   ];
}
