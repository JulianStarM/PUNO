<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Anuncio extends Model
{
    use HasFactory;

    protected $table = 'anuncios';
    const CREATED_AT = 'creado_en';
    const UPDATED_AT = 'actualizado_en';

    protected $fillable = [
        'usuario_id',
        'categoria_id',
        'plan_id',
        'titulo',
        'slug',
        'descripcion',
        'precio',
        'moneda',
        'precio_negociable',
        'tipo_operacion',
        'estado',
        'requiere_pago',
        'pago_id',
        'ciudad',
        'distrito',
        'direccion',
        'latitud',
        'longitud',
        'telefono',
        'whatsapp',
        'visitas',
        'destacado',
        'destacado_hasta',
        'expira_en',
        'publicado_en',
        'eliminado_en'
    ];

    protected $casts = [
        'precio' => 'decimal:2',
        'precio_negociable' => 'boolean',
        'requiere_pago' => 'boolean',
        'latitud' => 'decimal:8',
        'longitud' => 'decimal:8',
        'destacado' => 'boolean',
        'destacado_hasta' => 'datetime',
        'expira_en' => 'datetime',
        'publicado_en' => 'datetime',
        'eliminado_en' => 'datetime'
    ];

    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'usuario_id');
    }

    public function categoria()
    {
        return $this->belongsTo(Categoria::class, 'categoria_id');
    }

    public function plan()
    {
        return $this->belongsTo(PlanDestacado::class, 'plan_id');
    }

    public function fotos()
    {
        return $this->hasMany(FotoAnuncio::class, 'anuncio_id');
    }

    public function pago()
    {
        return $this->belongsTo(Pago::class, 'pago_id');
    }

    public function reportes()
    {
        return $this->hasMany(Reporte::class, 'anuncio_id');
    }
}
