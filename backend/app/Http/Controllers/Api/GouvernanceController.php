<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Gouvernance;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class GouvernanceController extends Controller
{
    public function index()
    {
        $gouvernances = Gouvernance::orderBy('hierarchy', 'asc')->get();
        return response()->json([
            'status' => 200,
            'gouvernances' => $gouvernances
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string',
            'role' => 'required|string',
            'image' => 'required|image|mimes:jpeg,png,jpg,webp|max:2048',
            'hierarchy' => 'required|integer',
            'categorie' => 'required|string',
            'status' => 'required|string'
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('gouvernance', 'public');
            $validated['image'] = '/storage/' . $path;
        }

        $gouvernance = Gouvernance::create($validated);

        return response()->json([
            'status' => true,
            'message' => "Membre ajouté avec succès !",
            'gouvernance' => $gouvernance
        ], 201);
    }

    public function show(string $id)
    {
        $member = Gouvernance::findOrFail($id);
        return response()->json([
            'status' => true,
            'gouvernance' => $member
        ]);
    }

    public function update(Request $request, string $id)
    {
        $member = Gouvernance::findOrFail($id);

        $validated = $request->validate([
            'nom' => 'sometimes|required',
            'role' => 'sometimes|required',
            'hierarchy' => 'sometimes|required',
            'categorie' => 'sometimes|required',
            'status' => 'sometimes|required'
        ]);

        if ($request->hasFile('image')) {
            if ($member->image) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $member->image));
            }
            $path = $request->file('image')->store('gouvernance', 'public');
            $validated['image'] = '/storage/' . $path;
        }

        $member->update($validated);

        return response()->json([
            'status' => true,
            'message' => "Membre mis à jour avec succès !",
            'gouvernance' => $member
        ]);
    }

    public function destroy(string $id)
    {
        $member = Gouvernance::findOrFail($id);
        
        if ($member->image) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $member->image));
        }
        
        $member->delete();

        return response()->json([
            'status' => true,
            'message' => "Membre supprimé avec succès !"
        ]);
    }
}