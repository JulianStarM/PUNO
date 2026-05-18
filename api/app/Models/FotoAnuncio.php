<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FotoAnuncio extends Model
{
    use HasFactory;

    protected $table = 'fotos_anuncio';
    const CREATED_AT = 'creado_en';
    const UPDATED_AT = null;

    protected $fillable = [
        'anuncio_id',
        'url',
        'url_thumb',
        'nombre',
        'tamanio_kb',
        'es_principal',
        'orden'
    ];

    protected $casts = [
        'es_principal' => 'boolean'
    ];

    public function anuncio()
    {
        return $this->belongsTo(Anuncio::class, 'anuncio_id');
    }
}
