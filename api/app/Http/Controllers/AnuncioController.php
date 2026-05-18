<?php

namespace App\Http\Controllers;

use App\Models\Anuncio;
use App\Models\Categoria;
use App\Models\Reporte;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AnuncioController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Anuncio::with(['usuario', 'categoria', 'fotos'])
            ->whereIn('estado', ['publicado', 'ocupado', 'reservado'])
            ->whereNull('eliminado_en');

        if ($request->filled('categoria') && $request->categoria !== 'todos') {
            $cat = Categoria::where('slug', $request->categoria)->first();
            if ($cat) {
                $query->where('categoria_id', $cat->id);
            }
        }

        if ($request->filled('q')) {
            $q = $request->q;
            $query->where(function ($qb) use ($q) {
                $qb->where('titulo', 'LIKE', "%{$q}%")
                   ->orWhere('descripcion', 'LIKE', "%{$q}%");
            });
        }

        if ($request->filled('distrito')) {
            $query->where('distrito', $request->distrito);
        }

        // Ordenar destacados primero, luego más recientes
        $query->orderBy('destacado', 'desc')
              ->orderBy('creado_en', 'desc');

        $anuncios = $query->paginate(20);

        return response()->json($anuncios);
    }

    public function show($id): JsonResponse
    {
        $anuncio = Anuncio::with(['usuario', 'categoria', 'fotos'])->findOrFail($id);

        // Aumentar visitas
        $anuncio->increment('visitas');

        return response()->json($anuncio);
    }

    public function misAnuncios(): JsonResponse
    {
        $anuncios = Anuncio::with(['categoria', 'pago', 'fotos'])
            ->where('usuario_id', auth()->id())
            ->whereNull('eliminado_en')
            ->orderBy('creado_en', 'desc')
            ->get();

        return response()->json($anuncios);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'titulo' => 'required|string|max:150',
            'descripcion' => 'required|string',
            'categoria_id' => 'required|exists:categorias,id',
            'precio' => 'nullable|numeric',
        ]);

        $anuncio = Anuncio::create([
            'usuario_id' => auth()->id(),
            'categoria_id' => $request->categoria_id,
            'titulo' => $request->titulo,
            'slug' => Str::slug($request->titulo) . '-' . uniqid(),
            'descripcion' => $request->descripcion,
            'precio' => $request->precio,
            'estado' => 'en_revision',
        ]);

        return response()->json([
            'message' => 'Anuncio creado correctamente y enviado a revisión.',
            'anuncio' => $anuncio,
        ], 201);
    }

    public function reportar(Request $request, Anuncio $anuncio): JsonResponse
    {
        $request->validate([
            'motivo' => 'required|in:spam,fraude,inapropiado,duplicado,otro',
            'descripcion' => 'nullable|string'
        ]);

        Reporte::create([
            'anuncio_id' => $anuncio->id,
            'usuario_id' => auth()->id() ?? null,
            'motivo' => $request->motivo,
            'descripcion' => $request->descripcion,
            'ip_address' => $request->ip()
        ]);

        return response()->json(['message' => 'Anuncio reportado. Gracias por tu colaboración.']);
    }
}
