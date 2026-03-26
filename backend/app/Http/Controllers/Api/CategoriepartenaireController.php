<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Categoriepartenaire;
use Illuminate\Http\Request;

class CategoriepartenaireController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $categories = Categoriepartenaire::all();
        return response()->json([
            'status' => true,
            'message' => "categorie ajouté avec succes !",
            'categories' => $categories
        ], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'intitule' => 'required',
            'status'   => 'required',
        ]);
        $categorie = Categoriepartenaire::create($validated);
        return response()->json([
            'status' => true,
            'message' => "categorie ajouté avec succes !",
            'categorie' => $categorie
        ], 200);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
       $categorie = Categoriepartenaire::findOrFail($id);
        
        return response()->json([
            'status' => true,
            'categorie' => $categorie
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
       $categorie = Categoriepartenaire::findOrFail($id);

        $validated = $request->validate([
            'intitule' => 'sometimes|required|string|max:255',
            'status'   => 'sometimes|required|string',
        ]);

        $categorie->update($validated);

        return response()->json([
            'status' => true,
            'message' => "Catégorie mise à jour avec succès !",
            'categorie' => $categorie
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
      try {
        $categorie = Categoriepartenaire::findOrFail($id);
        $categorie->delete();

        return response()->json([
            'status' => true,
            'message' => "Catégorie supprimée !"
        ]);
    } catch (\Illuminate\Database\QueryException $e) {
        return response()->json([
            'status' => false,
            'message' => "Suppression impossible : des partenaires sont encore liés à cette catégorie."
        ], 400);
    }
    }
}
