<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Usuario extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $table = 'usuarios';

    const CREATED_AT = 'creado_en';
    const UPDATED_AT = 'actualizado_en';

    protected $fillable = [
        'rol_id',
        'nombre',
        'apellido',
        'email',
        'email_verified',
        'password',
        'avatar_url',
        'telefono',
        'whatsapp',
        'ciudad',
        'departamento',
        'activo',
        'bloqueado',
        'motivo_bloqueo',
        'bloqueado_en',
        'reputacion',
        'total_ventas',
        'eliminado_en'
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified' => 'boolean',
        'activo' => 'boolean',
        'bloqueado' => 'boolean',
        'password' => 'hashed',
        'bloqueado_en' => 'datetime',
        'eliminado_en' => 'datetime',
        'reputacion' => 'decimal:1',
    ];

    public function rol()
    {
        return $this->belongsTo(Rol::class, 'rol_id');
    }

    public function anuncios()
    {
        return $this->hasMany(Anuncio::class, 'usuario_id');
    }

    public function pagos()
    {
        return $this->hasMany(Pago::class, 'usuario_id');
    }

    public function isAdmin(): bool
    {
        return ($this->rol->slug ?? '') === 'admin';
    }
}
