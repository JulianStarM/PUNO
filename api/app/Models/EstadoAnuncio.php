<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class EstadoAnuncio extends Model
{
    use HasFactory;

    protected $table = 'estados_anuncio';
    public $timestamps = false;

    protected $fillable = [
        'codigo',
        'nombre',
        'descripcion',
        'color_hex',
        'icono',
        'visible_usuario',
        'orden'
    ];

    protected $casts = [
        'visible_usuario' => 'boolean'
    ];
}
