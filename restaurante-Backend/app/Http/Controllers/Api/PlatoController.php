<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Plato;
use Illuminate\Http\Request;

class PlatoController extends Controller
{
    public function index()
    {
        return Plato::with('categoria')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'categoria_id' => 'required|exists:categorias,id',
            'nombre' => 'required|string|max:100|unique:platos,nombre',
            'costo' => 'required|numeric|min:0',
            'estado' => 'required|in:Disponible,Agotado',
        ], [
            'categoria_id.required' => 'Debe seleccionar una categoría.',
            'categoria_id.exists' => 'La categoría seleccionada no existe.',
            'nombre.required' => 'El nombre es obligatorio.',
            'nombre.unique' => 'Ya existe un plato o bebida con ese nombre.',
            'costo.required' => 'El costo es obligatorio.',
            'costo.numeric' => 'El costo debe ser un número.',
            'costo.min' => 'El costo no puede ser negativo.',
            'estado.required' => 'Debe seleccionar un estado.',
            'estado.in' => 'El estado seleccionado no es válido.',
        ]);

        return Plato::create($data);
    }

    public function show(Plato $plato)
    {
        return $plato->load('categoria');
    }

    public function update(Request $request, Plato $plato)
    {
        $data = $request->validate([
            'categoria_id' => 'sometimes|required|exists:categorias,id',
            'nombre' => 'sometimes|required|string|max:100|unique:platos,nombre,' . $plato->id,
            'costo' => 'sometimes|required|numeric|min:0',
            'estado' => 'sometimes|required|in:Disponible,Agotado',
        ], [
            'categoria_id.required' => 'Debe seleccionar una categoría.',
            'categoria_id.exists' => 'La categoría seleccionada no existe.',
            'nombre.required' => 'El nombre es obligatorio.',
            'nombre.unique' => 'Ya existe un plato o bebida con ese nombre.',
            'costo.required' => 'El costo es obligatorio.',
            'costo.numeric' => 'El costo debe ser un número.',
            'costo.min' => 'El costo no puede ser negativo.',
            'estado.required' => 'Debe seleccionar un estado.',
            'estado.in' => 'El estado seleccionado no es válido.',
        ]);

        $plato->update($data);

        return $plato;
    }

    public function destroy(Plato $plato)
    {
        $plato->delete();

        return response()->json([
            'mensaje' => 'Plato eliminado'
        ]);
    }
}