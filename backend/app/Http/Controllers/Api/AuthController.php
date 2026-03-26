<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        // 1. Validation des données d'entrée
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (Auth::attempt($credentials)) {
            $user = Auth::user();
            
            $token = $user->createToken('admin_token')->plainTextToken;

            // 4. Réponse JSON structurée pour ton Frontend React
            return response()->json([
                'status' => true,
                'token' => $token,
                'user' => $user
            ], 200);
        }

        // 5. Si la connexion échoue
        return response()->json([
            'status' => false,
            'message' => 'Email ou mot de passe incorrect'
        ], 401);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        
        return response()->json([
            'status' => true,
            'message' => 'Déconnexion réussie'
        ], 200);
    }

    public function updateProfile(Request $request)
    {
        $user = $request->user();
        
        $request->validate([
            'nom' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $user->id,
        ]);

        $user->update([
            'name' => $request->nom,
            'email' => $request->email,
        ]);

        return response()->json([
            'status' => true,
            'user' => $user,
            'message' => 'Profil mis à jour avec succès'
        ], 200);
    }

    public function verifyMdp(Request $request)
    {
        $request->validate([
            'password' => 'required',
            'new_password' => 'required|min:8',
            'confirm_password' => 'required|same:new_password',
        ]);

        $user = $request->user(); 

        // Vérification du mot de passe actuel
        if (!Hash::check($request->password, $user->password)) {
            return response()->json([
                'status' => 'error',
                'message' => 'L\'ancien mot de passe est incorrect !'
            ], 401); 
        }

        // Mise à jour du mot de passe
        $user->password = Hash::make($request->new_password);
        $user->save();

        return response()->json([
            'status' => 'success',
            'message' => 'Mot de passe mis à jour avec succès !'
        ], 200);
    }
}