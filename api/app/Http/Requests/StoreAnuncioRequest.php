<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreAnuncioRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'titulo' => 'required|string|max:120',
            'descripcion' => 'required|string|max:2000',
            'categoria_id' => 'required|exists:categorias,id',
            'plan_id' => 'required|exists:planes,id',
            'precio' => 'nullable|numeric|min:0|max:999999',
            'moneda' => 'nullable|in:PEN,USD',
            'ubicacion' => 'required|string|max:100',
            'distrito' => 'nullable|string|max:60',
            'subcategoria' => 'nullable|string|max:60',
            'whatsapp' => 'required|regex:/^51\d{9}$/',
        ];
    }

    public function messages(): array
    {
        return [
            'titulo.required' => 'El título es obligatorio.',
            'titulo.max' => 'El título no puede superar 120 caracteres.',
            'descripcion.required' => 'La descripción es obligatoria.',
            'descripcion.max' => 'La descripción no puede superar 2000 caracteres.',
            'categoria_id.required' => 'Selecciona una categoría.',
            'categoria_id.exists' => 'La categoría seleccionada no existe.',
            'plan_id.required' => 'Selecciona un plan.',
            'plan_id.exists' => 'El plan seleccionado no existe.',
            'ubicacion.required' => 'La ubicación es obligatoria.',
            'whatsapp.required' => 'El WhatsApp es obligatorio.',
            'whatsapp.regex' => 'El WhatsApp debe tener formato 51 + 9 dígitos.',
        ];
    }
}
