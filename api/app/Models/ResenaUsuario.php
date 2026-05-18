<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ResenaUsuario extends Model
{
    use HasFactory;

    protected $table = 'resenas_usuarios';
    const CREATED_AT = 'creado_en';
    const UPDATED_AT = null;

    protected $fillable = [
        'anuncio_id',
        'evaluador_id',
        'evaluado_id',
        'puntuacion',
        'comentario',
        'tipo',
        'activo'
    ];

    protected $casts = [
        'activo' => 'boolean'
    ];
}
