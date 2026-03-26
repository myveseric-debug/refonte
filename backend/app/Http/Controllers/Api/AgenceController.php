<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Agence;
use Illuminate\Http\Request;

class AgenceController extends Controller
{
    /**
     * Liste toutes les agences.
     */
    public function index()
    {
        $agences = Agence::all();
        return response()->json([
            'status' => 200,
            'agences' => $agences
        ]);
    }

    /**
     * Enregistre une nouvelle agence.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom'           => 'required|string|max:255',
            'adresse'       => 'required|string',
            'email'         => 'required|email',
            'telephone'     => 'required|string',
            'boite_postale' => 'nullable|string',
            'ville'         => 'required|string',
            'region'        => 'required|string',
            'type'          => 'required|in:agence,gab,cash-deposit',
            'lat'           => 'required|numeric',
            'lng'           => 'required|numeric',
            'status'        => 'required|string'
        ]);

        $agence = Agence::create($validated);

        return response()->json([
            'status' => true,
            'message' => "Agence ajoutée avec succès !",
            'agence' => $agence
        ], 201);
    }

    /**
     * Affiche les détails d'une agence.
     */
    public function show(string $id)
    {
        $agence = Agence::findOrFail($id);
        return response()->json([
            'status' => true,
            'agence' => $agence
        ]);
    }

    /**
     * Met à jour une agence.
     */
    public function update(Request $request, string $id)
    {
        $agence = Agence::findOrFail($id);

        $validated = $request->validate([
            'nom'           => 'sometimes|required|string',
            'adresse'       => 'sometimes|required|string',
            'email'         => 'sometimes|required|email',
            'telephone'     => 'sometimes|required|string',
            'type'          => 'sometimes|required|in:agence,gab,cash-deposit',
            'lat'           => 'sometimes|required|numeric',
            'lng'           => 'sometimes|required|numeric',
            'status'        => 'sometimes|required|string'
        ]);

        $agence->update($request->all());

        return response()->json([
            'status' => true,
            'message' => "Agence mise à jour avec succès !",
            'agence' => $agence
        ]);
    }

    /**
     * Supprime une agence.
     */
    public function destroy(string $id)
    {
        $agence = Agence::findOrFail($id);
        $agence->delete();

        return response()->json([
            'status' => true,
            'message' => "Agence supprimée avec succès"
        ]);
    }
}
