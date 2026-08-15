<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\MatchController;
use App\Http\Controllers\Api\PerformanceController;
use App\Http\Controllers\Api\RegistrationController;
use App\Http\Controllers\Api\StandingsController;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function (): void {
    Route::post('login', [AuthController::class, 'login']);
    Route::get('google/redirect', [AuthController::class, 'redirectToGoogle']);
    Route::get('google/callback', [AuthController::class, 'handleGoogleCallback']);
});

Route::middleware('auth:sanctum')->group(function (): void {
    Route::get('dashboard', DashboardController::class)->middleware('role:admin,coach,athlete');
    Route::post('auth/logout', [AuthController::class, 'logout']);
    Route::get('auth/me', [AuthController::class, 'me']);

    Route::get('standings', StandingsController::class);
    Route::post('registrations', [RegistrationController::class, 'store'])->middleware('role:athlete');
    Route::get('performance/me', [PerformanceController::class, 'mine'])->middleware('role:athlete');
    Route::get('matches', [MatchController::class, 'index']);
    Route::post('matches', [MatchController::class, 'store'])->middleware('role:admin');
    Route::post('matches/{match}/result', [MatchController::class, 'recordResult'])
        ->middleware('role:admin,coach');
});
