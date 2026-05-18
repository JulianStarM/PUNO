<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Resources\UsuarioResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        return response()->json([
            'user' => new UsuarioResource($request->user()),
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nombre' => 'sometimes|string|max:100',
            'whatsapp' => 'sometimes|nullable|regex:/^51\d{9}$/',
        ]);

        $request->user()->update($validated);

        return response()->json([
            'user' => new UsuarioResource($request->user()->fresh()),
            'message' => 'Perfil actualizado.',
        ]);
    }
}
