<?php

namespace App\Http\Controllers;

use App\Models\Categoria;
use Illuminate\Http\JsonResponse;

class CategoriaController extends Controller
{
    public function index(): JsonResponse
    {
        $categorias = Categoria::with('subcategorias')
            ->whereNull('parent_id')
            ->orderBy('orden')
            ->get();

        return response()->json($categorias);
    }
}
