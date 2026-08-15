<?php

namespace App\Http\Controllers\Api;

use App\Models\Team;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class StandingsController
{
    public function index(Request $request): JsonResponse
    {
        $teams = Team::query()
            ->withCount(['homeMatches as played_home' => fn ($query) => $query->where('status', 'completed')])
            ->withCount(['awayMatches as played_away' => fn ($query) => $query->where('status', 'completed')])
            ->with('tournament')
            ->when($request->integer('tournament_id'), fn ($query, $id) => $query->where('tournament_id', $id))
            ->get()
            ->map(fn (Team $team) => [
                'team' => $team->name,
                'played' => $team->played_home + $team->played_away,
                'won' => 0,
                'drawn' => 0,
                'lost' => 0,
                'points' => 0,
            ])
            ->sortByDesc('points')
            ->values();

        return response()->json(['data' => $teams]);
    }
}
