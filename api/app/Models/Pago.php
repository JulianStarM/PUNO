<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pago extends Model
{
    use HasFactory;

    protected $table = 'pagos';
    const CREATED_AT = 'creado_en';
    const UPDATED_AT = 'actualizado_en';

    protected $fillable = [
        'usuario_id',
        'anuncio_id',
        'plan_id',
        'metodo_pago_id',
        'monto',
        'moneda',
        'monto_descuento',
        'monto_final',
        'referencia_externa',
        'numero_operacion',
        'estado',
        'concepto',
        'revisado_por',
        'revisado_en',
        'notas_admin'
    ];

    protected $casts = [
        'monto' => 'decimal:2',
        'monto_descuento' => 'decimal:2',
        'monto_final' => 'decimal:2',
        'revisado_en' => 'datetime'
    ];

    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'usuario_id');
    }

    public function anuncio()
    {
        return $this->belongsTo(Anuncio::class, 'anuncio_id');
    }

    public function comprobantes()
    {
        return $this->hasMany(ComprobantePago::class, 'pago_id');
    }

    public function metodoPago()
    {
        return $this->belongsTo(MetodoPago::class, 'metodo_pago_id');
    }
}
