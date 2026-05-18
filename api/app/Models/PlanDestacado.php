<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PlanDestacado extends Model
{
    use HasFactory;

    protected $table = 'planes_destacados';
    const CREATED_AT = 'creado_en';
    const UPDATED_AT = null;

    protected $fillable = [
        'nombre',
        'slug',
        'descripcion',
        'precio',
        'moneda',
        'duracion_dias',
        'max_fotos',
        'destacado',
        'badge_texto',
        'badge_color',
        'activo',
        'orden'
    ];

    protected $casts = [
        'precio' => 'decimal:2',
        'destacado' => 'boolean',
        'activo' => 'boolean'
    ];
}
