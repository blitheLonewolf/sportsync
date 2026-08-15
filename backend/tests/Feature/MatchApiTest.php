<?php

namespace Tests\Feature;

use Tests\TestCase;

class MatchApiTest extends TestCase
{
    public function test_venue_conflict_is_rejected(): void
    {
        $this->markTestIncomplete('Requires Laravel runtime and seeded MySQL test database.');
    }

    public function test_only_admins_can_schedule_matches(): void
    {
        $this->markTestIncomplete('Requires Sanctum test authentication setup.');
    }
}
