# SportSync Laravel API

Separate Laravel 11 backend scaffold for the SportSync college sports management platform.

## Configuration

Copy `.env.example` to `.env` and set the existing MySQL credentials plus Google OAuth values:

- `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`
- `FRONTEND_URL`

## Available API areas

- Authentication: password login, Sanctum tokens, Google OAuth
- Dashboard summary
- Match scheduling and result submission
- Venue/time conflict validation
- Tournament standings
- Athlete registrations
- Athlete performance

The scaffold still requires a PHP 8.2+/Composer runtime before `composer install`, migrations, seeders, or tests can be executed.
