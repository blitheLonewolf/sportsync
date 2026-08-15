<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Team extends Model { protected $fillable = ['name', 'tournament_id', 'coach_id', 'captain_id']; }
