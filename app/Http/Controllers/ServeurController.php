<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Serveur;
use App\Models\Guide;

class ServeurController extends Controller
{
    public function index(Request $request)
    {
        return response()->json(Serveur::all());
    }

    public function store(Request $request)
    {
        return response()->json(Serveur::create($request->all()));
    }

    public function update(Request $request, $id)
    {
        $s = Serveur::findOrFail($id);
        $s->update($request->all());
        return response()->json($s);
    }

    public function destroy($id)
    {
        Serveur::findOrFail($id)->delete();
        return response()->json(['success' => true]);
    }
}