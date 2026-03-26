<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Banner;
use Illuminate\Support\Facades\Storage;

class BannerController extends Controller
{
    public function index()
    {
       $banners = Banner::orderBy('page')->orderBy('ordre')->get();
       return response()->json([
            'status' => 200,
            'banners' => $banners
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'titre' => 'required|string',
            'soustitre'  => 'required|string',
            'description'   => 'required|string',
            'image' => 'required|image|mimes:jpeg,png,jpg,webp|max:2048',
            'page' => 'required|string',
            'type' => 'required|string',
            'status' => 'required|string',
            'ordre' => 'required|integer'
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('banners', 'public');
            $validated['image'] = '/storage/' . $path;
        }

        $banner = Banner::create($validated);
        return response()->json([
            'status' => true,
            'message' => "Bannière ajoutée avec succès !",
            'banner' => $banner
        ], 201);
    }

    public function show(string $id)
    {
        $banner = Banner::findOrFail($id);
        return response()->json([
            'status' => 200,
            'banner' => $banner
        ]);
    }

    public function update(Request $request, string $id)
    {
        $banner = Banner::findOrFail($id);
        $data = $request->all();

        if ($request->hasFile('image')) {
            // Supprimer l'ancienne image si elle existe
            if ($banner->image) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $banner->image));
            }
            $path = $request->file('image')->store('banners', 'public');
            $data['image'] = '/storage/' . $path;
        }

        $banner->update($data);

        return response()->json([
            'status' => true,
            'message' => "Bannière mise à jour avec succès !",
            'banner' => $banner
        ]);
    }

    public function destroy(string $id)
    {
        $banner = Banner::findOrFail($id);

        // Suppression physique du fichier
        if ($banner->image) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $banner->image));
        }

        $banner->delete();

        return response()->json([
            'status' => true,
            'message' => "Bannière supprimée avec succès"
        ], 200);
    }
}