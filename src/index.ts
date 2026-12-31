import express from "express";
import { TroopController } from "./contexts/troops/application/troop.controller.js";
import { TroopService } from "./contexts/troops/application/troop.service.js";
import { TroopPostgresRepository } from "./contexts/troops/infrastructure/troop.postgres.repository.js";
import { UsersController } from "./contexts/users/application/users.controller.js";
import { UsersService } from "./contexts/users/application/users.service.js";
import { UsersPostgresRepository } from "./contexts/users/infrastructure/users.postgres.repository.js";
import { createApp } from "./create-app.js";

const port = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer from 1 to 65535");
}

const troopRepository = new TroopPostgresRepository();
const troopService = new TroopService(troopRepository);
const troopController = new TroopController(troopService);

const usersRepository = new UsersPostgresRepository();
const usersService = new UsersService(usersRepository);
const usersController = new UsersController(usersService);

// Vercel only detects an Express entrypoint that imports express directly,
// so the root app is created here and the configured app is mounted on it.
const app = express();

createApp(app, troopController, usersController);

// On Vercel the exported app is wrapped in a serverless function,
// so only open a port when running locally.
if (!process.env.VERCEL) {
  app.listen(port, "127.0.0.1", () =>
    console.log(`API listening on http://localhost:${port}`),
  );
}

export default app;
