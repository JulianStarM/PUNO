<?php

use App\Http\Controllers\Admin\AnuncioAdminController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\PagoAdminController;
use App\Http\Controllers\Admin\UsuarioAdminController;
use App\Http\Controllers\AnuncioController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\ProfileController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\CategoriaController;
use App\Http\Controllers\ImagenController;
use App\Http\Controllers\PagoController;
use App\Http\Controllers\PlanController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes — PunoClasificados
|--------------------------------------------------------------------------
*/

// ── Public ──────────────────────────────────────────────
Route::get('/anuncios', [AnuncioController::class, 'index']);
Route::get('/anuncios/{anuncio}', [AnuncioController::class, 'show']);
Route::get('/categorias', [CategoriaController::class, 'index']);
Route::get('/planes', [PlanController::class, 'index']);

// ── Auth ────────────────────────────────────────────────
Route::post('/auth/register', [RegisterController::class, 'register']);
Route::post('/auth/login', [LoginController::class, 'login']);

// ── Authenticated ───────────────────────────────────────
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/auth/logout', [LoginController::class, 'logout']);
    Route::get('/auth/me', [ProfileController::class, 'show']);
    Route::put('/auth/me', [ProfileController::class, 'update']);

    // User's ads
    Route::get('/mis-anuncios', [AnuncioController::class, 'misAnuncios']);
    Route::post('/anuncios', [AnuncioController::class, 'store']);
    Route::put('/anuncios/{anuncio}', [AnuncioController::class, 'update']);

    // Payments
    Route::post('/pagos', [PagoController::class, 'store']);
    Route::get('/mis-pagos', [PagoController::class, 'misPagos']);

    // Images
    Route::post('/anuncios/{anuncio}/imagenes', [ImagenController::class, 'store']);
    Route::delete('/imagenes/{imagen}', [ImagenController::class, 'destroy']);

    // Reports
    Route::post('/anuncios/{anuncio}/reportar', [AnuncioController::class, 'reportar']);
});

// ── Admin ───────────────────────────────────────────────
Route::middleware(['auth:sanctum', 'role:admin,moderador'])->prefix('admin')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index']);

    Route::get('/anuncios', [AnuncioAdminController::class, 'index']);
    Route::put('/anuncios/{anuncio}/aprobar', [AnuncioAdminController::class, 'aprobar']);
    Route::put('/anuncios/{anuncio}/rechazar', [AnuncioAdminController::class, 'rechazar']);

    Route::get('/pagos', [PagoAdminController::class, 'index']);
    Route::put('/pagos/{pago}/validar', [PagoAdminController::class, 'validar']);
    Route::put('/pagos/{pago}/rechazar', [PagoAdminController::class, 'rechazar']);

    Route::get('/usuarios', [UsuarioAdminController::class, 'index']);
    Route::put('/usuarios/{user}/toggle-activo', [UsuarioAdminController::class, 'toggleActivo']);
});
