<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\CategoriaController;
use App\Http\Controllers\Api\PlatoController;
use App\Http\Controllers\Api\MesaController;
use App\Http\Controllers\Api\ReservaController;
use App\Http\Controllers\Api\AuthController;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);

Route::apiResource('categorias', CategoriaController::class);
Route::apiResource('platos', PlatoController::class);
Route::apiResource('mesas', MesaController::class);
Route::apiResource('reservas', ReservaController::class);