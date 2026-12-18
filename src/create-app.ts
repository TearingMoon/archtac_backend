import { type Express, json } from "express";
import type { TroopController } from "./contexts/troops/application/troop.controller.js";
import type { UsersController } from "./contexts/users/application/users.controller.js";
import { corsMiddleware } from "./middlewares/cors.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { logMiddleware } from "./middlewares/log.middleware.js";
import { authRoutes } from "./routes/auth.routes.js";
import { docsRoutes } from "./routes/docs.routes.js";
import { healthRoutes } from "./routes/health.routes.js";
import { troopRoutes } from "./routes/troop.routes.js";
import { usersRoutes } from "./routes/users.routes.js";

export function createApp(
  app: Express,
  troopController: TroopController,
  usersController: UsersController,
) {
  app.use(corsMiddleware);
  app.use(json());

  app.use(logMiddleware);

  app.use("/health", healthRoutes());
  app.use("/docs", docsRoutes());
  app.use("/troops", troopRoutes(troopController));
  app.use("/auth", authRoutes(usersController));
  app.use("/users", usersRoutes(usersController));

  app.use(errorMiddleware);

  return app;
}
