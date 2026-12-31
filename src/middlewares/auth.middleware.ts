import { PostgresDatabaseSingleton } from "../utils/db.js";
import type { NextFunction, Request, Response } from "express";
import { errors } from "jose";
import { verifyJWT } from "../utils/jwt.js";

export function adminAuthMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  authMiddleware(req, res, next, "admin");
}

export function visitorAuthMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  authMiddleware(req, res, next, "visitor");
}

export function visitorOrAdminAuthMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  authMiddleware(req, res, next);
}

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
  expectedRole?: "visitor" | "admin",
) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(401).json({ message: "Authorization header missing" });
  }

  const regex = /^Bearer\s+(.+)$/i;
  const match = authHeader.match(regex);
  if (!match) {
    return res
      .status(401)
      .json({ message: "Invalid authorization header format" });
  }

  const token = match[1];

  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  verifyJWT(token)
    .then(async (payload) => {
      // Check the current account on every request so removal and role changes take effect immediately.
      const account = await PostgresDatabaseSingleton.getDB()
        .oneOrNone<{ role: string; username: string }>(
          "SELECT username,role FROM users WHERE id=$1 AND refresh_token_hash IS NOT NULL",
          [payload.sub],
        )
        .catch((error) => {
          next(error);
          return undefined;
        });
      if (account === undefined) return;
      if (!account || !["admin", "visitor"].includes(account.role))
        return res.status(401).json({ message: "Inactive account" });
      if (
        account.role !== payload.role ||
        account.username !== payload.username
      )
        return res
          .status(401)
          .json({ code: "TOKEN_EXPIRED", message: "Account changed" });
      if (expectedRole && payload.role !== expectedRole) {
        return res
          .status(403)
          .json({ message: "Forbidden: Insufficient role" });
      }
      // Expose the verified claims to the route handlers.
      res.locals.jwtPayload = payload;
      next();
    })
    .catch((error) => {
      // A stable code lets clients tell "refresh and retry" apart from
      // "the token is bad, log in again".
      if (error instanceof errors.JWTExpired) {
        return res
          .status(401)
          .json({ message: "Token expired", code: "TOKEN_EXPIRED" });
      }
      console.error("JWT verification failed:", error);
      return res.status(401).json({ message: "Invalid token" });
    });
}
