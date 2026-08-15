<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Tournament extends Model { protected $fillable = ['name', 'sport_id', 'starts_at', 'ends_at', 'venue_id', 'registration_deadline', 'type']; }
