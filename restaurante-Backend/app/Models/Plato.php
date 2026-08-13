<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Plato extends Model
{
    protected $fillable = ['categoria_id', 'nombre', 'costo', 'estado'];

    public function categoria()
    {
        return $this->belongsTo(Categoria::class);
    }
}