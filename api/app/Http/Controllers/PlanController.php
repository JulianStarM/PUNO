<?php

namespace App\Http\Controllers;

use App\Models\PlanDestacado;
use Illuminate\Http\JsonResponse;

class PlanController extends Controller
{
    public function index(): JsonResponse
    {
        $planes = PlanDestacado::orderBy('orden')->get();
        return response()->json($planes);
    }
}
