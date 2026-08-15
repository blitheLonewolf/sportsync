<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $adminId = DB::table('users')->insertGetId([
            'name' => 'Sports Department Admin',
            'email' => 'admin@sportsync.test',
            'password' => Hash::make('ChangeMe123!'),
            'role' => 'admin',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        DB::table('sports')->insert([
            ['name' => 'Cricket', 'slug' => 'cricket', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Football', 'slug' => 'football', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Basketball', 'slug' => 'basketball', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Badminton', 'slug' => 'badminton', 'created_at' => now(), 'updated_at' => now()],
        ]);

        unset($adminId);
    }
}
