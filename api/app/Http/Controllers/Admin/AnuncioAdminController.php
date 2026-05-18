<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Anuncio;
use App\Models\HistorialEstadoAnuncio;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class AnuncioAdminController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Anuncio::with(['usuario', 'categoria', 'plan', 'fotos']);

        if ($request->has('estado')) {
            $query->where('estado', $request->estado);
        }

        $anuncios = $query->orderBy('creado_en', 'desc')->paginate(15);
        return response()->json($anuncios);
    }

    public function aprobar(Anuncio $anuncio): JsonResponse
    {
        $estadoAnterior = $anuncio->estado;
        $anuncio->estado = 'publicado';
        $anuncio->publicado_en = now();
        $anuncio->save();

        HistorialEstadoAnuncio::create([
            'anuncio_id' => $anuncio->id,
            'estado_codigo' => 'publicado',
            'estado_previo' => $estadoAnterior,
            'cambiado_por' => auth()->id(),
            'tipo_actor' => 'admin',
            'motivo' => 'Anuncio aprobado por administración'
        ]);

        return response()->json(['message' => 'Anuncio aprobado y publicado con éxito.']);
    }

    public function rechazar(Request $request, Anuncio $anuncio): JsonResponse
    {
        $request->validate(['motivo' => 'required|string']);

        $estadoAnterior = $anuncio->estado;
        $anuncio->estado = 'rechazado';
        $anuncio->save();

        HistorialEstadoAnuncio::create([
            'anuncio_id' => $anuncio->id,
            'estado_codigo' => 'rechazado',
            'estado_previo' => $estadoAnterior,
            'cambiado_por' => auth()->id(),
            'tipo_actor' => 'admin',
            'motivo' => $request->motivo
        ]);

        return response()->json(['message' => 'Anuncio rechazado con éxito.']);
    }
}
