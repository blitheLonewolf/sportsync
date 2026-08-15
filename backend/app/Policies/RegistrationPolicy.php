<?php

namespace App\Policies;

use App\Models\User;

class RegistrationPolicy
{
    public function create(User $user): bool
    {
        return $user->hasRole('athlete');
    }

    public function review(User $user): bool
    {
        return $user->hasAnyRole(['admin', 'coach']);
    }
}
