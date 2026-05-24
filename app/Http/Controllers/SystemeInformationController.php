<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\SystemeInformation;
use App\Models\Guide;
use App\Models\Division;

class SystemeInformationController extends Controller
{
    public function index(Request $request)
    {
        $query = SystemeInformation::with('division')
            ->where('administrateur_id', $request->user()->id);

        if ($request->division) {
            $query->whereHas('division', fn($q) => $q->where('nom_division', $request->division));
        }

        $data = $query->latest()->get();
        return response()->json(['success' => true, 'data' => $data]);
    }

    public function store(Request $request)
    {
        $divisionId = Division::where('nom_division', $request->division)->value('id');

        $si = SystemeInformation::create([
            'nom_si' => $request->nomSI,
            'lien' => $request->lien,
            'login_admin' => $request->loginAdmin,
            'password_admin' => $request->passwordAdmin,
            'login_user' => $request->loginUser,
            'password_user' => $request->passwordUser,
            'division_id' => $divisionId,
            'administrateur_id' => $request->user()->id,
        ]);

        return response()->json(['success' => true, 'data' => $si]);
    }

    public function update(Request $request, $id)
    {
        $si = SystemeInformation::findOrFail($id);
        $si->update($request->all());
        return response()->json(['success' => true]);
    }

    public function destroy($id)
    {
        SystemeInformation::findOrFail($id)->delete();
        return response()->json(['success' => true]);
    }

    public function getGuides()
    {
        return response()->json(Guide::where('type_guide', 'SI')->get());
    }

    public function addGuide(Request $request)
    {
        $path = $request->file('fichier')->store('guides/si', 'public');

        $guide = Guide::create([
            'titre' => $request->titre,
            'fichier_pdf' => $path,
            'type_guide' => 'SI',
            'ref_id' => $request->ref_id,
        ]);

        return response()->json($guide);
    }

    public function deleteGuide($id)
    {
        $g = Guide::findOrFail($id);
        \Storage::delete($g->fichier_pdf);
        $g->delete();

        return response()->json(['success' => true]);
    }
}