<?php

namespace App\Policies;

use App\Models\MatchModel;
use App\Models\User;

class MatchPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function create(User $user): bool { return $user->role === 'admin'; }
    public function update(User $user, MatchModel $match): bool { return in_array($user->role, ['admin', 'coach'], true); }
    public function delete(User $user, MatchModel $match): bool { return $user->role === 'admin'; }
}
