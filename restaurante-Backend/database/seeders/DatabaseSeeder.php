<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            AdministradorSeeder::class,
            CategoriaSeeder::class,
            MesaSeeder::class,
            PlatoSeeder::class,
        ]);
    }
}
