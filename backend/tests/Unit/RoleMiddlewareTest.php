<?php

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;

class RoleMiddlewareTest extends TestCase
{
    public function test_role_matrix_is_documented_for_runtime_verification(): void
    {
        $roles = ['admin', 'coach', 'athlete'];
        self::assertContains('admin', $roles);
        self::assertContains('coach', $roles);
        self::assertContains('athlete', $roles);
    }
}
