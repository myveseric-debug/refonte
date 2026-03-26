<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pack;
use Illuminate\Http\Request;

class PackController extends Controller
{
    // Récupérer tous les packs (avec leurs produits associés)
    public function index()
    {
        $packs = Pack::with('produits')->get();
        return response()->json([
            'status' => true,
            'message' => "produit ajouté avec succes !",
            'packs' => $packs
        ], 200);
    }

public function store(Request $request)
    {
        // 1. Validation
        $validated = $request->validate([
            'nom' => 'required|string',
            'type_client' => 'required|in:PARTICULIER,ENTREPRISE',
            'profil' => 'required|string',
            'description' => 'required|string',
            'status' => 'required|string',
            'produit_ids' => 'nullable' 
        ]);

        // 2. Création du pack (uniquement les données de la table packs)
        $pack = Pack::create($validated);

        // 3. REMPLISSAGE AUTOMATIQUE DE LA TABLE PIVOT
        if ($request->has('produit_ids')) {
            $produitIds = json_decode($request->produit_ids);
            
            if (is_array($produitIds)) {
                $pack->produits()->attach($produitIds);
            }
        }

        return response()->json([
            'status' => true,
            'message' => "Pack créé avec succès !",
            'pack' => $pack->load('produits') // On renvoie le pack avec ses produits
        ], 201);
    }

    // Récupérer un pack spécifique
    public function show($id)
    {
        $pack = Pack::with('produits')->findOrFail($id);
        return response()->json([
            'status' => true,
            'pack' => $pack
        ]);
    }

    // Mettre à jour
    public function update(Request $request, $id)
    {
        $pack = Pack::findOrFail($id);        
        $pack->update($request->all());

        if ($request->has('produit_ids')) {
            $produitIds = json_decode($request->produit_ids);
            
            if (is_array($produitIds)) {
                $pack->produits()->sync($produitIds);
            }
        }

        return response()->json([
            'status' => true,
            'message' => "Pack mis à jour !",
            'pack' => $pack->load('produits')
        ]);
    }

    // Supprimer
    public function destroy($id)
    {
        $pack = Pack::findOrFail($id);
        $pack->delete();

        return response()->json([
            'status' => true,
            'message' => "Pack supprimé"
        ], 200);
    }

}
