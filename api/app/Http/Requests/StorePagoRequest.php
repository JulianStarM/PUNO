<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePagoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'anuncio_id' => 'required|exists:anuncios,id',
            'metodo_pago' => 'required|in:yape,plin,tarjeta',
            'comprobante' => 'required_unless:metodo_pago,tarjeta|file|mimes:jpg,jpeg,png,pdf|max:5120',
        ];
    }

    public function messages(): array
    {
        return [
            'anuncio_id.required' => 'El anuncio es obligatorio.',
            'anuncio_id.exists' => 'El anuncio no existe.',
            'metodo_pago.required' => 'Selecciona un método de pago.',
            'metodo_pago.in' => 'Método de pago no válido.',
            'comprobante.required_unless' => 'El comprobante es obligatorio para pagos Yape/Plin.',
            'comprobante.mimes' => 'El comprobante debe ser JPG, PNG o PDF.',
            'comprobante.max' => 'El comprobante no puede superar 5MB.',
        ];
    }
}
