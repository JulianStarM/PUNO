<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function index(): JsonResponse
    {
        // Leer de la vista v_dashboard_admin
        $stats = DB::table('v_dashboard_admin')->first();

        // Enviar también los pagos recientes para el panel
        $recentPayments = DB::table('v_pagos_pendientes')
            ->limit(10)
            ->get();

        return response()->json([
            'stats' => $stats,
            'recentPayments' => $recentPayments
        ]);
    }
}
