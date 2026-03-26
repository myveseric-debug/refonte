<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Produit;
use Illuminate\Http\Request;

class ProduitController extends Controller
{
   public function index()
    {
        $produits = Produit::all();
        return response()->json([
            'status' => 200,
            'produits' => $produits
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required',
            'type' => 'required',
            'description' => 'nullable',
            'status' => 'required'
        ]);

        $produit = Produit::create($validated);
        return response()->json([
            'status' => true,
            'message' => "produit ajouté avec succes !",
            'produits' => $produit
        ], 200);
    }

    public function show($id)
    {
        return response()->json(Produit::findOrFail($id));
    }

    public function update(Request $request, $id)
    {
        $produit = Produit::findOrFail($id);
        $produit->update($request->all());
        return response()->json($produit);
    }

    public function destroy($id)
    {
        Produit::destroy($id);
        return response()->json(null, 204);
    }
}
