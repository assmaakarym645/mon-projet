<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\SwitchModel;

class SwitchController extends Controller
{
    public function index()
    {
        return response()->json(SwitchModel::all());
    }

    public function store(Request $request)
    {
        return response()->json(SwitchModel::create($request->all()));
    }

    public function update(Request $request, $id)
    {
        $sw = SwitchModel::findOrFail($id);
        $sw->update($request->all());
        return response()->json($sw);
    }

    public function destroy($id)
    {
        SwitchModel::findOrFail($id)->delete();
        return response()->json(['success' => true]);
    }
}