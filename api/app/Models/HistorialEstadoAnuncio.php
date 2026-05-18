<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class HistorialEstadoAnuncio extends Model
{
    use HasFactory;

    protected $table = 'historial_estados_anuncio';
    const CREATED_AT = 'creado_en';
    const UPDATED_AT = null;

    protected $fillable = [
        'anuncio_id',
        'estado_codigo',
        'estado_previo',
        'cambiado_por',
        'tipo_actor',
        'motivo',
        'pago_id'
    ];
}
