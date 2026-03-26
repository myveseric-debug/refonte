<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Carriere;
use Illuminate\Http\Request;

class CarriereController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $carrieres = Carriere::all();
            return response()->json([
            'status' => 200,
            'carrieres' => $carrieres
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
         $validated = $request->validate([
            'titre' => 'required',
            'departement' => 'required',
            'type'=>'required',
            'adresse'=>'required',
            'description'=>'required',
            'date_limite'=>'required',
            'status'=>'required'
           
        ]);

        $carriere = Carriere::create($validated);
        return response()->json([
            'status' => true,
            'message' => "job ajouté avec succes !",
            'carrieres' => $carriere
        ], 200);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $carriere = Carriere::findOrFail($id);
        
        return response()->json([
            'status' => true,
            'carriere' => $carriere
        ], 200);
    }

    /**
     * Mise à jour d'une offre.
     */
    public function update(Request $request, string $id)
    {
        $carriere = Carriere::findOrFail($id);

        // On utilise 'sometimes' pour permettre des mises à jour partielles
        $validated = $request->validate([
            'titre' => 'sometimes|required|string|max:255',
            'departement' => 'sometimes|required|string',
            'type' => 'sometimes|required|string',
            'adresse' => 'sometimes|required|string',
            'description' => 'sometimes|required|string',
            'date_limite' => 'sometimes|required|date',
            'status' => 'sometimes|required|string'
        ]);

        $carriere->update($request->all());

        return response()->json([
            'status' => true,
            'message' => "Offre mise à jour avec succès !",
            'carriere' => $carriere
        ], 200);
    }

    /**
     * Suppression d'une offre.
     */
    public function destroy(string $id)
    {
        $carriere = Carriere::findOrFail($id);
        $carriere->delete();

        return response()->json([
            'status' => true,
            'message' => "Offre supprimée avec succès !"
        ], 200);
    }
}
