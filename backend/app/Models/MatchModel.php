<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MatchModel extends Model
{
    protected $table = 'matches';
    protected $fillable = ['tournament_id', 'home_team_id', 'away_team_id', 'venue_id', 'starts_at', 'official', 'status', 'home_score', 'away_score'];
    protected $casts = ['starts_at' => 'datetime'];

    public function tournament() { return $this->belongsTo(Tournament::class); }
    public function homeTeam() { return $this->belongsTo(Team::class, 'home_team_id'); }
    public function awayTeam() { return $this->belongsTo(Team::class, 'away_team_id'); }
    public function venue() { return $this->belongsTo(Venue::class); }
}
