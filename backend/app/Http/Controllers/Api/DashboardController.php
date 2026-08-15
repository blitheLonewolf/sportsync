<?php

namespace App\Http\Controllers\Api;

use App\Models\MatchModel;
use App\Models\Team;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class DashboardController
{
    public function __invoke(): JsonResponse
    {
        return response()->json([
            'data' => [
                'athletes' => User::where('role', 'athlete')->count(),
                'teams' => Team::count(),
                'matches' => MatchModel::count(),
                'upcoming_matches' => MatchModel::where('status', 'upcoming')->with(['homeTeam', 'awayTeam', 'venue'])->orderBy('starts_at')->limit(5)->get(),
            ],
        ]);
    }
}
