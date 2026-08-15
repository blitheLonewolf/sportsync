<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PerformanceController
{
    public function mine(Request $request): JsonResponse
    {
        return response()->json([
            'data' => [
                'athlete_id' => $request->user()->id,
                'matches_played' => 0,
                'wins' => 0,
                'losses' => 0,
                'points' => 0,
                'awards' => [],
                'achievements' => [],
            ],
        ]);
    }
}
