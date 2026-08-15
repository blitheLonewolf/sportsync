<?php

namespace App\Http\Controllers\Api;

use App\Models\MatchModel;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MatchController
{
    public function index(): JsonResponse
    {
        return response()->json(MatchModel::with(['tournament', 'homeTeam', 'awayTeam', 'venue'])->latest('starts_at')->paginate(20));
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'tournament_id' => ['required', 'exists:tournaments,id'],
            'home_team_id' => ['required', 'exists:teams,id', 'different:away_team_id'],
            'away_team_id' => ['required', 'exists:teams,id'],
            'venue_id' => ['required', 'exists:venues,id'],
            'starts_at' => ['required', 'date'],
            'official' => ['nullable', 'string', 'max:120'],
        ]);

        abort_if(MatchModel::where('venue_id', $data['venue_id'])->where('starts_at', $data['starts_at'])->exists(), 422, 'Venue is already booked for this time.');

        return response()->json(MatchModel::create($data), 201);
    }

    public function recordResult(Request $request, MatchModel $match): JsonResponse
    {
        $data = $request->validate(['home_score' => ['required', 'integer', 'min:0'], 'away_score' => ['required', 'integer', 'min:0']]);
        $match->update([...$data, 'status' => 'completed']);
        return response()->json($match->fresh());
    }
}
