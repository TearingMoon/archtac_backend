# ArchTac API

REST API for users and troops, built with Node.js, TypeScript, Express and PostgreSQL. Local development uses Docker Compose; the database initializes its schema and sample data on first startup.

## Requirements

- Node.js 22.18 or later and npm
- Docker with the Compose plugin

## Local development

```sh
npm ci
cp .env.example .env
# PowerShell: Copy-Item .env.example .env
node -e "require('node:fs').appendFileSync('.env', '\nJWT_SECRET='+require('node:crypto').randomBytes(32).toString('hex')+'\n')"
docker compose up -d
npm run dev
```

The API listens at `http://localhost:3000`. PostgreSQL is available only on localhost at port `5432`. The Compose database runs `db-schema.sql` and `scripts/seed.sql` when its data volume is first created.

After login, sample troops are available from `GET /troops`. A local admin account is seeded for testing:

- Username: `admin`
- Password: `dev-admin-123`

These credentials and the Compose database password are for local development only. Do not use them in a deployed environment. To delete the local database and re-run initialization from scratch, use `docker compose down -v`; this also permanently deletes local database data.

## Configuration

Copy `.env.example` to `.env`. `DATABASE_URI` is set for the local Compose database. Set `JWT_SECRET` to a random secret, for example:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

For a hosted PostgreSQL service, replace `DATABASE_URI` with its connection string. Never commit `.env` or use the local sample credentials outside development.

## Data model

- `users`: `username`, `password`, `email`, `role`. The API hashes passwords and never returns hashes. Signup always assigns the `visitor` role; only an admin can create users with another role. IDs, creation timestamps and refresh-token storage are internal fields.
- `troops`: `coordinates` (`x` longitude ±180, `y` latitude ±85.0511), `status` (0 operational, 1 moving, 2 alert, 3 inactive), `name`, `type`, `color`. The database stores coordinates as `jsonb`.

A clean database schema is in [`db-schema.sql`](db-schema.sql). To update a database created with the previous version, apply [`migrations/003_switch_to_troops.sql`](migrations/003_switch_to_troops.sql) after the earlier user migrations. It removes the obsolete `users.name` column and creates `troops`; it leaves any old `lost_objects` table untouched, but the API no longer exposes it.

Apply [migration 004](migrations/004_operations.sql) to existing databases after 003. Existing pixel coordinates must be converted manually. The migration does not guess geographic positions. Fresh installations include these changes.

## Angular development

Run `npm start` inside the sibling `archtac_frontend` directory. Angular proxies `/api/**` to `http://127.0.0.1:3000` and removes the prefix. Restart Angular after changing proxy settings. Production needs an equivalent reverse proxy. Access tokens last 15 minutes. Logout revokes the refresh token. The API also checks the current account and role for protected requests.

For subsequent starts, keep the existing `.env`, run `docker compose up -d --wait postgres`, then `npm run dev`. The PostgreSQL volume persists across restarts.

Apply [migration 005](migrations/005_affiliation.sql) after 004, then [migration 006](migrations/006_expand_affiliation.sql) on existing installations. All signed-in operators (visitor and admin) can manage units. The affiliation field accepts friendly (default), hostile, neutral or unknown. Only admins manage accounts. The API rejects deleting or demoting your own account.

Run `node --env-file=.env scripts/check-operators.mjs` against the local Compose database and running API to check permissions with temporary fixtures.

## API

All request and response bodies use JSON. Authenticated routes require `Authorization: Bearer <token>`.

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/auth/signup` | Public | Create a visitor user (`username`, `password`, `email`) |
| `POST` | `/auth/login` | Public | Get access and refresh tokens |
| `POST` | `/auth/refresh` | Public | Rotate a refresh token |
| `POST` | `/auth/logout` | Public | Revoke a refresh token |
| `GET` | `/users` | Admin | List users |
| `GET` | `/users/:id` | Admin | Get a user |
| `POST` | `/users` | Admin | Create a user; optional `role` is `visitor` or `admin` |
| `PATCH` | `/users/:id` | Admin | Update `username`, `password`, `email` or `role` |
| `DELETE` | `/users/:id` | Admin | Delete another account |
| `GET` | `/troops` | Signed in | List troops |
| `GET` | `/troops/events` | Signed in | Latest 200 edits |
| `GET` | `/troops/:id` | Signed in | Get a troop |
| `POST` | `/troops` | Signed in | Create a troop |
| `PUT` | `/troops/:id` | Signed in | Replace a troop |
| `DELETE` | `/troops/:id` | Signed in | Delete a troop |
| `GET` | `/health` | Public | Health check |
| `GET` | `/docs` | Public | OpenAPI documentation |

Example troop payload:

```json
{
  "coordinates": { "x": -3.7038, "y": 40.4168 },
  "status": 0,
  "affiliation": "friendly",
  "name": "Alpha",
  "type": "infantry",
  "color": "#d84a4a"
}
```

## Checks

```sh
npm run check
npm run build
```
