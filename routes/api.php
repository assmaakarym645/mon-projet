<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\SystemeInformationController;
use App\Http\Controllers\ServeurController;
use App\Http\Controllers\SwitchController;
use App\Http\Controllers\AalController;
use App\Http\Controllers\ArchitectureController;

/*
|--------------------------------------------------------------------------
| API Routes — Gestion des Mots de Passe & Guides Utilisateurs
| Province de Safi — SSICTD
|--------------------------------------------------------------------------
*/

// ── ROUTES PUBLIQUES (sans token) ─────────────────────────────────────────────
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

// ── ROUTES PROTÉGÉES (token Sanctum requis) ───────────────────────────────────
Route::middleware('auth:sanctum')->group(function () {    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me',      [AuthController::class, 'me']);

    // ── Systèmes d'Information ────────────────────────────────────────────
    Route::prefix('systemes-information')->group(function () {
        Route::get('/',          [SystemeInformationController::class, 'index']);
        Route::post('/',         [SystemeInformationController::class, 'store']);
        Route::put('/{id}',      [SystemeInformationController::class, 'update']);
        Route::delete('/{id}',   [SystemeInformationController::class, 'destroy']);
        // Guides
        Route::get('/guides',         [SystemeInformationController::class, 'getGuides']);
        Route::post('/guides',        [SystemeInformationController::class, 'addGuide']);
        Route::delete('/guides/{id}', [SystemeInformationController::class, 'deleteGuide']);
    });

    // ── Serveurs ──────────────────────────────────────────────────────────
    Route::prefix('serveurs')->group(function () {
        Route::get('/',          [ServeurController::class, 'index']);
        Route::post('/',         [ServeurController::class, 'store']);
        Route::put('/{id}',      [ServeurController::class, 'update']);
        Route::delete('/{id}',   [ServeurController::class, 'destroy']);
        // Guides
        Route::get('/guides',         [ServeurController::class, 'getGuides']);
        Route::post('/guides',        [ServeurController::class, 'addGuide']);
        Route::delete('/guides/{id}', [ServeurController::class, 'deleteGuide']);
    });

    // ── Switches (Salle Serveurs) ─────────────────────────────────────────
    Route::prefix('switches')->group(function () {
        Route::get('/',          [SwitchController::class, 'index']);
        Route::post('/',         [SwitchController::class, 'store']);
        Route::put('/{id}',      [SwitchController::class, 'update']);
        Route::delete('/{id}',   [SwitchController::class, 'destroy']);
        // Guides
        Route::get('/guides',         [SwitchController::class, 'getGuides']);
        Route::post('/guides',        [SwitchController::class, 'addGuide']);
        Route::delete('/guides/{id}', [SwitchController::class, 'deleteGuide']);
    });

    // ── AALs / Caïdats / Pachaliks ────────────────────────────────────────
    Route::prefix('aals')->group(function () {
        Route::get('/',          [AalController::class, 'index']);
        Route::post('/',         [AalController::class, 'store']);
        Route::put('/{id}',      [AalController::class, 'update']);
        Route::delete('/{id}',   [AalController::class, 'destroy']);
        // Guides
        Route::get('/guides',         [AalController::class, 'getGuides']);
        Route::post('/guides',        [AalController::class, 'addGuide']);
        Route::delete('/guides/{id}', [AalController::class, 'deleteGuide']);
    });

    // ── Architecture Réseau ───────────────────────────────────────────────
    Route::prefix('architecture')->group(function () {
        Route::get('/',  [ArchitectureController::class, 'index']);
        Route::post('/', [ArchitectureController::class, 'store']);
    });
});
