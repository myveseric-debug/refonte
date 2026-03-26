<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Faq;

class FaqController extends Controller
{
    public function index()
    {
        $faqs = Faq::orderBy('created_at', 'desc')->get();
        return response()->json([
            'status' => 200,
            'faqs' => $faqs
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'question' => 'required|string',
            'reponse'  => 'required|string',
            'status'   => 'required|string',
        ]);

        $faq = Faq::create($validated);

        return response()->json([
            'status' => true,
            'message' => "FAQ ajoutée avec succès !",
            'faq' => $faq
        ], 201);
    }
    
    public function show(string $id)
    {
        $faq = Faq::findOrFail($id);
        return response()->json([
            'status' => 200,
            'faq' => $faq
        ]);
    }

    public function update(Request $request, string $id)
    {
        $faq = Faq::findOrFail($id);

        $validated = $request->validate([
            'question' => 'sometimes|required|string',
            'reponse'  => 'sometimes|required|string',
            'status'   => 'sometimes|required|string',
        ]);

        $faq->update($validated);

        return response()->json([
            'status' => true,
            'message' => "FAQ mise à jour !",
            'faq' => $faq
        ], 200);
    }

    public function destroy(string $id)
    {
        $faq = Faq::findOrFail($id);
        $faq->delete();

        return response()->json([
            'status' => true,
            'message' => "FAQ supprimée avec succès"
        ], 200);
    }
}