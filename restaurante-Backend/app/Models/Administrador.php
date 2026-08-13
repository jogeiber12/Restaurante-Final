<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class Administrador extends Model
{
    use HasApiTokens;

    protected $table = 'administradores';
    protected $fillable = ['usuario', 'password'];
}