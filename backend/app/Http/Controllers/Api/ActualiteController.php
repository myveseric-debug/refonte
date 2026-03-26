<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Actualite;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ActualiteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
       $actualites = Actualite::all();
        return response()->json([
            'status' => 200,
            'actualites' => $actualites
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
       
        $validated = $request->validate([
            'titre' => 'required',
            'description' => 'required',
            'image'=>'required',
            'date_actu'=>'required',
            'status'=>'required'
           
        ]);
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('actualite', 'public');
            $validated['image'] = '/storage/' . $path;
        }
        $actualite = Actualite::create($validated);
        return response()->json([
            'status' => true,
            'message' => "actualité ajouté avec succes !",
            'actualites' => $actualite
        ], 200);
    }

    /**
     * Display the specified resource.
     */
     public function show(string $id)
    {
        $actualite = Actualite::findOrFail($id);
        return response()->json([
            'status' => 200,
            'actualite' => $actualite
        ]);
    }

    public function update(Request $request, string $id)
    {
        $actualite = Actualite::findOrFail($id);

        $validated = $request->validate([
            'titre' => 'required',
            'description' => 'required',
            'date_actu' => 'required',
            'status' => 'required'
        ]);

        if ($request->hasFile('image')) {
            // Supprimer l'ancienne image
            if ($actualite->image) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $actualite->image));
            }
            $path = $request->file('image')->store('actualite', 'public');
            $validated['image'] = '/storage/' . $path;
        }

        $actualite->update($validated);

        return response()->json([
            'status' => true,
            'message' => "Actualité mise à jour !",
            'actualite' => $actualite
        ]);
    }

    public function destroy(string $id)
    {
        $actualite = Actualite::findOrFail($id);
        
        // Supprimer le fichier image
        if ($actualite->image) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $actualite->image));
        }

        $actualite->delete();

        return response()->json([
            'status' => true,
            'message' => "Actualité supprimée"
        ]);
    }
}
