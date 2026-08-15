<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreMatchRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->hasRole('admin') === true;
    }

    public function rules(): array
    {
        return [
            'tournament_id' => ['required', 'integer', 'exists:tournaments,id'],
            'home_team_id' => ['required', 'integer', 'different:away_team_id', 'exists:teams,id'],
            'away_team_id' => ['required', 'integer', 'exists:teams,id'],
            'venue_id' => ['required', 'integer', 'exists:venues,id'],
            'starts_at' => [
                'required', 'date',
                Rule::unique('matches', 'starts_at')->where(fn ($query) => $query->where('venue_id', $this->integer('venue_id'))),
            ],
            'official' => ['nullable', 'string', 'max:120'],
        ];
    }
}
