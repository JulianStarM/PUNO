<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureRole
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, ...$roles): Response
    {
        $user = $request->user();

        if (!$user) {
            return response()->json(['message' => 'No autenticado'], 401);
        }

        // roles table has ids: 1 = Admin, 2 = Moderador, 3 = Usuario
        $userRole = $user->rol->slug ?? null;

        if (!in_array($userRole, $roles)) {
            return response()->json(['message' => 'Acceso denegado: rol insuficiente'], 403);
        }

        return $next($request);
    }
}
