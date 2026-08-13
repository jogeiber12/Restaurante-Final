<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Categoria;
use Illuminate\Http\Request;

class CategoriaController extends Controller
{
    public function index()
    {
        return Categoria::all();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'nombre' => 'required|string|max:50',
            'tipo' => 'required|in:plato,bebida',
        ]);

        return Categoria::create($data);
    }

    public function show(Categoria $categoria)
    {
        return $categoria;
    }

    public function update(Request $request, Categoria $categoria)
    {
        $data = $request->validate([
            'nombre' => 'sometimes|required|string|max:50',
            'tipo' => 'sometimes|required|in:plato,bebida',
        ]);

        $categoria->update($data);

        return $categoria;
    }

    public function destroy(Categoria $categoria)
    {
        $categoria->delete();

        return response()->json(['mensaje' => 'Categoria eliminada']);
    }
}
