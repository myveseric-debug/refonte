<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Carte;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CarteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
      public function index()
{
    $cartes = Carte::where('status', 'actif')->get();
    return response()->json([
            'status' => 200,
            'cartes' => $cartes
    ]);
}

public function store(Request $request)
{
    $data = $request->all();
    if ($request->has('liste_details')) {
        $data['liste_details'] = json_decode($request->liste_details, true);
    }
     if ($request->has('privileges')) {
        $data['privileges'] = json_decode($request->privileges, true);
    }
    if ($request->hasFile('image')) {
        $path = $request->file('image')->store('cartes', 'public');
        $data['image'] = '/storage/' . $path;
    }
    $carte = carte::create($data);

    return response()->json([
        'status' => true,
        'message' => "carte ajouté avec succès !",
        'carte' => $carte
    ], 201);
}
    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
      $carte = Carte::find($id);

        if (!$carte) {
            return response()->json([
                'status' => false,
                'message' => "Carte introuvable"
            ], 404);
        }

        return response()->json([
            'status' => true,
            'carte' => $carte
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
         $carte = Carte::findOrFail($id);
        $data = $request->all();

        if ($request->has('liste_details')) {
            $data['liste_details'] = json_decode($request->liste_details, true);
        }
        if ($request->has('privileges')) {
            $data['privileges'] = json_decode($request->privileges, true);
        }

        // Gestion de l'image
        if ($request->hasFile('image')) {
            // Supprimer l'ancienne image si elle existe
            if ($carte->image) {
                $oldPath = str_replace('/storage/', '', $carte->image);
                Storage::disk('public')->delete($oldPath);
            }

            // Stocker la nouvelle image
            $path = $request->file('image')->store('cartes', 'public');
            $data['image'] = '/storage/' . $path;
        }

        $carte->update($data);

        return response()->json([
            'status' => true,
            'message' => "Carte mise à jour avec succès !",
            'carte' => $carte
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
         $carte = Carte::findOrFail($id);

        // Suppression du fichier image physique
        if ($carte->image) {
            $path = str_replace('/storage/', '', $carte->image);
            Storage::disk('public')->delete($path);
        }

        $carte->delete();

        return response()->json([
            'status' => true,
            'message' => "Carte supprimée avec succès !"
        ], 200);
    }
}
