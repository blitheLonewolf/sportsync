<?php

namespace App\Http\Controllers\Api;

use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Laravel\Socialite\Facades\Socialite;

class AuthController
{
    public function login(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $user = User::where('email', $credentials['email'])->first();

        abort_unless($user && Hash::check($credentials['password'], $user->password), 422, 'Invalid credentials.');

        return response()->json(['token' => $user->createToken('sportsync-web')->plainTextToken, 'user' => $user]);
    }

    public function redirectToGoogle(): mixed
    {
        return Socialite::driver('google')->stateless()->redirect();
    }

    public function handleGoogleCallback(): JsonResponse
    {
        $googleUser = Socialite::driver('google')->stateless()->user();
        $user = User::updateOrCreate(['email' => $googleUser->getEmail()], [
            'name' => $googleUser->getName() ?? $googleUser->getNickname() ?? 'SportSync athlete',
            'google_id' => $googleUser->getId(),
            'avatar' => $googleUser->getAvatar(),
            'role' => 'athlete',
        ]);

        return response()->json(['token' => $user->createToken('sportsync-google')->plainTextToken, 'user' => $user]);
    }

    public function me(Request $request): JsonResponse
    {
        return response()->json($request->user());
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()?->delete();
        return response()->json(['message' => 'Logged out.']);
    }
}
