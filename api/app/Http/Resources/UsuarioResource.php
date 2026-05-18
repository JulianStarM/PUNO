<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UsuarioResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'nombre' => $this->nombre,
            'apellido' => $this->apellido,
            'email' => $this->email,
            'whatsapp' => $this->whatsapp,
            'rol_id' => $this->rol_id,
            'rol' => $this->rol ? $this->rol->slug : 'usuario',
            'rol_nombre' => $this->rol ? $this->rol->nombre : 'Usuario',
            'avatar_url' => $this->avatar_url,
            'activo' => $this->activo,
            'bloqueado' => $this->bloqueado,
            'verificado' => (bool)$this->email_verified,
            'reputacion' => $this->reputacion,
            'creado_en' => $this->creado_en ? $this->creado_en->toISOString() : null,
        ];
    }
}
