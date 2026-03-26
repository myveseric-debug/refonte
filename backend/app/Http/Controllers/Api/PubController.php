<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pub;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PubController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $pubs = Pub::all();
        return response()->json([
            'status' => 200,
            'pubs' => $pubs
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
            'date_debut'=>'required',
            'date_fin'=>'required',
            'status'=>'required'
           
        ]);
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('pub', 'public');
            $validated['image'] = '/storage/' . $path;
        }
        $pub = Pub::create($validated);
        return response()->json([
            'status' => true,
            'message' => "pub ajouté avec succes !",
            'pubs' => $pub
        ], 200);
    }

    /**
     * Display the specified resource.
     */
   public function show(string $id)
    {
        $pub = Pub::findOrFail($id);
        return response()->json([
            'status' => 200,
            'pub' => $pub
        ]);
    }

    public function update(Request $request, string $id)
    {
        $pub = Pub::findOrFail($id);
        $data = $request->all();

        if ($request->hasFile('image')) {
            // Supprimer l'ancienne image
            if ($pub->image) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $pub->image));
            }
            $path = $request->file('image')->store('pub', 'public');
            $data['image'] = '/storage/' . $path;
        }

        $pub->update($data);

        return response()->json([
            'status' => true,
            'message' => "Publicité mise à jour !",
            'pub' => $pub
        ]);
    }

    public function destroy(string $id)
    {
        $pub = Pub::findOrFail($id);
        if ($pub->image) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $pub->image));
        }
        $pub->delete();

        return response()->json([
            'status' => true,
            'message' => "Publicité supprimée"
        ]);
    }
}
