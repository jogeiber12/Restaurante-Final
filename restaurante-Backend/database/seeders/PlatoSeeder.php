<?php

namespace Database\Seeders;

use App\Models\Categoria;
use App\Models\Plato;
use Illuminate\Database\Seeder;

class PlatoSeeder extends Seeder
{
    public function run(): void
    {
        // Mapeo de nombre de categoria => id, para no repetir consultas
        $cat = Categoria::pluck('id', 'nombre');

        $platos = [
            // Entradas
            ['categoria' => 'Entradas', 'nombre' => 'Carpaccio de Res', 'costo' => 18],
            ['categoria' => 'Entradas', 'nombre' => 'Bruschetta Italiana', 'costo' => 15],
            ['categoria' => 'Entradas', 'nombre' => 'Ceviche Clasico Peruano', 'costo' => 20],
            ['categoria' => 'Entradas', 'nombre' => 'Burrata con Tomates Cherry', 'costo' => 19],
            ['categoria' => 'Entradas', 'nombre' => 'Gyozas Japonesas', 'costo' => 17],
            ['categoria' => 'Entradas', 'nombre' => 'Foie Gras con Compota de Higos', 'costo' => 18],

            // Carnes
            ['categoria' => 'Carnes', 'nombre' => 'Filete Mignon', 'costo' => 42],
            ['categoria' => 'Carnes', 'nombre' => 'Rack de Cordero', 'costo' => 46],
            ['categoria' => 'Carnes', 'nombre' => 'Wagyu A5 a la Parrilla', 'costo' => 95],
            ['categoria' => 'Carnes', 'nombre' => 'Costillas BBQ Premium', 'costo' => 38],

            // Pescados y Mariscos
            ['categoria' => 'Pescados y Mariscos', 'nombre' => 'Salmon Noruego', 'costo' => 38],
            ['categoria' => 'Pescados y Mariscos', 'nombre' => 'Langosta a la Mantequilla', 'costo' => 65],
            ['categoria' => 'Pescados y Mariscos', 'nombre' => 'Pulpo a la Parrilla', 'costo' => 36],

            // Pastas
            ['categoria' => 'Pastas', 'nombre' => 'Fettuccine Alfredo', 'costo' => 28],
            ['categoria' => 'Pastas', 'nombre' => 'Spaghetti Frutti di Mare', 'costo' => 34],
            ['categoria' => 'Pastas', 'nombre' => 'Lasana Tradicional', 'costo' => 30],

            // Postres
            ['categoria' => 'Postres', 'nombre' => 'Tiramisu Italiano', 'costo' => 12],
            ['categoria' => 'Postres', 'nombre' => 'Creme Brulee', 'costo' => 13],
            ['categoria' => 'Postres', 'nombre' => 'Cheesecake de Frutos Rojos', 'costo' => 11],
            ['categoria' => 'Postres', 'nombre' => 'Fondant de Chocolate', 'costo' => 14],
            ['categoria' => 'Postres', 'nombre' => 'Mochi Japones', 'costo' => 10],
            ['categoria' => 'Postres', 'nombre' => 'Baklava', 'costo' => 12],

            // Cocteles
            ['categoria' => 'Cocteles', 'nombre' => 'Pisco Sour', 'costo' => 15],
            ['categoria' => 'Cocteles', 'nombre' => 'Martini Dry', 'costo' => 17],
            ['categoria' => 'Cocteles', 'nombre' => 'Negroni', 'costo' => 16],
            ['categoria' => 'Cocteles', 'nombre' => 'Mojito Clasico', 'costo' => 14],
            ['categoria' => 'Cocteles', 'nombre' => 'Old Fashioned', 'costo' => 18],
            ['categoria' => 'Cocteles', 'nombre' => 'Moscow Mule', 'costo' => 16],

            // Vinos
            ['categoria' => 'Vinos', 'nombre' => 'Cabernet Sauvignon Reserva', 'costo' => 85],
            ['categoria' => 'Vinos', 'nombre' => 'Chardonnay Premium', 'costo' => 75],
            ['categoria' => 'Vinos', 'nombre' => 'Malbec Gran Reserva', 'costo' => 80],
            ['categoria' => 'Vinos', 'nombre' => 'Champagne Brut', 'costo' => 120],

            // Bebidas
            ['categoria' => 'Bebidas', 'nombre' => 'Limonada de Hierbabuena', 'costo' => 8],
            ['categoria' => 'Bebidas', 'nombre' => 'Maracuya Frozen', 'costo' => 9],
            ['categoria' => 'Bebidas', 'nombre' => 'Jugo Tropical', 'costo' => 9],

            // Cafés y Tés
            ['categoria' => 'Cafés y Tés', 'nombre' => 'Espresso Italiano', 'costo' => 6],
            ['categoria' => 'Cafés y Tés', 'nombre' => 'Chocolate Caliente Belga', 'costo' => 8],
            ['categoria' => 'Cafés y Tés', 'nombre' => 'Te Premium', 'costo' => 6],
        ];

        foreach ($platos as $p) {
            Plato::create([
                'categoria_id' => $cat[$p['categoria']],
                'nombre' => $p['nombre'],
                'costo' => $p['costo'],
                'estado' => 'Disponible',
            ]);
        }
    }
}