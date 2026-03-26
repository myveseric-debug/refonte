<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Newsletter;
use Illuminate\Http\Request;

class Newletter extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index() {
        $subscribers = Newsletter::orderBy('created_at', 'desc')->get();
        return response()->json(['subscribers' => $subscribers]);
    }

    public function store(Request $request) {
        $validated = $request->validate([
            'email' => 'required|email|unique:newsletters,email',
        ]);

        Newsletter::create($validated);
        return response()->json(['message' => 'Inscription réussie !'], 201);
    }

    public function destroy($id) {
        Newsletter::findOrFail($id)->delete();
        return response()->json(['message' => 'Abonné supprimé']);
    }
   
}
