<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Usuario;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class UsuarioAdminController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Usuario::with('rol');

        if ($request->has('search')) {
            $query->where('nombre', 'like', '%' . $request->search . '%')
                  ->orWhere('email', 'like', '%' . $request->search . '%');
        }

        $usuarios = $query->orderBy('creado_en', 'desc')->paginate(20);
        return response()->json($usuarios);
    }

    public function toggleActivo(Usuario $user): JsonResponse
    {
        if ($user->id === auth()->id()) {
            return response()->json(['message' => 'No puedes bloquearte a ti mismo.'], 403);
        }

        $user->bloqueado = !$user->bloqueado;
        if ($user->bloqueado) {
            $user->bloqueado_en = now();
            $user->motivo_bloqueo = 'Bloqueado por administrador';
        } else {
            $user->bloqueado_en = null;
            $user->motivo_bloqueo = null;
        }
        $user->save();

        $estado = $user->bloqueado ? 'bloqueado' : 'desbloqueado';
        return response()->json(['message' => "Usuario $estado exitosamente."]);
    }
}
