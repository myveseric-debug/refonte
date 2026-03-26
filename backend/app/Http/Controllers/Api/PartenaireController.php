<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Partenaire;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PartenaireController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
{
    $partenaires = Partenaire::with('categorie')->get();
    return response()->json([
            'status' => 200,
            'partenaires' => $partenaires
    ]);
}

public function store(Request $request)
{
    $data = $request->all();
    if ($request->has('liste_details')) {
        $data['liste_details'] = json_decode($request->liste_details, true);
    }
    if ($request->hasFile('logo')) {
        $path = $request->file('logo')->store('partenaires', 'public');
        $data['logo'] = '/storage/' . $path;
    }
    $partenaire = Partenaire::create($data);

    return response()->json([
        'status' => true,
        'message' => "Partenaire ajouté avec succès !",
        'partenaire' => $partenaire
    ], 201);
}
    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
         $partenaire = Partenaire::with('categorie')->find($id);

        if (!$partenaire) {
            return response()->json(['message' => 'Partenaire introuvable'], 404);
        }

        return response()->json([
            'status' => true,
            'partenaire' => $partenaire
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $partenaire = Partenaire::findOrFail($id);
        $data = $request->all();

        // Décodage des champs JSON
        if ($request->has('liste_details')) {
            $data['liste_details'] = json_decode($request->liste_details, true);
        }

        // Gestion de l'image (Logo)
        if ($request->hasFile('logo')) {
            if ($partenaire->logo) {
                $oldPath = str_replace('/storage/', '', $partenaire->logo);
                Storage::disk('public')->delete($oldPath);
            }

            $path = $request->file('logo')->store('partenaires', 'public');
            $data['logo'] = '/storage/' . $path;
        }

        $partenaire->update($data);

        return response()->json([
            'status' => true,
            'message' => "Partenaire mis à jour avec succès !",
            'partenaire' => $partenaire->load('categorie')
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $partenaire = Partenaire::findOrFail($id);
        if ($partenaire->logo) {
            $path = str_replace('/storage/', '', $partenaire->logo);
            Storage::disk('public')->delete($path);
        }

        $partenaire->delete();

        return response()->json([
            'status' => true,
            'message' => "Partenaire supprimé avec succès !"
        ], 200);
    }
}
