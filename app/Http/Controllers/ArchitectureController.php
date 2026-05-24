<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Architecture;

class ArchitectureController extends Controller
{
    public function index()
    {
        return response()->json(Architecture::latest()->first());
    }

    public function store(Request $request)
    {
        $path = $request->file('image')->store('architecture', 'public');

        $arch = Architecture::create([
            'image_url' => $path,
            'description' => $request->description,
        ]);

        return response()->json($arch);
    }
}