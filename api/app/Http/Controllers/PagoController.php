<?php

namespace App\Http\Controllers;

use App\Models\Anuncio;
use App\Models\Pago;
use App\Models\ComprobantePago;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PagoController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'anuncio_id' => 'required|exists:anuncios,id',
            'metodo_pago_id' => 'required|exists:metodos_pago,id',
            'monto' => 'required|numeric',
            'comprobante' => 'required|image|max:5120'
        ]);

        $anuncio = Anuncio::findOrFail($request->anuncio_id);

        if ($anuncio->usuario_id !== auth()->id()) {
            return response()->json(['message' => 'No autorizado.'], 403);
        }

        // Crear pago
        $pago = Pago::create([
            'usuario_id' => auth()->id(),
            'anuncio_id' => $anuncio->id,
            'metodo_pago_id' => $request->metodo_pago_id,
            'monto' => $request->monto,
            'monto_final' => $request->monto,
            'estado' => 'en_revision',
            'concepto' => 'Pago por publicación de anuncio: ' . $anuncio->titulo
        ]);

        // Guardar comprobante
        $path = $request->file('comprobante')->store('comprobantes', 'public');
        
        ComprobantePago::create([
            'pago_id' => $pago->id,
            'usuario_id' => auth()->id(),
            'url' => '/storage/' . $path,
            'nombre_archivo' => $request->file('comprobante')->getClientOriginalName(),
        ]);

        // Vincular el pago al anuncio y cambiar estado
        $anuncio->pago_id = $pago->id;
        $anuncio->estado = 'pago_en_revision';
        $anuncio->save();

        return response()->json([
            'message' => 'Pago enviado a revisión exitosamente.',
            'pago' => $pago
        ], 201);
    }

    public function misPagos(): JsonResponse
    {
        $pagos = Pago::with(['metodoPago', 'anuncio'])
            ->where('usuario_id', auth()->id())
            ->orderBy('creado_en', 'desc')
            ->get();

        return response()->json($pagos);
    }
}
