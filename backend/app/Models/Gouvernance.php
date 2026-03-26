<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Gouvernance extends Model
{
    use HasFactory;
    protected $fillable =[
        'nom',
        'role',
        'image',
        'hierarchy',
        'categorie',
        'status'

    ];
}
