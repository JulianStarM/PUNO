<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MetodoPago extends Model
{
    use HasFactory;

    protected $table = 'metodos_pago';
    public $timestamps = false; // No tiene creado_en ni actualizado_en según el SQL

    protected $fillable = [
        'nombre',
        'tipo',
        'numero',
        'titular',
        'instrucciones',
        'logo_url',
        'activo',
        'orden'
    ];

    protected $casts = [
        'activo' => 'boolean'
    ];
}
