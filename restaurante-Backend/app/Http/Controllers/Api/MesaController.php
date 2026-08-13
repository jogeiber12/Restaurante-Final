<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Mesa;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class MesaController extends Controller

{

    public function index()
    {
        return Mesa::all();
    }

    public function store(Request $request)
    {
    $data = $request->validate([
        'numero' => ['required','string','max:10',
            Rule::unique('mesas')->where(fn ($query) => $query->where('zona', $request->zona)),
        ],
        'zona' => 'required|string|max:50',
        'capacidad' => 'required|integer|min:1',
        'estado' => 'required|in:Libre,Ocupada,Reserva,Fuera de Servicio',
    ], [
        'numero.unique' => 'Ya existe una mesa con ese número en esta zona.',
    ]);

    return Mesa::create($data);
    }
    public function show(Mesa $mesa)
    {
        return $mesa;
    }

    public function update(Request $request, Mesa $mesa)
    {
    // Usamos la zona que llega en el request, o si no llega, la zona actual de la mesa

    $zona = $request->input('zona', $mesa->zona);
    $data = $request->validate([
        'numero' => [
            'sometimes',
            'required',
            'string',
            'max:10',
            Rule::unique('mesas')
                ->where(fn ($query) => $query->where('zona', $zona))
                ->ignore($mesa->id),
        ],
        'zona' => 'sometimes|required|string|max:50',
        'capacidad' => 'sometimes|required|integer|min:1',
        'estado' => 'sometimes|required|in:Libre,Ocupada,Reserva,Fuera de Servicio',
    ], [
        'numero.unique' => 'Ya existe una mesa con ese número en esta zona.',
    ]);

    $mesa->update($data);
    return $mesa;
    }

    public function destroy(Mesa $mesa)
    {
        $mesa->delete();
        return response()->json(['mensaje' => 'Mesa eliminada']);
    }

}