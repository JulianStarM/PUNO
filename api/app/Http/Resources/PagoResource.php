<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PagoResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'anuncio_id' => $this->anuncio_id,
            'anuncio_titulo' => $this->anuncio?->titulo,
            'plan' => $this->plan->slug,
            'plan_nombre' => $this->plan->nombre,
            'monto' => (float) $this->monto,
            'metodo_pago' => $this->metodo_pago->value,
            'comprobante_url' => $this->comprobante_url,
            'estado' => $this->estado->value,
            'validado_en' => $this->validado_en?->toISOString(),
            'notas_admin' => $this->notas_admin,
            'created_at' => $this->created_at->toISOString(),
        ];
    }
}
