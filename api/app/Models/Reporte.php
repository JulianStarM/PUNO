<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reporte extends Model
{
    use HasFactory;

    protected $table = 'reportes';
    const CREATED_AT = 'creado_en';
    const UPDATED_AT = null;

    protected $fillable = [
        'anuncio_id',
        'usuario_id',
        'motivo',
        'descripcion',
        'estado',
        'resuelto_por',
        'resuelto_en',
        'ip_address'
    ];

    protected $casts = [
        'resuelto_en' => 'datetime'
    ];

    public function anuncio()
    {
        return $this->belongsTo(Anuncio::class, 'anuncio_id');
    }

    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'usuario_id');
    }
}
