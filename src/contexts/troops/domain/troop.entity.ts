export type Coordinates = Record<string, unknown> | unknown[];

/**
 * @openapi
 * components:
 *   schemas:
 *     Troop:
 *       type: object
 *       required: [id, coordinates, name, type, color]
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         coordinates:
 *           oneOf:
 *             - type: object
 *             - type: array
 *           example: { x: 120, y: 85 }
 *         name:
 *           type: string
 *         type:
 *           type: string
 *         color:
 *           type: string
 */
export type Troop = {
  id: string;
  coordinates: Coordinates;
  name: string;
  type: string;
  color: string;
};