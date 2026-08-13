<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Administrador;
use Illuminate\Support\Facades\Hash;

class AdministradorSeeder extends Seeder
{
public function run(): void
{
    Administrador::create([
        'usuario' => 'admin',
        'password' => Hash::make('admin123'),
    ]);
}
}
