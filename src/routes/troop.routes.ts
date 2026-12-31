import { Router } from "express";
import type { TroopController } from "../contexts/troops/application/troop.controller.js";
import {
  adminAuthMiddleware,
  visitorOrAdminAuthMiddleware,
} from "../middlewares/auth.middleware.js";

/**
 * @openapi
 * components:
 *   parameters:
 *     TroopId:
 *       name: id
 *       in: path
 *       required: true
 *       schema:
 *         type: string
 *         format: uuid
 *   schemas:
 *     TroopInput:
 *       type: object
 *       required: [coordinates, name, type, color]
 *       properties:
 *         coordinates:
 *           type: object
 *           required: [x,y]
 *           properties:
 *             x: { type: number, minimum: -180, maximum: 180 }
 *             y: { type: number, minimum: -85.0511, maximum: 85.0511 }
 *         status:
 *           type: integer
 *           minimum: 0
 *           maximum: 3

 *         name:
 *           type: string
 *         type:
 *           type: string
 *         color:
 *           type: string
 */
export function troopRoutes(controller: TroopController) {
  const router = Router();
  /**
   * @openapi
   * /troops/events:
   *   get:
   *     security: [{bearerAuth: []}]
   *     responses:
   *       200:
   *         description: Latest 200 unit changes
   */
  router.get("/events", visitorOrAdminAuthMiddleware, (req, res) =>
    controller.events(req, res),
  );

  /**
   * @openapi
   * /troops:
   *   get:
   *     security: [{bearerAuth: []}]
   *     tags: [Troops]
   *     summary: List troops
   *     responses:
   *       200:
   *         description: Troop list
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Troop'
   */
  router.get("/", visitorOrAdminAuthMiddleware, (req, res) =>
    controller.getAll(req, res),
  );

  /**
   * @openapi
   * /troops/{id}:
   *   get:
   *     security: [{bearerAuth: []}]
   *     tags: [Troops]
   *     summary: Get a troop
   *     parameters:
   *       - $ref: '#/components/parameters/TroopId'
   *     responses:
   *       200:
   *         description: Troop
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Troop'
   *       404:
   *         $ref: '#/components/responses/NotFound'
   */
  router.get("/:id", visitorOrAdminAuthMiddleware, (req, res) =>
    controller.getById(req, res),
  );

  /**
   * @openapi
   * /troops:
   *   post:
   *     tags: [Troops]
   *     summary: Create a troop
   *     description: Requires an admin token.
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/TroopInput'
   *     responses:
   *       201:
   *         description: Troop created
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Troop'
   *       400:
   *         description: Invalid or missing fields
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   *       401:
   *         $ref: '#/components/responses/Unauthorized'
   *       403:
   *         $ref: '#/components/responses/Forbidden'
   */
  router.post("/", adminAuthMiddleware, (req, res) =>
    controller.create(req, res),
  );

  /**
   * @openapi
   * /troops/{id}:
   *   put:
   *     tags: [Troops]
   *     summary: Replace a troop
   *     description: Requires an admin token.
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - $ref: '#/components/parameters/TroopId'
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/TroopInput'
   *     responses:
   *       200:
   *         description: Troop updated
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Troop'
   *       400:
   *         description: Invalid or missing fields
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   *       401:
   *         $ref: '#/components/responses/Unauthorized'
   *       403:
   *         $ref: '#/components/responses/Forbidden'
   *       404:
   *         $ref: '#/components/responses/NotFound'
   */
  router.put("/:id", adminAuthMiddleware, (req, res) =>
    controller.update(req, res),
  );

  /**
   * @openapi
   * /troops/{id}:
   *   delete:
   *     tags: [Troops]
   *     summary: Delete a troop
   *     description: Requires an admin token.
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - $ref: '#/components/parameters/TroopId'
   *     responses:
   *       204:
   *         description: Troop deleted
   *       401:
   *         $ref: '#/components/responses/Unauthorized'
   *       403:
   *         $ref: '#/components/responses/Forbidden'
   *       404:
   *         $ref: '#/components/responses/NotFound'
   */
  router.delete("/:id", adminAuthMiddleware, (req, res) =>
    controller.delete(req, res),
  );

  return router;
}
