<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User; 

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run()
    {
        User::updateOrCreate(
            ['email' => 'admin@bangecmr.com'], 
            [
                'name' => 'Bange',
                'password' => Hash::make('Bnge1086!'), 
            ]
        );
    }
}
