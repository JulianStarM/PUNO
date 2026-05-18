<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PlanResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->slug,
            'nombre' => $this->nombre,
            'precio' => (float) $this->precio,
            'duracion_dias' => $this->duracion_dias,
            'max_imagenes' => $this->max_imagenes,
            'beneficios' => $this->beneficios ?? [],
            'destacado' => $this->destacado,
            'premium' => $this->premium,
        ];
    }
}
