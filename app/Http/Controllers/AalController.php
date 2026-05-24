<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\AalCitrix;

class AalController extends Controller
{
    public function index()
    {
        return response()->json(AalCitrix::all());
    }

    public function store(Request $request)
    {
        return response()->json(AalCitrix::create($request->all()));
    }

    public function update(Request $request, $id)
    {
        $aal = AalCitrix::findOrFail($id);
        $aal->update($request->all());
        return response()->json($aal);
    }

    public function destroy($id)
    {
        AalCitrix::findOrFail($id)->delete();
        return response()->json(['success' => true]);
    }
}