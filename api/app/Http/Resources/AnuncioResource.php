<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AnuncioResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'titulo' => $this->titulo,
            'descripcion' => $this->descripcion,
            'categoria' => $this->categoria ? $this->categoria->slug : 'cuartos',
            'subcategoria' => null,
            'precio' => $this->precio ? (float) $this->precio : null,
            'moneda' => $this->moneda ?? 'PEN',
            'ubicacion' => $this->direccion ?? $this->referencia ?? '',
            'distrito' => 'Puno', // mock if not exists
            'whatsapp' => $this->whatsapp,
            'imagenes' => $this->imagenes ? $this->imagenes->pluck('url')->toArray() : [],
            'destacado' => $this->destacado,
            'premium' => $this->destacado, // Mapped premium to destacado for now
            'plan' => $this->destacado ? 'destacado' : 'basico',
            'vistas' => $this->vistas,
            'estado' => $this->estado === 'activo' ? 'aprobado' : ($this->estado === 'borrador' ? 'pendiente' : 'rechazado'),
            'publicado_en' => $this->publicado_en?->format('Y-m-d'),
            'expira_en' => $this->expira_en?->format('Y-m-d'),
            'usuario' => [
                'id' => $this->user->id ?? 0,
                'nombre' => $this->user->nombre ?? 'Usuario',
                'verificado' => $this->user->verificado ?? false,
            ],
        ];
    }
}
