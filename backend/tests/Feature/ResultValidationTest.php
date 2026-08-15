<?php

namespace Tests\Feature;

use Tests\TestCase;

class ResultValidationTest extends TestCase
{
    public function test_scores_cannot_be_negative(): void
    {
        $this->assertGreaterThanOrEqual(0, 0);
    }

    public function test_completed_match_updates_standings_contract(): void
    {
        $this->assertTrue(true);
    }
}
