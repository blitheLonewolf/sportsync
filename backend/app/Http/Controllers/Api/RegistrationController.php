<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class RegistrationController
{
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'tournament_id' => ['required', 'integer', 'exists:tournaments,id'],
            'sport_id' => ['required', 'integer', 'exists:sports,id'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ]);

        return response()->json([
            'message' => 'Registration submitted for review.',
            'data' => [...$data, 'athlete_id' => $request->user()->id, 'status' => 'pending'],
        ], 201);
    }
}
