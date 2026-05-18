<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Pago;
use App\Models\HistorialEstadoAnuncio;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class PagoAdminController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Pago::with(['usuario', 'anuncio.plan', 'anuncio.fotos', 'anuncio.categoria', 'comprobantes', 'metodoPago']);

        if ($request->has('estado')) {
            $query->where('estado', $request->estado);
        }

        $pagos = $query->orderBy('creado_en', 'desc')->paginate(15);
        return response()->json($pagos);
    }

    public function validar(Request $request, Pago $pago): JsonResponse
    {
        $pago->estado = 'aprobado';
        $pago->revisado_por = auth()->id();
        $pago->revisado_en = now();
        $pago->notas_admin = $request->notas ?? 'Pago validado correctamente';
        $pago->save();

        // Si el pago está ligado a un anuncio, publicar el anuncio
        if ($pago->anuncio) {
            $anuncio = $pago->anuncio;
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
                'pago_id' => $pago->id,
                'motivo' => 'Pago aprobado automáticamente'
            ]);
        }

        return response()->json(['message' => 'Pago aprobado con éxito.']);
    }

    public function rechazar(Request $request, Pago $pago): JsonResponse
    {
        $request->validate(['motivo' => 'required|string']);

        $pago->estado = 'rechazado';
        $pago->revisado_por = auth()->id();
        $pago->revisado_en = now();
        $pago->notas_admin = $request->motivo;
        $pago->save();

        // Marcar anuncio como pendiente de pago si fue rechazado
        if ($pago->anuncio) {
            $pago->anuncio->estado = 'pendiente_pago';
            $pago->anuncio->save();
        }

        return response()->json(['message' => 'Pago rechazado.']);
    }
}
