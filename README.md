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
docker compose up -d
npm run dev
```

The API listens at `http://localhost:3000`. PostgreSQL is available only on localhost at port `5432`. The Compose database runs `db-schema.sql` and `scripts/seed.sql` when its data volume is first created.

Sample troops are available from `GET /troops`. A local admin account is seeded for testing:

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
- `troops`: `coordinates` (JSON object or array), `name`, `type`, `color`. The database stores coordinates as `jsonb`.

A clean database schema is in [`db-schema.sql`](db-schema.sql). To update a database created with the previous version, apply [`migrations/003_switch_to_troops.sql`](migrations/003_switch_to_troops.sql) after the earlier user migrations. It removes the obsolete `users.name` column and creates `troops`; it leaves any old `lost_objects` table untouched, but the API no longer exposes it.

## API

All request and response bodies use JSON. Admin routes require `Authorization: Bearer <token>`.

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
| `GET` | `/troops` | Public | List troops |
| `GET` | `/troops/:id` | Public | Get a troop |
| `POST` | `/troops` | Admin | Create a troop |
| `PUT` | `/troops/:id` | Admin | Replace a troop |
| `DELETE` | `/troops/:id` | Admin | Delete a troop |
| `GET` | `/health` | Public | Health check |
| `GET` | `/docs` | Public | OpenAPI documentation |

Example troop payload:

```json
{
  "coordinates": { "x": 120, "y": 85 },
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
