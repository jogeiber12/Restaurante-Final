<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Mesa extends Model
{
    // Mesa.php
    protected $fillable = ['numero', 'zona', 'capacidad', 'estado'];

    public function reservas()
    {
    return $this->hasMany(Reserva::class);
    }
}
