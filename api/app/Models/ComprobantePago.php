<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ComprobantePago extends Model
{
    use HasFactory;

    protected $table = 'comprobantes_pago';
    const CREATED_AT = 'creado_en';
    const UPDATED_AT = null;

    protected $fillable = [
        'pago_id',
        'usuario_id',
        'url',
        'url_thumb',
        'nombre_archivo',
        'tipo_archivo',
        'tamanio_kb',
        'es_valido'
    ];

    protected $casts = [
        'es_valido' => 'boolean'
    ];

    public function pago()
    {
        return $this->belongsTo(Pago::class, 'pago_id');
    }
}
