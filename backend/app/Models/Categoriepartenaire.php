<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Categoriepartenaire extends Model
{
    use HasFactory;
    protected $fillable=[
        'intitule',
        'status'
    ]; 
    public function Partenaire():HasMany{
        return $this->BelongsTo(Partenaire::class);
    }
    

}

