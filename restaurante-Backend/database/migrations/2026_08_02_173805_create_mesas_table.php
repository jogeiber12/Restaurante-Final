<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::create('mesas', function (Blueprint $table) {
        $table->id();
        $table->string('numero', 10);
        $table->string('zona', 50);
        $table->integer('capacidad');
        $table->string('estado', 20)->default('Libre'); // 'Libre', 'Ocupada', 'Reserva'
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('mesas');
    }
};
