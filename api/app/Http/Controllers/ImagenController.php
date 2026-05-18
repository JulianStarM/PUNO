<?php

namespace App\Http\Controllers;

use App\Models\Anuncio;
use App\Models\FotoAnuncio;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ImagenController extends Controller
{
    /**
     * Upload images for an ad.
     */
    public function store(Request $request, Anuncio $anuncio): JsonResponse
    {
        // Verify ownership
        if ($request->user()->id !== $anuncio->usuario_id && !$request->user()->isAdmin()) {
            return response()->json(['message' => 'No tienes permiso.'], 403);
        }

        $request->validate([
            'imagenes' => 'required|array|min:1',
            'imagenes.*' => 'image|mimes:jpg,jpeg,png,webp|max:5120',
        ], [
            'imagenes.required' => 'Sube al menos una imagen.',
            'imagenes.*.image' => 'Cada archivo debe ser una imagen.',
            'imagenes.*.mimes' => 'Formato permitido: JPG, PNG o WebP.',
            'imagenes.*.max' => 'Cada imagen no puede superar 5MB.',
        ]);

        // Check max images for plan
        // If plan is not loaded or missing, fallback to 5
        $maxImages = $anuncio->plan ? $anuncio->plan->max_imagenes : 5;
        $currentCount = $anuncio->fotos()->count();
        $newCount = count($request->file('imagenes'));

        if ($currentCount + $newCount > $maxImages) {
            return response()->json([
                'message' => "Tu plan permite máximo {$maxImages} imágenes. Ya tienes {$currentCount}.",
            ], 422);
        }

        $urls = [];
        foreach ($request->file('imagenes') as $index => $file) {
            $path = $file->store("anuncios/{$anuncio->id}", 'public');
            $foto = FotoAnuncio::create([
                'anuncio_id' => $anuncio->id,
                'url' => '/storage/' . $path,
                'nombre' => $file->getClientOriginalName(),
                'tamanio_kb' => round($file->getSize() / 1024),
                'es_principal' => ($currentCount + $index) === 0,
                'orden' => $currentCount + $index,
            ]);
            $urls[] = $foto->url;
        }

        return response()->json([
            'imagenes' => $urls,
            'message' => count($urls) . ' imagen(es) subida(s).',
        ], 201);
    }

    /**
     * Delete an image.
     */
    public function destroy(Request $request, $id): JsonResponse
    {
        $imagen = FotoAnuncio::findOrFail($id);
        $anuncio = $imagen->anuncio;

        if ($request->user()->id !== $anuncio->usuario_id && !$request->user()->isAdmin()) {
            return response()->json(['message' => 'No tienes permiso.'], 403);
        }

        $relativePath = str_replace('/storage/', '', $imagen->url);
        \Storage::disk('public')->delete($relativePath);
        $imagen->delete();

        return response()->json(['message' => 'Imagen eliminada.']);
    }
}
