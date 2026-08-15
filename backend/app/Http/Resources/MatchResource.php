<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MatchResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'status' => $this->status,
            'starts_at' => $this->starts_at,
            'official' => $this->official,
            'score' => [
                'home' => $this->home_score,
                'away' => $this->away_score,
            ],
            'tournament' => $this->whenLoaded('tournament'),
            'home_team' => $this->whenLoaded('homeTeam'),
            'away_team' => $this->whenLoaded('awayTeam'),
            'venue' => $this->whenLoaded('venue'),
        ];
    }
}
