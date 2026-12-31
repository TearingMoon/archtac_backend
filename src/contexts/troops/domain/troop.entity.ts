export type Coordinates = { x: number; y: number };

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
 *           type: object
 *           required: [x,y]
 *           properties:
 *             x: { type: number, minimum: -180, maximum: 180 }
 *             y: { type: number, minimum: -85.0511, maximum: 85.0511 }
 *         affiliation:
 *           type: string
 *           enum: [friendly, hostile, neutral, unknown]
 *           default: friendly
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
export type Troop = {
  id: string;
  coordinates: Coordinates;
  name: string;
  type: string;
  color: string;
  status: number;
  affiliation: keyof typeof affiliations;
};
export const affiliations = {
  friendly: "Aliada",
  hostile: "Enemiga",
  neutral: "Neutral",
  unknown: "Desconocida",
} as const;
export function isAffiliation(
  value: unknown,
): value is keyof typeof affiliations {
  return typeof value === "string" && Object.hasOwn(affiliations, value);
}
