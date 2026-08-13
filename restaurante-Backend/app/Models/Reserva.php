<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reserva extends Model
{
    protected $fillable = [
        'mesa_id', 'cliente_nombre', 'cliente_correo',
        'cliente_telefono', 'fecha', 'hora', 'personas', 'estado', 'ip_address',
    ];

    public function mesa()
    {
        return $this->belongsTo(Mesa::class);
    }
}