<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Categoria;

class CategoriaSeeder extends Seeder
{
    public function run(): void
    {
        $categorias = [
            ['nombre' => 'Entradas', 'tipo' => 'plato'],
            ['nombre' => 'Carnes', 'tipo' => 'plato'],
            ['nombre' => 'Pescados y Mariscos', 'tipo' => 'plato'],
            ['nombre' => 'Pastas', 'tipo' => 'plato'],
            ['nombre' => 'Postres', 'tipo' => 'plato'],
            ['nombre' => 'Cocteles', 'tipo' => 'bebida'],
            ['nombre' => 'Vinos', 'tipo' => 'bebida'],
            ['nombre' => 'Bebidas', 'tipo' => 'bebida'],
            ['nombre' => 'Cafés y Tés', 'tipo' => 'bebida'],
        ];

        foreach ($categorias as $categoria) {
            Categoria::create($categoria);
        }
    }
}
