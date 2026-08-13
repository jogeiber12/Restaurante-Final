<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Mesa;

class MesaSeeder extends Seeder
{
    public function run(): void
    {
        $zonas = [
            'Terraza' => 8,
            'Salon Principal' => 4,
            'Bar' => 3,
        ];

        foreach ($zonas as $zona => $cantidad) {
            for ($i = 1; $i <= $cantidad; $i++) {
                Mesa::create([
                    'numero' => str_pad($i, 2, '0', STR_PAD_LEFT),
                    'zona' => $zona,
                    'capacidad' => rand(2, 8),
                    'estado' => 'Libre',
                ]);
            }
        }
    }
}