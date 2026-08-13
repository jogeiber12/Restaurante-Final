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
    Schema::create('reservas', function (Blueprint $table) {
        $table->id();
        $table->foreignId('mesa_id')->constrained('mesas')->restrictOnDelete();
        $table->string('cliente_nombre', 100);
        $table->string('cliente_correo', 100);
        $table->string('cliente_telefono', 20);
        $table->date('fecha');
        $table->time('hora');
        $table->integer('personas');
        $table->string('estado', 20)->default('Pendiente'); // 'Pendiente', 'Confirmada', 'Cancelada'
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reservas');
    }
};
